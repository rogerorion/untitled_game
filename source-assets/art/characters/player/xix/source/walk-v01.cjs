'use strict';
// Standalone art preview. Read the approved originals, write only to drafts.
const fs = require('node:fs');
const path = require('node:path');
const {front:originalFront,soles,insets} = require('./walk-front-v01.cjs');
const {side:originalSide} = require('./walk-side-v01.cjs');
const {back:originalBack} = require('./walk-back-v01.cjs');
const {cut,paper,blend,reload} = require('../../../../scenes/common/scene_sample/source/paper.cjs');
const surface = require('../../../../../../tools/characters/raster.cjs');
const gif = require('./gif-v03.cjs');

const first={front:originalFront,side:originalSide,back:originalBack};
function poses({front,side,back}) {
  const strip=surface(1536,512);
  for(let i=0;i<12;i++){
    [front(i),side(i,-1),side(i,1),back(i)].forEach((cell,d)=>strip.paste(cell,i*128,d*128));
  }
  return strip;
}

// Shared by standalone equipment studies. All shadows are review layers.
function composition(ax,ay){
  // Ground contacts are a display layer, outside the native frames. Lifted shoes
  // have a faint projected shadow. Planted contacts have a smaller, darker core.
  function feet(dir,i) {
    if(dir===-3) {
      if(i===3) return [[-6,-1,4,true],[6,-1,4,true]];
      const sign=i===1?-1:1;
      return [[6*sign,0,6,true],[-2*sign,-2,6,true]];
    }
    if(dir<0) return dir===-2 ? [[-7,0,5,true],[7,-2,5,false]] : [[-9,0,6,true],[8,-2,5,true]];
    const pair=[];
    for (const right of [true,false]) {
      const f=(i+(right?0:6))%12;
      if(dir===0) {
        pair.push([(right?-1:1)*(insets[f]+1),soles[f]-ay+[0,0,0,0,0,0,0,3,5,5,4,2][f],5,f<=6]);
      } else if(dir===3){
        pair.push([(right?1:-1)*(f>=8&&f<=10?5:6),
          (f<=6 ? 98+f*2 : [111,109,105,101,98][f-7])-ay,5,f<=6]);
      } else {
        const near=right===(dir===2);
        const pivot=[12,8,4,0,-4,-8,-12,-13,-9,-3,5,11][f];
        const toe=[0,2,2,2,2,4,6,6,6,6,3,1][f];
        pair.push([(dir===1?-1:1)*(pivot+toe),near?0:-2,(f===0||f===6)?3:6,f<=6]);
      }
    }
    return pair;
  }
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
  function lineup(entries,i,scale){
    const w=entries.length*78;
    const plate=paper(w,114);
    plate.B('#f4ecde',0,0,w,114);
    plate.B('#e9ddcd',0,97,w,17);
    entries.forEach(([cell,d],n)=>{
      const mid=n*78+39;
      plate.O('#d8cbb8',mid,97,20,4);
      for(const [x,y,r,on] of feet(d,i)){
        plate.O(on?'#c6b49f':'#d7c8b5',mid+x,98+y,r+2,2);
        if(on) plate.O('#ad9b86',mid+x,98+y,r,1);
      }
      plate.s.paste(cell,n*78,0,1,25,6,78,114);
    });
    return cut(plate.s,[0,0,w,114],scale);
  }
  return {place,lineup,projection};
}

function study(version,drawings=first){
  const {front,side,back,compareFrame,baseline=first,review}=drawings;
  const prior=compareFrame?poses(baseline):null;
  const out = name=>path.join(__dirname,'../drafts/CHR_XIX_WALK_'+version+'_'+name);
  fs.mkdirSync(path.dirname(out('')), {recursive:true});
  const save=(name,s)=>fs.writeFileSync(out(name+'.png'),s.png());
  const read=file=>surface.fromPng(fs.readFileSync(path.join(__dirname,file)));
  const archive=require('./pre-armor-v11.cjs');
  const [ax,ay]=archive.idle.anchor;
  save('strip',poses(drawings));
  const source=surface.fromPng(fs.readFileSync(out('strip.png')));
  const at=(dir,i)=>cut(source,[128*i,128*dir,128,128]);
  const still=surface.fromPng(fs.readFileSync(archive.file('CHR_XIX_IDLE.png')));
  const rest=i=>cut(still,[128*i,0,128,128]);
  const old=prior?null:read('../history/pre-walk-v05/xix.png');
  const boy=read('../../../../../../requirements/08_characters/sprites/boy.png');
  const yard=reload('../final/SC_SCENE_SAMPLE_ENV');
  const time=Array.from({length:12},(_,i)=> Math.round((i+1)*8.25)*10-Math.round(i*8.25)*10);
  fs.writeFileSync(out('timing.json'),JSON.stringify({
    size:128,anchor:[ax,ay],columns:12,rows:['down','left','right','up'],
    milliseconds:990,framesPerStep:6,heelStrike:{right:0,left:6},gifDurations:time,
  },null,2)+'\n');
  const {place,lineup,projection}=composition(ax,ay);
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
  }
  // Extra standing views only hold the final pose in the interactive study.
  // These and the separate contact masks stay outside the walk master.
  function controls(){
    const pauses=surface(512,128), masks=surface(12*144,5*52);
    const stands=[rest(0),side(3,-1,true),side(3,1,true),back(3,true)];
    stands.forEach((s,d)=>{
      pauses.paste(s,128*d,0);
      masks.paste(projection(s,d===0?-1:-3,d),144*d,4*52);
      for(let i=0;i<12;i++) masks.paste(projection(at(d,i),d,i),144*i,d*52);
    });
    save('stops',pauses);
    save('shadows',masks);
    save('ground',cut(yard,[408,280,448,296]));
  }
  proof();
  controls();
  if(process.argv.includes('--keys')) return;
  require('./walk-view-v01.cjs')(out,prior,review);
  if(process.argv.includes('--html')) return;
  const all=time.map((_,i)=>lineup([0,1,2,3].map(d=>[at(d,i),d]),i,3));
  const compare=time.map((_,i)=>prior?compareFrame(prior,source,i,lineup,review):lineup([[rest(0),-1],[cut(old,[128*i,128,128,128]),-1],[at(0,i),0]],i,4));
  fs.writeFileSync(out('loop.gif'),gif(all,time));
  fs.writeFileSync(out('compare.gif'),gif(compare,time));
  if(drawings.detail) fs.writeFileSync(out('detail.gif'),gif(compare.map(drawings.detail),time.map(ms=>ms*2)));

  const route=promenade(time);
  const steps=route.map(({x,y,dir,frame})=>{
    const floor=cut(yard,[468,302,344,256]);
    const cell=dir===-1?rest(frame):dir===-2?front(frame,true):at(dir,frame);
    place(floor,x-468,y-302,cell,dir,frame);
    return cut(floor,[0,0,344,256],2);
  });
  fs.writeFileSync(out('yard.gif'),gif(steps,route.map(step=>step.ms),[source,still]));
}

// Shared by the GIF and the offline atlas. -1 is idle, -2 transfers weight.
// Turn as the swing foot passes the stance leg, keeping the stride phase.
function promenade(time){
  const route=[];
  let x=560,y=466,i=3;
  const add=(dir,frame,ms)=>route.push({x,y,dir,frame,ms});
  [210,130,130,150,150].forEach((ms,frame)=>add(-1,frame,ms));
  add(-2,3,100);
  for(const [dir,n,dx,dy] of [[0,18,0,2],[2,36,4,0],[3,36,0,-2],[1,36,-4,0],[0,18,0,2]]) {
    for(let k=0;k<n;k++) {
      add(dir,i,time[i]);
      x+=dx; y+=dy; i=(i+1)%12;
    }
  }
  add(0,3,90);
  add(-2,3,120);
  for(const [frame,ms] of [[11,180],[12,240],[13,120],[14,220],[15,260],[18,240],[20,140]])add(-1,frame,ms);
  return route;
}
module.exports=study;
module.exports.composition=composition;
module.exports.promenade=promenade;
if(require.main===module) study('v01');
