// Offline only. The court and its inhabitants are separate Creator assets.
const fs = require('node:fs');
const path = require('node:path');
const {createCanvas, loadImage} = require('@napi-rs/canvas');
const people = require('../../characters/roster.cjs');
const root = 'assets/resources/sanctuary/';
const cast = ['xix','boy','clerk','monk','novice','pull','chant','front','rear'];
const art = new Function(['pixels.js','figures.js','faces.js','ensemble.js']
  .map(f=>fs.readFileSync(path.join(__dirname,'../../characters',f),'utf8')).join('\n')
  + '\nreturn {paintActor,ensemble,pixels,steel,ink,flax,ice,boots,gold,watchCloak};')();
function sheet(w,h,cols,rows,draw) {
  const img=createCanvas(w*cols,h*rows), c=img.getContext('2d');
  c.imageSmoothingEnabled=false;
  for(let i=0;i<cols*rows;i++){
    c.save(); c.translate(i%cols*w,Math.floor(i/cols)*h);
    c.beginPath();c.rect(0,0,w,h);c.clip();draw(c,i);c.restore();
  }
  return img;
}
function actor(c,id,t,options={},mode='idle'){
  c.save();
  if(['xix','boy','clerk'].includes(id)){
    c.translate(0,-78); art.paintActor(c,id,mode,t,options);
  } else art.ensemble(c,people.find(p=>p.id===id),mode==='walk',t,options);
  c.restore();
}
const mix=(a,b,k)=>Math.round(a+(b-a)*k);
// Four rows per motion: standing front/rear, then kneeling front/rear.
// Every gesture returns to the resting pose before the next breath.
function watch(c,pose,frame,gesture=0){
  const kneeling=pose>=2, side=pose%2?1:-1;
  const weight=Math.sin(Math.PI*frame/11)**2;
  const acting={drop:kneeling?14:0};
  if(gesture===1)acting.nod=Math.round(3*weight);
  if(gesture===2){
    acting.lean=side*Math.round(2*weight);
    acting.glance=side*Math.round(weight);
  }
  if(gesture===3)acting.adjust=Math.round(4*weight);
  actor(c,side>0?'rear':'front',frame/12,acting);
  if(kneeling){
    const {oval:O,line:L}=art.pixels(c);
    for(const q of [-1,1]){
      O(art.ink,q*10,-4,8,5);O(art.steel[2],q*10,-5,7,3);
      L(art.ice[4],q*10-4,-7,q*10+2,-7);
    }
  }
}
function action(c,row,i){
  const u=i/11, t=i/12, f=Math.sin(u*Math.PI);
  const {box:B,poly:P,oval:O,line:L}=art.pixels(c), {ink,steel,ice,flax,gold,boots}=art;
  c.translate(64,105);
  if(row===0||row===5)actor(c,'xix',t,{kneel:row===5?u:1,turn:-2,hands:[[-11,46],[13,46]]});
  if(row===1||row===2)actor(c,'boy',t,{kneel:1,turn:row===1?2:5,dip:row===1?0:5,lean:row===1?0:7});
  if(row===3)actor(c,'clerk',t,{},'pose');
  if(row===4){
    actor(c,'xix',t,{kneel:1,turn:-2,lean:-Math.round(5*f),hands:[[-17-6*f,40+6*f],[3-9*f,46]]});
    P(ink,-31,-23,-5,-19,-7,-7,-32,-12);
    P(flax[2],-30,-22,-7,-18,-8,-9,-30,-13);L(flax[4],-29,-21,-9,-18,2);
    L(flax[1],-24,-18,-25,-12,2);
  }
  if(row===6||row===7)watch(c,row-4,i);
  if(row===8){
    B(ink,-14,-17,29,17);B(steel[1],-13,-15,26,14);B(flax[4],-10,-5,21,3);
    B(steel[3],-13,-16,25,11);B(steel[2],-12,-15,3,10);B(flax[4],-5,-14,12,6);
    B(boots[2],-4,-13,9);B(boots[2],-4,-11,6);
  }
  if(row===9){
    B(boots[0],-22,-27,45,26);B(flax[4],-21,-26,42,23);B(flax[2],-1,-26,3,23);
    for(let j=-20;j<-4;j+=4){B(boots[3],-17,j,12);B(boots[3],5,j,13)}
    B(ink,26,-14,11,10);O(boots[2],31,-14,5,3);L(flax[4],31,-14,42,-34,2);L(flax[5],38,-26,44,-37,5);
  }
  if(row===10){
    L(boots[1],-42,-59,42,-59,4);B(boots[0],-30,-58,60,57);B(flax[4],-29,-57,58,54);
    B(flax[1],-24,-53,48);B(flax[1],-24,-8,48);O(gold[2],0,-47,4,4);
    for(let j=-39;j<-14;j+=4)B(boots[3],-19,j,30+(j%3)*4);
    O('#89272b',15,-14,6,6);B(gold[4],13,-16,4,3);
  }
  if(row===11){
    actor(c,'xix',t,{turn:-3,kneel:f,lean:-Math.round(6*f),hands:[[-13-5*f,46+8*f],[10,43]]});
  }
  if(row===12){
    actor(c,'xix',t,{dip:2,hands:[[-10,37],[8,37]]});
    B(ink,-10,-49,18,17);B(flax[4],-9,-48,16,15);B(boots[2],-7,-44,11);O('#89272b',2,-37,3,3);
  }
}
// Separate directional art keeps the badge, scabbard and repaired hem on their
// correct sides. The back row follows the same gait as the front walk.
function travel(c,i){
  const row=Math.floor(i/12),t=i%12/12;
  const {box:B,poly:P,line:L,path:T,oval:O}=art.pixels(c);
  const {ink,ice:A,watchCloak:C,boots:D,flax}=art;
  const swing=Math.sin(2*Math.PI*t), lift=Math.round(1.7*Math.abs(swing));
  c.translate(64,105);
  if(row<2){
    const d=row===0?-1:1;
    actor(c,'xix',t,{turn:d*4,lean:d*2,facing:d<0?'left':'right'},'walk');
    return;
  }
  for(const q of [-1,1]){
    const x=q*9+Math.round(swing),y=Math.round(q*4*swing-4*Math.max(0,q*Math.cos(t*2*Math.PI)));
    L(ink,q*6,-36,x,y-3,12);L(A[1],q*6,-32,x,y-3,9);
    L(A[3],x-3,-16,x-2,y-4,2);B(D[0],x-6,y-5,12,6);B(D[2],x-5,y-4,10,3);
  }
  c.translate(Math.round(swing),-lift);
  L(ink,-8,-37,-27,-8,6);L(D[2],-8,-37,-27,-8,4);L(A[4],-29,-10,-24,-7,2);
  for(const q of [-1,1]){
    const y=-30+Math.round(q*4*swing);
    L(ink,q*13,-51,q*17,y,12);L(A[2],q*13,-51,q*17,y,9);
    O(ink,q*13,-50,10,8);O(A[2],q*13,-50,9,7);O(A[3],q*13,-53,8,3);
    B(A[4],q*13-5,-55,8);B(D[1],q*17-4,y,9,6);
  }
  const w=Math.round(3*Math.cos(t*2*Math.PI));
  P(ink,-11,-56,11,-56,17,-34,22+w,-9,12+w,-13,13+w,-7,2,-10,-10+w,-7,-8+w,-12,-21+w,-9);
  P(C[1],-10,-54,10,-54,16,-33,20+w,-11,10+w,-15,11+w,-9,1,-13,-8+w,-9,-6+w,-14,-19+w,-11);
  P(C[2],-8,-54,7,-54,15+w,-17,6,-22,9+w,-11,1,-19,-3+w,-14,-4,-38,-13+w,-15);
  T(C[3],-14+w,-15,-8,-39,-7,-49,4,-47,12+w,-20);
  T(C[4],-10,-52,-4,-48,6,-51,9,-50);
  for(let x=-6;x<4;x+=3)L(flax[4],x,-53,x+1,-51);
  O(ink,0,-66,13,12);O(A[2],0,-66,12,11);O(A[3],-2,-70,10,6);
  T(A[4],-10,-71,-6,-75,2,-76,6,-74);
  B(A[1],-12,-65,25,4);B(A[4],-11,-66,22);B(A[0],-8,-59,17,4);
  for(let x=-8;x<=8;x+=4)B(A[4],x,-64,1,2);
}
function rite(c,i){
  const {ink,ice,boots,flax}=art,{line:L,oval:O,box:B}=art.pixels(c);
  c.translate(56,105);
  if(i<48){
    const probe=i<12, t=probe?.48:.49+.51*(i-12)/35;
    actor(c,'boy',t,{support:true,second:probe&&i>=6,probe:probe?Math.max(.01,Math.sin((i+.5)*Math.PI/6)**2):0},'pose');
    return;
  }
  if(i<72){
    const k=(i-48)/23, salute=Math.min(1,k*5), reach=Math.min(1,Math.max(0,(k-.2)*4));
    const pull=Math.min(1,Math.max(0,(k-.48)*2.1)), bend=Math.sin(pull*Math.PI);
    const x=mix(50,41,reach)+Math.round(6*bend);
    const y=mix(-36,-42,pull);
    c.save();c.translate(x,0);actor(c,'xix',k,{kneel:1-pull,lean:-Math.round(4*reach),
      hands:[[mix(-2,-19,reach),mix(33,39,reach)],[11,45]]});c.restore();
    actor(c,'pull',k,{lean:-Math.round(6*bend),lift:[mix(-18,0,salute),mix(44,31,salute)]});
    if(reach){
      // Quarter turn: the extended hand is visible against the other man's sleeve.
      const ax=mix(1,21,reach),ay=mix(-40,y,reach);
      for(const [sx,sy,ex,ey,tx,ty] of [[-12,-48,-4,-32,ax,ay],[x-11,y-7,x-17,y+4,x-23,y]]){
        L(ink,sx,sy,ex,ey,11);L(ice[2],sx,sy,ex,ey,8);L(ice[4],sx-2,sy,ex-2,ey,2);
        L(ink,ex,ey,tx,ty,10);L(ice[1],ex,ey,tx,ty,8);L(ice[3],ex,ey-2,tx,ty-2,3);
        O(ink,tx,ty,5,4);B(boots[3],tx-4,ty-3,8,6);B(flax[3],tx-3,ty-3,5,2);
      }
    }
    return;
  }
  const u=(i-72)/11;
  // Lifting the young knight. The two bearers have separate gaits.
  c.save();c.translate(-22,0);actor(c,'monk',u,{},'walk');c.restore();
  c.save();c.translate(41,0);actor(c,'novice',u,{},'walk');c.restore();
  c.save();c.translate(38,-38+Math.round(2*Math.sin(2*Math.PI*u)));c.rotate(-Math.PI/2);
  actor(c,'boy',.35,{closed:true},'pose');c.restore();
  for(const x of [-22,39]){L(ink,x-10,-43,x,-34,8);L(boots[3],x-10,-43,x,-34,6);O(flax[3],x,-34,4,3)}
}
function cart(c,i){
  const {line:L,box:B,oval:O,poly:P}=art.pixels(c),{ink,boots:D,steel:A,flax:F}=art;
  function wheel(x,y){
    O(ink,x,y,24,26);O(D[4],x,y,22,24);O(D[1],x,y,20,22);
    for(let j=0;j<10;j++)L(D[3],x,y,x+20*Math.cos(j*.628),y+22*Math.sin(j*.628),3);
    O(ink,x,y,8,8);O(A[3],x,y,6,6);O(A[1],x,y,3,3)
  }
  wheel(235,88);wheel(303,88);
  B(ink,206,34,119,66);B(D[3],209,38,112,57);
  for(const j of [0,1,2]){const x=226+37*j;O(D[0],x,57,23,26);O(F[2],x,56,21,25);O(F[3],x-3,52,15,20);B(D[2],x-4,31,10,4)}
  for(let j=0;j<4;j++){B(ink,195,65+12*j,125,13);B(D[2],197,67+12*j,121,10);B(D[4],197,67+12*j,119,2)}
  for(const x of [203,248,309]){B(A[1],x,60,7,50);B(A[4],x+1,60,1,49)}
  wheel(222,131);wheel(298,131);
  for(let j=0;j<3;j++){
    c.save();c.translate(53-j*17,6+j*19);
    const m=[A,D,F][j],nod=Math.round(4*Math.sin((i+4*j)*Math.PI/6));
    for(const x of [59,77,114,135]){
      L(ink,x,67,x-3,115,10);L(m[2],x,67,x-3,114,7);L(m[3],x-2,67,x-5,104,2);B(ink,x-10,113,14,5)
    }
    P(ink,48,36,122,37,145,52,156,97,142,83,133,65,63,62);
    O(ink,94,62,48,28);O(m[2],94,62,46,26);O(m[3],93,55,42,18);
    O(m[4],117,51,13,9);L(ink,95,36,95,86,9);L(D[2],94,36,94,85,5);
    L(D[0],84,65,177,78,6);L(D[3],84,64,177,77,3);
    P(ink,86,45,55,14+nod,30,20+nod,47,50,53,80,72,68);
    P(m[2],80,46,52,18+nod,35,23+nod,53,55,57,76,68,66);
    L(m[4],44,25+nod,60,64,5);
    c.translate(0,nod);
    P(ink,53,18,46,4,40,17,29,6,29,23,8,54,23,63,43,43,56,36);
    P(m[3],46,20,33,21,11,53,23,59,42,40,49,27);
    L(m[4],34,23,16,51,4);L(ink,12,46,27,53,4);L(D[1],42,19,29,48,4);
    O(ink,33,32,3,3);B(F[5],32,31,2);O(ink,15,54,2,2);
    c.restore();
  }
}
module.exports=async function(){
  fs.mkdirSync(root,{recursive:true});
  const save=(name,c)=>fs.writeFileSync(root+name+'.png',c.toBuffer('image/png'));
  fs.copyFileSync('source-assets/art/sanctuary/court.png',root+'court.png');
  // Leave the walk, the other actors and all scripted rows at their original
  // coordinates. Put the rest of the standing cycle down the right edge.
  const dir='requirements/08_characters/sprites/';
  const {size,frames:columns,characters}=JSON.parse(fs.readFileSync(dir+'index.json','utf8'));
  const hero=characters.find(p=>p.id==='xix');
  const rows=cast.length*2+13;
  if(size!==128||columns!==12||cast[0]!==hero.id||hero.idleRows[0]!==0||
     hero.idleDurations.length>columns+rows)throw Error('Review sanctuary cast layout');
  const castSheet=createCanvas((columns+1)*size,rows*size),c=castSheet.getContext('2d');
  const width=columns*size;
  let end=0;
  const timeline=[];
  for(const [i,id] of cast.entries()){
    const img=await loadImage(dir+id+'.png');
    c.drawImage(img,0,0,width,2*size,0,i*2*size,width,2*size);
    if(id!==hero.id)continue;
    for(const [frame,ms] of hero.idleDurations.entries()){
      const col=frame<columns?frame:columns, row=frame<columns?0:frame-columns;
      if(frame>=columns){
        const sourceRow=hero.idleRows[Math.floor(frame/columns)];
        if(!(sourceRow>=2 && (sourceRow+1)*size<=img.height))throw Error('Missing idle continuation');
        c.drawImage(img,frame%columns*size,sourceRow*size,size,size,col*size,row*size,size,size);
      }
      end+=ms;
      timeline.push({end,col,row});
    }
  }
  if(end!==hero.idle)throw Error('Inconsistent standing cycle duration');
  c.drawImage(sheet(128,128,12,13,(ctx,i)=>action(ctx,Math.floor(i/12),i%12)),0,cast.length*256);
  save('cast',castSheet);
  fs.writeFileSync(root+'xix-idle.json',JSON.stringify({milliseconds:end,frames:timeline,crop:hero.crop},null,2)+'\n');
  save('watch',sheet(128,128,12,12,(ctx,i)=>{
    ctx.translate(64,105);
    watch(ctx,Math.floor(i/12)%4,i%12,1+Math.floor(i/48));
  }));
  save('travel',sheet(128,128,12,3,travel));
  save('rite',sheet(176,128,12,7,rite));
  save('cart',sheet(342,162,6,2,cart));
  const read=file=>fs.readFileSync('requirements/01_story/'+file,'utf8');
  const scenes=[read('chapter00/nywm_Chapter00_Prologue.md').split('## 第八场')[1],
    ...read('chapter01/nywm_Chapter01.md').split('## ').slice(1,4)];
  const lines=scenes.map(s=>Array.from(s.matchAll(/【(?:角色\|([^】]+)|(旁白))】([^\r\n]+)/g),m=>[m[1]||m[2],m[3]]));
  if(lines.map(a=>a.length).join()!=='5,27,9,19')throw Error('Recheck sanctuary cues against the chapter');
  fs.writeFileSync(root+'lines.json',JSON.stringify(lines,null,2)+'\n');
};
