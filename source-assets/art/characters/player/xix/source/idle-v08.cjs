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
const out = suffix => path.join(__dirname,'../drafts/CHR_XIX_IDLE_v08_'+suffix);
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
const previous = name=>reload(path.relative(sample.dir,out(name).replace('_v08_','_v07_')));
const last = previous('first');
const sx=63, sy=20; // Preserve the whole helmet and face. Foot contact stays at (64,105).

// Right is the actor's right, on screen left. All lengths are original pixels.
// The shin runs from knee to ankle, with the ridge facing the toe cap.
function greave(r, right) {
  const {at,P,B,T,L,A,D,ink,soot,steel}=r;
  const hip=right?-6:6, knee=right?-7:7, ankle=right?-7:8;
  const ground=right?85:83, ky=right?63:61;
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
    if(!right){
      // The far leg turns a little out. Keep the plate crest over the instep.
      P(ink,-6,-2,-1,-6,5,-4,6,1,3,4,1,6,-5,3);
      P(A[2],-5,-2,0,-5,4,-3,5,1,1,5,-4,2);
      P(A[3],-5,-2,0,-5,1,4,-4,2);
      T(A[4],-4,-2,-1,-4,3,-3); B(A[5],-3,-3,2);
      T(A[4],-1,-2,-1,0,0,2); T(A[1],3,3,4,2);
      // The ridge continues directly under the rim, then tapers to the strap.
      B(A[1],-4,4,2); B(A[1],-4,5,1,2); B(A[2],-3,5,2); B(A[3],-3,6,2);
      T(A[2],1,7,2,10); T(A[3],-2,7,-1,10); T(A[4],-2,6,-2,7,-1,9);
      return;
    }
    P(ink,-6,-3,-1,-6,6,-3,5,3,0,6,-5,3);
    P(A[2],-5,-2,-1,-5,5,-2,4,2,0,5,-4,2);
    P(A[3],-5,-2,-1,-5,0,4,-4,2);
    T(A[4],-4,-2,-1,-4,3,-3); B(A[5],-3,-3,2); B(A[4],-2,-1,1,3);
    T(A[1],3,3,4,1);
  });
  at(ankle,ground,()=>{
    // Draw the instep in perspective. The near boot points slightly to the
    // viewer's left. The other toe turns slightly out from its recessed heel.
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
      '  #333221#   ',
      '  #3443321#  ',
      '  #43333321# ',
      '  #233332221#',
      '  ##12222211#',
      '   #bbbbbbb# '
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
  // The raised fold passes behind the edge of the sheath on the long breath.
  if(wind===8 && hem===-1) B(ink,23,67);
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

const guardX=14, guardY=46;
const swordAxis=y=>guardX+Math.round((y-guardY)*0.30);
function sideSword(r){
  const {L,T,B,ink,A,D,C,G,flax,at}=r;
  // The sword rides just outside the left hip. Positive x is screen right.
  // Keep the axis clear of the middle of the cuirass even at full inhalation.
  const bottom=73, top=38;
  // Short leather sling continues the line of the belt round the hip.
  T(ink,8,45,11,50,16,52);
  T(D[1],8,45,11,49,15,51); B(D[2],9,45,2,3);
  T(D[3],8,44,11,48,14,49);
  B(G[3],9,45); B(D[1],9,47);
  T(D[2],10,47,12,50,14,50); B(D[3],11,49);
  // Lower edge of the belt loop, running behind the turned guard.
  T(ink,8,47,10,51,14,52); T(D[1],8,46,10,50,14,51);
  T(D[2],9,46,10,49,13,51); B(D[3],10,49);
  // Leather scabbard, one lit edge and a narrow contact shadow.
  for(let y=guardY+1;y<=bottom;y++){
    const x=swordAxis(y);
    B(ink,x-2,y,5); B(D[1],x-1,y,3);
    B(D[2],x-1,y,2);
    if(y>57 && y<bottom-2) B(D[3],x-1,y);
  }
  at(swordAxis(bottom),bottom,()=>{
    B(ink,-2,-1,5,3); B(ink,-1,2,3);
    B(A[2],-1,0,3); B(A[1],0,1,2);
    B(A[3],-1,0); B(A[3],0,-1,2); B(A[4],0,0); B(A[2],1,0);
  });
  // Red binding between the small bevelled pommel and the guard.
  for(let y=top;y<guardY;y++) {
    const x=swordAxis(y);
    B(ink,x-2,y,5); B(C[1],x-1,y,3); B(C[3],x-1,y,2);
    if ((guardY-y)%3===0) {B(C[4],x-1,y);B(C[2],x,y);}
  }
  at(swordAxis(top),top,()=>{
    B(ink,-2,-2,5,4); B(ink,-1,-3,3); B(ink,-1,2,3);
    B(G[2],-1,-1,3,2); B(G[2],0,1); B(G[3],0,-2,2);
    B(G[3],-1,-1,2); B(G[4],0,-2); B(G[5],-1,-1);
    B(C[1],1,1); B(C[3],0,2,2); B(C[4],0,2);
  });
  // The near end of the quillon turns towards the viewer. The far end
  // disappears between the body and the left vambrace.
  at(guardX,guardY,()=>{
    L(ink,-2,2,2,-2,3);L(G[2],-2,2,2,-2,2);
    T(G[3],-2,1,0,0,1,-2); B(G[4],-2,1,2);
    B(ink,-4,2,4,2);B(G[3],-3,2,2);B(G[5],-3,2);
    B(D[2],-1,3,3); T(flax[2],-1,4,1,3,2,2);
    T(flax[3],-1,4,1,3); T(D[3],-1,5,2,4); B(D[2],-1,6,3);
  });
}

function render(pose) {
  const cell=surface(128,128);
  const {chest=0,shoulder=0,head=0,elbow=0,wrist=0,wind=4,hem=0,blink=false,relax=0}=pose;
  cell.translate(sx,sy);
  paint(cell,'xix','idle',0,{study(r){
    const {at,scarf,watchBadge,watchHead,watchShoulder,armPlate,C,D,B,P,T,ink}=r;
    mantle(r,wind,hem);
    greave(r,false); greave(r,true);
    cuirass(r,chest);
    // Keep the shoulder span. Bring each wrist one cell in and tuck the
    // sword-side elbow one more cell to soften the bend over the grip.
    const ex=-15, ey=40+elbow, wy=49+wrist;
    const leftElbow=18, leftWrist=19, leftY=39+elbow;
    P(ink,-16,37,-9,38,-9,49,-13,54,-16,50);
    B(ink,-13,53,1,2);
    P(C[0],-13,42,-11,40,-11,48,-13,51);
    armPlate(-11,29+shoulder,ex,ey,false);
    armPlate(ex,ey,ex,wy+1,true);
    watchShoulder(-11,30+shoulder);
    B(ink,-18,33+shoulder);
    at(ex,wy,()=>{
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
    armPlate(11,29+shoulder,leftElbow,leftY,false);
    watchShoulder(11,29+shoulder);
    // An optional cutaway shows how the belt takes the weight, before
    // the left gauntlet covers the throat. Only used for the detail plate.
    sideSword(r);
    if(!pose.hideHand) {
      armPlate(leftElbow,leftY,leftWrist,50,true);
      at(leftWrist-17,1,()=>{
        // Far end of the guard is behind the left arm, fingers over the scabbard.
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
    }
    at(0,chest,()=>{scarf(C);watchBadge(-5,32,3);});
    at(1,head,()=>{cell.scale(-1,1);watchHead(blink);});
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
  const close=cell===first||cell===last;
  const rear=close?3:4;
  layer.O(pools[2],x,y-2,close?18:21,5);
  layer.O(pools[0],x-(close?9:11),y-1,close?8:10,2);
  layer.O(pools[0],x+(close?7:10),y-rear,8,2);
  layer.O(sample.shade[4],x-(close?9:12),y-1,close?5:7,1);
  layer.O(sample.shade[4],x+(close?7:9),y-rear,close?5:6,1);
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
  // Registration check using one locked pose. The central panel removes the
  // forearm for inspection only. Use full silhouettes for all animation frames.
  const layers=paper(1200,500);
  [last,render({hideHand:true}),first].forEach((cel,i)=>{
    layers.B(i===1?'#e5dcca':'#f4ecde',400*i,0,400,500);
    layers.s.paste(cel,i*400,0,10,59,48,40,50);
  });
  save('mount',layers.s);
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
    if(value!==pixel(s,x+2,y-7+dy)) throw Error('Check face '+[i,x,y]);
  }
  for(let y=64;y<=67;y++)for(let x=58;x<=65;x++){
    if(pixel(s,x,y)!==pixel(first,x,y))throw Error('Check belt '+[i,x,y]);
  }
  for(let y=90;y<105;y++)for(let x=43;x<78;x++){
    if(pixel(s,x,y)!==pixel(first,x,y))throw Error('Check foot '+[i,x,y]);
  }
  // Exclude the moving hem immediately outside the fingertips.
  for(let y=68;y<=75;y++)for(let x=77;x<=(y===75?83:84);x++){
    if(pixel(s,x,y)!==pixel(first,x,y))throw Error('Check hold '+[i,x,y]);
  }
  for(let y=78;y<=95;y++){
    const center=sx+swordAxis(y-sy);
    for(let x=center-1;x<=center+1;x++){
      if(pixel(s,x,y)!==pixel(first,x,y))throw Error('Check scabbard '+[i,x,y]);
    }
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
    p.O('#d4c7b4',x,93,19,3);
    p.O('#baaa96',x-9,94,7,1);
    p.O('#baaa96',x+7,92,6,1);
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
// Paired crops use the same frame coordinates as the interactive viewer.
for (const [name,x,y,w,h] of [['arms',37,40,56,44],['head',39,13,50,48],['sword',54,46,48,54]]){
  const pair=paper(w*20,h*10);
  pair.B('#f4ecde',0,0,w*20,h*10);
  [last,first].forEach((s,i)=>pair.s.paste(s,i*w*10,0,10,x,y,w,h));
  save(name,pair.s);
}
fs.writeFileSync(out('compare.gif'),encode(paired,durations));
fs.writeFileSync(out('loop.gif'),encode(frames.map(stage),durations));
require('./view-v08.cjs');
console.log('Loop',loop,'ms,',frames.length,'poses');
