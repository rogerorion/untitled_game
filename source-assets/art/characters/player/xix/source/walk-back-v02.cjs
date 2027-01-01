'use strict';
// CHR_XIX_WALK v02, rear view. R is screen right. The heel, planted ankle,
// pelvis, yoke and helmet have distinct vertical tracks, in world pixels.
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
  '#cdcdcb#',
  ' #cbccb#',
  ' #bccb#',
  '  #bc#',
  '   ##',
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
function arm(p,side,h,elbow,ey,wrist,wy){
  const {B,T,L,P}=p;
  const a=ice, sx=side*13;
  L(ink,sx,h+1,elbow,ey,10);
  L(a[1],sx,h+1,elbow,ey,8);
  L(a[2],sx-1,h+1,elbow-1,ey-2,5);
  L(a[3],sx-2,h+2,elbow-2,ey-2,2);
  T(a[0],elbow-4,ey-4,elbow,ey-3,elbow+3,ey-4);
  T(a[2],elbow-4,ey-3,elbow,ey-2,elbow+3,ey-3);
  T(a[3],elbow-4,ey-3,elbow-2,ey-3);
  stamp(p,sx-7,h-5,shoulder);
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
}

function sword(p,x,y,angle){
  const {B}=p;
  // Turn towards the horizon at the sling. The chape clears the exposed heel.
  const axis=t=>x-Math.round(t*angle/24);
  for(let t=0;t<24;t++){
    const u=axis(t),v=t+y;
    B(ink,u-2,v,5);
    B(boots[1],u-1,v,3);
    B(boots[2],u-1,v,2);
    if(t>9&&t<23) B(boots[3],u-1,v);
  }
  stamp(p,x-4,y-2,[' ##','non##',' #nnmm##','  #mdcmm#','   #ccc##']);
  stamp(p,axis(24)-2,y+23,[' #32##','#3442#','#3211#',' ####']);
}

// There is no uniform vertical scaling of the boot. The heel peels off the
// ground, exposing the sole, before the ankle draws up underneath the coat.
const heels=[
  ['########','#ddcccb#','#ccbbbc#','#bbccc##','########','#3432211#','#3222111#','#2211111#','#bbbbbcb#',' #######'],
  ['########','#dddccb#','#ccbbbc#','########','#4332211#','#3222111#','#1111111#','#bbcccbb#','#ccbbcbb#',' #######'],
  ['########','#ddcccb#','#ccbbbc#','########','#4332211#','#3222111#','#bddcccb#','#bcbbbcb#','#1111111#','#cbbcccb#','  #####'],
  ['########','#dddccb#','########','#4332211#','#3222111#','#cddcccb#','#bcbbbcb#','#1111111#','#cbbbbcb#','#cbbbbcb#',' #bccc##','  #####'],
];
// Only compress the swing when gathering the feet. The boot rolls and its
// shadow stay aligned to the same contact point on the stone.
function contact(i,side,state) {
  const phase=(i+(side>0?0:6))%12;
  const still=state===true, brake=state==='gather';
  const blend=(base,stride)=>still?base:brake?base+Math.round((stride-base)*.5):stride;
  const arc=phase<7?98+2*phase:[111,109,105,101,98][phase-7];
  const ground=blend(104,arc);
  const lift=blend(0,[0,0,0,0,0,0,0,3,4,4,3,1][phase]);
  const foot=side*blend(7,phase>=8&&phase<=10?5:6);
  const width=phase===0||phase===6?3:4;
  const angle=blend(0,[0,0,0,0,0,1,2,3,3,2,1,0][phase]);
  return {foot,ground,lift,phase,angle,width:still?4:width};
}
function feet(i,state=false){
  return [1,-1].map(side=>{
    const {foot,ground,lift,width}=contact((i%12+12)%12,side,state);
    return [foot,ground-105,width,lift===0];
  });
}
function leg(p,side,step,hip,sink,state){
  const {B,P,L,T}=p, a=ice;
  const {foot,ground,lift,angle,phase}=step;
  const heel=heels[angle], ankle=ground-lift-heel.length;
  const knee=side*(state?7:6)+Math.sign(hip);
  const ky=82+Math.round((state===true?0:state?0.5:1)*[-2,-1,0,0,0,1,2,2,1,-1,-2,-2][phase]);
  const thigh=side*6+hip;
  L(ink,thigh,67+sink,knee,ky,11);
  L(a[0],thigh,67+sink,knee,ky,9);
  L(a[1],thigh-2,71+sink,knee-2,ky,3);
  const half=Math.round((ky+ankle)/2);
  P(ink,knee-5,ky,knee+5,ky,knee+5,half,foot+4,ankle+1,foot-4,ankle+1,knee-5,half);
  P(a[1],knee-4,ky,knee+4,ky,knee+4,half,foot+3,ankle,foot-3,ankle,knee-4,half);
  P(a[2],knee-4,ky+1,knee+2,ky+1,foot+1,ankle-1,foot-3,ankle,knee-4,half);
  P(a[3],knee-4,ky+1,knee-1,ky+1,foot-1,ankle-1,foot-2,ankle-1,knee-4,half);
  T(a[4],knee-3,ky+4,foot-3,Math.min(ky+7,ankle-2));
  T(a[2],knee+2,ky+4,knee+2,half,foot+1,ankle-2);
  T(a[1],foot-3,ankle-2,foot,ankle-1,foot+2,ankle-2);
  T(a[0],knee-4,ky,knee-1,ky+1,knee+3,ky);
  B(boots[2],knee-3,ky,6); B(boots[3],knee-3,ky,2);
  T(a[3],knee-4,ky+2,knee-1,ky+3,knee+2,ky+2);
  T(a[2],foot-2,ankle-1,foot-1,ankle-1);
  const offset=side<0?-1:0;
  const turn=heel.findIndex(row=>row.length===9);
  stamp(p,foot-4,ankle,heel.slice(0,turn));
  stamp(p,foot-4+offset,ankle+turn,heel.slice(turn));
}

function returnFold(p,swing,lift){
  const {P,T}=p,c=red;
  // The loose outer corner sweeps behind the scabbard.
  const x=-27+swing,y=83+lift;
  P(ink,-12,41,-21,50,-24,64,x,76,x-2,y-1,x+2,y-2,x+1,y+2,x+7,y,-12,78,-9,65);
  P(c[1],-12,42,-20,50,-23,65,x+1,76,x,y-3,x+4,y-4,x+3,y,x+7,y-1,-12,77,-10,65);
  P(c[2],-18,46,-21,61,x+3,75,x+1,y-4,x+2,73,-23,65);
  T(c[3],-22,64,x+2,76,x+1,y-5);
  T(c[2],x+5,y-8,x+3,y-2);
  T(c[0],x+5,y-5,x+5,y-2);
}

// Planted at the collar, rolling over the hip, then caught by the opposite
// boot. The crests in the cloth travel down before the torn fringe settles.
function cloak(p,hip,flow,rise,roll){
  const {P,T,B}=p,c=red;
  const l=-15+flow, r=17+flow, h=83+rise, m=flow;
  const low=h+roll,high=h-roll, u=hip, v=hip-1;
  P(ink,-12,39,11,38,12,49,13+u,61,r-2,71,r+2,low-1,r-2,low-2,
    r,low+2,r-5,low+1,r-6,low+2,m+5,h,m+1,h-4,m-2,h,m-7,high+1,
    l+4,high,l,high+3,l+1,high-1,l-2,high,l,72,-12+u,59);
  P(c[1],-11,40,10,39,11,49,12+u,61,r-3,71,r,low-3,r-4,low-4,
    r-2,low+1,r-6,low,r-6,low+1,m+6,h-1,m+1,h-6,m-3,h-1,m-7,high,
    l+4,high-1,l+2,high+1,l+2,high-3,l-1,high-2,l+1,72,-11+u,59);
  P(c[2],-11,40,10,40,11,49,12+u,62,r-3,71,r,low-3,r-5,low-6,
    r-4,low-3,r-8,low-4,m+6,h-5,m+2,h-10,m-1,h-7,m-5,high-4,
    l+3,high-2,l+3,high-6,l-1,high-2,l+1,72,-11+u,60);
  P(c[3],-10,40,9,41,9,49,6+u,62,m+5,h-10,m+2,h-15,
    m-3,h-8,l+4,high-4,l+8,64,-8+u,55,-11,49);
  // The lit left edge unfurls and folds over itself just below his hand.
  P(c[1],-10,45,-9+u,57,l+5,71,l+5,high-4,l+2,high-1,l+2,71,-11+u,56);
  P(c[3],-9,47,-7+u,55,l+7,68,l+6,high-6,l+4,high-3,l+5,68);
  T(c[4],-9,49,-8+u,54,l+6,68,l+6,72);
  T(c[3],-11+u,56,l+2,69,l+1,76);
  P(c[2],-6,50,-3+u,54,-5+u,60,m-7,h-12,m-7,h-8,m-10,h-6,m-9,65);
  T(c[3],l+3,high-3,l+6,high-5,l+8,high-6);
  T(c[2],l+4,high-3,l+6,high-5);
  B(c[0],l+7,high-1); B(c[1],l+8,high-3);
  // Narrow warm planes just below the mantle, broad shade down the back.
  P(c[4],-7,45,-2,48,3,48,-1,50,-3,50,-4+u,55,-6+u,56);
  P(c[2],-10,43,-7,43,-4,49,-9,46);
  T(c[2],-8,46,-5,48,2,49,6,47);
  T(c[4],-7,45,-5,47,-2,48);
  P(c[2],4,49,v+2,60,m+1,69,m-4,h-6,m-3,h-12,v,61);
  T(c[2],v+1,58,m-3,66,m-3,70);
  T(c[4],v-2,57,m-6,65,m-6,69);
  T(c[3],m-3,h-8,m-6,high-5,m-9,high-4);
  // Right return is farther from the light. Leave its edge dark at the cuff.
  P(c[1],9,44,9+u,53,r-9,63,r-6,73,r-3,low,r-6,low-1,r-10,74,6+u,56);
  P(c[2],4,47,4+u,54,m+7,65,m+10,low-9,m+12,low-4,m+6,h-8,m+3,65);
  P(c[3],9,48,11+u,55,r-7,65,r-3,low-8,r-1,low-5,r-5,low-7,r-8,66);
  T(c[2],r-8,low-8,r-7,low-5,r-5,low-2);
  T(c[1],m+1,h-13,m+3,h-8,m+6,h-4);
  T(c[2],r-7,low-4,r-5,low-3);
  B(c[1],l+5,high-2,2); B(c[2],m+4,h-5,2);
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
  for(let y=36;y<=109;y++)for(let x=29;x<=91;x++){
    const at=y*stride+4*x+1, color=data.readUInt32BE(at);
    if(color===0||color===black)continue;
    if(!data[at-1]) B(ink,x-1,y);
    if(!data[at+7]) B(ink,x+1,y);
    if(!data[at-stride+3]) B(ink,x,y-1);
    if(!data[at+stride+3]) B(ink,x,y+1);
  }
  // A fold pinched by the cuff or the sheath may leave a one-pixel hole.
  for(let y=69;y<=83;y++)for(let x=42;x<=85;x++){
    const a=y*stride+4*x+4;
    if(!data[a]&&data[a-4]&&data[a+4]&&data[a-stride]&&data[a+stride]) B(ink,x,y);
  }
}

// In the gather poses the same supporting leg takes the load half way
// between a full step and the settled parallel boots.
function back(i,state=false){
  const p=paper(128,128);
  i=(i%12+12)%12;
  const move=n=>state===true?0:state==='gather'?Math.sign(n)*Math.round(Math.abs(n)*.5):n;
  const stride=values=>move(values[i%values.length]);
  const hip=stride([0,1,2,2,2,1,0,-1,-2,-2,-2,-1]);
  const sink=stride([0,2,1,0,-1,-1]);
  const chest=stride([0,1,2,1,0,-1]);
  const torso=stride([0,0,1,1,1,1,0,0,-1,-1,-1,-1]);
  const head=stride([0,0,1,1,0,0]);
  const tilt=stride([1,1,1,0,0,-1,-1,-1,-1,0,0,1]);
  const handX=18+stride([-1,-1,-1,0,0,1,1,1,1,0,0,-1]);
  const handY=67+stride([3,3,3,2,0,-1,-2,-3,-3,-2,0,2]);
  const elbow=57+stride([1,1,1,1,0,-1,-1,-1,-1,-1,0,1]);
  const pitch=stride([-1,-1,-1,0,1,1,1,1,1,0,-1,-1]);
  const guardX=-14+Math.sign(hip);
  const grip=64+Math.min(2,sink+tilt);
  const angle=11+stride([0,1,1,1,0,0,-1,-1,-1,0,0,0]);
  // Waist fold first, then main hem and lastly the loose corner.
  const waist=stride([0,0,1,2,2,1,0,0,-1,-2,-2,-1])-torso;
  const flow=stride([-2,-2,-1,0,2,3,3,2,1,0,-1,-2])-torso;
  const corner=stride([-1,-2,-2,-1,0,1,2,2,1,1,0,-1])-torso;
  const rise=stride([-1,-2,-1,1,2,1])-chest;
  const roll=stride([0,1,1,1,0,0,-1,-1,-1,-1,0,0]);
  p.A(64,0,()=>{
    for(const side of [1,-1]) leg(p,side,contact(i,side,state),hip,sink,state);
    p.A(torso,chest,()=>{
      returnFold(p,corner,stride([0,-1,-1,0,1,2])-chest);
      // The return folds under the right vambrace on the upswing.
      p.P(ink,9,47,15,56,18,67,16,72,9,68);
      p.P(red[0],10,49,14,56,17,67,15,70,10,68);
    });
    // Cuff, guard and wrist share a common pivot independent of the pauldron.
    arm(p,-1,45+chest-tilt,-18+torso,56+chest,guardX-4,grip+2);
    sword(p,guardX,grip,angle);
    p.A(torso,chest,()=>{
      arm(p,1,45+tilt,17+pitch,elbow,handX,handY-chest);
      stamp(p,handX-4,handY-chest,freeHand);
      cloak(p,waist,flow,rise,roll);
      if(i>=10||i<=4||state===true) stamp(p,handX-4,handY-chest,freeHand);
      stamp(p,guardX-torso-8,grip+1-chest,swordHand);
      stamp(p,-11,13+head-chest,helm);
    });
  });
  outline(p);
  return p.s;
}
module.exports={back,feet,
  parts:{stamp,helm,freeHand,swordHand,arm,sword,contact,leg,cloak,outline}};
