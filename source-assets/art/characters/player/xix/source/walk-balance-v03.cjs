'use strict';
// Right heel strike at 0, left at 6. Keep the same foot travel and tempo as
// v02. One beat of compression, with the belt and breastplate moving together.
const rear=require('./walk-back-v02.cjs');
const forward=require('./walk-front-v02.cjs');
const profile=require('./walk-side-v02.cjs');
const {stamp,helm,freeHand,swordHand,arm,sword,contact,leg,cloak,outline}=rear.parts;
const {paper}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
function balance(i,state){
  const stride=state===true ? 0 : state==='gather' ? .5 : 1;
  const q=v=>Math.sign(v)*Math.floor(Math.abs(v)*stride+.25);
  const pick=values=>q(values[i%values.length]);
  const sink=pick([0,1,1,0,0,0]);
  const weight=pick([0,1,1,1,1,0, 0,-1,-1,-1,-1,0]);
  // Heavy cloth catches up below the waist. Keep the middle fold over the
  // spine rather than swinging the entire mantle across the shoulder line.
  const drift=pick([-1,-1,-1,0,0,1, 1,1,1,0,0,-1]);
  const hem=pick([-1,0,0,0,0,-1]);
  const near=pick([1,1,1,0,0,0,0,0,0,0,0,1]);
  const far=pick([0,0,0,0,0,1,1,1,1,0,0,0]);
  return {pick,sink,weight,drift,hem,near,far};
}

function back(i,state=false){
  const {pick,sink,weight,drift,hem,near,far}=balance(i,state);
  const p=paper(128,128);
  const guard=-14+weight;
  const grip=64+sink;
  const handX=18+pick([0,0,0,0,1,1,1,1,1,0,0,0]);
  const handY=67+pick([3,3,3,2,1,0,-2,-2,-2,-1,0,2]);
  const elbowY=57+pick([1,1,1,1,0,0,-1,-1,-1,-1,0,1]);
  const elbowX=17+pick([0,0,0,0,0,1,1,1,1,0,0,0]);
  p.A(64,0,()=>{
    for(const side of [1,-1])leg(p,side,contact(i,side,state),weight,sink,state);
    // The underside is continuous between the elbows. The dark cloth
    // cannot poke through the ends of a glove or alternate with the ground.
    p.P('#16131c',-12,45,12,45,16,59,16,71,9,78,-11,78,-17,70,-16,59);
    p.P('#301925',-11,47,11,47,15,59,15,70,8,76,-10,76,-16,69,-15,59);
    // Each gauntlet stays with its own sleeve for the entire stride,
    // including the instant at which a foot plant changes the support side.
    arm(p,-1,45+far,-18,56+sink,guard-4,grip+2);
    sword(p,guard,grip,11+weight);
    stamp(p,guard-8,grip+1,swordHand);
    arm(p,1,45+near,elbowX,elbowY,handX,handY);
    stamp(p,handX-4,handY,freeHand);
    p.A(0,sink,()=>{
      // A narrow fold on the sword side rides the sling, inside the
      // scabbard's silhouette. No detached panel beyond the elbow.
      const x=-18+weight, y=84+hem-sink;
      p.P('#16131c',-11,44,-13,54,-15,64,x+2,73,x,y-1,x+3,y-3,x+2,y+1,-11,y-3,-8,49);
      p.P('#49202b',-11,45,-12,55,-14,64,x+3,73,x+2,y-4,x+5,y-6,x+4,y-1,-11,y-4,-9,49);
      p.P('#682733',-11,51,-12,61,x+5,73,x+2,y-5,x+5,y-8,-9,59);
      p.T('#8b3740',-13,63,x+5,72,x+4,76);
      cloak(p,0,drift,hem-sink,0);
      stamp(p,-11,13,helm);
    });
  });
  outline(p);
  return p.s;
}

function front(i,state=false){
  const {pick,sink,weight,drift,hem,near,far}=balance(i,state);
  // Keep the gorget, chin and clasp centred on the cuirass. Let the arms
  // swing past it instead of shifting the neck with each shoulder.
  const stride=pick([-3,-3,-3,-2,-1,0,0,0,-1,-1,-2,-3]);
  const reach=-16+pick([-1,-1,-1,0,1,1,1,1,0,0,-1,-1]);
  return forward.front(i,state,{
    hip:sink,chest:sink,head:sink,lean:-weight,sway:0,chin:0,swivel:0,
    turn:0,rightShoulder:far-sink,leftShoulder:near-sink,reach,stride,wrist:50+stride,
    ring:0,angle:1+pick([0,0,1,1,1,0,0,0,-1,-1,-1,0]),
    wave:-drift,edge:-drift,hem:-1+hem-sink
  });
}

function side(i,dir,state=false){
  const {pick,sink,hem}=balance(i,state);
  const turn=pick([1,1,1,0,-1,-1,-1,-1,-1,0,1,1]);
  // Forward inclination is constant through the step. Settle the heel
  // without nodding the head or thrusting the shoulder forward twice.
  return profile.side(i,dir,state,{
    down:sink,breast:sink,gaze:sink,lean:state===true?0:1,neck:state===true?0:state?1:2,
    turn,guard:7-turn,drop:state?24:23-sink,
    elbow:-2+pick([-4,-4,-3,-1,1,3,5,5,4,2,0,-3]),
    wrist:pick([-6,-6,-5,-2,2,6,9,10,9,5,1,-3]),
    wristY:68+pick([-1,-1,-1,-1,-1,-2,-3,-4,-4,-3,-2,-1]),
    coverFarArm:true,fold:0,ripple:0,
    edge:-23+pick([-4,-4,-5,-5,-4,-3]),
    low:state?85:84+hem,mid:86+pick([0,0,-1,-1,0,0])
  });
}

const finish=require('./walk-seams.cjs');
module.exports={front,side,back,finish};
