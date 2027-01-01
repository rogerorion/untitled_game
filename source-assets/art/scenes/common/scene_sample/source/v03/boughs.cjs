'use strict';
const {ramp,dice}=require('../paper.cjs');
const {crown:canopy,trunk:bark}=require('../v02/oak.cjs');
const copper=ramp('382032 592137 822837 9a302a b94123 cf5725 eb7826 fc9c36 ffb947 ffd370');
function trunk(p){
  bark(p);
  const {T,B,P}=p;
  // Narrow shoots turn back into the underside of the crown. Their
  // bright edges are restricted to the breaks in the canopy above.
  for(const v of [
    [257,239,275,253,292,255,299,261,306,262],
    [302,223,325,219,343,210,353,210,367,201],
    [95,257,86,243,81,225,74,222],
    [161,284,140,280,124,284,118,290,107,292],
    [210,253,207,240,211,229,211,213],
    [193,293,217,275,234,270,243,261],
    [163,302,150,307,141,314,131,313,127,315],
    [265,234,290,209,291,198,306,182]
  ])T('#2b1c31',...v);
  T('#724045',198,290,216,276,231,271);
  T('#683642',302,222,326,218,339,211);
  T('#915043',154,303,158,302,162,303);
  const moss=ramp('222535 34353a 48403e 634d39 916139 b17b37');
  const r=dice(783);
  for(const [x,y,w,l] of [[207,266,9,2],[182,253,7,1],[137,277,6,1],[231,247,12,3],[120,392,8,3],[183,368,4,2],[170,390,6,3],[203,394,8,1]]){
    for(let i=0;i<9;i++){
      const t=r(-w,w),u=x+t,v=y-Math.round(.45*t)+r(-2,2);
      B(moss[l],u,v,r(1,4),2);
      B(moss[l+r(0,2)],u,v-1,r(1,3));
    }
  }
}
function crown(p){
  canopy(p);
  const {B,P,T}=p,r=dice(229),c=copper;
  function tips(x,y,n,k,drift){
    for(let i=0;i<n;i++){
      const a=r(-9,9),u=x+a,v=y+r(-5,5)+Math.round(drift*a),d=r(3,6),l=k+r(-1,1);
      P(c[l],u-d,v+1,u-2,v-2,u+1,v-3,u+d,v-1,u+2,v+2,u-1,v+2,u-3,v+4);
      B(c[l+1],u-2,v-2,r(2,4));B(c[l+1],u-3,v-1,2);
      if(i%3===1)B(c[l+2],u-1,v-3,2);
    }
  }
  for(const [x,y,n,k,d] of [[295,256,6,2,.34],[301,252,4,4,.2],[340,209,7,3,-.25],[334,205,4,5,-.3],[210,222,6,2,-.3],[102,293,6,3,-.3],[139,311,4,2,-.3],[139,307,3,4,-.3],[239,265,4,3,-.25],[217,270,3,2,-.4],[34,262,7,4,-.1],[254,176,9,3,-.2],[71,236,9,2,.3],[281,205,3,5,-.45],[164,202,5,2,.5]])tips(x,y,n,k,d);
  // The yellow rim follows the uphill side of the bough. Leave small
  // intervals of air between flicks of colour to show the limb silhouette.
  for(const [x,y,d] of [[22,127,1],[43,120,-1],[100,81,-1],[145,101,-1],[35,43,-1],[225,27,1],[256,76,-1],[238,129,1],[98,148,1],[319,113,-1],[279,146,-1]]){
    const m=x>250?6:7;
    for(let i=0;i<4;i++){
      const u=x+r(-11,12),v=y+r(-4,4);
      T(c[m],u-3,v+2*d,u-1,v,u+3,v);B(c[m+1],u-2,v,3);B(c[m+2],u-1,v-1,2);
    }
  }
}
module.exports={crown,trunk};
