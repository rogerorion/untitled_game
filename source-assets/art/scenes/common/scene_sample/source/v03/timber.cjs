'use strict';
const {ramp,dice}=require('../paper.cjs');
const {pools}=require('../v02/light.cjs');
const {shingles:roof,timber:beams}=require('../v02/stonework.cjs');
function timber(p){
  const {B,P,T,L,A}=p;
  // The old seat lived on this layer, separate from the other woodwork.
  beams({...p,A:(x,y,f)=>{if(y!==365)A(x,y,f);}});
  const w=ramp('1b1527 2c1c30 442534 603339 7c3f37 995036 b56b3d cf8847 ecad58');
  A(408,365,()=>{
    for(const x of [-41,40]){
      B(w[0],x-4,-24,11,15);B(w[2],x-3,-21,8,11);
    }
    B(w[0],-43,-16,88,8);B(w[2],-42,-15,86,5);B(w[4],-34,-14,71,2);
    B(w[3],-31,-12,23);
    for(const d of [-1,1]){
      const x=d*40;
      L(w[0],x,-18,x+d*4,-4,10);L(w[3],x,-15,x+d*4,-4,8);
      L(w[6],x-2,-15,x+d*4-2,-4,2);
      L(w[0],x-d*13,-18,x,-7,5);L(w[3],x-d*13,-18,x,-8,3);
      B(w[0],x+d*4-6,-5,13,5);B(w[4],x+d*4-5,-4,11,2);
    }
    P(w[0],-55,-20,-53,-36,51,-36,55,-33,56,-14,53,-13,-53,-13,-55,-14);
    B(w[3],-54,-19,108,5);B(w[2],-53,-15,106,2);B(w[4],-53,-18,99);
    for(const [t,k] of [[-35,6],[-27,5]]){
      B(w[1],-53,t,107,8);B(w[k],-52,t,105,7);
      B(w[k+1],-52,t,97);B(w[k-1],46,t+2,7,4);
      B(w[k-1],8,t+4,19);B(w[k-1],21,t+3,13);
      for(const x of [-40,39]){B(w[2],x,t+2,2,2);B(w[k+1],x,t+2,2);}
    }
    T(w[3],-53,-24,-42,-24,-38,-23,-26,-23,-23,-21,-17,-21);
    B(w[7],-47,-21,28);B(w[8],-39,-21,8);B(w[6],-9,-22,12);
    B(w[5],-48,-33,34);B(w[5],-35,-32,12);
    P(w[2],29,-17,37,-22,48,-23,43,-19,50,-18);
    B(w[5],30,-18,8);B(w[3],41,-21,10);
    T(w[7],-54,-21,-54,-31,-52,-34,-41,-34);
    B(w[5],-25,-16,11);B(w[1],13,-16,29);
    // A shaded end and a small split in the nearer board.
    T(w[3],-44,-27,-41,-24,-40,-21,-35,-19);
    B(w[4],-54,-33,3,11);B(w[4],51,-32,2,9);
  });
}
function benchCast({O,P,B}){
  for(const x of [364,452]){
    P(pools[2],x-5,352,x+7,347,x+31,362,x+40,366,x+34,371,x+13,368,x-3,364);
    O(pools[1],x+2,363,10,4);O(pools[0],x,364,7,2);
  }
  P(pools[2],372,347,467,343,494,356,491,364,401,363);
  B(pools[1],364,347,94,6);
}
function shingles(p){
  roof(p);
  // Thin, broken mortar and wet slate. Keep the eave deep, but let broad
  // areas of the roof recede behind the carved fascia and the autumn tree.
  const {s,P,B,T}=p;
  const r=dice(313);
  for(let y=0;y<94;y++)for(let x=386;x<998;x++){
    const i=1+y*s.stride+x*4;
    const q=s.data.readUInt32BE(i)>>>8;
    if(q===0x14172c&&((x+y/2)%107<90||y<33))s.data.writeUInt32BE(0x1f2640ff,i);
    if(q===0x221c32)s.data.writeUInt32BE(0x352435ff,i);
  }
  for(let j=0;j<8;j++)for(let x=296-(j%2)*12;x<992;x+=24){
    const y=82-j*13;
    if(x<437||x>965||r(0,6)>1)continue;
    const c=x>560||y>46?'#566887':'#916050';
    B(c,x+4,y+12,r(4,11));B(c,x+6,y+13,r(3,5));
  }
  for(const [x,y] of [[788,56],[812,56],[800,43]]){
    P('#212335',x+1,y+10,x+22,y+9,x+22,y+17,x+20,y+19,x+4,y+19,x+1,y+17);
    P('#555160',x+2,y+10,x+21,y+10,x+21,y+16,x+19,y+18,x+5,y+18,x+2,y+16);
    T('#807175',x+2,y+11,x+2,y+16,x+5,y+18,x+11,y+18);B('#676173',x+5,y+12,8);
  }
}
module.exports={timber,benchCast,shingles};
