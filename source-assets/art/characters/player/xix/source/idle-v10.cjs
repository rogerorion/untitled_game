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
const out = suffix => path.join(__dirname,'../drafts/CHR_XIX_IDLE_v10_'+suffix);
const save = (name,canvas) => fs.writeFileSync(out(name+'.png'),canvas.png());
const read = name => fs.readFileSync(path.join(root,'tools/characters',name+'.js'),'utf8');
const sheet = id => reload(path.relative(sample.dir,path.join(root,'requirements/08_characters/sprites',id)));

// Expose the same drawing primitives in memory without running the atlas exporter.
const hook = '  // Layering is deliberate:';
const program = read('figures');
if (program.split(hook).length !== 2) throw Error('Check actor layers before drawing');
const parts = 'at,scarf,watchBadge,watchHead,watchShoulder,armPlate,A,C,D,F,bone,G,B,P,T,L,ink,flax,copper,steel,soot';
const paint = new Function(read('pixels')+'\n'+program.replace(hook,
  '  if (acting.study) return acting.study({'+parts+'});\n'+hook)+'\nreturn paintActor;')();
const previous = name=>reload(path.relative(sample.dir,out(name).replace('_v10_','_v09_')));
const last = previous('first');
const sx=63, sy=20; // Align the gaze over the buckle. Foot contact stays at (64,105).

// Right is the actor's right, on screen left. All lengths are original pixels.
// The shin runs from knee to ankle, with the ridge facing the toe cap.
function greave(r, right, extra) {
  const {at,P,B,T,L,A,D,ink,soot,steel}=r;
  const hip=right?-6:6, knee=right?-7:7, ankle=right?-7:8;
  // The taller figure gains one row above and one below each knee.
  const ground=(right?85:83)+2*extra, ky=(right?63:61)+extra;
  const dx=ankle-knee;
  // Outer cloth and a short crease where the hanging thigh plates overlap it.
  L(ink,hip,48,knee,ky,11);
  L(soot[1],hip,49,knee,ky,9);
  L(soot[2],hip-2,51,knee-2,ky-2,4);
  T(steel[2],hip-3,52,knee-3,ky-4);
  T(soot[0],hip+3,53,knee+2,ky-4,knee+4,ky-3);
  at(knee,ky,()=>{
    // Narrow at the ankle, with a narrow band in shadow under the kneecap.
    P(ink,-5,0,5,0,5,6,dx+4,12+extra,dx+4,14+extra,dx-4,14+extra,dx-5,9+extra,-5,6);
    P(A[1],-4,0,4,0,4,6,dx+3,11+extra,dx+3,13+extra,dx-3,13+extra,dx-4,8+extra);
    P(A[2],-4,2,2,4,dx+1,11+extra,dx-2,12+extra,dx-4,8+extra);
    P(A[3],-4,3,0,5,dx-1,12+extra,dx-3,11+extra,dx-4,8+extra);
    T(A[4],-3,4,dx-3,8+extra,dx-2,10+extra);
    T(A[1],dx-3,11+extra,dx-1,12+extra,dx+3,11+extra);
    // Each row follows one plane of the knee plate. A short abrasion
    // crosses the near ridge, the recessed knee takes only bounced light.
    const cap=right?[
      '    ####    ',
      '  ##3432##  ',
      ' #34544333# ',
      '#3433332222#',
      '#3334222221#',
      '#2333422221#',
      '#2333422111#',
      ' #333321211#',
      ' #23332111# ',
      '  #232211#  ',
      '   #3211#   ',
      '    ####    ',
    ]:[
      '    ####    ',
      '  ##3322##  ',
      ' #34443332# ',
      '#3433222222#',
      '#3334222221#',
      '#2334322221#',
      '#2333322211#',
      ' #233322111#',
      '  #2322211# ',
      '   #22211#  ',
      '    #211#   ',
      '     ###    ',
    ];
    cap.forEach((row,y)=>{
      for(let x=0;x<row.length;x++) if(row[x]!==' ') {
        B(row[x]==='#'?ink:A[row[x]],x-6,y-6);
      }
    });
    // The upper flange shadows the shin. The far shin recedes into the cape.
    B(A[1],-4,4,2); B(A[2],-4,5,1,2);
    if (right) {
      B(A[3],-3,5); B(A[2],-3,6,2); B(A[4],-3,7,1,2);
      B(A[1],1,6,2); B(A[2],1,7);
    } else {
      B(A[2],-3,5,2); B(A[3],-3,6,2); B(A[2],-3,7);
      T(A[2],1,7,2,10); T(A[3],-2,7,-1,10); B(A[2],-3,8); B(A[4],-2,7);
    }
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

function mantle(r,wind,hem,shoulder) {
  const {P,B,T,C,ink}=r;
  // Pinned at the shoulders. Only the lowest fold travels the full distance.
  const lean=Math.round(wind/3), mid=Math.round(wind/2);
  const edge=29+wind, tip=68+hem, near=-19+Math.max(0,lean), y=shoulder;
  // Keep a short, uneven peep of the nearer panel under the wrist.
  // The gap below the central arch separates the knees.
  P(ink,-10,23+y,11,22+y,19,29+y,24,36,26+lean,47,edge,tip-9,
    edge+1,tip-4,edge-3,tip-5,edge-1,tip,edge-5,tip-1,
    edge-7,tip+2,14,69,4,63,0,61,-7,64,-14,67,near+2,67,near+3,63,near-3,65,
    -21,56,-20,41,-18,34,-16,29+y);
  P(C[0],-9,24+y,11,23+y,18,30+y,23,37,25+lean,47,edge-1,tip-9,
    edge,tip-5,edge-4,tip-7,edge-2,tip-1,edge-6,tip-3,
    edge-8,tip+1,14,68,5,63,0,60,-7,63,-14,66,near+3,66,near+4,62,near-2,64,
    -20,56,-19,41,-17,34,-15,30+y);
  P(C[1],-16,35,-19,43,-20,55,near-2,64,near+4,62,near+3,66,-9,63,-8,56);
  P(C[2],-18,42,-20,51,near,55,near,63,near+3,62,near+5,56);
  T(C[3],near+1,62,near+2,60,near+2,59);
  T(C[2],near+4,64,near+5,61);
  B(C[1],near+3,65);
  T(ink,-21,56,near-3,63,near-3,64);
  B(ink,near+2,63,1,2);
  // Draw the trailing return in the shade of the scabbard. Leave the dark
  // leather edging visible between the glove and the brighter red fold.
  P(C[1],10,27+y,18,30+y,23,37,25+lean,47,edge-1,tip-9,
    edge,tip-5,edge-4,tip-7,edge-2,tip-1,edge-6,tip-3,
    edge-8,tip+1,14,68,11,57);
  P(C[2],12,26+y,18,30+y,23,37,25+lean,47,edge-1,tip-9,
    edge,tip-5,edge-4,tip-7,edge-2,tip-1,edge-6,tip-3,
    edge-7,tip-6,21+mid,52);
  P(C[3],18,32+y,21,36+y,24+lean,42,25+mid,51,
    edge,tip-5,edge-4,tip-9,22+lean,46);
  B(C[2],edge-1,tip-5); B(C[2],edge-3,tip-2);
  T(C[1],22+mid,54,edge-5,tip-7,edge-3,tip-3);
  T(C[2],23,41,24+lean,48,edge-3,tip-9);
  P(C[2],12,52,16,50,16+mid,60,18+mid,68,14,67,12,63);
  T(C[1],15,54,15+mid,61,17+mid,64);
  T(C[0],11,55,13,60,14,66);
  // Hold the worn, uneven edge together as the hem passes behind the sword.
  T(C[3],edge-6,tip-9,edge-5,tip-6);
  const tear=['231223#','231122#','1231#2#','1232###','1123##','#1221#',' ###21#','    ###'];
  tear.forEach((row,i)=>{
    for(let j=0;j<row.length;j++) if(row[j]!==' '){
      const c=row[j];
      B(c==='#'?ink:C[c],edge-6+j,tip-7+i);
    }
  });
  if (lean) B(ink,26,44);
}

function cuirass(r,chest,lift) {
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
  at(0,chest-lift,()=>{
    const w=lift?1:0;
    P(ink,-14-w,26,-8,21,9,21,14+w,26,12+w,34,9,42+lift,8,44+lift,-8,44+lift,-10,40+lift,-12-w,34);
    P(A[1],-12-w,27,12+w,27,10+w,35,8,43+lift,-8,43+lift,-10-w,36);
    P(A[2],-11-w,28,11+w,28,9+w,36,5,40+w,-5,40+w,-9-w,36);
    P(A[3],-9,32,-6,29,-2,31,1,31,-1,35,0,38,-5,38,-8,36);
    T(A[4],-8,34,-7,36,-5,38,-2,38); B(A[3],-1,39,5);
    T(ink,-9-w,38,-5,41+w,4,41+w,9+w,37);
    if(lift){
      T(A[2],-9,40,-5,43,2,43,8,40);
      T(A[3],-8,41,-5,43,-3,43);
      T(A[0],-8,43,-5,45,4,45,7,43);
      T(A[3],-5,39,-2,40,0,40);
      B(A[2],1,40,2);
      B(A[1],-8,38,2);
    } else {T(A[2],-8,40,-5,42,3,42,6,40); B(A[3],-8,40,2);}
    T(A[1],4,37,5,36); T(A[3],4,38,5,37);
    B(A[3],-4,42+w,2); B(A[1],-5,42+w);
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

// The loose hand is seen from its outer edge. The thumb tucks toward
// the thigh. Different ends on the three fingers keep them slightly curled.
function looseGlove(r,relax) {
  const {B,D,ink}=r;
  const cuff=[
    ' ######## ',
    ' #344332# ',
    ' #111122# ',
    ' #344332# ',
    ' #333233# ',
  ];
  const fingers=[
    [' #343123# ',' #23231#  ','  #3132#  ','   #232#  ','    ###   '],
    [' #343123# ',' #23231#  ','  #3132#  ','  #2312#  ','   ####   '],
    [' #343123# ',' #23231#  ',' #23132#  ','  #2312#  ','   #22#   ','    ##    ']
  ];
  [...cuff,...fingers[relax]].forEach((row,y)=>{
    for (let x=0;x<row.length;x++) if(row[x]!==' ') {
      B(row[x]==='#'?ink:D[row[x]],x-5,y-1);
    }
  });
}

// Same eye distance, jaw, stubble and blink as the approved face.
// The cheek hinges move toward the temples. The raised visor still has
// five vents, and a short crest over its upper edge.
function fittedHead(r,blink){
  const {A,B,D,F,soot,bone,ink}=r;
  const ramp={'#':ink, ...A, a:F[0],b:F[1],c:F[2],d:F[3],e:F[4],f:F[5],
    p:D[1],q:D[2],s:soot[2],t:soot[3],h:bone[4]};
  const rows=[
    '        ##',
    '       #22###',
    '      ##234432#',
    '    ##22###34432#',
    '   #22##3444###43#',
    '  #234402203402#432#',
    ' #34022022022044024##',
    '#2320222222222220232##',
    '#22333333334444442244##',
    '#33pqqeeeeeeqqeqq33243#',
    ' #2pppppeeeeppppd#333##',
    ' #2pddddeeeeddddd#233#',
    ' #2p####eeee####d#332#',
    ' #2ph##hcefeh##hc#342#',
    ' #2acccdcdfeecccc#222#',
    ' #2aceedcdfdeeecc#221#',
    ' ##acdddbbbddddcs#21#',
    '  #abbdbaaaaaddsba##',
    '   #sbbbcdddcttsa#',
    '    #sttccccctta#',
    '     #ssqqssssa#',
    '      #########',
  ];
  if (blink) {
    rows[rows.length-9]=' #2pcdddcefeeeecc#342#';
    rows[rows.length-8]=' #2acdddcdfeeddcc#222#';
  }
  rows.forEach((row,i)=>{
    for(let j=0;j<row.length;j++) if(row[j]!==' ') {
      B(ramp[row[j]],j-10,24-rows.length+i);
    }
  });
}

function render(pose) {
  const cell=surface(128,128);
  const {chest=0,shoulder=0,head=0,elbow=0,wrist=0,wind=0,hem=0,blink=false,relax=0}=pose;
  // Switch the helmet and torso independently for the four study cells.
  const {fitted=true, extra=0, lift=3+extra}=pose;
  const span=lift?1:0;
  const baseY=sy-2*extra;
  cell.translate(sx,baseY);
  paint(cell,'xix','idle',0,{study(r){
    const {at,A,scarf,watchBadge,watchHead,watchShoulder,armPlate,C,D,B,P,T,ink}=r;
    mantle(r,wind,hem,shoulder-lift+span);
    greave(r,false,extra); greave(r,true,extra);
    cuirass(r,chest,lift);
    // Keep the relaxed drop and both wrists. Only the pauldrons move
    // outward, with the elbows part way up to accommodate the longer torso.
    const ex=-15, ey=41+elbow-span, wy=50+wrist;
    const leftElbow=18, leftWrist=19, leftY=39+elbow-span;
    P(ink,-16,37,-9,38,-9,49,-13,54,-16,50);
    B(ink,-13,53,1,2);
    P(C[0],-13,42,-11,40,-11,48,-13,51);
    armPlate(-11-span,30+shoulder-lift+span,ex,ey,false);
    armPlate(ex,ey,ex,wy+1,true);
    if(extra && elbow<0) B(ink,-18,35);
    at(-span,-lift+span,()=>{
      watchShoulder(-11,31+shoulder);
      B(ink,-18,34+shoulder);
      // The short scuff moves with the edge of the shoulder plate.
      B(A[2],-14,34+shoulder); B(A[3],-13,33+shoulder);
      B(A[3],-11,31+shoulder); B(A[4],-12,31+shoulder);
    });
    at(ex,wy,()=>looseGlove(r,relax));
    armPlate(11+span,29+shoulder-lift+span,leftElbow,leftY,false);
    watchShoulder(11+span,29+shoulder-lift+span);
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
    at(0,chest-lift,()=>{
      if(fitted){
        P(ink,-9,18,9,18,11,22,-10,23);
        B(C[1],-8,20,16,3);
      }
      scarf(C);watchBadge(-5,32,3);
      if(fitted && chest<=shoulder) B(ink,12,24);
    });
    if(fitted) at(0,head-lift,()=>fittedHead(r,blink));
    else at(1,head-lift,()=>{cell.scale(-1,1);watchHead(blink);});
  }});
  cell.translate(-sx,-baseY);
  return cell;
}

function shadow(layer,cell,x,y) {
  for(let v=0;v<ay;v++) for(let u=0;u<128;u++) {
    if(cell.data[v*cell.stride+4*u+4]) {
      layer.B(pools[3],x+u-ax+Math.round((ay-v)*.76),y+Math.round((ay-v)*.34),2,1);
    }
  }
  const close=cell===first||cell===last||cell===tall;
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
  const group=[reference,last,first,tall,boy], x0=487;
  group.forEach((s,i)=>shadow(shadows,s,x0+i*75,courtY));
  blend(scene,castMask(shadows.s));
  group.forEach((s,i)=>{
    place(scene,s,x0+i*75,courtY);
    place(plain,s,x0+i*75,courtY);
  });
  save('scene',scene);
  save('detail',cut(scene,[x0-38,courtY-97,375,113],4));
  save('plain',cut(plain,[x0-38,courtY-97,375,113],4));
  function makeCourt(actor,prefix) {
    const solo=yard(),silhouette=paper();
    shadow(silhouette,actor,courtX,courtY);blend(solo,castMask(silhouette.s));
    const bg=cut(solo,[courtX-80,courtY-101,160,120]);
    save(prefix+'court',bg);
    return bg;
  }
  const courts=[makeCourt(first,''),makeCourt(tall,'tall_')];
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
  const gray=paper(1500,500);
  gray.B('#efefef',0,0,1500,500);
  group.forEach((s,i)=>gray.s.paste(s,300*i,38,4,30,13,75,100));
  const {data,stride,width,height}=gray.s;
  for(let y=0;y<height;y++) for(let i=y*stride+1;i<y*stride+width*4;i+=4){
    data[i]=data[i+1]=data[i+2]=Math.round(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2]);
  }
  save('gray',gray.s);
  return courts;
}
const first=render({}), tall=render({extra:1});
save('first',first); save('tall_first',tall);
const [court,tallCourt]=review(first);
// A-D isolate the two changes at the same scale. E adds a little height.
// All feet share the baseline and all panels use the same projected shadow.
function lineup(cells) {
  const width=cells.length*72;
  const board=paper(width,108);
  board.B('#f4ecde',0,0,width,108);
  board.B('#e4d9c8',0,94,width,14);
  cells.forEach((cel,i)=>{
    const x=33+72*i;
    board.O('#d4c7b4',x,95,19,3);
    board.O('#baaa96',x-9,96,7,1);
    board.O('#baaa96',x+7,94,6,1);
    place(board.s,cel,x,97);
  });
  return board.s;
}
const study=lineup([last,render({lift:0}),render({fitted:false}),first,tall]);
save('study',study);
save('proportions',cut(study,[0,0,360,108],4));
if(process.argv.includes('--first')) process.exit(0);

// Frame times match v09 for direct playback. First breath travels through
// the chest, shoulders, head, elbow and wrist. The shorter breath stays in
// the chest and shoulders. The wave in the hem crests during the pause.
//     time chest pauldron head elbow wrist cloth hem blink fingers
const keys = [
  [   0, 0, 0, 0, 0, 0, 0, 0],
  [ 210,-1, 0, 0, 0, 0, 0, 0],
  [ 340,-1,-1, 0, 0, 0,-1, 0],
  [ 470,-1,-1,-1, 0, 0,-1, 0],
  [ 620,-1,-1,-1,-1, 0,-1, 1],
  [ 770,-1,-1,-1,-1,-1,-1, 1],
  [ 940,-1,-1,-1,-1,-1, 0, 1],
  [1270, 0,-1,-1,-1,-1, 0, 0],
  [1450, 0, 0,-1,-1,-1, 1, 0],
  [1580, 0, 0, 0,-1,-1, 1, 0],
  [1740, 0, 0, 0, 0,-1, 1, 0],
  [1890, 0, 0, 0, 0, 0, 0, 0],
  [2070, 0, 0, 0, 0, 0,-1, 0],
  [2310, 1, 0, 0, 0, 0,-1, 0,1],
  [2430, 1, 1, 0, 0, 0, 0, 0],
  [2650, 1, 1, 0, 0, 0, 1, 0],
  [2910, 1, 1, 0, 0, 0, 2, 0],
  [3150, 1, 1, 0, 0, 0, 3,-1],
  [3300, 1, 1, 0, 0, 0, 3,-1],
  [3540, 0, 1, 0, 0, 0, 2,-1],
  [3750, 0, 0, 0, 0, 0, 1, 0],
  [3890,-1, 0, 0, 0, 0, 0, 0],
  [4010,-1, 0, 0, 0, 0, 0, 0],
  [4170,-1,-1, 0, 0, 0,-1, 1],
  [4340,-1,-1, 0,-1, 0,-1, 1],
  [4560,-1,-1, 0,-1, 0, 0, 1],
  [4780,-1,-1, 0,-1, 0, 0, 0],
  [4980, 0,-1, 0,-1, 0, 1, 0],
  [5110, 0, 0, 0,-1, 0, 1, 0],
  [5230, 0, 0, 0, 0, 0, 2, 0],
  [5400, 0, 0, 0, 0, 0, 2,-1],
  [5540, 0, 0, 0, 0, 0, 2,-1],
  [5700, 0, 0, 0, 0, 0, 1,-1,0,1],
  [5910, 0, 0, 0, 0, 0, 1, 0,0,2],
  [6080, 0, 0, 0, 0, 0, 0, 0,0,2],
  [6390, 0, 0, 0, 0, 0,-1, 1,0,1],
  [6640, 0, 0, 0, 0, 0,-1, 1],
  [6850, 0, 0, 0, 0, 0, 0, 0],
];
const loop=7000;
const durations=keys.map(([t],i)=>(keys[i+1]?.[0] ?? loop)-t);
// Each strip keeps the exact seven-second timing of the v09 study.
const meta={size:128,anchor:[ax,ay],milliseconds:loop,durations};
const encode=require('./gif-v03.cjs');
const before=previous('strip');
const pixel=(canvas,x,y)=>canvas.data.readUInt32BE(y*canvas.stride+1+x*4);

function validateFrame(s,i,base,extra) {
  const closed=keys[i][8],dy=keys[i][3];
  // Check the original eyes, nose, jaw and stubble. Cel 10 is the blink.
  for(let y=31;y<=42;y++){
    const inset=Math.max(0,y-40);
    for(let x=56+inset;x<=69-inset;x++){
      const value=pixel(originalStrip,x-2+(closed?9*128:0),y+7+(closed?1:0));
      if(value!==pixel(s,x,y-3-3*extra+dy)) throw Error('Check face '+[i,x,y]);
    }
  }
  const stationary=(x,y,part)=>{
    if(pixel(s,x,y)!==pixel(base,x,y))throw Error('Check '+part+' '+[i,x,y]);
  };
  const shift=2*extra;
  for(let y=64;y<=67;y++)for(let x=58;x<=65;x++) stationary(x,y-shift,'belt');
  for(let y=94;y<105;y++)for(let x=43;x<78;x++) stationary(x,y,'foot');
  for(let y=68;y<=75;y++)for(let x=77;x<=(y===75?83:84);x++) stationary(x,y-shift,'hold');
  for(let y=78;y<=95;y++){
    const center=sx+swordAxis(y-sy);
    for(let x=center-1;x<=center+1;x++) stationary(x,y-shift,'scabbard');
  }
}

function animate(extra,base,background,prefix) {
  const strip=surface(keys.length*128,128);
  const poses=paper(8*168,Math.ceil(keys.length/8)*204);
  const shade=['#f4ebdc','#ded6ca'];
  poses.B(shade[1],0,0,poses.s.width,poses.s.height);
  const frames=keys.map(([,chest,shoulder,head,elbow,wrist,wind,hem,blink,relax],i)=>{
    const cel=render({chest,shoulder,head,elbow,wrist,wind,hem,blink,relax,extra});
    validateFrame(cel,i,base,extra);
    strip.paste(cel,i*128,0);
    const x=i%8*168, y=Math.floor(i/8)*204;
    poses.B(shade[i%2],x,y,168,204);
    poses.s.paste(cel,x,y,2,24,12,84,102);
    return cel;
  });
  save(prefix+'strip',strip);
  save(prefix+'keys',poses.s);
  fs.writeFileSync(out(prefix+'timing.json'),JSON.stringify(meta,null,2)+'\n');
  const stages=frames.map(cel=>{
    const stage=cut(background,[0,0,160,120]);
    place(stage,cel,80,101);
    return cut(stage,[0,0,160,120],5);
  });
  save(prefix+'solo',stages[0]);
  fs.writeFileSync(out(prefix+'loop.gif'),encode(stages,durations));
  return frames;
}
const frames=animate(0,first,court,'');
const taller=animate(1,tall,tallCourt,'tall_');
function comparison(name,versions,scale) {
  const rendered=keys.map((_,i)=>{
    const scene=lineup(versions.map(strip=>strip[i]));
    return cut(scene,[0,0,scene.width,scene.height],scale);
  });
  save(name,rendered[0]);
  fs.writeFileSync(out(name+'.gif'),encode(rendered,durations));
}
const older=keys.map((_,i)=>cut(before,[128*i,0,128,128]));
comparison('compare',[older,frames],6);
comparison('heights',[older,frames,taller],5);
comparison('tall_compare',[older,taller],6);

function closeup(name,x,y,w,h,scale,views) {
  const pair=paper(w*scale*views.length,h*scale);
  pair.B('#f4ecde',0,0,pair.s.width,pair.s.height);
  views.forEach((s,i)=>pair.s.paste(s,i*w*scale,0,scale,x,y,w,h));
  save(name,pair.s);
}
closeup('legs',34,57,65,56,8,[last,first]);
closeup('head',39,13,50,48,10,[last,first]);
closeup('upper',39,10,50,60,9,[last,first,tall]);
closeup('tall_head',39,10,50,52,10,[last,tall]);
for (const [name,x,y,w,h] of [['arms',37,40,56,44],['hand',34,58,32,30],['cloak',34,36,68,62],['sword',54,46,48,54]]){
  closeup(name,x,y,w,h,10,[last,first]);
}
require('./view-v10.cjs');
console.log('Loops',loop,'ms,',frames.length,'poses each');
