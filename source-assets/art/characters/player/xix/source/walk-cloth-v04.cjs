'use strict';
// C01 on the v01 walk. Draw each view in its own local frame. The movement
// at the belt, the large pleats and the free corners have different phases.
const {paper,ink,ramp}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const cloth=ramp('301925 49202b 682733 8b3740 ae5150');
const [inside,dark,red,lit,light]=cloth;
const tones=new Map(cloth.map(c=>[parseInt(c.slice(1),16),c]));

// Trace only the cloth, before the arm or the leg in front is drawn. This
// gives the moving cuts a one-pixel edge even when a crease narrows to a tip.
function panel(draw){
  return ({B},...pose)=>{
    const p=paper(128,128);
    p.A(64,0,()=>draw(p,...pose));
    const {data,stride}=p.s;
    for(let y=32;y<=92;y++)for(let x=-36;x<=36;x++){
      const j=y*stride+4*(64+x)+4;
      if(data[j])B(tones.get(data.readUInt32BE(j-3)>>>8),x,y);
      else if(data[j-4]||data[j+4]||data[j-stride]||data[j+stride])B(ink,x,y);
    }
  };
}

// Reference beat: wearer's right heel at 0. The rear view has positive x
// towards his right. The outward kick of each half is led by the leg behind.
function folds(i,still){
  const at=(keys,delay=0)=>still ? 0 : keys[(i+12-delay)%keys.length];
  const weight=[0,.6,1,1,1,.6,0,-.6,-1,-1,-1,-.6];
  const drop=[0,1,1,0,-1,-1];
  return {
    waist:at(weight), pleat:at(weight,1), skirt:at(weight,2), tip:at(weight,3),
    bend:at(drop,1), sink:at(drop,2), trailing:at(drop,3),
    left:at([1,1,.7,.25,0,0,0,0,0,0,.25,.7]),
    right:at([0,0,0,0,.25,.7,1,1,.7,.25,0,0])
  };
}

// A continuous lining behind both sleeves. The outer panel is always in
// front of them. No free flap on the far side of the sword hand.
function lining({P}){
  P(ink,-12,44,12,44,17,58,15,73,9,77,-11,77,-19,82,-17,66,-17,58);
  P(inside,-11,46,11,46,16,58,14,72,8,76,-10,76,-18,80,-16,66,-16,58);
}

function rear({P,T,A},i,still,torso,bob){
  const {waist,pleat,skirt,tip,bend,sink,trailing,left,right}=folds(i,still);
  // Keep the collar on the shoulder line. Below it draw relative to the
  // ground, so a falling shoulder does not yank both corners down with it.
  A(-torso,-bob,()=>{
    const a=torso, b=waist, c=pleat*1.5, d=skirt*2, e=tip*1.75;
    const l=-16.5+e-.5*left, r=17+e+right;
    const y=85+trailing-2*left, z=84+trailing-2*right;
    const split=79+sink+.8*(1-left-right), mid=.5+d;
    const la=-13+b, ra=12+b, lb=-14+c-left, rb=13+c+right;
    const lc=-15+.7*d-.5*left, rc=15+.8*d+right;
    // The folds finish at different lengths. The centre opens a little
    // over the calf that is pushing off, with a short frayed return.
    P(dark,a-11,40+bob,a+10,40+bob,ra-1,54,rb-1,64,rc-1,73,r,z-4,
      r-4,z-5,r-3,z,r-8,z-1,mid+4,split+2,mid,split-3,
      mid-4,split+2,l+9,y-1,l+5,y-2,l+2,y,l+3,y-4,l,y-3,lc+1,74,lb+1,64,la+1,54);
    P(red,a-11,40+bob,a+10,40+bob,ra-1,54,rb-1,64,rc-1,73,r,z-4,
      r-5,z-6,r-5,z-2,mid+6,split+1,mid+1,split-6,mid-2,split-1,
      mid-6,split+1,l+6,y-4,l+3,y-3,l+4,y-9,l,y-3,lc+2,72,lb+1,64,la+1,54);
    // Broad planes, with the strongest light on the upper left.
    P(lit,a-10,41+bob,a+9,41+bob,b+7,52,c+4,61+bend,d+7,71+sink,
      mid+7,split,mid+3,split-2,mid+1,split-9,mid-2,split-4,
      d-8,y-7,l+5,y-4,lc+6,70,lb+3,60+bend,la+2,54);
    // Left return. The narrow lit ridge rolls out of its shadow above the
    // belt, then curves round the hip and opens on the left push-off.
    P(dark,a-10,44+bob,b-9,53,c-10,63,lc+5,71,l+4,y-6,l+1,y-2,
      lc+2,71,lb+2,63,la+2,53);
    P(lit,a-9,46+bob,b-7,54,c-8,63+bend,lc+7,71,l+6,y-6,l+4,y-4,
      lc+5,70,c-10,62,b-9,52);
    T(light,a-9,49+bob,b-9,54,c-9,60+bend);
    T(lit,la+2,55,lb+2,64,lc+1,72,l+1,y-7);
    P(red,a-6,48+bob,b-3,53,c-4,59+bend,d-7,69+sink,l+8,y-7,
      l+6,y-5,d-9,71,c-8,64,b-6,57);
    T(light,b-4,57,c-6,63+bend,d-7,68+sink);
    T(lit,l+5,y-4,l+8,y-6,l+11,y-7);
    // A loose diagonal leads from the collar into the centre crease.
    P(light,a-7,45+bob,a-2,47+bob,a+3,48+bob,b,50+bob,b-4,50+bob,b-5,54,b-7,56);
    P(red,a-10,43+bob,a-6,44+bob,b-3,50+bob,a-8,47+bob);
    T(red,a-8,46+bob,a-5,48+bob,a+1,49+bob,a+6,47+bob);
    T(light,a-7,45+bob,a-5,47+bob,a-2,48+bob);
    T(red,b-7,50+bob,b-4,53,b,53);
    P(red,a+4,48+bob,b+2,56,c+1,62+bend,d+1,69+sink,mid-1,split-7,
      mid-5,split-2,mid-3,split-8,c-2,63+bend,b,55);
    T(red,c,58+bend,c-3,65+bend,d-3,70+sink);
    T(dark,mid+1,split-7,mid+3,split-3,mid+6,split);
    // The return at the free hand is in shade. It fans out later than the
    // top ridge and closes back against the leg as the other foot lands.
    P(dark,a+9,44+bob,ra-2,53,rb-3,63,rc-5,71,r-2,z,r-6,z-1,
      rc-8,72,c+7,64,b+7,54);
    P(red,a+4,48+bob,b+5,54,c+7,63+bend,rc-7,71,r-6,z-3,
      d+6,74+sink,c+3,64+bend);
    P(lit,a+9,49+bob,ra-1,54,rb-1,64,rc-2,72,r,z-5,
      rc-4,74,rb-3,65,ra-3,54);
    T(red,rc-6,73,r-6,z-4,r-5,z-2);
  });
}

// Side view. Positive x is forward. The near and far legs pass the cloth
// six frames apart. Follow the belt first, the knee next, and the loose
// edge last. Each corner turns back at a different point in the stride.
function profile({P,T},i,still,right,down,hem){
  const {bend,sink,trailing,left,right:other}=folds(i,still);
  const kick=right?left:other, reach=right?other:left;
  const drag=still?0:1;
  const ridge=-17-drag-.7*bend-.4*kick, hip=-19-3*drag-sink-.5*kick;
  // The point turns upward just after its outward arc. The middle notch
  // has already started to fall by then. Give the torn edge some thickness.
  const [trail,lift,fold,roll,curl]=hem??[0,0,0,0,0];
  const point=-24-5*drag-trailing-.7*kick-trail;
  const y=83+bend-.6*kick-lift;
  const corner=-18-5*drag-1.2*sink-.6*kick-fold, z=86-sink-.75*reach-roll;
  const notch=Math.min(y-1,z-3);
  const bottom=-14-2*drag-bend-reach, h=86+bend-1.5*reach;
  // Inside edge is tucked under the skirt armour and remains in the
  // shadow of the near arm. Cloth never obscures the near glove or boot.
  P(dark,-3,37+down,-10,38+down,-13,44+down,ridge+1,57,hip+1,69,
    point+4+curl,y-5+curl,point+2,y-1,corner+2,notch-2,corner+1,z-1,corner+3,z-2,
    bottom,h,-10,83+down,-5,75,-5,44);
  P(red,-7,39+down,-11,42+down,ridge+1,57,hip+1,69,
    point+4+curl,y-5+curl,point+2,y-1,corner+2,notch-2,corner+1,z-1,
    corner+4,z-4,hip+7,68,ridge+4,54);
  // A broken highlight tracks the outward-facing side of the thick pleat.
  if(hem){
    // Follow one continuous rolled edge. The bevel must stay inside the
    // same contour as the fabric even at the highest point of the return.
    const u=point+4+curl, v=y-6+curl;
    P(red,hip+1,68,u,v,point+1,y,corner+2,notch-2,hip+7,68);
    P(lit,hip+1,68,u,v,point+2,y-2,u+2,v,hip+3,68);
    T(right?lit:red,hip+1,69,u+1,v);
  }else{
    P(lit,-12,44+down,ridge+3,56,hip+3,65,point+6,y-8,
      point+2,y-2,point+4,y-7,hip+1,68,ridge+2,57);
    T(right?lit:red,-12,44+down,ridge+1,57,hip+1,69,point+4,y-6);
  }
  P(dark,ridge+5,55,hip+5,66,corner+1,z-9,point+4+curl,y-4+curl,
    corner+2,z-6,hip+7,67);
  T(lit,corner+1,z-3,corner+2,z-6,hip+6,70);
  P(red,ridge+7,51,hip+8,65,bottom+1,h-9,bottom,h-1,
    -11,81+down,-10,70,-9,54);
  P(inside,-9,53,-10,66,-12,74,bottom+1,h,-9,82,-6,66);
  T(red,bottom,h-2,bottom-1,h-6,hip+7,69);
  P(red,point+4+curl,y-6+curl,point+1,y,point+4,y-1,corner,notch-2);
  P(dark,corner+1,z-5,corner,z,corner+3,z-1,corner+3,z-5);
  T(red,corner+2,z-4,corner+1,z-2);
}

// Front: the inner face is dark. Only the two returns beyond the gauntlets
// catch direct light. Keep both behind the legs, the sword and the hands.
function front({P,T},i,still,sway,down){
  const {waist,pleat,skirt,tip,bend,sink,trailing,left,right}=folds(i,still);
  const a=sway, l=-20-waist, r=25-.7*waist;
  const m=-21-pleat-right, n=26-pleat+left;
  const x=-23-1.4*tip-2*right, y=83+trailing-1.5*right;
  const edge=29-1.9*tip+left, z=85+trailing-2*left;
  const near=-17-1.6*skirt, far=21-1.7*skirt;
  const h=85+sink-right, k=86+sink-left;
  P(inside,a-10,40+down,a+11,38+down,a+18,45+down,r-1,55,n-1,69,
    edge-1,77,edge,z-3,edge-4,z-5,edge-2,z,edge-6,z-2,far,k+1,
    14,k-1,4,80+bend,0,78+bend,-8,81+bend,-14,h-1,near,h,near+1,81+sink,
    x,y-1,m+1,69,l+1,53,a-15,45+down);
  P(dark,l+1,55,m+1,69,x,y-1,near+2,79+sink,near+1,h,-12,h-2,-8,70);
  P(red,l+2,56,m+2,69,x+1,y-2,near,78+sink,-15,70+bend);
  T(lit,x+2,y-4,m+4,75+sink,m+4,72);
  T(red,near+2,h-2,near+4,78+sink);
  P(dark,a+13,42+down,a+18,45+down,r-1,55,n-1,69,edge-1,77,edge,z-3,
    edge-4,z-5,edge-2,z,edge-6,z-2,far,k+1,15,k-1,12,66);
  P(red,a+13,43+down,a+18,45+down,r-1,55,n-1,69,edge-1,77,edge,z-3,
    edge-4,z-5,edge-2,z-1,edge-6,z-4,far,73+sink);
  P(lit,r-5,50+down,r-2,55,n-2,69,edge-2,76,edge,z-4,
    edge-5,z-9,n-4,67);
  P(red,14,65,16,70+bend,far-3,k-1,14,k-2,11,74);
  T(inside,14,72,far-5,82+sink,far-4,k-2);
  T(red,far-3,k-1,far-1,k-3,far,k);
  T(lit,far+1,k-6,far+3,k-3);
  P(dark,x+1,y-5,x-1,y,x+2,y-1,x+4,y-4);
  T(red,x+3,y-5,x+1,y-2);
  P(red,edge-3,z-6,edge+1,z-2,edge-3,z-3);
  P(dark,edge-4,z-6,edge-1,z,edge-4,z-1,edge-5,z-4);
  T(red,edge-4,z-5,edge-3,z-2);
}

module.exports={rear:panel(rear),lining,profile:panel(profile),front:panel(front)};
