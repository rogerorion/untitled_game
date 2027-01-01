'use strict';
// A pegged oak settle, turned slightly towards the open court. Project the joinery
// onto the character grid one face at a time. The upper corners of its posts lean back.
const {ramp}=require('../paper.cjs');
const {pools}=require('../v02/light.cjs');
const oak=ramp('1a1528 301d30 492536 673439 85433a a2583e bc7345 d78b48 eda85d f5c47d');
const iron=ramp('201b2d 383144 534550 81706a b99a74');
const ends=[0,89];
const X=(u,v)=>355+u+Math.round(v/6);
const Y=(u,v,h=0)=>347+v-Math.round(u/8)-h;

function benchCast({P,O}){
  // The rails cast narrow parallel shadows across the join of turf and paving.
  P(pools[3],354,346,441,333,462,335,473,343,473,361,466,366,390,377,358,369);
  P(pools[2],358,347,446,338,469,344,471,355,458,363,374,373,358,365);
  P(pools[1],353,344,446,334,451,357,371,366,357,367);
  P(pools[2],355,348,447,336,449,350,373,359,357,358);
  P(pools[3],355,363,373,359,393,372,384,377,360,369);
  for(const u of ends)for(const v of [0,21]){
    const x=X(u,v),y=Y(u,v);
    O(pools[1],x+2,y,10,4);O(pools[0],x,y-1,7,3);
  }
}
function bench(p){
  const {P,T,B}=p,c=oak;
  const pt=(u,v,h)=>[X(u,v),Y(u,v,h)];
  // Strips parallel to the long rim all use the same tread positions.
  function strip(col,a,b,v,h,t=1){
    for(let u=a;u<=b;u++){
      const x=X(u,v);
      B(col,x,Y(x-355,v,h),1,t);
    }
  }
  function peg(x,y,lit){
    B(iron[0],x-1,y-1,3,3);B(iron[1],x-1,y-1,2,2);
    B(iron[lit?4:3],x-1,y-1,2);
  }
  function upright(u,v,h){
    const x=X(u,v),y=Y(u,v);
    P(c[0],x-5,y-h,x+4,y-h,x+5,y-2,x+3,y,x-4,y+1,x-6,y-2);
    B(c[2],x-4,y-h+2,8,h-3);
    B(c[3],x-4,y-h+2,3,h-5);
    B(c[4],x-3,y-15,2,10);
    B(c[1],x-4,y-4,8,3);B(c[3],x-3,y-4,6);
    if(v===0){
      P(c[0],x-5,y-23,x-7,y-h-2,x-5,y-h-5,x+2,y-h-5,x+4,y-h-2,x+4,y-21);
      B(c[3],x-5,y-h-2,8,h-19);B(c[5],x-5,y-h-1,2,11);
      B(c[2],x+1,y-h-2,2,h-19);B(c[6],x-5,y-h-4,7,2);
      B(c[7],x-5,y-h-4,4);
    }
  }
  for(const u of ends)upright(u,0,45);

  // Shallow raised shoulder, chamfered ends, board grain and iron pins.
  for(let u=-2;u<=91;u++){
    const rise=u<6||u>83?0:u<10||u>79?1:u<18||u>71?2:3;
    const x=X(u,-1),y=Y(u,-1,42+rise);
    B(c[0],x,y,1,14+rise);
    B(c[4],x,y+1,1,11+rise);
    B(c[2],x,y+11+rise,1,2);
    B(c[6],x,y+1,1,2);B(c[5],x,y+4);
    if(u<2||u>88)B(c[2],x,y+3,1,7);
  }
  strip(c[5],9,26,-1,35,2);strip(c[3],8,44,-1,34);
  strip(c[3],53,82,-1,40);strip(c[6],38,60,-1,36);
  strip(c[4],47,70,-1,36);strip(c[5],65,74,-1,33);
  strip(c[5],11,78,-1,30);
  for(const u of [4,85])peg(...pt(u,-1,36),true);
  for(const u of [0,89]){
    strip(c[2],u-2,u+2,0,29,7);
    strip(c[5],u-1,u,0,28,5);
  }
  // Side rails beneath the seat and a pair of knee braces under the apron.
  for(const u of ends){
    P(c[0],...pt(u-5,0,18),...pt(u+4,0,18),...pt(u+3,21,11),...pt(u-4,21,9));
    P(c[2],...pt(u-3,0,17),...pt(u+3,0,16),...pt(u+2,21,12),...pt(u-3,21,11));
    upright(u,21,21);
    const d=u===0?1:-1;
    P(c[0],...pt(u,21,17),...pt(u+20*d,21,17),...pt(u+6*d,21,5),...pt(u+2*d,21,5));
    P(c[2],...pt(u+4*d,21,16),...pt(u+16*d,21,16),...pt(u+6*d,21,7),...pt(u+4*d,21,7));
    T(c[4],...pt(u+4*d,21,8),...pt(u+13*d,21,15));
  }
  strip(c[0],-4,93,22,20,7);strip(c[2],-3,92,22,18,4);
  strip(c[3],6,66,22,16);
  // Three separate boards, with darker reveals between their sunlit top planes.
  P(c[0],...pt(-9,0,23),...pt(98,0,23),...pt(99,24,22),...pt(98,24,17),...pt(-8,24,17),...pt(-9,24,18));
  for(const v of [1,9,17]){
    const a=-9,b=98;
    P(c[3],...pt(a+1,v,22),...pt(b,v,22),...pt(b,v+7,22),...pt(b-1,v+7,19),...pt(a+1,v+7,19));
    for(let j=0;j<8;j++){
      const t=v+j;
      strip(j===0?c[1]:c[v===9?5:6],a+1,b-1,t,22);
      if(j===1||j===2)strip(c[4],a+1,b-2,t,22);
      if(j===7)strip(c[7],a+2,b-3,t,22);
      strip(c[4],a+1,4,t,22);strip(c[4],86,b-1,t,22);
    }
  }
  strip(c[3],-7,96,24,21,3);strip(c[4],4,72,24,21);
  strip(c[5],30,45,24,21);strip(c[6],-6,14,24,21);
  strip(c[2],-7,-5,24,21,3);strip(c[2],93,96,24,21,3);
  // Leaf-filtered sunlight breaks over the backboard and repeated plank edges.
  P(c[6],368,302,379,300,380,302,387,302,383,304,389,306,381,307,376,304,370,305);
  B(c[6],388,307,6,2);B(c[5],392,305,6,2);
  T(c[7],372,301,381,300,384,302,390,302);
  T(c[5],397,308,408,307,412,305,425,304);
  B(c[3],398,306,7);B(c[6],401,307,4);
  T(c[2],446,298,437,298,433,300,426,300);B(c[6],429,301,4);
  strip(c[7],56,66,-1,44);strip(c[5],54,75,-1,42);
  strip(c[8],20,36,-1,44);
  strip(c[7],36,50,5,22,2);strip(c[8],36,41,5,22);
  strip(c[4],64,89,4,22,2);strip(c[5],70,82,4,22);
  strip(c[7],40,64,12,22,3);strip(c[8],53,61,12,22);
  strip(c[7],53,74,20,22,3);strip(c[8],55,62,20,22);
  strip(c[8],44,58,15,22);strip(c[8],68,79,24,22);
  strip(c[7],58,67,24,20);strip(c[6],62,78,24,19);
  strip(c[3],81,91,8,22);strip(c[5],15,31,4,22);
  strip(c[5],4,13,21,22,2);strip(c[5],17,33,19,22);
  strip(c[4],14,25,5,22);strip(c[4],34,47,14,22);
  strip(c[6],14,26,15,22);strip(c[7],17,29,23,22);
  T(c[3],347,327,355,327,358,326,364,326,367,327);
  for(const u of [1,89]){
    peg(...pt(u,6,22),false);peg(...pt(u,21,22),true);
  }
  // Short palm rails let the last part of each seat board project beyond the feet.
  for(const u of ends){
    const x=X(u,0),y=Y(u,0);
    // Only the left rail can project across the seat. The other shadow falls on the paving.
    if(!u)P(c[2],x-1,y-23,x+3,y-24,x+21,y-9,x+14,y-7,x+7,y-13);
    else P(c[3],x-1,y-23,x+3,y-24,x+11,y-18,x+11,y-9,x+7,y-13);
    B(c[0],x-1,y-20,9,17);B(c[3],x,y-18,7,14);B(c[2],x+5,y-17,2,13);
    B(c[5],x+1,y-13,2,8);B(c[2],x+1,y-17,5,4);
    P(c[0],x-6,y-31,x+3,y-32,x+8,y-14,x+8,y-10,x+6,y-8,x,y-8,x-4,y-17);
    P(c[2],x-5,y-30,x+2,y-30,x+7,y-14,x+7,y-10,x+1,y-9,x-3,y-17);
    P(c[5],x-5,y-30,x+2,y-30,x+6,y-14,x,y-13,x-4,y-20);
    P(c[6],x-5,y-29,x-2,y-30,x+1,y-21,x+4,y-14,x,y-13);
    T(c[7],x-5,y-28,x-4,y-22,x-1,y-15,x+3,y-14);
    B(c[3],x,y-12,7,2);B(c[4],x+1,y-12,5);B(c[7],x+1,y-14,5);
    B(c[3],x+1,y-10,5,2);B(c[2],x+2,y-6,3);
    B(c[6],x,y-8,2,3);B(c[7],x,y-8);
    B(c[2],x-3,y-27,2,2);B(c[5],x-3,y-27,2);
  }
  // Two oak leaves caught in the wet furrow, and one worn corner.
  P(c[2],371,335,376,333,382,335,377,337,374,337);
  P('#a93f2a',371,334,375,331,380,333,379,335,373,336);
  T('#da6b2c',372,334,375,332,377,332);B('#e69844',374,332,3);
  B('#864035',384,337,7,2);B('#c9582d',385,336,5,2);B('#dc893d',387,335,2);
  T(c[2],428,335,436,334,440,335,450,334);
  B(c[7],430,336,4);
  B(c[5],446,348,2,5);B(c[6],446,348,2);
  B(c[6],355,358,2,5);B(c[7],355,358,2);
  T(c[6],348,339,349,345,352,347,356,347);B(c[4],351,349,7);
  T(c[3],450,317,453,321,453,326,456,330);
  T(c[6],448,335,453,334,455,334);B(c[3],446,338,7);
  strip(c[3],9,37,22,16,2);strip(c[3],39,80,22,16);
  strip(c[4],22,26,22,16);strip(c[4],56,70,22,16);
}
module.exports={bench,benchCast};
