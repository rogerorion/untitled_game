'use strict';
const {ramp,dice,shade,ink,ice,boots,gold}=require('./paper.cjs');
const {rock,cool,tile,oak,metal,stone,wall,coping,arch,recess}=require('./masonry.cjs');
function door(p){
  const {B,O,T,P,L,A}=p, x=636,y=198,r=53,R=dice(1237);
  recess(p,x,y,r+3,77);
  for(let i=-49;i<=49;i++){
    const dy=Math.round(Math.sqrt(49*49-i*i)),a=(i+50)%10;
    const k=[3,4,4,3,4,3,4,3,4,3][Math.floor((i+50)/10)];
    B(oak[a===0?1:a===1?5:k],x+i,y-dy+5,1,69+dy);
    B(oak[a===0?0:2],x+i,y-dy+5,1,4);
  }
  for(let j=-4;j<5;j++){
    const f=x+j*10+R(3,6),t=y+R(-16,17);
    T(oak[2],f,t,f,t+R(3,8),f-1,t+12,f-1,t+R(16,32));
    B(oak[5],f+2,t+4,1,R(10,21));B(oak[2],f+2,253,1,R(6,17));
  }
  B(oak[0],635,153,3,121);B(oak[5],638,157,1,111);
  for(const d of [-1,1]){
    const a=d<0?587:639;
    for(const Y of [191,249]){
      B(oak[1],a,Y,46,13);B(oak[4],a,Y,46,10);B(oak[5],a,Y,45,2);
      B(oak[3],a+4,Y+7,40,2);
      A(x+49*d,Y+4,()=>{
        const m=-d;
        P(ink,0,-2,24*m,-2,30*m,-5,39*m,1,30*m,7,24*m,4,0,4);
        B(metal[2],d<0?0:-26,-1,27,4);
        P(metal[2],22*m,1,30*m,-3,36*m,1,30*m,5);
        L(metal[4],2*m,-1,21*m,-1);
        for(const s of [8,29]){B(metal[0],m*s-1,0,3,3);B(metal[4],m*s-1,0,2);}
        B(ink,-3,-6,7,14);B(metal[2],-2,-5,5,11);B(metal[4],-2,-5,2,9);
      });
    }
    A(x+12*d,y+24,()=>{
      P(oak[1],0,-9,7,-3,6,6,1,11,-5,6,-6,-3);
      P(metal[1],0,-8,6,-3,5,4,0,8,-5,4,-5,-3);
      O(oak[0],0,3,5,6);O(gold[2],0,2,4,5);O(oak[1],0,2,2,3);
      B(gold[3],-4,0,2,4);B(gold[3],-2,-5,4,4);B(gold[4],-2,-5,2);
    });
    const X=d<0?562:690;
    B(rock[1],X-1,y-1,22,76);
    for(let j=0;j<4;j++){
      stone(p,X,y+j*19,20,19,6,R,rock,j===1);B(rock[4],X+15,y+j*19+2,3,15);
    }
    stone(p,X-3,252,26,21,5,R);B(rock[7],X-2,253,21,2);
  }
  arch(p,x,y,54,20,15,221);
  for(const X of [557,685]){
    B(rock[1],X,y-5,30,13);stone(p,X+1,y-5,29,11,6,R);B(rock[8],X+1,y-5,24,2);
    B(rock[3],X+3,y+3,24,2);
  }
  B(rock[1],579,268,114,6);B(rock[6],580,270,112,3);B(rock[7],583,272,82);
}
function windowBay(p,x,closed){
  const {A,B,P,O,L,T}=p,y=202,r=24;
  recess(p,x,y,r,48);
  A(x,y,()=>{
    O(metal[0],0,0,21,21);B(metal[0],-21,0,43,45);
    for(let j=-2;j<=2;j++){
      const h=Math.round(Math.sqrt(20*20-(j*8)**2));
      B(metal[2],j*8-1,2-h,3,h+41);B(metal[3],j*8-1,2-h,1,h+41);
    }
    for(const t of [3,28]){B(ink,-21,t,43,5);B(metal[2],-21,t,43,3);B(metal[3],-21,t,42);}
    for(const d of [-1,1]){
      const a=closed?(d<0?-21:1):(d<0?-49:29);
      B(oak[0],a-1,1,23,46);B(oak[3],a,2,20,43);
      for(const t of [2,8,15]){B(oak[1],a+t,2,1,43);B(oak[4],a+t+1,2,2,40);}
      L(oak[1],a+10-6*d,36,a+10+6*d,11,5);L(oak[5],a+10-6*d,35,a+10+6*d,10,3);
      for(const t of [5,34]){
        B(oak[1],a,t,20,7);B(oak[4],a,t,20,5);B(oak[5],a+1,t,18);
        B(metal[1],a+5,t+2,10,3);B(metal[3],a+6,t+2,5);
      }
    }
    B(rock[2],-27,47,57,11);B(rock[4],-30,45,60,9);B(rock[7],-30,44,60,4);B(rock[8],-28,47,43);
  });
  arch(p,x,y,23,10,9,42+x);
}
function lamp(p,x,y){
  const {A,B,P,T,L,O}=p;
  A(x,y,()=>{
    B(metal[0],-25,-28,7,24);B(metal[2],-24,-26,4,19);
    T(metal[0],-21,-8,-8,-21,0,-21,0,-16);T(metal[1],-21,-9,-9,-22,1,-22,1,-17);
    B(metal[0],-24,-25,30,4);B(metal[3],-22,-25,27);B(metal[4],-20,-24,8);
    T(metal[0],-5,-9,-5,-14,-2,-17,2,-17,5,-14,5,-9);
    T(metal[3],-4,-10,-4,-14,-2,-16,1,-16);
    B(oak[0],-8,-3,17,20);
    P(ink,-11,-2,-4,-10,4,-10,12,-2,12,1,-11,1);
    P(metal[3],-9,-3,-4,-9,0,-9,-1,-3);
    P(metal[1],1,-9,4,-9,10,-3,1,-3);
    B(metal[2],-10,-3,20,2);B(gold[3],-9,-3,11);B(gold[3],-3,-10,6,2);
    B('#ab5f31',-6,1,13,13);B('#d68b42',-5,1,9,12);B('#edb95b',-4,3,6,9);
    B(metal[1],3,1,2,14);B(gold[2],-7,1,2,14);
    B(ink,-9,14,19,4);B(gold[2],-8,14,16,2);B(gold[3],-7,14,9);
    B(ink,-5,18,11,3);B(metal[3],-4,18,6);B(gold[2],-1,21,3,3);
  });
}
function wick({A,P,B},x,y){
  A(x,y,()=>{P('#ffd579',-3,12,-3,8,-1,6,0,3,2,8,2,12);B('#ffe9a1',-2,8,2,4);});
}
function roof(p){
  const {B,P,L,A,T}=p,r=dice(730);
  B(oak[0],296,88,708,28);B(oak[3],298,102,704,9);B(oak[5],298,105,700,2);
  for(let x=318;x<=985;x+=32){
    B(oak[1],x-6,99,15,26);B(oak[3],x-5,100,10,23);B(oak[4],x-4,114,7,8);B(oak[5],x-3,115,4);
  }
  for(let j=0;j<10;j++){
    const y=82-j*13;
    for(let x=296-(j%2)*12;x<1000;x+=24){
      const q=r.one([3,3,4,4,4,4,5]),v=y+r.one([0,0,0,1,-1]);
      A(x,v,()=>{
        P(tile[0],0,0,24,0,24,17,21,21,5,21,0,18);
        P(tile[q],1,1,23,1,23,16,20,19,5,19,1,16);
        P(tile[q-1],20,4,23,4,23,16,20,18,14,18,19,14);
        B(tile[q+1],4,18,r(5,14));B(tile[q+1],2,9,1,7);
        if(!r(0,4))B(tile[q+1],5,11,r(3,10),2);
      });
    }
  }
  for(const x of [286,1001]){
    B(oak[1],x,0,15,112);B(oak[4],x+1,0,10,110);B(oak[5],x+2,0,2,108);
    for(const y of [15,76,89]){B(metal[0],x-2,y,18,7);B(metal[3],x-2,y,16,3);B(metal[4],x,y,4);}
  }
}
module.exports={door,windowBay,roof,lamp,wick};
