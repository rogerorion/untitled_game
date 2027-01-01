'use strict';
const {dice,ramp}=require('../paper.cjs');
const {bough,tuft,spray}=require('../orchard.cjs');
const back=ramp('5b5067 66556a 825f69 9d7169 b88167 ce916c e0a678 eeb67a f6c880 fbd492');
const haze=ramp('755a74 86646d 9e7372 b88277 d69778 e8a879 f0b677 f9c87f fbd98d ffe2a4');
const mist=ramp('5e536f 705a72 876573 9d766f b08a73 c19972 d0ac76 e7c47f eeca8e f7d999');
const fir=ramp('27263d 302e48 433953 55465a 6b575f 8b685f b6896a daaa75 ecbc80 fed486');
function poplar(p,x,y,h,c,seed){
  const {B,P,L,T}=p,r=dice(seed),w=Math.round(h*.136);
  const drift=r(-5,5),a=x+drift;
  T(c[2],x,y,x,y-h*.42,a,y-h,a+1,y-h*.97);
  for(let v=5;v<h-9;v+=r(4,7)){
    const f=v/h,t=Math.round(w*Math.sin(Math.pow(f,1.24)*3.16))+r(0,2);
    const X=x+Math.round(drift*(1-f)),Y=y-h+v;
    const width=t+r(-1,1);
    P(c[1],X-width,Y+8,X-t+1,Y+2,X-2,Y-5,X+3,Y-2,X+t,Y+4,X+t-1,Y+9,X,Y+11);
    P(c[2],X-width-1,Y+5,X-t+1,Y-1,X-2,Y-3,X+2,Y-2,X-1,Y+5,X-6,Y+9);
    if(f<.66&&r(0,4))P(c[3],X-width-1,Y+4,X-t+1,Y-2,X-1,Y-4,X-t+3,Y+4);
    if(f<.53)B(c[4],X-t,Y-1,r(1,4),2);
    if(r(0,2))B(c[2],X+t-2,Y,r(1,3),4);
  }
}
function roofs(p,x,y,w,h,c,s){
  const {B,L,P,T,A}=p,r=dice(s),d=Math.round(h*.54),f=w-2*d;
  A(x,y,()=>{
    B(c[3],0,-h,w,h);B(c[5],1,-h,w-18,h);
    P(c[4],w-29,0,w-29,-h,w-11,-h-d,w+1,-h,w+1,0);
    for(const y1 of [-h+9,-h+32]){
      B(c[4],0,y1-6,w-29,2);
      for(let j=9;j<w-32;j+=16){
        B(c[3],j,y1,6,11);B(c[4],j+1,y1+2,1,9);B(c[6],j+6,y1,1,11);
        B(c[4],j-1,y1+11,9,2);B(c[6],j,y1+11,7);
      }
      for(let j=2;j<w-22;j+=32)B(c[4],j,y1-5,2,22);
    }
    B(c[3],w-15,-h-7,5,10);B(c[3],w-15,-h+11,5,12);
    B(c[3],w-28,-h-1,26,2);
    T(c[3],w-28,-h+9,w-23,-h+2,w-14,-h-12,w-5,-h-1,w,-h+9);
    P(c[2],-6,-h,12,-h-d,w-11,-h-d,w-27,-h,-7,-h+2);
    P(c[3],-5,-h,12,-h-d+1,w-14,-h-d+1,w-29,-h);
    B(c[2],-5,-h,w-22,3);
    P(c[2],w-11,-h-d,w+6,-h,w+2,-h,w-13,-h-d);
    for(let j=1;j<d;j+=4){
      const a=Math.round(j*16/d)-4;
      B(c[4],a+1,-h-j,r(8,19),1);
      B(c[2],a+16,-h-j,Math.max(3,w-43));
      B(c[3],a+22+r(0,11),-h-j,r(2,11));
      B(c[4],a+r(8,31),-h-j+1,r(3,9));
    }
    B(c[5],11,-h-d-2,w-22,3);B(c[6],12,-h-d-3,r(20,33));
    B(c[2],20,-h-d-11,7,16);B(c[5],20,-h-d-11,4,16);
    B(c[4],19,-h-d-13,9,3);B(c[6],19,-h-d-14,8);
    if(w>100){
      B(c[5],47,-h-3,13,10);
      P(c[4],45,-h-2,53,-h-14,61,-h-2);
      T(c[2],43,-h-3,53,-h-16,62,-h-3);T(c[4],44,-h-6,53,-h-17,61,-h-6);
      B(c[2],51,-h-7,4,8);B(c[6],49,-h,9);
    }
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
  roofs(p,1216,121,93,52,mist,712);
  bough(p,1017,106,86,44,back,4,41);
  bough(p,1170,151,97,37,fir,5,43);
  for(const [x,h] of [[1054,122],[1092,90],[1110,105],[1223,94],[1278,139]])poplar(p,x,177,h,fir,x);
  bough(p,1011,175,84,43,fir,3,409);bough(p,1275,156,86,62,back,4,191);
  bough(p,130,145,255,144,fir,4,159);
}
module.exports={valley};
