'use strict';
const {ramp}=require('../paper.cjs');
const {pools}=require('../v02/light.cjs');
const oak=ramp('211827 3b2231 522835 6c3434 874238 a1593b bc7346 d99051 eca863');
const iron=ramp('1e1b2d 312c41 46435c 63677f 948988 ca9c78');

// World u goes from the handles towards the tail. v follows the axle.
// Turn 30° in plan. Keep the high-view camera and the slightly raised faces of the RPG sprites.
const c=Math.sqrt(3)/2, radius=31, track=42, depth=.81, rise=Math.sqrt(1-depth*depth);
const xy=(u,v,z)=>[1133+c*u+v/2,331+depth*(c*v-u/2)-rise*z];
const pt=(u,v,z)=>xy(u,v,z).map(Math.round);

function wheel({B,L},v){
  const near=v>0;
  // Sample a circle in the upright u/z plane, including the tread's thickness in v.
  function disc(offset,r,hole,colour) {
    const [cx,cy]=xy(0,v+offset,radius);
    const w=Math.ceil(c*r),h=Math.ceil(Math.hypot(depth/2,rise)*r);
    for(let y=Math.floor(cy)-h;y<=cy+h;y++)for(let x=Math.floor(cx)-w;x<=cx+w;x++){
      const u=(x-cx)/c,z=(cy-y-depth*u/2)/rise,s=Math.hypot(u,z);
      if(s<=r&&s>=hole)B(colour(u,z,s),x,y);
    }
  }
  for(let k=-3;k<=3;k++)disc(k,radius,23,(u,z,s)=>
    s<24||k===-3?iron[0]:z<3?iron[1]:u<-3&&z>18?iron[3]:iron[2]);
  for(let i=0;i<4;i++){
    const a=.27+i*Math.PI/4,du=26*Math.cos(a),dz=26*Math.sin(a);
    const from=pt(-du,v+2,radius-dz),to=pt(du,v+2,radius+dz);
    L(oak[0],...from,...to,4);
    L(oak[near?4:3],...from,...to,3);
    L(oak[near?6:4],from[0],from[1]-1,to[0],to[1]-1);
  }
  disc(3,radius,22.7,(u,z,s)=>s>29?iron[0]:s>28?iron[1]:
    s<24?oak[2]:z>3?oak[5]:oak[4]);
  for(let i=0;i<4;i++){
    const a=.44+Math.PI*i/2;
    const at=r=>pt(Math.cos(a)*r,v+3,radius+Math.sin(a)*r);
    L(iron[1],...at(22),...at(29),2);
    B(iron[3],...at(26),2);
  }
  for(let k=1;k<=7;k++)disc(k,9,0,(u,z,s)=>s>8?iron[0]:z>2?oak[5]:oak[2]);
  disc(7,8,0,(u,z,s)=>s>6?oak[4]:s>4.5?iron[0]:z>1?iron[3]:iron[1]);
  B(iron[4],...pt(-2,v+7,radius+3),3);
  L(iron[4],...pt(-13,v-1,radius+27),...pt(-6,v-1,radius+29));
  B(iron[3],...pt(-27,v,radius+11),2,1);
  if(!near){
    L(iron[4],...pt(1,v-2,radius+30),...pt(10,v-2,radius+28));
    L(iron[3],...pt(10,v-2,radius+28),...pt(17,v-2,radius+25));
  }
}

// A board has an upper face, a cut end on the left and its long edge to the right.
function joinery({P,L}) {
  const face=(colour,...corners)=>P(colour,...corners.flatMap(t=>pt(...t)));
  const line=(colour,a,b,w=1)=>L(colour,...pt(...a),...pt(...b),w);
  function beam(u,U,v,V,z,Z,cap,end,side){
    const a=[u,v,Z],b=[U,v,Z],c=[U,V,Z],d=[u,V,Z];
    const e=[u,v,z],f=[u,V,z],g=[U,V,z];
    face(end,a,d,f,e);face(side,d,c,g,f);face(cap,a,b,c,d);
    for(const [l,r] of [[a,b],[b,c],[c,g],[g,f],[f,e],[e,a]])line(oak[0],l,r);
  }
  return {beam,line,face};
}
function cart(p){
  const {beam,line,face}=joinery(p);
  const [k,d,b,r,t,f,g,h]=oak;
  wheel(p,-track);
  p.L(oak[0],...pt(0,-track,radius),...pt(0,track,radius),9);
  p.L(oak[2],...pt(0,-track,radius),...pt(0,track,radius),6);
  beam(-24,23,22,29,29,40,r,b,b);
  beam(-10,10,27,34,24,39,t,r,d);
  for(const v of [-20,20]){
    // Parked handles rest on splayed feet. Grip tips project beyond both supports.
    beam(-59,-53,v-2,v+3,0,34,t,t,b);
    line(f,[-59,v-1,4],[-59,v-1,26]);
    beam(-61,-52,v-3,v+4,0,4,r,d,d);
    beam(-101,37,v-3,v+3,31,40,f,r,b);
    beam(-123,-99,v-3,v+3,32,40,g,f,r);
    line(h,[-122,v-1,40],[-105,v-1,40]);
    line(g,[-94,v-1,40],[-74,v-1,40]);
    for(const u of [-101,-63]){
      beam(u,u+4,v-4,v+4,30,41,iron[2],iron[2],iron[1]);
      line(iron[4],[u+1,v-4,41],[u+1,v+1,41]);
    }
  }
  beam(-50,-44,-29,29,35,41,r,r,b);
  beam(32,38,-29,29,35,41,r,r,b);
  beam(-49,39,-28,28,40,45,t,b,d);
  // Five load-bearing planks, slightly worn in the middle.
  for(let i=0;i<5;i++){
    const v=-25+i*10;
    face([r,t,f,f,t][i],[-48,v,45],[38,v,45],[38,v+10,45],[-48,v+10,45]);
    line(b,[-48,v,45],[38,v,45]);
    line(i>1?g:f,[-44,v+2,45],[33,v+2,45]);
    line(i===2?h:g,[-39+i,v+2,45],[-24+3*i,v+2,45]);
    if(i%2)line(r,[2+i,v+6,45],[22,v+6,45]);
    line(b,[-42,v+5,45],[-40,v+5,45]);
    line(b,[27,v+5,45],[29,v+5,45]);
  }
  // The far longitudinal board and the tail show their inner faces.
  beam(-50,40,-29,-25,41,61,g,r,b);
  line(r,[-43,-25,53],[37,-25,53]);
  line(d,[-44,-25,46],[38,-25,46]);
  line(h,[-38,-27,61],[-23,-27,61]);
  beam(36,40,-28,28,41,61,g,t,b);
  line(r,[36,-23,53],[36,26,53]);
  line(h,[37,-23,61],[37,19,61]);
  beam(-50,-46,-29,28,40,55,g,r,b);
  line(f,[-50,-24,53],[-50,25,53]);
  beam(-50,40,25,29,40,61,g,r,r);
  line(d,[-47,29,50],[38,29,50]);
  line(t,[-45,29,52],[34,29,52]);
  line(h,[-44,27,61],[-14,27,61]);
  line(f,[0,27,61],[23,27,61]);
  for(const u of [-51,34]){
    for(const v of [-30,24]){
      beam(u,u+6,v,v+6,36,65,g,t,b);
      beam(u-1,u+7,v-1,v+7,57,62,iron[3],iron[2],iron[1]);
      line(iron[4],[u,v,62],[u+3,v,62]);
      line(iron[3],[u+1,v+7,60],[u+3,v+7,60]);
      line(iron[1],[u,v+6,43],[u+6,v+6,43],2);
      beam(u,u+6,v,v+6,62,67,g,t,r);
      line(h,[u+1,v+1,67],[u+4,v+1,67]);
      p.B(iron[3],...pt(u+3,v+7,59),2);
    }
  }
  // Folded canvas over the tail. Keep the working surface open and its grain legible.
  const cloth=ramp('231c2f 2e304a 434966 566784 75889a a6ada6');
  const fold=(i,...corners)=>face(cloth[i],...corners);
  face(d,[12,-15,45],[36,-17,45],[36,16,45],[19,17,45],[14,9,45]);
  fold(0,[9,-15,46],[19,-15,49],[30,-17,49],[34,-17,63],[41,-17,63],[43,13,62],[32,15,61],[26,13,48],[13,14,47],[10,1,48],[12,-6,48]);
  fold(2,[10,-14,46],[15,-13,49],[30,-15,49],[34,-15,62],[40,-15,62],[41,12,62],[33,13,62],[25,12,49],[14,13,47],[11,1,48],[13,-6,48]);
  fold(3,[12,-13,48],[26,-14,49],[30,-13,51],[32,-6,56],[26,-7,49],[17,-7,48],[14,-4,48]);
  fold(4,[12,-13,48],[30,-14,50],[22,-11,49],[15,-9,49]);
  fold(3,[14,-1,48],[26,-6,48],[31,-5,54],[27,2,50],[23,7,48],[14,8,48]);
  fold(1,[25,-4,49],[34,-7,62],[32,-1,61],[28,2,49],[18,8,48],[20,4,49]);
  fold(4,[33,-15,62],[40,-15,62],[40,12,62],[34,12,62],[35,6,64],[32,-2,64]);
  line(cloth[5],[34,-12,63],[33,-4,63]);
  line(cloth[1],[14,6,48],[16,11,48]);
  wheel(p,track);
}

function cartShade({O,P}){
  const shadow=(colour,...corners)=>P(colour,...corners.flatMap(t=>pt(...t)));
  shadow(pools[3],[-50,-30,0],[66,-29,0],[83,4,0],[88,34,0],[34,46,0],[-39,26,0]);
  shadow(pools[2],[-52,-21,0],[48,-29,0],[67,16,0],[50,29,0],[-45,24,0]);
  shadow(pools[1],[-37,-18,0],[41,-22,0],[43,20,0],[-25,20,0]);
  for(const v of [-20,20]){
    shadow(pools[3],[-102,v-3,0],[-51,v-3,0],[-52,v+4,0],[-102,v+3,0]);
    const [x,y]=pt(-56,v,0);
    O(pools[1],x+5,y+1,13,4);O(pools[0],x,y,7,3);
  }
  for(const v of [-track,track]){
    const [x,y]=pt(0,v,0);
    O(pools[2],x+11,y+2,24,7);
    P(pools[1],x-22,y+6,x-12,y-2,x+5,y-5,x+12,y,x+2,y+3,x-13,y+8);
    P(pools[0],x-18,y+5,x-4,y-2,x+7,y-4,x+5,y+1,x-8,y+6);
  }
}
module.exports={cart,cartShade};
