'use strict';
// v11. Local edits in the v10 pixel grid. The valley never adopts the
// contrast of the courtyard woodwork. Keep the tree silhouettes in front.
const {ramp}=require('../paper.cjs');

function valley({s,B,T,P}){
  const warm=ramp('986f75 ac8176 bf9176 c89f79 d5af79 e5bf79');
  const clay=ramp('976e70 af7f71 bd8a73 cf9875 dfa776');
  const haze=ramp('ad7c73 bc8773 ca9375 dba379 e5b581');
  // A low ridge just beyond the left canopy. Its gable disappears
  // behind the upper branches of the existing poplar.
  const prior=Buffer.from(s.data);
  const foliage=new Set([0x423959,0x554665,0x6b5367,0x81616b,0x69546a,0x785f72,0x976e70,0xaf7f71,0xbd8a73,0xcf9875]);
  P(haze[1],1016,60,1029,42,1052,42,1065,60,1065,69,1016,69);
  P(haze[0],1016,60,1029,42,1052,42,1040,60);
  P(haze[2],1041,60,1052,44,1064,60,1064,69,1041,69);
  T(haze[1],1039,61,1052,43,1063,58);
  B(haze[3],1028,41,24,2);B(haze[1],1026,47,9);
  B(haze[1],1022,53,14);B(haze[0],1018,60,25,2);
  B(haze[1],1050,54,4,7);
  for(let y=40;y<=69;y++)for(let x=1016;x<=1065;x++){
    const i=y*s.stride+4*x+1,c=prior.readUInt32BE(i)>>>8;
    if(foliage.has(c))s.data.writeUInt32BE(prior.readUInt32BE(i),i);
  }

  // The roof on the right has a steeper pitch and a short chimney set
  // into the upper courses. The existing eaves and facade stay in place.
  P(warm[1],1211,67,1231,34,1280,34,1280,49,1273,54,1249,55,1222,58);
  T(warm[0],1211,67,1231,34,1279,34);
  P('#b48877',1220,54,1232,35,1279,35,1279,41,1241,42,1228,47);
  B(warm[3],1230,32,50,3);B(warm[4],1231,32,22);
  B(warm[2],1229,40,14);B(warm[2],1255,41,13);
  B(warm[0],1246,45,24);B(warm[2],1224,49,11);
  B(warm[1],1233,48,22,3);B(warm[2],1241,49,7);
  B(warm[0],1236,26,7,15);B(warm[3],1236,26,4,15);
  B(warm[2],1235,24,9,3);B(warm[4],1235,24,8);
  B(warm[1],1241,25,3,2);B(warm[1],1237,30,2);
  for(let y=46;y<=54;y++)for(let x=1272;x<1280;x++){
    const i=y*s.stride+4*x+1;
    if(foliage.has(prior.readUInt32BE(i)>>>8))s.data.writeUInt32BE(prior.readUInt32BE(i),i);
  }

  // Paired window in the right house, shuttered bay across the way.
  B(warm[3],1224,75,25,14);
  for(const x of [1230,1237]){
    B(warm[1],x,77,5,10);B(warm[0],x,78,1,8);
    B(warm[2],x+1,78,3,8);B(warm[4],x+1,81,2,5);
  }
  B(warm[2],1229,76,14);B(warm[2],1229,87,14,2);B(warm[4],1230,87,9);
  B(clay[2],1134,81,12,11);
  B(clay[0],1137,82,6,10);B(clay[1],1138,83,4,9);
  B(clay[3],1135,84,2,6);B(clay[3],1143,85,2,6);
  B(clay[4],1136,92,7);
}

function slate({A,B,P,T}){
  // Five settled tiles. The head laps stay in place, only the toes
  // hang one or two pixels lower than the neighbours.
  const cold=ramp('222c46 2c3854 374362 415073 566788 657898');
  const faded=ramp('28304e 333f5a 434e68 505e77 60728e 7585a0');
  const newBlue=ramp('20283f 2a3350 34405e 3e4b68 485875 5c6984');
  for(const [x,y,c,offset] of [
    [452,88,faded,1],[680,22,cold,1],[740,88,newBlue,2],
    [860,62,faded,2],[956,36,newBlue,1]
  ])A(x,y,()=>{
    // The broad lit plane breaks at the worn corner. Shadow follows it.
    P(c[0],1,-6,22,-7,23,-2,20,offset+2,5,1,1,-2);
    P(c[3],1,-7,20,-7,22,-4,20,offset-1,6,offset,2,-2);
    P(c[2],21,-7,22,-7,22,-3,20,offset-1,13,offset,18,-4);
    if(x===452||x===956)P(c[4],3,-6,12,-6,10,-4,5,-4,3,-3);
    else if(x===860)P(c[4],12,-6,20,-6,17,-4,10,-2,9,-4);
    else B(c[4],4,-5,5);
    T(c[4],2,-4,2,-3,5,-1,15,offset-1);
    B(c[1],12,offset+1,8);B(c[4],18,offset-2,2);
    if(x===740){
      T(c[1],15,offset,17,offset-2,19,offset-3);
      B(c[2],15,0,5);B(c[4],16,-2,2);
    }else if(offset===2){
      P(c[1],7,offset,10,offset-3,15,offset);
      T(c[4],7,offset-1,10,offset-4,13,offset-2);
    }
  });
  // Broken lower bevels and short hairlines stop at the lap.
  for(const [x,y,c,step] of [
    [521,76,cold,-1],[779,36,cold,-1],
    [833,75,cold,1],[931,74,faded,-1],[973,61,cold,1]
  ])A(x,y,()=>{
    if(x===833||x===973){
      T(c[2],-3,-1,-2,-2,2,-2,4,-3);
      B(c[1],-2,-1,7);B(c[4],0,-3,3);
      return;
    }
    P(c[1],-5,0,-2,-2,2,-3,5,0,2,1,-3,1);
    T(c[4],-5,-1,-2,-3,2,-4);
    T(c[2],0,-3,2*step,-5,step,-7);
    B(c[3],step*2,-6,2);B(c[0],-2,0,4);
  });
}
function roofs(p,name){
  if(name==='09_roof')slate(p);
  if(name==='05_valley')valley(p);
}
module.exports={roofs};
