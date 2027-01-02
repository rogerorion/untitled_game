'use strict';
// CHR_XIX_WALK · receding view. Left hand at the scabbard, right arm free.
// All joints, the rear plates and the mantle are drawn on the native grid.
const {paper,ramp,ink,ice,boots,gold}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const red=ramp('301925 49202b 682733 8b3740 ae5150');
const inks={'#':ink,...ice, a:boots[0],b:boots[1],c:boots[2],d:boots[3],e:boots[4],
            m:gold[2],n:gold[3],o:gold[4]};
function stamp({B},x,y,rows){
  rows.forEach((row,v)=>{
    for(let u=0;u<row.length;u++) if(row[u]!==' ') B(inks[row[u]],x+u,y+v);
  });
}

// The centre rib continues down the crown to a broad, overlapping neck guard.
// The hinge pins are visible at the temples only. No face slit on this side.
const helm=[
  '          ###',
  '       ###451###',
  '     ##344431122##',
  '    #3544343212221#',
  '   #344333431222221#',
  '  #3443323431222221#',
  '  #43332234312222211#',
  '  #33322234312222211#',
  ' #3322222333122211112#',
  ' #2322222333122111112#',
  '#210111112221111000011#',
  '#324354444333332222221#',
  '#on33332222222221111m1#',
  '#m11111111111111111111#',
  ' #3433333222222222112#',
  ' #2424222322222112111#',
  ' #2301111111111111011#',
  ' #3243443333332222211#',
  ' #3322222222222111111#',
  ' #3222222111111111110#',
  '  #21111111111111000#',
  '   ###00000000000###',
  '      ###########',
];
const shoulder=[
  '     ######',
  '    #344332#',
  '   #34543332#',
  '  #3443322221#',
  ' #34333222211#',
  ' #33222111111#',
  '#22#########1#',
  '#334443333322#',
  ' #2211111111#',
  '  ##########',
];
const freeHand=[
  '########',
  '#deedcb#',
  '#bbbbbb#',
  '#edddcc#',
  '#ddccbb#',
  '#cbdcbc#',
  ' #cdcb#',
  '  #ccb#',
  '   ###',
];
const swordHand=[
  ' ########',
  ' #ddeedc#',
  ' #bbbbbc#',
  '#cdddddcb#',
  '#cdededcc#',
  '#bcddcdcb#',
  ' #bcccbc#',
  '  #bbbc#',
  '   ####',
];
function arm(p,side,h,elbow,ey,wrist,wy,armor){
  const {B,T,L,P}=p;
  const a=ice, sx=side*13;
  L(ink,sx,h+1,elbow,ey,10);
  L(a[1],sx,h+1,elbow,ey,8);
  L(a[2],sx-1,h+1,elbow-1,ey-2,5);
  L(a[3],sx-2,h+2,elbow-2,ey-2,2);
  T(a[0],elbow-4,ey-4,elbow,ey-3,elbow+3,ey-4);
  T(a[2],elbow-4,ey-3,elbow,ey-2,elbow+3,ey-3);
  T(a[3],elbow-4,ey-3,elbow-2,ey-3);
  if(armor) stamp(p,sx-8,h-7-(armor.rearLift||0),armor.rear(side));
  else stamp(p,sx-7,h-5,shoulder);
  // Couter and a tapered vambrace.
  P(ink,elbow-4,ey,elbow+5,ey,wrist+4,wy+1,wrist-4,wy+1);
  P(a[1],elbow-3,ey,elbow+4,ey,wrist+3,wy,wrist-3,wy);
  P(a[2],elbow-3,ey,elbow+2,ey,wrist+1,wy,wrist-3,wy);
  L(a[3],elbow-2,ey+2,wrist-2,wy-2,2);
  T(a[4],elbow-2,ey+3,wrist-2,wy-3);
  stamp(p,elbow-5,ey-3,[
    '  #######',
    ' #3332221#',
    '#34222111#',
    '#32221111#',
    ' #3221110#',
    '  #32110#',
    '   #####',
  ]);
  B(a[1],elbow-4,ey+2);
  T(a[3],elbow-2,ey+3,elbow,ey+4,elbow+2,ey+3);
  B(a[1],wrist-3,wy-2,6);
  B(a[3],wrist-2,wy-2,2);
  B(a[0],wrist-3,wy-1,6);
  armor?.rearArm?.(B,elbow,ey,wrist,wy);
}
function sword(p,x,y,angle){
  const {B}=p;
  // The pommel sits in front of the hip. Only the guard peeks past the cuff.
  const axis=t=>x-Math.round(t*angle/27);
  for(let t=0;t<=27;t++){
    const u=axis(t),v=t+y;
    B(ink,u-2,v,5);
    B(boots[1],u-1,v,3);
    B(boots[2],u-1,v,2);
    if(t>9&&t<26) B(boots[3],u-1,v);
  }
  stamp(p,x-4,y-2,['##','non##',' #nnmm##','  #mdcmm#','   #ccc##']);
  stamp(p,axis(27)-2,y+26,['#332#','#342#','#211#',' ###']);
}

// There is no uniform vertical scaling of the boot. The heel peels off the
// ground, exposing the sole, before the ankle draws up underneath the coat.
const heels=[
  ['########','#ddcccb#','#ccbbbc#','#bbccc##','########','#3432211#','#3222111#','#2211111#','#bbbbbcb#',' #######'],
  ['########','#dddccb#','#ccbbbc#','########','#4332211#','#3222111#','#1111111#','#bbcccbb#','#ccbbcbb#',' #######'],
  ['########','#ddcccb#','#ccbbbc#','########','#4332211#','#3222111#','#bddcccb#','#bcbbbcb#','#1111111#','#cbbcccb#',' #bbccb#','  #####'],
  ['########','#dddccb#','########','#4332211#','#bdddccb#','#bcbbbcb#','#1111111#','#1bbbbb1#','#ccccccb#','#cbbbbcb#','#bccccbb#',' #bbbb##','  #####'],
];
function leg(p,side,t,lean,bob,armor){
  const {B,P,L,T}=p, a=ice;
  // Six intervals of planted contact, then the lifted heel sweeps through.
  const foot=side*(t>=8&&t<=10?5:6);
  const floor=t<=6?98+t*2:[108,104,100,97,96][t-7];
  const knee=side*6+Math.sign(lean), ky=82+bob+[-2,-2,-1,0,1,1,2,1,0,-2,-3,-3][t];
  const shape=[0,0,0,0,0,1,2,3,3,2,1,0][t];
  const heel=armor?.rearBoot?.(shape,side)??heels[shape];
  const ankle=floor-heel.length;
  L(ink,side*6+lean,67+bob,knee,ky,11);
  L(a[0],side*6+lean,67+bob,knee,ky,9);
  L(a[1],side*6+lean-2,71+bob,knee-2,ky,3);
  P(ink,knee-5,ky,knee+5,ky,knee+6,ky+3,foot+4,ankle,foot-4,ankle,knee-5,ky+7);
  P(a[1],knee-4,ky,knee+4,ky,knee+5,ky+3,foot+3,ankle,foot-3,ankle,knee-4,ky+6);
  P(a[2],knee-4,ky+1,knee+2,ky+1,foot+1,ankle-1,foot-3,ankle,knee-4,ky+5);
  P(a[3],knee-4,ky+1,knee-1,ky+1,foot-1,ankle-1,foot-2,ankle-1,knee-4,ky+5);
  T(a[4],knee-3,ky+4,foot-3,Math.min(ky+7,ankle-2));
  T(a[2],knee+2,ky+4,knee+2,ky+5,foot+1,ankle-2);
  T(a[1],foot-3,ankle-2,foot,ankle-1,foot+2,ankle-2);
  T(a[0],knee-4,ky,knee-1,ky+1,knee+3,ky);
  B(boots[2],knee-3,ky,6,1);
  B(boots[3],knee-3,ky,2,1);
  T(a[3],knee-4,ky+2,knee-1,ky+3,knee+2,ky+2);
  T(a[2],foot-2,ankle-1,foot-1,ankle-1);
  armor?.rearGreave?.(B,foot,ankle,ankle-ky);
  const offset=side<0?-1:0;
  const turn=heel.findIndex(row=>row.length===9);
  stamp(p,foot-4,ankle,heel.slice(0,turn));
  stamp(p,foot-4+offset,ankle+turn,heel.slice(turn));
}

// The long edge beside the sword passes under the arm. This return is
// separated from the main panel so both the grip and the chape stay visible.
function returnFold(p,swing,lift){
  const {P,T}=p, c=red;
  const x=-27+swing,y=86+lift;
  P(ink,-12,41,-21,50,-24,65,x,78,x-1,y-2,x+2,y-3,x+1,y+1,x+7,y,-12,80,-9,65);
  P(c[1],-12,42,-20,50,-23,66,x+1,78,x-1,y-4,x+4,y-5,x+3,y,x+7,y-1,-12,79,-10,65);
  P(c[2],-18,46,-21,61,x+3,78,x,y-4,x+2,76,-23,65);
  T(c[3],-22,64,x+2,77,x+1,80);
  T(c[2],x+5,y-8,x+3,y-2);
  T(c[0],x+5,y-5,x+5,y-2);
}
function cloak(p,flow,rise,roll){
  const {P,T,B}=p,c=red;
  // The wool hangs from two short pleats below the rolled collar. The crease
  // along the spine opens to either side of a shallow tear at the hem.
  const l=-16+flow, r=18+flow+roll, h=83+rise, m=flow;
  P(ink,-12,39,11,38,12,48,13,59,r-4,68,r,77,r+1,h-2,r-3,h-3,r-2,h+1,
    r-9,h,r-14,h-2,m+3,h-2,m,h-5,m-2,h-1,l+8,h+1,l+4,h,l,h+3,l+1,h-1,l-2,h,l,72,-12,53);
  P(c[1],-11,40,10,39,11,48,13,59,r-5,68,r-1,77,r,h-3,r-5,h-5,r-3,h,
    r-9,h-1,r-14,h-3,m+4,h-3,m,h-7,m-3,h-2,l+8,h,l+4,h-1,l+2,h+1,l+2,h-3,l-1,h-2,l+1,72,-12,53);
  P(c[2],-11,40,10,40,11,49,13,59,r-5,68,r-1,77,r,h-3,r-5,h-5,r-6,h-4,
    r-10,h-6,m+6,h-7,m+2,h-13,m-1,h-8,m-5,h-5,l+5,h-2,l+3,h-6,l-1,h-2,l+1,72,-12,53);
  P(c[3],-10,40,9,41,10,48,8,54,6,65,m+6,h-10,m+2,h-14,m+1,h-9,
    m-2,h-8,m-8,h-5,l+5,h-4,l+8,64,-8,54,-11,49);
  // Left of the spine, one narrow lit fold curls back toward the hip.
  P(c[1],-9,45,-10,55,l+5,69,l+5,h-5,l+2,h-1,l+2,71,-12,56);
  P(c[3],-9,47,-8,55,l+7,68,l+7,h-7,l+4,h-1,l+5,68);
  T(c[4],-9,49,-9,54,l+6,68,l+6,72);
  T(c[3],-11,52,l+2,69,l+1,76);
  P(c[2],-5,50,-3,54,-5,60,m-7,h-12,m-7,h-8,m-10,h-6,m-9,64);
  P(c[4],-7,45,-2,48,3,48,0,50,-3,50,-4,55,-6,56);
  P(c[2],-10,43,-7,43,-4,49,-9,46);
  T(c[2],-8,46,-5,48,2,49,6,47);
  T(c[4],-7,45,-5,47,-2,48);
  T(c[2],-7,50,-4,53,0,53);
  P(c[2],3,50,1,60,m,68,m-4,h-7,m-3,h-12,-2,61);
  T(c[2],0,58,m-3,66,m-3,70);
  T(c[4],-4,58,m-6,65,m-6,69);
  // A heavier turn across the right shoulder, in shadow.
  P(c[1],9,44,9,53,r-9,63,r-6,74,r-3,h,r-6,h-1,r-10,74,6,56);
  P(c[2],4,47,4,54,m+7,65,m+10,h-9,m+12,h-4,m+6,h-8,m+3,65);
  P(c[3],9,48,11,54,r-7,65,r-3,h-8,r-1,h-5,r-5,h-7,r-8,66);
  T(c[2],r-7,h-6,r-6,h-3,r-5,h-2);
  T(c[1],m+1,h-14,m+3,h-8,m+6,h-4);
  T(c[3],m-3,h-8,m-6,h-5,m-9,h-4);
  B(c[1],l+5,h-2,2); B(c[2],m+4,h-5,2);
  collar(p);
  // Wear at the left fold and a faded edge along its turn.
  T(c[2],l+4,h-3,l+6,h-5,l+8,h-6);
  T(c[3],l+4,h-3,l+6,h-5);
  B(c[0],l+7,h-1);B(c[1],l+8,h-3);
  B(c[2],m-6,h-5,2);
  T(c[3],r-8,h-9,r-6,h-6);
}
function collar(p){
  const {P,T,B}=p,c=red;
  // Collar and its shadow bridge the two shoulder plates.
  P(ink,-13,38,-7,33,8,33,13,37,12,43,5,47,-6,47,-12,43);
  P(c[1],-12,38,-7,34,7,34,12,37,11,42,5,46,-6,46,-11,42);
  P(c[2],-11,38,-8,35,7,35,11,37,10,41,6,43,0,45,-7,44,-11,41);
  T(c[3],-10,37,-5,40,4,40,9,37);
  T(c[3],-10,40,-7,42,-1,43,3,43);
  T(c[4],-10,38,-7,40,-5,40);
  T(c[1],-9,36,-6,38,-2,39,4,39,7,38);
  T(c[1],8,40,5,42,0,42);
  T(c[2],-8,39,-7,40,-5,41);
  T(c[4],-10,38,-8,39);
  B(c[3],-9,41,2);B(c[3],1,43,3);
}

// Preserve one ink pixel where the articulated joints and the torn cloth
// meet a staircase edge. Do not thicken places which already end in ink.
function outline(p){
  const {B,s}=p;
  const {data,stride}=s, black=parseInt(ink.slice(1),16)*256+255;
  for(let y=36;y<=109;y++)for(let x=32;x<=87;x++){
    const at=y*stride+4*x+1, color=data.readUInt32BE(at);
    if(color===0||color===black)continue;
    if(!data[at-1]) B(ink,x-1,y);
    if(!data[at+7]) B(ink,x+1,y);
    if(!data[at-stride+3]) B(ink,x,y-1);
    if(!data[at+stride+3]) B(ink,x,y+1);
  }
}
function back(i,standing=false,mantle=null,armor=null){
  const p=paper(128,128);
  i=(i%12+12)%12;
  const bob=[0,1,1,0,-1,-1][i%6];
  const hip=standing?0:[0,1,2,2,2,1,0,-1,-2,-2,-2,-1][i];
  const torso=Math.sign(hip), tilt=[1,1,0,0,0,-1,-1,-1,0,0,0,1][i];
  const handX=[16,17,18,18,19,19,18,18,17,17,16,16][i];
  const handY=[70,71,71,70,68,65,63,63,64,66,68,69][i];
  const elbow=[59,59,59,58,57,56,56,56,56,57,58,59][i];
  // The lower folds arrive a couple of drawings after the hip switches side.
  const flow=[-2,-2,-1,0,1,2,2,2,1,0,-1,-2][i]-torso;
  const rise=[-1,-1,0,1,1,0][i%6]-bob;
  const roll=[0,1,1,1,0,0,-1,-1,-1,-1,0,0][i];
  p.A(64,0,()=>{
    leg(p,1,i,hip,bob,armor);
    leg(p,-1,standing?3:(i+6)%12,hip,bob,armor);
    p.A(torso,bob,()=>{
      if(mantle) mantle.lining(p);
      else returnFold(p,flow,rise);
      arm(p,-1,45-tilt,-18,56,-18,66+tilt,armor);
      if(armor?.swing){
        armor.swing(p,13,45+tilt);
        stamp(p,5,38+tilt-(armor.rearLift||0),armor.rear(1));
      }else{
        arm(p,1,45+tilt,17,elbow,handX,handY,armor);
        stamp(p,handX-4,handY,freeHand);
      }
      if(armor?.rearSword)p.A(-14,64+tilt,()=>armor.rearSword(p.B,9+roll));
      else sword(p,-14,64+tilt,9+roll);
      stamp(p,-22,65+tilt,swordHand);
      if(mantle){
        mantle.rear(p,i,standing,torso,bob);
        collar(p);
      }else{
        cloak(p,flow,rise,roll);
        if(i>=10||i<=4) stamp(p,handX-4,handY,freeHand);
      }
      stamp(p,-11,13,armor?.nape ? [...helm.slice(0,13),...armor.nape] : helm);
      armor?.rearHelm?.(p.B);
    });
  });
  outline(p);
  return p.s;
}
module.exports={back};
