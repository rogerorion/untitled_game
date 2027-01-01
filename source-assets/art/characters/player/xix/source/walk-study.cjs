'use strict';
// Offline versioned animation only. The game and catalog still use their current walk.
const fs=require('node:fs'), path=require('node:path');
const forward=require('./walk-front-v02.cjs');
const profile=require('./walk-side-v02.cjs');
const away=require('./walk-back-v02.cjs');
const diagonal=require('./walk-turn-v02.cjs');
const controller=require('./walk-motion-v02.cjs');
const {cut,paper,blend,reload} = require('../../../../scenes/common/scene_sample/source/paper.cjs');
const surface = require('../../../../../../tools/characters/raster.cjs');
const gif = require('./gif-v03.cjs');
module.exports=function study(version,poses){
  const out=name=>path.join(__dirname,'../drafts/CHR_XIX_WALK_'+version+'_'+name);
  fs.mkdirSync(path.dirname(out('')), {recursive:true});
  const save=(name,s)=>fs.writeFileSync(out(name+'.png'),s.png());
  const read=file=>surface.fromPng(fs.readFileSync(path.join(__dirname,file)));
  const archive=require('./pre-armor-v11.cjs');
  const [ax,ay]=archive.idle.anchor;
  const still=surface.fromPng(fs.readFileSync(archive.file('CHR_XIX_IDLE.png')));
  const rest=i=>cut(still,[128*i,0,128,128]);
  const boy=read('../../../../../../requirements/08_characters/sprites/boy.png');
  const yard=reload('../final/SC_SCENE_SAMPLE_ENV');
  const dirs=['down','left','right','up'];
  const turns=[[1,1],[-1,1],[-1,-1],[1,-1]];
  const timing=Array.from({length:12},(_,i)=>Math.round((i+1)*8.25)*10-Math.round(i*8.25)*10);
  const meta={size:128,anchor:[ax,ay],columns:12,rows:dirs,milliseconds:990,framesPerStep:6,
    heelStrike:{right:0,left:6},gifDurations:timing,travel:[[0,2],[-4,0],[4,0],[0,-2]],
    transitionRows:[...dirs.map(d=>'gather-'+d),'rest-and-pivot'],
    finalRow:[...dirs,...['right','left'].flatMap(foot=>turns.map(([x,y])=>
      'pivot-'+(y>0?'down':'up')+'-'+(x>0?'right':'left')+'-on-'+foot))]};
  fs.writeFileSync(out('timing.json'),JSON.stringify(meta,null,2)+'\n');

  const stand=[[ -9,0,5,true ],[8,-2,5,true]];
  function drawing(row,i){
    if(row===8 && i>=4){
      const args=[...turns[i%4],i<8];
      return [diagonal.turn(...args),diagonal.feet(...args)];
    }
    const d=row===8?i:row%4;
    const mode=row===8?true:row>=4?'gather':false;
    const f=row===8?3:i;
    if(d===0) return mode===true?[rest(0),stand]:[poses.front(f,mode),forward.feet(f,mode)];
    if(d===3) return [poses.back(f,mode),away.feet(f,mode)];
    const sign=d===1?-1:1;
    return [poses.side(f,sign,mode),profile.feet(f,sign,mode)];
  }

  const raw=surface(1536,9*128), contact=[];
  for(let row=0;row<9;row++) {
    contact.push([]);
    for(let col=0;col<12;col++) {
      const [cell,feet]=drawing(row,col);
      poses.finish?.(cell,row,col);
      raw.paste(cell,128*col,128*row);
      contact[row].push(feet);
    }
  }
  save('strip',cut(raw,[0,0,1536,512]));
  save('transitions',cut(raw,[0,512,1536,640]));
  const fromFile=id=>surface.fromPng(fs.readFileSync(out(id+'.png')));
  const source=fromFile('strip'), transitions=fromFile('transitions');
  const at=(row,i)=>cut(row<4?source:transitions,[128*i,128*(row<4?row:row-4),128,128]);
  const feet=(row,col)=>row<0?stand:contact[row][col];

  // Rebuild earlier drawings in memory. No need for any saved draft files.
  function previous({front,side,back}){
    const sheet=surface(1536,512);
    for(let i=0;i<12;i++){
      [front(i),side(i,-1),side(i,1),back(i)].forEach((s,d)=>sheet.paste(s,i*128,d*128));
    }
    return sheet;
  }
  const prior=previous({front:require('./walk-front-v01.cjs').front,
    side:require('./walk-side-v01.cjs').side,back:require('./walk-back-v01.cjs').back});
  const second=version==='v03'?previous({front:forward.front,side:profile.side,back:away.back}):null;
  const before=(d,i)=>cut(prior,[i*128,d*128,128,128]);
  function projection(cell,dir,i) {
    const layer=paper(144,52);
    const {O,B}=layer;
    // Project the animated silhouette towards the right, following the courtyard sun.
    for(let v=0;v<ay;v++) for(let u=26;u<102;u++) {
      if(!cell.data[v*cell.stride+4*u+4])continue;
      const dz=ay-v;
      B('#3a2a38',44+u-ax+Math.round(dz*.76),13+Math.round(dz*.34),2,2);
    }
    O('#3a2a38',44,12,17,4);
    for (const [dx,dy,rx,on] of feet(dir,i)) {
      O(on?'#2b2029':'#403343',44+dx,12+dy,rx+2,2);
      if(on) O('#191623',44+dx,12+dy,rx,1);
    }
    const data=layer.s.data;
    for(let row=0;row<52;row++) for(let u=0;u<144;u++){
      const j=layer.s.stride*row+1+u*4;
      if(data[j+3]) data[j+3]=({58:89,43:128,25:181,64:63})[data[j]];
    }
    return layer.s;
  }
  function shadow(dst,x,y,cell,dir,i) {
    const part=cut(dst,[x-44,y-13,144,52]);
    blend(part,projection(cell,dir,i));
    dst.paste(part,x-44,y-13);
  }
  function place(scene,x,y,cell,dir,i){
    shadow(scene,x,y,cell,dir,i);
    scene.paste(cell,x-ax,y-ay);
  }
  function proof(){
    const scene=cut(yard,[0,0,1280,720]);
    const cast=[rest(0),at(0,0),at(1,0),at(2,0),at(3,0),cut(boy,[0,0,128,128])];
    const gray=paper(6*72,112);
    gray.B('#ede3d6',0,0,432,112);
    cast.forEach((cell,i)=>{
      place(scene,437+76*i,492,cell,i>0&&i<5?i-1:-1,0);
      gray.s.paste(cell,i*72,0,1,28,6,72,112);
    });
    save('scene',scene);
    const {s}=gray;
    for(let y=0;y<s.height;y++)for(let j=1+y*s.stride;j<(y+1)*s.stride;j+=4) {
      const c=s.data;
      c[j]=c[j+1]=c[j+2]=Math.round(.2126*c[j]+.7152*c[j+1]+.0722*c[j+2]);
    }
    save('gray',cut(s,[0,0,432,112],3));
    const board=paper(12*72,4*112);
    for(let d=0;d<4;d++) for(let i=0;i<12;i++){
      board.B((d+i)%2?'#efe5d3':'#f8efe2',i*72,d*112,72,112);
      board.s.paste(at(d,i),i*72,d*112,1,28,6,72,112);
    }
    save('keys',cut(board.s,[0,0,864,448],2));
    const poses=paper(6*76,2*114);
    for(let i=0;i<12;i++){
      const x=i%6*76,y=Math.floor(i/6)*114;
      poses.B(i%2?'#efe5d3':'#f8efe2',x,y,76,114);
      poses.s.paste(at(8,i),x,y,1,26,6,76,114);
    }
    save('angles',cut(poses.s,[0,0,456,228],3));
  }
  function lineup(entries,i,scale){
    const w=entries.length*78;
    const plate=paper(w,114);
    plate.B('#f4ecde',0,0,w,114);
    plate.B('#e9ddcd',0,97,w,17);
    entries.forEach(([cell,d],n)=>{
      const mid=n*78+39;
      plate.O('#d8cbb8',mid,97,20,4);
      if(d!==null)for(const [x,y,r,on] of feet(d,i)){
        plate.O(on?'#c6b49f':'#d7c8b5',mid+x,98+y,r+2,2);
        if(on)plate.O('#ad9b86',mid+x,98+y,r,1);
      }
      plate.s.paste(cell,n*78,0,1,25,6,78,114);
    });
    return cut(plate.s,[0,0,w,114],scale);
  }
  const light=surface(12*144,9*52);
  for(let d=0;d<9;d++)for(let i=0;i<12;i++){
    light.paste(projection(at(d,i),d,i),144*i,d*52);
  }
  save('shadows',light);
  save('ground',cut(yard,[408,280,448,296]));
  proof();
  if(process.argv.includes('--keys'))return;

  // Use the same ordered poses and contact distances for the autonomous
  // demonstration and manual play. A 180 degree reversal takes three turns.
  const route=(x,y,commands)=>{
    const actor=controller(x,y), timeline=[];
    const add=(p,ms,breath=0)=>timeline.push({...p,ms,breath});
    const wait=(frames)=>{
      const frame=actor.advance();
      if(frame.kind==='brake')add(frame,90);
      const idle=actor.advance();
      for(const [j,ms] of frames)add(idle,ms,j);
    };
    wait([[0,210],[1,130],[2,130],[3,150],[4,150]]);
    for(const [dir,count] of commands){
      if(dir==='hold'){wait([[0,count]]);continue;}
      if(dir==='face'){
        const pose=actor.advance(count);
        if(pose.kind!=='turn'||pose.row!==8)throw Error('Face after a quarter turn from rest');
        add(pose,100);
        continue;
      }
      for(let i=0,k=0;i<count;k++){
        if(k>count+10)throw Error('Review path near boundary');
        const p=actor.advance(dir);
        add(p,p.kind==='walk'?timing[i++%12]:p.kind==='turn'?90:80);
      }
    }
    wait([[11,180],[12,240],[13,120],[14,220],[15,260],[18,240],[20,140]]);
    if(timeline.at(-1).x!==x||timeline.at(-1).y!==y)throw Error('Open route');
    return timeline;
  };
  const track=route(156,220,[[2,36],[3,30],[1,36],[0,30]]);
  require('./walk-view-v02.cjs')(prior,track,version,second);
  if(process.argv.includes('--html'))return;

  // Three studies on the same floor, viewed from opposite sides. Keep the
  // numbered heading inside the review GIF only, never on the sprite strip.
  function compare(i){
    const sample=paper(234,244), w=78;
    const glyphs={v:[17,17,17,17,10,10,4],0:[14,17,17,17,17,17,14],
      1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30]};
    for(let col=0;col<3;col++){
      const x=col*w;
      sample.B(col===2?'#74303a':'#302c35',x,0,w,16);
      Array.from('v0'+(col+1)).forEach((ch,g)=>glyphs[ch].forEach((bits,y)=>{
        for(let k=0;k<5;k++)if(bits&(16>>k))sample.B('#f5d6a5',x+30+g*7+k,4+y);
      }));
    }
    [3,0].forEach((d,k)=>{
      const row=[prior,second,source].map(sheet=>[cut(sheet,[128*i,128*d,128,128]),null]);
      sample.s.paste(lineup(row,i,1),0,16+114*k);
    });
    for(const x of [w,2*w])sample.B('#cdbfa9',x,16,1,228);
    return cut(sample.s,[0,0,234,244],3);
  }
  const all=timing.map((_,i)=>lineup([0,1,2,3].map(d=>[at(d,i),d]),i,3));
  const change=second?timing.map((_,i)=>compare(i)):timing.map((_,i)=>lineup([[before(0,i),null],[at(0,i),null],
    [before(2,i),null],[at(2,i),null]],i,3));
  fs.writeFileSync(out('loop.gif'),gif(all,timing));
  fs.writeFileSync(out('compare.gif'),gif(change,timing));
  function render(track,name){
    const frames=track.map(({x,y,row,col,breath})=>{
      const floor=cut(yard,[468,302,344,256]);
      const actor=row===8&&col===0?rest(breath):at(row,col);
      place(floor,x-60,y-22,actor,row,col);
      return cut(floor,[0,0,344,256],2);
    });
    fs.writeFileSync(out(name+'.gif'),gif(frames,track.map(p=>p.ms),[source,transitions,still]));
  }
  render(track,'yard');

  // Short close-up with one immediate reversal and one turn from a planted
  // halt. End on the same location, original front idle and open visor.
  const drill=route(210,198,[[2,12],[1,24],['hold',420],[2,12],['hold',420],['face',0]]);
  const detail=drill.map(({x,y,row,col,breath})=>{
    const floor=cut(yard,[502,348,268,172]);
    const actor=row===8&&col===0?rest(breath):at(row,col);
    place(floor,x-94,y-68,actor,row,col);
    return cut(floor,[7,12,230,154],3);
  });
  fs.writeFileSync(out('turn.gif'),gif(detail,drill.map(p=>p.ms),[source,transitions,still]));
};
