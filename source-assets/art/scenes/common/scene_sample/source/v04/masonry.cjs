'use strict';
const {dice}=require('../paper.cjs');
const {rock,cool,metal,oak}=require('../masonry.cjs');
const {wash}=require('../v02/stonework.cjs');
const {key}=require('../v02/light.cjs');
const {fissure}=require('./wear.cjs');
const seam='#312e3a';
// Keep the wall bond, course heights and buttress marks from the previous sheet.
// Use a separate stream for the dressed faces, so erosion cannot shift the wall.
function stone(p,x,y,w,h,k,r,c=rock,chip=false){
  const {B,P,T,A}=p;
  const a=r(1,3),b=r(1,3),d=r(1,4),u=r(2,5);
  const corner=r(6,Math.min(w-3,18)),lip=r(4,w-a-b-1);
  const scuff=w>22&&h>12&&!r(0,2)?r(3,w-15):0;
  const nick=chip&&w>24?r(6,w-11):0;
  const q=dice(2371*x+53*y);
  A(x,y,()=>{
    const l=q(2,Math.max(3,w-14)),v=q(4,Math.max(4,h-5)),bevel=q(1,2);
    P(c[k-2],0,a,a,0,w-b-1,0,w-1,b,w-1,h-3,w-3,h-1,u,h-1,0,h-d);
    P(c[k-1],0,a,a,0,w-b-1,0,w-2,b,w-2,h-u,w-d-1,h-2,u,h-1,0,h-d);
    P(c[k],0,a,a,0,w-b-2,0,w-2,b,w-2,h-u-1,w-5,h-u,w-corner+1,h-2,l,h-2,u,h-2,0,h-d-1);
    if(q(0,2))B(c[k+1],a,0,Math.min(lip,13));
    T(c[k+1],0,a+bevel,0,a,a,0);
    if(h>12&&w>20&&q(0,2)===1){
      B(c[k-1],w-3,v,1,q(1,3));B(c[k-1],w-4,v+2,2);
      B(c[k+1],w-5,v+1,2);
    }
    if(scuff){
      const t=h-q(3,5);
      P(c[k-1],scuff-2,t,scuff+3,t-2,scuff+8,t-2,scuff+11,t-1,scuff+7,t,scuff+4,t+1);
      B(c[k+1],scuff+2,t+1,4);
    }
    if(nick){
      const kind=h<=13?0:q.one([0,0,1,2,3,4,5]);
      const side=nick>w/2?-1:1;
      const top=q(0,2)>0;
      fissure(p,c,Math.max(k,4),Math.min(w-7,Math.max(7,nick)),top?0:h-2,side,top?1:-1,kind);
    }
  });
}
function wall(p,x,y,w,rows,h,k,seed){
  const r=dice(seed),{B}=p;
  B(seam,x,y,w,rows*h);
  for(let j=0;j<rows;j++){
    for(let a=0;a<w;){
      let l=Math.min(w-a,a===0&&j%2?r(18,30):r(30,52));
      if(w-a-l<18)l=w-a;
      stone(p,x+a,y+j*h,l,h,Math.max(3,k+r.one([-1,0,0,0,1])-(j===rows-1?1:0)),r,cool,!r(0,6));
      a+=l;
    }
  }
}
function coping(p,x,y,w,depth,h,seed,k=7){
  const {B,P,T}=p,r=dice(seed);
  B(rock[1],x,y,w,depth+h);
  for(let a=0;a<w;){
    let l=Math.min(w-a,r(38,65));if(w-a-l<24)l=w-a;
    const X=x+a,q=k+r.one([0,0,0,-1]),j=r(1,4),u=y+depth;
    stone(p,X,u-2,l,h+2,q-2,r);
    P(rock[q],X,y+2,X+j,y,X+l-2,y,X+l-1,y+1,X+l-1,u-2,X+l-3,u,X+2,u,X,u-2);
    if((l+X)%3===0){
      P(rock[q-1],X+l-15,u-3,X+l-9,u-6,X+l-3,u-5,X+l-1,u-7,X+l-1,u-2,X+l-3,u-1,X+l-19,u-1);
    }else if(l%2){
      B(rock[q-1],X+4,u-6,9,2);B(rock[q-1],X+10,u-5,6);
    }
    B(rock[q+1],X+1,u-2,r(10,l-5),2);
    B(rock[q+1],X+1,y+2,1,Math.max(2,depth-4));
    if(!r(0,2)&&a%3!==0){
      const f=X+r(9,l-10);
      fissure(p,rock,q,f,u-1,f-X>l/2?-1:1,-1,j===1?2:j===2?1:0);
      B(rock[q-3],f,u,3);B(rock[q-1],f+1,u+1,5);
    }
    a+=l;
  }
}
function buttress(p,x,y,seed){
  const {B,P,T}=p,r=dice(seed);
  B(rock[1],x-16,y-222,32,222);
  for(let j=0;j<8;j++){
    const top=y-216+j*24;
    stone(p,x-16,top,32,24,r.one([5,5,6]),r,rock,(j+x)%3===0);
    B(rock[3],x+10,top+2,4,20); B(rock[6],x-15,top+3,2,16);
  }
  for(const [dy,w,h] of [[-146,38,9],[-62,36,7],[-38,38,12],[-25,44,23]]){
    B(rock[1],x-w/2,y+dy,w,h+2);
    stone(p,x-w/2+1,y+dy,w-2,h,5,r);B(rock[3],x+w/2-7,y+dy+1,5,h-2);
    B(rock[6],x-w/2+2,y+dy+1,w-10,2);B(rock[7],x-w/2+3,y+dy,10);
  }
}
function facade(p){
  const {B,P,L,T}=p;
  wall(p,326,96,648,11,20,5,346);
  B(rock[2],324,289,652,27);
  for(let i=0;i<13;i++)stone(p,325+i*50,294,50,21,4,dice(i*71+38),rock,i%4===1);
  B(rock[6],324,289,652,3);B(rock[4],324,292,652,2);
  for(const x of [344,497,775,956])buttress(p,x,318,x*35);
  // Lower sill of an open timber loft.
  B(oak[1],310,109,680,22);B(oak[3],312,111,676,13);B(oak[5],315,112,664,2);
  for(const x of [344,497,775,956]){
    B(oak[0],x-12,122,25,42); B(oak[2],x-11,122,21,39);B(oak[4],x-9,122,9,38);
    B(oak[5],x-8,123,2,30);
    for(const d of [-1,1]){
      L(oak[0],x+d*8,154,x+d*37,124,9);L(oak[3],x+d*8,153,x+d*37,124,6);
      L(oak[4],x+d*8,151,x+d*36,122,2);
    }
    B(oak[1],x-15,148,30,9);B(oak[4],x-14,149,28,5);
    B(metal[3],x-8,150,3,3);B(metal[2],x+6,150,3,3);
  }
}
function boundaries(p){
  wall(p,0,198,1280,5,19,5,863);
  coping(p,0,170,1280,22,12,6);
  // Soft break under the coping, with a short secondary fracture on
  // the course below. Do not align the tip with the wheel silhouette.
  const {P,T,B}=p;
  P(cool[3],1124,236,1133,236,1129,238,1127,239,1126,241);
  T(cool[3],1129,236,1126,239,1126,241,1122,243,1121,245);
  T(cool[4],1121,245,1118,246,1116,248);
  T(cool[4],1124,242,1127,244,1131,244);
  B(cool[6],1123,244,2);B(cool[5],1127,240,1,2);
  fissure(p,cool,5,1064,217,1,1,5);
  fissure(p,rock,7,1112,191,-1,-1,1);
  wash(p.s,({P,B})=>{
    B(key[1],0,170,1280,41);
    P(key[2],1004,170,1149,170,1280,218,1280,257);
    P(key[3],1019,170,1197,170,1280,187,1280,199,1133,188);
    P(key[2],0,181,95,190,145,232,0,210);
  });
}
module.exports={facade,boundaries};
