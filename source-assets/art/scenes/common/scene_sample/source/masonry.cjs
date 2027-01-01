'use strict';
const {ramp,dice,shade,ink,ice,boots,gold}=require('./paper.cjs');
const rock=ramp('272630 393644 504955 615963 746c6b 89817a a19888 b6aa93 cbbc9e dfcda7');
const cool=ramp('222332 30303e 42404d 514f59 64616a 777376 8d8884 a6a095 bcb3a1 d1c5ac');
const tile=ramp('1d2030 282c39 2d3848 394555 445262 516273 637580 7a8a8d 989e97');
const oak=ramp('241c27 36242a 49302d 613d31 784a33 925c3b ac7245 c18b55 d8aa71');
const metal=ramp('201e29 30303b 40434a 5b5e61 7d8080 a7a59a');
const seam='#312e3a';
function stone(p,x,y,w,h,k,r,c=rock,chip=false){
  const {B,P,T,A}=p;
  A(x,y,()=>{
    const a=r(1,3),b=r(1,3),d=r(1,4),u=r(2,5);
    P(c[k-2],0,a,a,0,w-b,0,w-1,b,w-1,h-3,w-3,h-1,u,h-1,0,h-d);
    P(c[k],0,a,a,0,w-b-1,0,w-2,b,w-2,h-u,w-d-1,h-2,u,h-2,0,h-d-1);
    P(c[k-1],w-2,b+1,w-2,h-3,w-4,h-2,w-r(6,Math.min(w-3,18)),h-2,w-7,h-4,w-4,h-5);
    B(c[k+1],a,0,r(4,w-a-b-1));T(c[k+1],0,a+2,0,a,a,0);
    if(w>22&&h>12&&!r(0,2)){
      const l=r(3,w-15);
      B(c[k-1],l,h-6,6,2);B(c[k-1],l-2,h-5,3);B(c[k-1],l+6,h-9,3);
    }
    if(chip&&w>24){
      const u=r(6,w-11);
      if(u%2)T(c[k-2],u,0,u-2,3,u,5,u-2,7);
      else T(c[k-2],u,0,u+2,2,u+7,3,u+8,5);
      B(c[k-1],u-1,0,4,2);B(c[k+1],u+1,2,2);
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
      if(j===1)T(rock[q-2],f,u-9,f+2,u-7,f,u-4,f+2,u-2);
      else B(rock[q-1],f-4,u-4,6,2);
      B(rock[q-3],f,u-1,5,2);B(rock[q-1],f+2,u+1,4);B(rock[q+1],f+3,u-6,2);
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
function steps(p){
  const {B,P,T}=p;
  B(rock[1],538,271,196,100);
  for(let j=0;j<4;j++){
    const x=542-6*j,y=273+26*j,w=188+12*j;
    coping(p,x,y,w,19,7,128+j*813,8);
    B(rock[4],x+1,y,w-2,2);B(rock[6],x+2,y+2,w-4);
    if(j>0)B(rock[5],x+12,y+1,w-24);
    // A single worn notch in the nosing of the lower flight.
    if(j===3){
      P(rock[5],678,368,682,366,683,363,688,363,691,366,698,367,693,370,681,370);
      T(rock[6],678,367,682,365,683,362,687,362);
      T(rock[3],681,370,685,369,692,369,692,371);
      B(rock[7],686,371,5);B(rock[4],692,371,4);
    }
  }
  for(const x of [509,763]){
    const r=dice(x*57);
    B(rock[1],x-14,257,28,121);
    for(let j=0;j<5;j++)stone(p,x-14,257+j*24,28,24,5,r,rock,true);
    // Stair cheeks descend with the treads.
    for(let j=0;j<4;j++){
      coping(p,x-14,258+j*26,28,18,8,x+j,7);
      B(rock[5],x+11,259+j*26,2,15);
    }
    B(rock[1],x-18,327,36,52);
    stone(p,x-17,358,35,20,5,r,rock,x<600);stone(p,x-15,346,31,13,5,r);
    coping(p,x-19,322,38,19,9,x*333,8);
    B(rock[7],x-9,327,18,9);B(rock[6],x-9,335,18);B(rock[8],x-9,327,17);
    B(rock[3],x+11,350,3,7);B(rock[3],x+13,360,3,14);
  }
}
function facade(p){
  const {B,P,L,T}=p;
  wall(p,326,96,648,11,20,5,346);
  B(rock[2],324,289,652,27);
  for(let i=0;i<13;i++)stone(p,325+i*50,294,50,21,4,dice(i*71+38),rock,true);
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
// Dressed voussoirs around a recessed opening.
function arch(p,x,y,r,w,n,seed){
  const {O,B,P,L,T}=p,R=dice(seed);
  const point=(a,v)=>[Math.round(x-v*Math.cos(a)),Math.round(y-v*Math.sin(a))];
  for(let j=0;j<n;j++){
    const key=j===(n-1)/2,h=r+w+(key?5:0),u=r-(key?4:0),a=j*Math.PI/n,b=(j+1)*Math.PI/n;
    const shape=(a,b,u,h)=>[...point(a,h),...point((a+b)/2,h+0.5),...point(b,h),...point(b,u),...point((a+b)/2,u),...point(a,u)];
    const k=key?7:R.one([5,6,6,6,7]);
    P(rock[1],...shape(a,b,u-2,h+2));
    P(rock[3],...shape(a+.009,b-.008,u,h));
    P(rock[k],...shape(a+.015,b-.012,u+3,h));
    T(rock[k+1],...point(a+.018,h-1),...point((a+b)/2,h-1),...point(b-.018,h-1));
    L(rock[k-1],...point(b-.028,u+4),...point(b-.028,h-2),2);
    if(key&&w>=16){
      P(rock[4],x-6,y-r-7,x,y-r-14,x+6,y-r-7,x,y-r-1);
      P(rock[8],x-4,y-r-7,x,y-r-12,x+4,y-r-7,x,y-r-3);
    }
  }
}
function recess(p,x,y,w,h){
  const {B,O}=p;
  O(rock[1],x,y,w+2,w+2); B(rock[1],x-w-2,y,2*w+5,h);
  O(oak[0],x,y,w,w);B(oak[0],x-w,y,w*2+1,h);
}
module.exports={rock,cool,tile,oak,metal,stone,wall,coping,steps,facade,arch,recess};
