'use strict';
const {dice,ramp}=require('../paper.cjs');
const {bough,tuft,spray}=require('../orchard.cjs');
const back=ramp('69546a 785f72 976e70 af7f71 bd8a73 cf9875 dfa776 e8b57e f2c88a f9cf98');
const haze=ramp('92707a a47977 b5887a c79179 dba079 e5ac7e ebb985 f6c888 fbd892 ffe2a4');
const mist=ramp('705b71 806679 986f75 ac8176 bf9176 c89f79 d5af79 e5bf79 eeca8e f7d999');
const fir=ramp('302c48 423959 554665 6b5367 81616b 987467 b6896a daaa75 ecbc80 fed486');
function poplar(p,x,y,h,c,seed){
  const {B,P,L,T}=p,r=dice(seed),w=Math.round(h*(.115+.026*(seed%4)));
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
        const mode=(x+y1+j*3)%5;
        if(mode===0&&j>28)continue;
        B(c[3],j,y1,6,10);B(c[4],j+1,y1+2,1,8);
        if(mode===1){B(c[4],j+3,y1+1,3,9);B(c[6],j+2,y1+7,2,3);}
        if(mode===3)B(c[4],j+4,y1-1,4,11);
        B(c[4],j-1,y1+10,9,2);B(c[6],j,y1+10,5);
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
      B(j%12===5?c[2]:c[3],a+16,-h-j,Math.max(3,w-43));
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
  // Thin broken trail from one occupied house. Its edge stays inside the sunset tones.
  P('#e5b584',1133,30,1136,24,1141,22,1148,21,1144,17,1150,12,1174,10,1180,7,1204,9,1188,12,1173,13,1165,16,1156,16,1159,21,1154,24,1144,24,1137,29);
  P('#f2c68b',1133,30,1134,26,1140,23,1150,21,1149,17,1154,14,1165,13,1155,16,1154,19,1155,21,1147,24,1139,25,1136,30);
  roofs(p,1112,121,109,49,back,94);
  roofs(p,1216,112,93,44,mist,712);
  bough(p,1017,106,86,44,back,4,41);
  bough(p,1170,151,97,37,fir,5,43);
  for(const [x,h] of [[1051,116],[1085,73],[1106,99],[1223,89],[1278,129]])poplar(p,x,177,h,fir,x);
  bough(p,1025,168,86,38,fir,3,409);
  bough(p,1097,168,36,25,fir,4,15);bough(p,1155,160,55,32,back,4,31);bough(p,1275,156,86,62,back,4,191);
  bough(p,130,145,255,144,fir,4,159);
}
module.exports={valley};
