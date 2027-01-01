'use strict';
const {ramp,dice,shade}=require('./paper.cjs');
const {green,amber,copper,spray,tuft}=require('./orchard.cjs');
const {grass}=require('./verge.cjs');
const [haze,blue,deep,dark,contact]=shade;
// Broken, hard-edged foliage cast across the flags. The same shapes turn up the front wall.
function dapple(p,x,y,w,h,seed,col=blue){
  const {P,B,O}=p,r=dice(seed);
  const points=[];
  for(let i=0;i<40;i++){
    const u=Math.sin(i*Math.PI/20),v=Math.cos(i*Math.PI/20);
    const t=r(79,112)/100;
    const a=x+Math.round(w*t*v+h*.41*u),b=y+Math.round(h*t*u);
    points.push(a,b);
    if(i%3){
      P(col,a-22,b-6,a-12,b-6,a-6,b-11,a+7,b-10,a+8,b-6,a+18,b-6,a+17,b-3,a+23,b,a+12,b+3,a+10,b+7,a-3,b+8,a-7,b+5,a-18,b+5,a-15,b);
      B(col,a+r(-30,25),b+11,r(5,11),3);
    }
  }
  P(col,...points);
}
function sunbreak(p,x,y,w,h,seed){
  const {P,B}=p,r=dice(seed);
  // Punch true holes rather than painting a bright overlay on the paving.
  for(let j=0;j<8;j++){
    const i=r(-w,w)+x,t=r(-h,h)+y,l=r(4,21);
    P('#010101',i,t,i+3,t-3,i+l,t-2,i+l+6,t+2,i+l-9,t+3);
    B('#010101',i+6,t+4,r(4,10),2);
  }
}
function treeShadow(p){
  const {P,B,O,L}=p;
  // Sun comes from north-west. Main boughs project into the open yard to the east.
  for(const [x,y,w,h] of [[32,365,158,110],[177,360,187,77],[310,407,139,64],[373,454,107,51],[247,494,76,34],[145,463,72,35],[474,409,45,27],[469,499,36,17],[1141,312,147,32]]){
    dapple(p,x,y,w,h,x+86);
  }
  P(blue,159,398,224,382,323,429,414,462,412,475,267,451);
  L(blue,372,474,402,527,7);L(blue,395,518,432,537,4);
  L(blue,446,445,520,471,6);L(blue,493,464,538,459,4);
  dapple(p,549,468,30,12,39);dapple(p,442,536,24,13,5);
  for(const [x,y,w,h] of [[213,475,105,23],[424,470,82,32],[487,406,55,26],[340,358,75,22],[276,432,54,35],[111,395,61,31],[48,319,74,27],[1165,337,84,13]]){
    sunbreak(p,x,y,w,h,x);
  }
  P(deep,146,402,198,369,243,390,277,401,319,428,308,441,273,430,201,419,166,420,130,411);
  O(dark,202,398,49,15);O(contact,196,395,38,14);
  for(const [x,y,w,h] of [[134,400,29,10],[250,389,32,14],[59,321,59,19],[326,328,39,13],[1086,327,59,16],[1181,332,71,17],[1269,368,70,26]]){
    O(deep,x+12,y+4,w+6,h+4);O(dark,x+5,y,w,h);
  }
}
function fringe(p){
  const {P,B,O}=p;
  for(const [x,y,w,h] of [[39,621,177,76],[181,711,220,95],[380,695,108,48],[478,736,111,43],[917,719,92,57],[1129,718,117,49],[1280,636,124,83]]){
    dapple(p,x,y,w,h,x,blue);
  }
  dapple(p,44,724,211,103,784,deep);dapple(p,1248,725,166,85,657,deep);
  for(const [x,y] of [[232,604],[397,649],[508,703],[941,672],[1127,649]])sunbreak(p,x,y,80,36,x+29);
}
function northShade(p){
  const {P,B,O}=p;
  P(blue,0,0,351,0,468,104,464,174,380,300,213,296,0,295);
  dapple(p,397,140,86,47,94);dapple(p,365,214,88,41,659);
  dapple(p,463,201,49,27,471);dapple(p,432,277,45,18,345);
  sunbreak(p,405,203,63,44,874);sunbreak(p,429,134,73,60,195);sunbreak(p,360,265,48,30,123);
  P(deep,0,170,308,175,364,211,349,236,216,237,110,272,0,246);
  P(blue,1009,172,1123,172,1162,228,1141,249,1101,234,1083,250,1009,214);
  P(blue,965,111,1009,114,1057,147,1058,292,975,292,975,159);
  P(blue,947,122,981,147,981,220,967,195,967,163,950,144);
}
function debris(p){
  const {P,B,T}=p;
  const ochre=ramp('704333 915235 bc7439 d3984f e7b85c');
  const red=ramp('66372e 81432f a3502e be622d d7863c');
  const old=ramp('75634e 886947 a17f4a b69958 ceaf68');
  function leaf(x,y,r,brite){
    const c=r.one([ochre,old,red,ochre,red]),d=r.one([-1,1]),w=r(3,6),k=brite?r(2,3):r(1,2);
    P(c[k-1],x-w,y+1,x,y-2,x+w,y+d,x+1,y+3);
    P(c[k],x-w,y,x-1,y-2,x+1,y-3,x+w,y+d-1,x+1,y+1);
    B(c[k+1],x-2,y-2,3);B(c[1],x+w-1,y+d-1,3);
  }
  for(const [u,v,a,b,n] of [[198,430,104,28,14],[316,415,57,49,21],[51,427,51,49,13],[380,350,58,36,12],[422,495,65,38,12],[511,416,29,13,5],[593,540,92,49,6],[698,624,31,15,4],[397,607,68,23,8],[490,695,37,49,6],[785,400,21,12,3],[948,458,111,33,4],[1023,410,32,21,8],[340,580,17,11,3],[858,592,44,25,3]]){
    const r=dice(u*135+v);
    for(let i=0;i<n;i++){
      const x=u+r(-a,a),y=v+r(-b,b);
      if(x>779&&x<835&&y>393)continue;
      if(i%3===1){B(old[2],x-5,y,4,2);B(old[3],x-2,y-1,3);}
      else leaf(x,y,r,v<511);
    }
  }
}
function fallen(p){
  const {B,T,P}=p,r=dice(652);
  for(const [x,y] of [[550,340],[559,341],[690,311],[704,362],[714,364],[582,286],[816,116],[486,100],[885,40],[892,39],[905,64],[512,79],[517,82],[724,84],[462,55],[495,94]]){
    P('#6a3c30',x-5,y,x,y-2,x+6,y+1,x,y+3);B('#a9542e',x-3,y-1,5,3);B('#c47f42',x-2,y-2,3);
  }
}
module.exports={treeShadow,northShade,fringe,debris,fallen};
