'use strict';
// Offline animation study. Coordinates match the v14 front rig and its 128 px cell.
// Rear and front contacts use the same pivot in every direction. No atlas export.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'../../../../../..');
const surface = require(path.join(root,'tools/characters/raster.cjs'));
const read = name => fs.readFileSync(path.join(root,'tools/characters',name+'.js'),'utf8');
// Expose the same drawing primitives in memory without running the atlas exporter.
const hook = '  // Layering is deliberate:';
const program = read('figures');
if (program.split(hook).length !== 2) throw Error('Check actor layers before drawing');
const parts = 'at,scarf,watchBadge,watchShoulder,armPlate,A,C,D,F,bone,G,B,P,T,L,ink,flax,copper,steel,soot';
const paint = new Function(read('pixels')+'\n'+program.replace(hook,
  '  if (acting.study) return acting.study({'+parts+'});\n'+hook)+'\nreturn paintActor;')();

// One stride. In the support phase the sole travels exactly two pixels per frame
// towards the horizon. In the swing phase the knee leads and the toe clears last.
const soles   = [110,108,106,104,102,100, 98, 96, 95, 97,101,106];
const knees   = [ 84, 85, 84, 82, 80, 79, 78, 77, 76, 76, 78, 81];
const insets  = [  6,  6,  6,  6,  6,  6,  6,  6,  5,  5,  5,  6];
const bob     = [  0,  1,  1,  0, -1, -1];
const weight  = [  0, -1, -2, -2, -2, -1,  0,  1,  2,  2,  2,  1];
const center  = [  0,  0, -1, -1, -1, -1,  0,  0,  1,  1,  1,  1];
const twist   = [ -1, -1, -1,  0,  1,  1,  1,  1,  1,  0, -1, -1];

// Armor plates keep their shape. Under them, a flexing shin tapers into the
// leather strap. Changing its projected length shows both knee bend and depth.
function boot(r,phase,right){
  const {A,D,B,ink}=r;
  const open=phase===0 || phase===11, rise=phase>=6 && phase<=9;
  const shaft=[' ######## ',' #ddddcc# ',' #cccccb# ',' #ccbbbb# ',' ######## '];
  const toe=rise ? [
    ' #333221# ',
    ' #4333221#',
    '#34332221#',
    '#33322211#',
    '#1222111# ',
    ' #######  '
  ] : open ? [
    ' #333221# ',
    ' #3443321#',
    '#34433321#',
    '#23332211#',
    '#11222111#',
    '#bbbbbbbb#',
    ' #bbccbb# ',
    '  ######  ',
  ] : [
    ' #333221# ',
    ' #3443321#',
    '#343333221#',
    '#233322211#',
    '#12222111#',
    ' #bbbbbbb# ',
  ];
  const colors={'#':ink,b:D[1],c:D[2],d:D[3],1:A[1],2:A[2],3:A[3],4:A[4]};
  [...shaft,...toe].forEach((row,y)=>{
    const dx=y<5?0:(right?-1:1);
    for(let x=0;x<row.length;x++) if(row[x]!==' '){
      let k=row[x];
      if(phase>=5 && phase<=8 && k==='4') k='3';
      B(colors[k],x-5+dx,y-shaft.length-toe.length);
    }
  });
}
function greave(r,i,right,ease,armor){
  const phase=(i+(right?0:6))%12, flank=right?-1:1;
  const hip=63+weight[i]+flank*6, hy=66+bob[i%6];
  const knee=64+flank*[7,7,7,7,7,7,7,7,7,6,6,6][phase]+center[i];
  const ky=ease?(right?82:79):knees[phase];
  const ankle=ease?(right?57:71):64+flank*insets[phase], ground=ease?(right?105:101):soles[phase];
  drawLeg(r,right,phase,{hip,hy,knee,ky,ankle,ground,strap:phase===0||phase===11?11:9},
    ()=>armor?.frontBoot?armor.frontBoot(r.B,ease?3:phase,right):boot(r,ease?3:phase,right),armor);
}
function drawLeg(r,right,phase,{hip,hy,knee,ky,ankle,ground,strap},shoe,armor){
  const {B,P,L,T,at,A,ink,soot,steel}=r;
  const dx=ankle-knee, h=ground-ky-strap;
  L(ink,hip,hy,knee,ky,11);
  L(soot[1],hip,hy+1,knee,ky,9);
  L(soot[2],hip-2,hy+3,knee-2,ky-2,4);
  T(steel[2],hip-3,hy+4,knee-3,ky-4);
  T(soot[0],hip+3,hy+5,knee+2,ky-4,knee+4,ky-3);
  at(knee,ky,()=>{
    const m=Math.round(h*.68);
    P(ink,-5,0,5,0,5,6,dx+4,h-1,dx+4,h+1,dx-4,h+1,dx-5,m,-5,6);
    P(A[1],-4,0,4,0,4,6,dx+3,h,dx-3,h,dx-4,m);
    P(A[2],-4,2,2,4,dx+1,h-1,dx-2,h,dx-4,m);
    P(A[3],-4,3,0,5,dx-1,h-1,dx-3,h-2,dx-4,m);
    T(A[4],-3,4,dx-3,m,dx-2,h-3);
    T(A[1],dx-3,h-2,dx-1,h-1,dx+3,h-2);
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
        const n=Number(row[x]);
        const dim=(phase>=5 && phase<=8 && n===4 && x>4);
        B(row[x]==='#'?ink:A[dim?3:n],x-6,y-6);
      }
    });
    B(A[1],-4,4,2); B(A[2],-4,5,1,2);
    B(A[3],-3,5); B(A[2],-3,6,2);
    if(h>10) { B(A[4],-3,7,1,2); B(A[1],1,6,2); B(A[2],1,7); }
    // The boot overlaps the last two rows of the shaft.
    armor?.frontGreave?.(B,dx,h-2,phase);
    if(armor) armor.frontKnee(B,right,phase);
  });
  at(ankle,ground,shoe);
}

function mantle(r,wind,hem,tail) {
  const {P,B,T,C,ink}=r;
  // Pinned at the shoulders. Only the lowest fold travels the full distance.
  const lean=Math.round(wind/3), mid=Math.round(wind/2);
  const edge=29+wind, tip=68+hem, near=-20+tail, y=-3;
  // Keep a short, uneven peep of the nearer panel under the wrist.
  // The gap below the central arch separates the knees.
  P(ink,-10,23+y,11,22+y,19,29+y,24,36,26+lean,47,edge,tip-9,
    edge+1,tip-4,edge-3,tip-5,edge-1,tip,edge-5,tip-1,
    edge-7,tip+2,14,68+hem,4,63,0,61,-7,64,-14,67,near+2,67,near+3,63,near-3,65,
    -21,56,-20,41,-18,34,-16,29+y);
  P(C[0],-9,24+y,11,23+y,18,30+y,23,37,25+lean,47,edge-1,tip-9,
    edge,tip-5,edge-4,tip-7,edge-2,tip-1,edge-6,tip-3,
    edge-8,tip+1,14,67+hem,5,63,0,60,-7,63,-14,66,near+3,66,near+4,62,near-2,64,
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
    edge-8,tip+1,14,67+hem,11,57);
  P(C[2],12,26+y,18,30+y,23,37,25+lean,47,edge-1,tip-9,
    edge,tip-5,edge-4,tip-7,edge-2,tip-1,edge-6,tip-3,
    edge-7,tip-6,21+mid,52);
  P(C[3],18,32+y,21,36+y,24+lean,42,25+mid,51,
    edge,tip-5,edge-4,tip-9,22+lean,46);
  B(C[2],edge-1,tip-5); B(C[2],edge-3,tip-2);
  T(C[1],22+mid,54,edge-5,tip-7,edge-3,tip-3);
  T(C[2],23,41,24+lean,48,edge-3,tip-9);
  P(C[2],12,52,16,50,16+mid,60,18+mid,67+hem,14,66+hem,12,63);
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
  if (lean>0) B(ink,26,44);
}

function cuirass(r,sway,tilt,chestOffset=0,armor=null) {
  const {at,B,P,T,A,D,G,ink,steel,soot,copper}=r;
  const lift=4;
  // Under the belt the flaps end higher so the thigh reads between bag and knee.
  P(ink,-10,43,10,43,12,52,5,54,4,58,-4,58,-5,54,-12,52);
  for(const side of [-1,1]){
    at(0,side*tilt,()=>{
      B(A[1],side*8-3,47,6,5);
      B(A[2],side*8-3,49,6,2);
      B(A[3],side*8-2,49,3);
    });
  }
  B(steel[1],-4,47,8,10); B(steel[2],-4,49,3,6);
  T(soot[4],-4,54,-4,56,3,56,3,54);
  // Cuirass and badge travel as a single plate above the belt.
  P(ink,-10,36,10,36,9,45,-9,45);
  at(sway,-lift+chestOffset,()=>{
    const w=1;
    P(ink,-14-w,26,-8,21,9,21,14+w,26,12+w,34,9,42+lift,8,44+lift,-8,44+lift,-10,40+lift,-12-w,34);
    P(A[1],-12-w,27,12+w,27,10+w,35,8,43+lift,-8,43+lift,-10-w,36);
    P(A[2],-11-w,28,11+w,28,9+w,36,5,40+w,-5,40+w,-9-w,36);
    P(A[3],-9,32,-6,29,-2,31,1,31,-1,35,0,38,-5,38,-8,36);
    T(A[4],-8,34,-7,36,-5,38,-2,38); B(A[3],-1,39,5);
    T(ink,-9-w,38,-5,41+w,4,41+w,9+w,37);
    T(A[2],-9,40,-5,43,2,43,8,40);
    T(A[3],-8,41,-5,43,-3,43);
    T(A[0],-8,43,-5,45,4,45,7,43);
    T(A[3],-5,39,-2,40,0,40);
    B(A[2],1,40,2);
    B(A[1],-8,38,2);

    T(A[1],4,37,5,36); T(A[3],4,38,5,37);
    B(A[3],-4,42+w,2); B(A[1],-5,42+w);
  });
  armor?.breast?.(B,sway,26+chestOffset);
  armor?.apron?.(B,0,49);
  B(ink,-10,43,21,6); B(D[2],-9,44,19,3); B(D[3],-9,44,16);
  B(ink,-3,43,7,6); B(copper[3],-2,44,5,4); B(copper[4],-2,44,4);
  B(D[0],-1,45,3,2); B(D[1],5,45,4); B(copper[2],7,45);
  B(ink,-11,45,7,8); B(D[2],-10,46,5,6); B(D[3],-10,46,5,3); B(G[4],-8,49);
}

// Pivot the entire W01 about the same harness pin. The grip follows the
// straight axis of the blade while the bottom clears the leading knee.
function sideSword(r,angle,raise=0,frontSword){
  const guardX=14, guardY=46;
  const swordAxis=y=>guardX+Math.round((y-guardY)*(9+angle)/(27-raise));
  const {T,B,ink,A,D,C,G,flax,at}=r;
  // The sword rides just outside the left hip. Positive x is screen right.
  // Keep the axis clear of the middle of the cuirass even at full inhalation.
  const bottom=73-raise, top=36;
  // Short leather sling continues the line of the belt round the hip.
  T(ink,8,45,11,50,16,52);
  T(D[1],8,45,11,49,15,51); B(D[2],9,45,2,3);
  T(D[3],8,44,11,48,14,49);
  B(G[3],9,45); B(D[1],9,47);
  T(D[2],10,47,12,50,14,50); B(D[3],11,49);
  // Lower edge of the belt loop, running behind the turned guard.
  T(ink,8,47,10,51,14,52); T(D[1],8,46,10,50,14,51);
  T(D[2],9,46,10,49,13,51); B(D[3],10,49);
  if(frontSword)return at(guardX,guardY,()=>frontSword(B,9+angle));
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
  // Symmetric wrapping around the scabbard axis. Read the lit ridges
  // diagonally across the grip, clear of the turned quillon below.
  for(let y=top+1;y<guardY;y++) {
    const x=swordAxis(y);
    B(ink,x-2,y,5); B(C[1],x-1,y,3); B(C[3],x-1,y,2);
    if ((guardY-y)%3===0) {B(C[4],x-1,y); B(C[2],x,y);}
    if ((guardY-y)%3===1) B(C[4],x,y);
  }
  at(swordAxis(top),top,()=>{
    B(ink,-2,-1,5,3); B(ink,-1,-2,3);
    B(G[2],-1,-1,3,3); B(G[3],-1,-1,2,2);
    B(G[4],-1,-1,2); B(G[5],-1,0); B(ink,-1,1); B(G[2],0,1); B(G[1],1,1); B(C[4],0,2);
  });
  // The far quillon disappears behind the left forearm.
  at(guardX,guardY,()=>{
    B(ink,-4,1,4,3); B(ink,-3,0,5,3); B(ink,-2,-1,5,3); B(ink,1,-2,4,3);
    B(G[2],-3,2,2); B(G[2],-2,1,3); B(G[2],-1,0,4); B(G[2],1,-1,3);
    B(G[3],-3,1,3); B(G[4],-3,1,2);
    B(G[3],0,-1,3); B(G[5],0,0); B(G[2],1,1);
    B(C[2],-1,-1); B(G[3],-2,0); B(G[4],-1,0); B(G[2],0,1);
    B(D[2],0,2,3); B(D[2],0,3,3);
    B(flax[3],0,3,2); B(flax[2],2,2); B(D[3],0,4);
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

function palm(r){
  const {B,P,T,D,ink}=r;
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
}

// Approved v14 face and helmet drawn with the very same stamps.
function fittedHead(r){
  const {A,B,D,F,soot,bone,ink}=r;
  const ramp={'#':ink, ...A, a:F[0],b:F[1],c:F[2],d:F[3],e:F[4],f:F[5],
    p:D[1],q:D[2],j:r.G[4],k:r.G[2],s:soot[2],t:soot[3],h:bone[4]};
  const rows=[
    '         ###',
    '      ###451###',
    '    ##342431122##',
    '   #3544243112221#',
    '  #344332431222211#',
    '  #4333454333322211#',
    '  #32100032000112211#',
    ' #303445443333300121#',
    ' #3430202422022331121#',
    '#33320202422020222121#',
    '#32334444433333222321#',
    '#233311111111133333221#',
    '#21pqqeeeeeeqqeqq12jk1#',
    ' #3pppppeeeeppppd#1k11#',
    ' #3pddddeeeeddddd#122#',
    ' #2p####eeee####d#341#',
    ' #2ph##hcefeh##hc#332#',
    ' #2acccdcdfeecccc#321#',
    ' #2aceedcdfdeeecc#221#',
    ' ##acdddbbbddddcs#21#',
    '  #abbdbaaaaaddsba##',
    '   #sbbbcdddcttsa#',
    '    #sttccccctta#',
    '     #ssqqssssa#',
    '      #########',
  ];
  rows.forEach((row,i)=>{
    for(let j=0;j<row.length;j++) if(row[j]!==' ') {
      B(ramp[row[j]],j-10,24-rows.length+i);
    }
  });
}

// A single weight transfer joins the static pose to passing frame 3.
function front(i,ease=false,cloth=null,armor=null){
  const cell=surface(128,128);
  const down=bob[i%6], sway=ease?0:center[i], lean=ease?-1:weight[i], turn=twist[i];
  const stride=[-5,-5,-4,-2,0,1,2,2,1,-1,-3,-4][i];
  const reach=[-16,-16,-16,-15,-14,-12,-11,-11,-12,-14,-15,-16][i];
  const sword=[-1,-1,0,1,1,2,2,2,1,0,-1,-1][i];
  const drape=[-2,-1,0,1,2,2,2,1,0,-1,-2,-2][i];
  const lag=[-1,-2,-2,-1,0,1,2,2,1,0,-1,-1][i];
  const lift=[-2,-2,-1,0,0,-1][i%6];
  paint(cell,'xix','idle',0,{study(r){
    const {at,A,scarf,watchBadge,watchShoulder,armPlate,C,B,P,ink}=r;
    if(cloth) at(63,0,()=>cloth.front(r,i,ease,sway,down));
    else at(63+sway,18+down,()=>mantle(r,drape,lift,lag));
    greave(r,i,false,ease,armor);
    greave(r,i,true,ease,armor);
    at(63+lean,18+down,()=>cuirass(r,sway-lean,turn,0,armor));
    at(63+sway,18+down,()=>{
      const inset=armor?.inset?.(cell,63+sway,18+down);
      // R arm is free to pass the hip. The elbow leads the hand on the
      // backswing. Project a little foreshortening as it comes forward.
      const ex=[-15,-15,-15,-16,-16,-16,-15,-15,-15,-15,-15,-15][i];
      const ey=40+Math.round(stride*.42), wy=50+stride;
      P(ink,-16,35,-9,38,-9,49,-13,54,-16,50);
      P(C[0],-13,42,-11,40,-11,48,-13,51);
      if(armor?.swing) armor.swing(r,-12,27+turn);
      else {
        armPlate(-12,27+turn,ex,ey,false);
        armPlate(ex,ey,reach,wy+1,true);
        armor?.frontArm?.(inset,ex,ey,reach,wy,true);
      }
      at(-1,-3+turn,()=>{
        watchShoulder(-11,31);
        B(ink,-18,34);
        B(A[2],-14,34); B(A[3],-13,33);
        B(A[3],-11,31); B(A[4],-12,31);
        if(armor) armor.frontShoulder(B,true,-11,31);
      });
      if(!armor?.swing) at(reach,wy,()=>looseGlove(r,stride>0?1:0));
      // L arm. Connect the elbow to the shoulder above and to the
      // scabbard at the pelvis below. Keep the glove over the throat.
      const grip=lean-sway, elbow=18+grip, level=38-turn;
      armPlate(12,26-turn,elbow,level,false);
      watchShoulder(12,26-turn);
      if(armor) armor.frontShoulder(B,false,12,26-turn);
      at(grip,turn,()=>sideSword(r,sword,0,armor?.frontSword));
      armPlate(elbow,level,grip+19,50+turn,true);
      armor?.frontArm?.(inset,elbow,level,grip+19,50+turn,false);
      at(grip+2,1+turn,()=>palm(r));
      at(turn,-4,()=>{
        P(ink,-9,18,9,18,11,22,-10,23);
        B(C[1],-8,20,16,3);
        scarf(C);watchBadge(-5,32,3);
      });
      armor?.innerRims?.(B,turn);
    });
    at(63+sway,14+down,()=>{
      fittedHead(r);
      armor?.frontHelm?.(B);
    });
  }});
  return cell;
}
module.exports={front,soles,insets,
  parts:{paint,drawLeg,mantle,cuirass,sideSword,looseGlove,palm,fittedHead}};
