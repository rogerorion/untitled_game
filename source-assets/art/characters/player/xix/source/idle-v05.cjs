'use strict';
// Pose 03 • relaxed stance study, review only. Keep the original renderer and all atlas inputs read-only.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'../../../../../..');
const surface = require(path.join(root,'tools/characters/raster.cjs'));
const sample = require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {pools,castMask} = require('../../../../scenes/common/scene_sample/source/v02/light.cjs');
const {cut,paper,reload,blend} = sample;
const {cell:reference,anchor:[ax,ay],strip:originalStrip} = require('./pre-v14.cjs').original();
const out = suffix => path.join(__dirname,'../drafts/CHR_XIX_IDLE_v05_'+suffix);
const save = (name,canvas) => fs.writeFileSync(out(name+'.png'),canvas.png());
const read = name => fs.readFileSync(path.join(root,'tools/characters',name+'.js'),'utf8');
const sheet = id => reload(path.relative(sample.dir,path.join(root,'requirements/08_characters/sprites',id)));

// Expose the same drawing primitives in memory without running the atlas exporter.
const hook = '  // Layering is deliberate:';
const program = read('figures');
if (program.split(hook).length !== 2) throw Error('Check actor layers before drawing');
const parts = 'at,scarf,watchBadge,watchHead,watchShoulder,armPlate,A,C,D,G,B,P,T,L,O,ink,flax,copper,steel,soot';
const paint = new Function(read('pixels')+'\n'+program.replace(hook,
  '  if (acting.study) return acting.study({'+parts+'});\n'+hook)+'\nreturn paintActor;')();
const previous = name=>reload(path.relative(sample.dir,out(name).replace('_v05_','_v04_')));
const last = previous('first');
const sx=63, sy=20; // Preserve the whole helmet and face. Foot contact stays at (64,105).

// Right is the actor's right, on screen left. All lengths are original pixels.
// The shin runs from knee to ankle, with the ridge facing the toe cap.
function greave(r, right) {
  const {at,P,B,T,L,A,D,ink,soot,steel}=r;
  const hip=right?-6:6, knee=right?-7:7, ankle=right?-7:9;
  const ground=right?85:84, ky=right?63:62;
  const dx=ankle-knee;
  // Outer cloth and a short crease where the hanging thigh plates overlap it.
  L(ink,hip,48,knee,ky,11);
  L(soot[1],hip,49,knee,ky,9);
  L(soot[2],hip-2,51,knee-2,ky-2,4);
  T(steel[2],hip-3,52,knee-3,ky-4);
  T(soot[0],hip+3,53,knee+2,ky-4,knee+4,ky-3);
  at(knee,ky,()=>{
    // Narrow at the ankle, with a narrow band in shadow under the kneecap.
    P(ink,-5,0,5,0,5,6,dx+4,12,dx+4,14,dx-4,14,dx-5,9,-5,6);
    P(A[1],-4,0,4,0,4,6,dx+3,11,dx+3,13,dx-3,13,dx-4,8);
    P(A[2],-4,2,2,4,dx+1,11,dx-2,12,dx-4,8);
    P(A[3],-4,3,0,5,dx-1,12,dx-3,11,dx-4,8);
    T(A[4],-3,4,dx-3,8,dx-2,10);
    T(A[1],dx-3,11,dx-1,12,dx+3,11);
    P(ink,-6,-3,-1,-6,6,-3,5,3,0,6,-5,3);
    P(A[2],-5,-2,-1,-5,5,-2,4,2,0,5,-4,2);
    P(A[3],-5,-2,-1,-5,0,4,-4,2);
    T(A[4],-4,-2,-1,-4,3,-3); B(A[5],-3,-3,2); B(A[4],-2,-1,1,3);
    T(A[1],3,3,4,1);
  });
  at(ankle,ground,()=>{
    // Draw the instep in perspective. The near boot points slightly to the
    // viewer's left. The far toe is almost straight on. Both soles are grounded.
    const rows=right ? [
      '  ########  ',
      '  #ddddcc#  ',
      '  #cccccb#  ',
      '  #ccbbbb#  ',
      '  ########  ',
      '  #333221#  ',
      ' ##3443221# ',
      ' #44333221# ',
      '#233332211# ',
      '#12222111## ',
      ' #bbbbbbb#  '
    ] : [
      '  ########  ',
      '  #ddddcc#  ',
      '  #cccccb#  ',
      '  #ccbbbb#  ',
      '  ########  ',
      '  #333221#  ',
      '  #3443321# ',
      '  #4433332# ',
      '  #23333221#',
      '  ##1222211#',
      '   #bbbbbb# '
    ];
    const colors={'#':ink,b:D[1],c:D[2],d:D[3],1:A[1],2:A[2],3:A[3],4:A[4]};
    rows.forEach((row,y)=>{
      for(let x=0;x<row.length;x++) if(row[x]!==' ') B(colors[row[x]],x-6,y-rows.length);
    });
  });
}

function mantle(r,wind,hem) {
  const {P,B,T,C,ink}=r;
  const edge=24+wind;
  // Leave a fine notch between the right gauntlet and the hip.
  P(ink,-9,26,10,24,17,37,edge-5,50,edge+3,60+hem,edge-2,59+hem,
    edge,67+hem,edge-6,65+hem,edge-5,69+hem,9,66+hem,3,63+hem,-5,62+hem,-10,57,-9,42);
  P(C[0],-8,27,10,26,16,38,edge-6,51,edge,58+hem,edge-4,57+hem,
    edge-2,65+hem,edge-8,63+hem,edge-7,68+hem,10,65+hem,3,62+hem,-5,61+hem,-9,56);
  P(C[1],-7,38,11,32,edge-8,66+hem,9,63,3,58,-5,61);
  P(C[2],9,28,16,39,edge-6,51,edge,58+hem,edge-4,57+hem,
    edge-2,65+hem,edge-8,63+hem,edge-7,68+hem,13,61);
  P(C[3],14,36,17,42,edge-2,56+hem,edge-7,53+hem,edge-5,59+hem,16,54);
  T(C[4],17,44,edge-6,52,edge-4,55+hem);
  T(C[1],14,44,16,55,edge-9,60+hem);
  T(C[3],edge-9,62+hem,edge-8,66+hem,edge-11,64);
  T(ink,edge-2,58+hem,edge+1,59+hem);
  // Close the one-pixel gap against the sheath as the short fold settles.
  if(hem===1 && wind===3) B(ink,edge-1,59+hem);
}

function cuirass(r,chest) {
  const {at,B,P,T,A,D,G,ink,steel,soot,copper}=r;
  // Under the belt the flaps end higher so the thigh reads between bag and knee.
  P(ink,-10,43,10,43,12,52,5,54,4,58,-4,58,-5,54,-12,52);
  for(const side of [-1,1]){
    B(A[1],side*8-3,47,6,5);
    B(A[2],side*8-3,49,6,2);
    B(A[3],side*8-2,49,3);
  }
  B(steel[1],-4,47,8,10); B(steel[2],-4,49,3,6);
  T(soot[4],-4,54,-4,56,3,56,3,54);
  // Cuirass and badge travel as a single plate above the belt.
  P(ink,-10,36,10,36,9,45,-9,45);
  at(0,chest,()=>{
    P(ink,-14,26,-8,21,9,21,14,26,12,34,9,42,8,44,-8,44,-10,40,-12,34);
    P(A[1],-12,27,12,27,10,35,8,43,-8,43,-10,36);
    P(A[2],-11,28,11,28,9,36,5,40,-5,40,-9,36);
    P(A[3],-9,32,-6,29,-2,31,1,31,-1,35,0,38,-5,38,-8,36);
    T(A[4],-8,34,-7,36,-5,38,-2,38); B(A[3],-1,39,5);
    T(ink,-9,38,-5,41,4,41,9,37);
    T(A[2],-8,40,-5,42,3,42,6,40); B(A[3],-8,40,2);
  });
  B(ink,-10,43,21,6); B(D[2],-9,44,19,3); B(D[3],-9,44,16);
  B(ink,-3,43,7,6); B(copper[3],-2,44,5,4); B(copper[4],-2,44,4);
  B(D[0],-1,45,3,2); B(D[1],5,45,4); B(copper[2],7,45);
  B(ink,-11,45,7,8); B(D[2],-10,46,5,6); B(D[3],-10,46,5,3); B(G[4],-8,49);
}

function render(pose) {
  const cell=surface(128,128);
  const {chest=0,shoulder=0,head=0,elbow=0,wrist=0,wind=4,hem=0,blink=false,relax=0}=pose;
  cell.translate(sx,sy);
  paint(cell,'xix','idle',0,{study(r){
    const {at,scarf,watchBadge,watchHead,watchShoulder,armPlate,A,C,D,B,P,T,L,ink,flax}=r;
    mantle(r,wind,hem);
    greave(r,false); greave(r,true);
    cuirass(r,chest);
    // The shoulders move a pixel inwards. The elbows hang closer to the ribs.
    const ex=-16, ey=40+elbow, wy=49+wrist;
    P(ink,-16,37,-9,38,-9,49,-13,54,-16,50);
    B(ink,-13,53,1,2);
    P(C[0],-13,42,-11,40,-11,48,-13,51);
    armPlate(-11,29+shoulder,ex,ey,false);
    armPlate(ex,ey,-16,wy+1,true);
    watchShoulder(-11,30+shoulder);
    at(-16,wy,()=>{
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
    armPlate(11,29+shoulder,18,39+elbow,false);
    armPlate(18,39+elbow,17,50,true);
    watchShoulder(11,29+shoulder);
    // Keep v03's grip and sword together at the raised belt.
    at(-1,1,()=>{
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
    });
    at(0,chest,()=>{scarf(C);watchBadge(-5,32,3);});
    at(-2,head,()=>{cell.scale(-1,1);watchHead(blink);});
  }});
  cell.translate(-sx,-sy);
  return cell;
}

function shadow(layer,cell,x,y) {
  for(let v=0;v<ay;v++) for(let u=0;u<128;u++) {
    if(cell.data[v*cell.stride+4*u+4]) {
      layer.B(pools[3],x+u-ax+Math.round((ay-v)*.76),y+Math.round((ay-v)*.34),2,1);
    }
  }
  const close=cell===first;
  layer.O(pools[2],x,y-2,close?18:21,5);
  layer.O(pools[0],x-(close?9:11),y-1,close?8:10,2);
  layer.O(pools[0],x+(close?7:10),y-(close?2:4),8,2);
  layer.O(sample.shade[4],x-(close?9:12),y-1,close?5:7,1);
  layer.O(sample.shade[4],x+(close?7:9),y-(close?2:4),close?5:6,1);
}
function place(bg,cell,x,y) { bg.paste(cell,x-ax,y-ay); }
const yard=()=>reload('v02/SC_SCENE_SAMPLE_ENV_v02');
const courtX=762,courtY=468;
function review(first){
  const scene=yard(), plain=reload('v02/checks/plain_env');
  const shadows=paper(), boy=cut(sheet('boy'),[0,0,128,128]);
  const group=[reference,last,first,boy], x0=498;
  group.forEach((s,i)=>shadow(shadows,s,x0+i*90,courtY));
  blend(scene,castMask(shadows.s));
  group.forEach((s,i)=>{
    place(scene,s,x0+i*90,courtY);
    place(plain,s,x0+i*90,courtY);
  });
  save('scene',scene);
  save('detail',cut(scene,[x0-46,courtY-94,366,110],4));
  save('plain',cut(plain,[x0-46,courtY-94,366,110],4));
  const solo=yard(),silhouette=paper();
  shadow(silhouette,first,courtX,courtY);blend(solo,castMask(silhouette.s));
  const court=cut(solo,[courtX-80,courtY-101,160,120]);
  save('court',court);
  const board=paper(840,600);
  board.B('#f3ebde',0,0,840,600);
  board.B('#e2d8c8',0,558,840,42);
  [last,first].forEach((s,i)=>board.s.paste(s,420*i,0,6,32,12,70,100));
  save('proof',board.s);
  const gray=paper(1200,500);
  gray.B('#efefef',0,0,1200,500);
  group.forEach((s,i)=>gray.s.paste(s,300*i,38,4,30,13,75,100));
  const {data,stride,width,height}=gray.s;
  for(let y=0;y<height;y++) for(let i=y*stride+1;i<y*stride+width*4;i+=4){
    data[i]=data[i+1]=data[i+2]=Math.round(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2]);
  }
  save('gray',gray.s);
  return court;
}
const first=render({});
save('first',first);
const court=review(first);
if(process.argv.includes('--first')) process.exit(0);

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
    if(value!==pixel(s,x-1,y-7+dy)) throw Error('Check face '+[i,x,y]);
  }
  for(let y=64;y<=67;y++)for(let x=58;x<=65;x++){
    if(pixel(s,x,y)!==pixel(first,x,y))throw Error('Check belt '+[i,x,y]);
  }
  for(let y=90;y<105;y++)for(let x=43;x<78;x++){
    if(pixel(s,x,y)!==pixel(first,x,y))throw Error('Check foot '+[i,x,y]);
  }
  for(let y=68;y<=75;y++)for(let x=74;x<=82;x++){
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
const before=previous('strip');
function compare(index) {
  const p=paper(152,106);
  p.B('#f4ecde',0,0,152,106);
  p.B('#e4d9c8',0,92,152,14);
  for(const x of [35,111]) {
    const close=x===111;
    p.O('#d4c7b4',x+1,93,close?19:23,3);
    p.O('#baaa96',x-(close?9:11),94,close?7:10,1);
    p.O('#baaa96',x+(close?7:9),close?93:91,close?6:8,1);
  }
  p.s.paste(before,35-ax,95-ay,1,128*index,0,128,128);
  place(p.s,frames[index],111,95);
  return cut(p.s,[0,0,152,106],6);
}
const paired = frames.map((_,i)=>compare(i));
save('compare',paired[0]);
const legs=paper(1040,432);
legs.B('#f4ecde',0,0,1040,432);
legs.B('#e4d9c8',0,352,1040,80);
[last,first].forEach((s,i)=>legs.s.paste(s,520*i,0,8,34,60,65,54));
save('legs',legs.s);
fs.writeFileSync(out('compare.gif'),encode(paired,durations));
fs.writeFileSync(out('loop.gif'),encode(frames.map(stage),durations));
require('./view-v05.cjs');
console.log('Loop',loop,'ms,',frames.length,'poses');
