'use strict';
const {dice,ramp}=require('../paper.cjs');
const {bough,tuft,spray}=require('../orchard.cjs');
const back=ramp('5b5067 66556a 825f69 9d7169 b88167 ce916c e0a678 eeb67a f6c880 fbd492');
const haze=ramp('755a74 86646d 9e7372 b88277 d69778 e8a879 f0b677 f9c87f fbd98d ffe2a4');
const mist=ramp('5e536f 705a72 876573 9d766f b08a73 c19972 d0ac76 e7c47f eeca8e f7d999');
const fir=ramp('27263d 302e48 433953 55465a 6b575f 8b685f b6896a daaa75 ecbc80 fed486');
function poplar(p,x,y,h,c,seed){
  const {B,P,L,T}=p,r=dice(seed),w=Math.round(h*.14);
  B(c[0],x-2,y-h+18,4,h-18);
  for(let i=0;i<h-11;i+=3){
    const t=i/h,l=Math.round(w*Math.sin(Math.pow(t,1.35)*3.2));
    const a=x-l-r(0,3),b=y-h+i;
    B(c[1],a,b,2*l+r(2,7),6);B(c[2],a+1,b,l+r(1,5),5);B(c[3],a,b,Math.floor(.5*l)+r(1,3),4);
    if(t<.72&&r(0,3)!==0)B(c[4],a,b,Math.floor(.34*l)+1,3);
    if(t<.35)B(c[5],a,b,r(1,4),2);
  }
}
function roofs(p,x,y,w,h,c,s){
  const {B,L,P,T,A}=p,r=dice(s),d=Math.round(h*.51),f=w-2*d;
  A(x,y,()=>{
    B(c[2],0,-h,w,h);
    B(c[5],2,-h,w-12,h);
    B(c[3],f+8,-h,w-f-8,h);
    for(let j=9;j<f;j+=14){
      B(c[3],j,-h+6,5,11);B(c[6],j+5,-h+6,1,12);
    }
    P(c[1],-6,-h,11,-h-d,w-11,-h-d,w+7,-h,-8,-h+2);
    P(c[3],-6,-h,11,-h-d,w-17,-h-d,w-28,-h);
    for(let j=2;j<d;j+=4){
      B(c[4],-4+j,-h-j,r(8,18),2);B(c[2],12+j,-h-j,Math.max(3,f-8));
    }
    B(c[6],10,-h-d-2,w-21,3);B(c[7],10,-h-d-3,r(20,33),1);
    B(c[2],20,-h-d-11,6,14);B(c[5],20,-h-d-11,3,14);
    B(c[4],19,-h-d-13,9,3);B(c[7],19,-h-d-14,8);
  });
}
function valley(p){
  const {B,P}=p;B('#cd846d',0,0,1280,187);
  for(let i=0;i<4;i++)bough(p,i*82+1001,11,65,43,haze,4,i*37+1);
  roofs(p,1075,59,75,38,haze,1);roofs(p,1205,45,88,37,haze,2);
  bough(p,1160,54,74,32,mist,4,61);bough(p,1264,44,48,33,mist,4,74);
  poplar(p,1065,124,115,back,134);poplar(p,1086,121,82,mist,39);
  poplar(p,1210,94,73,back,694);poplar(p,1249,97,119,mist,104);
  roofs(p,1112,121,109,49,back,94);
  roofs(p,1213,121,93,52,mist,712);
  bough(p,1017,106,86,44,back,4,41);
  bough(p,1170,151,97,37,fir,5,43);
  for(const [x,h] of [[1054,122],[1092,90],[1110,105],[1223,94],[1278,139]])poplar(p,x,177,h,fir,x);
  bough(p,1011,175,84,43,fir,3,409);bough(p,1275,156,86,62,back,4,191);
  bough(p,130,145,255,144,fir,4,159);
}
module.exports={valley};
