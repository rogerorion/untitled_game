'use strict';
// Pose 03, review only. Keep the original renderer and all atlas inputs read-only.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'../../../../../..');
const surface = require(path.join(root,'tools/characters/raster.cjs'));
const sample = require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {pools,castMask} = require('../../../../scenes/common/scene_sample/source/v02/light.cjs');
const {cut,paper,reload,blend} = sample;
const {cell:reference,anchor:[ax,ay],strip:originalStrip} = require('./pre-v14.cjs').original();
const out = suffix => path.join(__dirname,'../drafts/CHR_XIX_IDLE_v03_'+suffix);
const save = (name,canvas) => fs.writeFileSync(out(name+'.png'),canvas.png());
const read = name => fs.readFileSync(path.join(root,'tools/characters',name+'.js'),'utf8');
const sheet = id => reload(path.relative(sample.dir,path.join(root,'requirements/08_characters/sprites',id)));

// Expose the same drawing primitives in memory without running the atlas exporter.
const hook = '  // Layering is deliberate:';
const program = read('figures');
if (program.split(hook).length !== 2) throw Error('Check actor layers before drawing');
const parts = 'at,leg,torso,scarf,watchCape,watchBadge,watchHead,watchShoulder,armPlate,A,C,D,G,B,P,T,L,O,ink,flax,copper,steel';
const paint = new Function(read('pixels')+'\n'+program.replace(hook,
  '  if (acting.study) return acting.study({'+parts+'});\n'+hook)+'\nreturn paintActor;')();
const sx=63, sy=27;
function render(pose) {
  const cell = surface(128,128);
  const {chest=0, shoulder=0, head=0, elbow=0, wrist=0, wind=4, hem=0, blink=false, relax=0} = pose;
  cell.translate(ax,sy);
  paint(cell, 'xix', 'idle', 0, {lean:sx-ax, study(r) {
    const {at,leg,torso,scarf,watchCape,watchBadge,watchHead,watchShoulder,armPlate,
      A,C,D,B,P,T,L,ink,flax,copper} = r;
    at(-1,hem,()=>{
      watchCape(wind);
      // Close the inside corners of the two torn points as the cloth unfolds.
      const edge=26+wind;
      B(ink,edge-2,58); B(ink,edge-1,58);
      B(ink,edge+2,59);
      if(wind===7) B(ink,edge-1,66);
      if(wind>=6 && wind<=7 && hem===-1) B(ink,31,66);
    });
    B(ink,14,67);
    leg(-1); leg(1);
    at(-1,0,()=>{
      // The belt carries the sword. Only the breastplate slides behind the belt.
      torso();
      if (chest) {
        const layer = surface(128,128);
        const dest = cell.data;
        // The area above the top belt rim contains the bare cuirass at this stage.
        dest.copy(layer.data);
        for(let y=sy+23;y<sy+42;y++){
          const from=(y-chest)*cell.stride+1+4*(sx-12);
          const row=y*cell.stride+1+4*(sx-12);
          layer.data.copy(dest,row,from,from+4*24);
        }
        if(chest<0) B(A[1],-8,41,16);
      }
      // Right arm (viewer left). The steel cuff leads a loosely curved hand.
      const ex=-17, ey=40+elbow, wy=48+wrist;
      P(ink,-18,39,-11,37,-11,51,-15,54);
      P(C[0],-15,39,-12,40,-12,49,-15,51);
      armPlate(-12,29+shoulder,ex,ey,false);
      armPlate(ex,ey,-17,wy+1,true);
      watchShoulder(-12,30+shoulder);
      at(-17,wy,()=>{
        P(ink,-4,-1,3,-1,4,3,3,6,2,8,0,9+relax,-3,7+relax,-4,4);
        B(D[1],-3,0,6,5);
        B(D[3],-3,0,5); B(D[4],-2,0,2);
        B(D[2],-3,2,5,3); B(D[3],-3,2,4,2);
        B(D[4],-2,2,2);
        // Thumb and the two visible knuckles have different lengths.
        T(D[3],1,2,2,3,2,5); B(D[4],2,3); B(D[0],1,4,1,2);
        T(D[2],-3,4,-2,6,0,7+relax,1,7);
        T(D[3],-2,4,-2,5,-1,6,-1,6+relax);
        B(D[1],-1,4,1,3); B(D[3],0,4,1,3+relax);
        B(D[2],1,6,1,1+relax);
        B(ink,1,8);
      });
      // Left arm bends towards the top of the scabbard. Draw it behind the guard.
      armPlate(12,29+shoulder,20,39+elbow,false);
      armPlate(20,39+elbow,18,49,true);
      watchShoulder(12,29+shoulder);
      // Original dark leather, cold steel chape and the pale binding at the throat.
      L(ink,12,45,29,69,6);L(D[1],12,45,29,69,4);
      L(D[2],13,46,29,68,2); L(D[3],13,45,30,68);
      T(D[0],20,60,24,66,26,69);
      L(ink,27,71,32,68,3);L(A[2],27,71,32,68,2);
      L(A[3],27,70,31,68,2);L(A[4],27,69,29,68);
      // Tilt the grip with the sheath so that its pommel stays clear of the breast badge.
      L(ink,5,35,12,45,5);L(D[1],5,35,12,45,3);
      L(D[3],5,35,12,45,2);T(C[2],6,39,8,38);T(C[2],8,42,10,41);
      L(ink,3,36,6,34,3);L(A[3],3,36,6,34,2);L(A[4],3,35,5,34);
      L(ink,6,49,18,41,4);L(A[2],6,49,18,41,2);
      L(A[3],6,48,18,40);L(A[4],7,47,10,45);
      L(A[4],15,42,17,41);B(ink,18,39,2,4);B(A[4],17,40,2);
      T(flax[2],14,45,14,47,16,50); T(flax[4],15,45,16,47,15,51);
      T(flax[3],13,47,12,49,12,51,11,52);
      // Glove behind the knuckles, brown leather edge resting on brown leather.
      // Wrist, fingertips and the two metal fittings never travel with the chest.
      P(ink,16,46,21,47,22,51,20,54,16,57,12,56,11,53,13,49);
      P(D[1],16,47,20,48,21,51,19,54,16,56,12,54,14,50);
      T(D[3],16,47,20,48); B(D[4],17,47,2);
      P(D[3],16,49,19,49,20,51,16,54,12,53,14,51);
      T(D[4],13,52,16,49,18,49);B(D[3],12,53);
      T(D[1],13,54,17,50);T(D[3],14,54,18,50);
      T(D[4],15,53,17,51);
      T(D[1],15,55,19,51);T(D[3],16,55,19,52);B(D[2],18,54);
      at(0,chest,()=>{scarf(C);watchBadge(-5,32,3);});
      at(-2,head,()=>{cell.scale(-1,1);watchHead(blink);});
    });
  }});
  cell.translate(-ax,-sy);
  return cell;
}

function shadow(layer,cell,x,y) {
  for(let v=0;v<ay;v++) for(let u=0;u<128;u++) {
    if(cell.data[v*cell.stride+4*u+4]) {
      layer.B(pools[3],x+u-ax+Math.round((ay-v)*.76),y+Math.round((ay-v)*.34),2,1);
    }
  }
  layer.O(pools[2],x,y-2,21,5);
  layer.O(pools[0],x-11,y-1,10,2);
  layer.O(pools[0],x+10,y-4,8,2);
  layer.O(sample.shade[4],x-12,y-1,7,1);
  layer.O(sample.shade[4],x+9,y-4,6,1);
}
function place(bg,cell,x,y) { bg.paste(cell,x-ax,y-ay); }
const yard=()=>reload('v02/SC_SCENE_SAMPLE_ENV_v02');
const courtX=762,courtY=468;
function review(first){
  const scene=yard(), plain=reload('v02/checks/plain_env');
  const shadows=paper(), boy=cut(sheet('boy'),[0,0,128,128]);
  const group=[reference,first,boy], x0=588;
  group.forEach((s,i)=>shadow(shadows,s,x0+i*90,courtY));
  blend(scene,castMask(shadows.s));
  group.forEach((s,i)=>{
    place(scene,s,x0+i*90,courtY);
    place(plain,s,x0+i*90,courtY);
  });
  save('scene',scene);
  save('detail',cut(scene,[x0-46,courtY-94,276,110],4));
  save('plain',cut(plain,[x0-46,courtY-94,276,110],4));
  const solo=yard(),silhouette=paper();
  shadow(silhouette,first,courtX,courtY);blend(solo,castMask(silhouette.s));
  const court=cut(solo,[courtX-80,courtY-101,160,120]);
  save('court',court);
  const board=paper(1368,640);
  board.B('#efe5d4',0,0,1368,640);
  board.B('#d5c9b6',0,552,1368,88);
  group.forEach((s,i)=>board.s.paste(s,456*i,8,6,28,14,76,98));
  save('proof',board.s);
  const {data,stride,width,height}=board.s;
  for(let y=0;y<height;y++) for(let i=y*stride+1;i<y*stride+width*4;i+=4){
    data[i]=data[i+1]=data[i+2]=Math.round(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2]);
  }
  save('gray',board.s);
  return court;
}
const first=render({});
save('first',first);
const court=review(first);

// Keys in milliseconds. The chest initiates a breath. The lead arm settles
// after the shoulder, and the left palm rests independently on the sheath.
//     time chest pauldron head elbow wrist cloth hem blink fingers
const keys = [
  [   0, 0, 0, 0, 0, 0,4, 0],
  [ 210,-1, 0, 0, 0, 0,4, 0],
  [ 340,-1,-1, 0, 0, 0,5, 0],
  [ 470,-1,-1,-1, 0, 0,6, 0],
  [ 620,-1,-1,-1,-1, 0,7, 0],
  [ 770,-1,-1,-1,-1,-1,8,-1],
  [ 940,-1,-1,-1,-1,-1,9,-1],
  [1270,-1,-1,-1,-1,-1,8,-1],
  [1450, 0,-1,-1,-1,-1,7,-1],
  [1580, 0, 0,-1,-1,-1,6, 0],
  [1740, 0, 0, 0,-1,-1,5, 0],
  [1890, 0, 0, 0, 0,-1,4, 0],
  [2070, 0, 0, 0, 0, 0,3, 0],
  [2310, 1, 0, 0, 0, 0,3, 0,1],
  [2430, 1, 1, 0, 0, 0,3, 0],
  [2650, 1, 1, 0, 0, 0,4, 1],
  [2910, 1, 1, 0, 0, 0,5, 1],
  [3150, 0, 1, 0, 0, 0,6, 0],
  [3300, 0, 0, 0, 0, 0,6, 0],
  [3540, 0, 0, 0, 0, 0,5, 0],
  [3750,-1, 0, 0, 0, 0,4, 0],
  [3890,-1,-1, 0, 0, 0,3, 0],
  [4010,-1,-1,-1, 0, 0,3, 0],
  [4170,-1,-1,-1,-1, 0,3, 0],
  [4340,-1,-1,-1,-1,-1,4, 0],
  [4560,-1,-1,-1,-1,-1,5, 0],
  [4780,-1,-1,-1,-1,-1,6,-1],
  [4980, 0,-1,-1,-1,-1,7,-1],
  [5110, 0, 0,-1,-1,-1,7,-1],
  [5230, 0, 0, 0,-1,-1,7, 0],
  [5400, 0, 0, 0, 0,-1,6, 0],
  [5540, 0, 0, 0, 0, 0,6, 0],
  [5700, 0, 0, 0, 0, 0,5, 0,0,1],
  [5910, 1, 0, 0, 0, 0,4, 0,0,1],
  [6080, 1, 1, 0, 0, 0,3, 1,0,1],
  [6390, 1, 1, 0, 0, 0,3, 1],
  [6640, 1, 1, 0, 0, 0,3, 0],
  [6850, 0, 1, 0, 0, 0,4, 0],
];
const loop=7000;
const durations=keys.map(([t],i)=>(keys[i+1]?.[0] ?? loop)-t);
const frames=keys.map(([,chest,shoulder,head,elbow,wrist,wind,hem,blink,relax])=>
  render({chest,shoulder,head,elbow,wrist,wind,hem,blink,relax}));
const strip=surface(frames.length*128,128);
// Compare the opaque pixels of the original helmet and face only. The collar
// behind the chin has a separate rhythm. Frame 10 is the original closed eye.
const headMask=surface(128,128);
headMask.translate(62,27);
paint(headMask,'xix','idle',0,{study({watchHead}){
  headMask.scale(-1,1);
  watchHead(false);
}});
function validateFrame(s,i) {
  const closed=keys[i][8],dy=keys[i][3];
  const pixel=(canvas,x,y)=>canvas.data.readUInt32BE(y*canvas.stride+1+4*x);
  for(let y=25;y<52;y++)for(let x=48;x<76;x++){
    if(!pixel(headMask,x,y)) continue;
    const value=pixel(originalStrip,x+(closed?9*128:0),y+(closed?1:0));
    if(value!==pixel(s,x-1,y+dy)) throw Error('Check face '+[i,x,y]);
  }
  for(let y=94;y<105;y++)for(let x=43;x<78;x++){
    if(pixel(s,x,y)!==pixel(reference,x,y))throw Error('Check foot '+[i,x,y]);
  }
  for(let y=74;y<=81;y++)for(let x=75;x<=83;x++){
    if(pixel(s,x,y)!==pixel(first,x,y))throw Error('Check hold '+[i,x,y]);
  }
}
const poses=paper(8*168,Math.ceil(frames.length/8)*204);
const shade=['#f4ebdc','#ded6ca'];
poses.B(shade[1],0,0,poses.s.width,poses.s.height);
frames.forEach((s,i)=>{
  validateFrame(s,i);
  strip.paste(s,i*128,0);
  const x=i%8*168, y=Math.floor(i/8)*204;
  poses.B(shade[i%2],x,y,168,204);
  poses.s.paste(s,x,y,2,24,12,84,102);
});
save('strip',strip);
save('keys',poses.s);
const meta={size:128,anchor:[ax,ay],milliseconds:loop,durations};
fs.writeFileSync(out('timing.json'),JSON.stringify(meta,null,2)+'\n');
const encode=require('./gif-v03.cjs');
function stage(frame) {
  const s=cut(court,[0,0,160,120]);
  place(s,frame,80,101);
  return cut(s,[0,0,160,120],5);
}
function neutral(frame) {
  const p=paper(88,104);
  p.B('#f2e9da',0,0,88,104);
  p.B('#ded3c1',0,88,88,16);
  p.O('#ccbeaa',43,91,24,4);p.O('#a19282',30,92,9,1);p.O('#a19282',52,89,8,1);
  place(p.s,frame,42,93);
  return cut(p.s,[0,0,88,104],5);
}
fs.writeFileSync(out('loop.gif'),encode(frames.map(stage),durations));
fs.writeFileSync(out('plain.gif'),encode(frames.map(neutral),durations));
require('./view-v03.cjs');
console.log('Loop',loop,'ms,',frames.length,'poses');
