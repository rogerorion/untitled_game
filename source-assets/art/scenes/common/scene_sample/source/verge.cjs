'use strict';
const {ramp,dice,shade}=require('./paper.cjs');
const {rock,stone,wall,coping}=require('./masonry.cjs');
const {green,pine,amber,copper,spray,tuft,bough}=require('./orchard.cjs');
const lawn=ramp('323637 474935 5b5a3e 68683d 777644 8e884b a39b54 bbb166 d6bd72');
const soil=ramp('554640 6b5646 856949 9b7952 a88a61 b6986d bba07a cbb189');
function grass(p,x,y,k,r,size=1,c=lawn){
  const {P,T,B}=p;
  const h=r(4,10)*size;
  P(c[k-1],x-8*size,y-h*.46,x-2*size,y-2,x-4*size,y-h,x+2*size,y-3,x+6*size,y-h*.8,x+3*size,y-1,x+7*size,y-3,x+3*size,y+1,x-4*size,y+1);
  P(c[k],x-6*size,y-h*.56,x,y-2,x-2*size,y-h,x+1*size,y-h*.4,x+4*size,y-h*.7,x+2*size,y,x-2*size,y);
  T(c[k+1],x-5*size,y-h*.55,x-2,y-3,x-2*size,y-h);
}
function fern(p,x,y,m=1,c=pine){
  const {B,P,T}=p;
  for(const [a,b,k] of [[-18,-12,4],[13,-18,3],[-6,-21,5],[18,-6,4],[-15,-6,5],[6,-12,6]]){
    const u=a*m,v=b*m;
    P(c[k-2],x,y,x+u*.4-3,y+v*.68,x+u,y+v,x+u*.55+2,y+v*.62,x+1,y);
    P(c[k],x,y-3,x+u*.4-2,y+v*.72,x+u,y+v,x+u*.53+1,y+v*.66);
    T(c[k+1],x+u*.28,y+v*.53,x+u*.43,y+v*.74,x+u*.81,y+v*.96);
  }
}
function chip(p,x,y,w,h,r){
  const {P,B}=p;
  P(rock[3],x-w,y-1,x-w+1,y-h,x+2,y-h-2,x+w,y-h+2,x+w,y,x+1,y+2,x-w+1,y+1);
  P(rock[5],x-w,y-1,x-w+1,y-h,x+2,y-h-2,x+w-1,y-h+2,x+2,y,x-w+3,y);
  B(rock[7],x-w+2,y-h,Math.max(3,w-1),1);
}
function garden(p,x,y,w,h,seed,soilPatch=false){
  const {O,B,P,T}=p,r=dice(seed);
  // Coarse patches joined with a broken turf edge, thinning into stone chips.
  const N=58,vary=Array.from({length:N},()=>r(89,112)/100);
  const point=(i,z=1)=>[Math.round(x+Math.cos(i*Math.PI*2/N)*w*vary[i]*z),Math.round(y+Math.sin(i*Math.PI*2/N)*h*vary[i]*z)];
  const edge=t=>vary.flatMap((v,i)=>point(i,t));
  P(soil[5],...edge(1.06)); P(soil[3],...edge(1.01));P(lawn[4],...edge(.98));
  for(let j=0;j<N;j++){
    const [a,b]=point(j),t=r(8,18);
    P(soil[5],a-t,b,a-t+4,b-3,a+3,b-6,a+2*t,b,a+t,b+4,a-4,b+4);
    B(soil[4],a-r(1,15),b,r(5,18),2);
    const [u,v]=point(j,.96);
    O(lawn[r(3,5)],u,v,t,5);B(lawn[4],u-r(8,19),v+1,r(13,26),3);
    if(!r(0,4))chip(p,a+5,b+3,r(4,8),r(2,5),r);
    if(!r(0,2)){B(soil[4],a-19,b+6,4,2);B(soil[5],a-14,b+5,8);}
  }
  const fields=Math.floor(w*h/315);
  for(let j=0;j<fields;j++){
    const a=r(-w,w),b=r(-h,h);if((a/w)**2+(b/h)**2>.87)continue;
    const i=x+a,t=y+b;
    const k=(b+0.45*a>0?4:3)+r(-1,1),c=soilPatch&&Math.abs(a)<w*.53&&Math.abs(b)<h*.44?soil:lawn;
    P(c[k],i-18,t-3,i-9,t-4,i-7,t-8,i+6,t-8,i+8,t-5,i+15,t-4,i+10,t-1,i+22,t,i+11,t+3,i+6,t+8,i-16,t+8,i-11,t+2,i-27,t+1);
    B(c[k],i-r(15,32),t+3,32,3);B(c[k],i,t-6,r(8,24),3);
  }
  for(let j=0;j<fields*2;j++){
    const a=r(-w,w),b=r(-h,h);if((a/w)**2+(b/h)**2>.94)continue;
    const i=x+a,t=y+b,k=r(3,6);
    if(!r(0,2)){
      B(lawn[k],i,t,r(5,15),2);B(lawn[k],i-5,t+2,r(3,6));
    }else{
      grass(p,i,t,k,r,r(7,12)/10);
      if(!r(0,3))grass(p,i+10,t-3,k-1,r);
    }
  }
}
function lowGrowth(p){
  const {P,B,O}=p;
  garden(p,14,342,216,83,651);garden(p,213,384,171,87,758,true);
  garden(p,370,325,89,28,413);
  garden(p,1260,366,226,83,927);garden(p,1115,325,122,39,928);
  garden(p,-28,685,373,105,785);garden(p,245,705,205,91,438);
  garden(p,1250,726,413,142,436);garden(p,1224,618,205,79,435);
  const r=dice(535);
  for(const [i,j] of [[160,420],[252,407],[315,414],[352,350],[1040,332],[1078,389],[290,624],[987,650],[1098,589]]){
    chip(p,i,j,12,7,r);chip(p,i+17,j+4,6,4,r);chip(p,i-10,j+6,4,2,r);
    fern(p,i-3,j+3,r(8,12)/10);
  }
  for(const [i,j] of [[32,392],[340,387],[380,353],[1156,418],[271,636],[386,678],[918,633],[1057,586],[1265,547]]){
    for(let a=0;a<9;a++)grass(p,i+r(-28,29),j+r(-14,11),r(4,6),r,1.5);
    fern(p,i+4,j,1.4,green);
  }
}
function undergrowth(p){
  const {B,P}=p,r=dice(14);
  for(const [x,y,w,h] of [[323,310,45,27],[74,304,67,40],[1068,311,52,32],[1171,307,60,31],[1265,326,72,57],[226,378,26,16],[134,398,32,20]]){
    bough(p,x,y,w,h,pine,3,x);
  }
  for(const [x,y] of [[380,319],[333,332],[12,331],[143,313],[451,322],[490,380],[764,382],[998,325],[1135,350],[1182,372],[1237,402],[1015,319],[216,406],[142,414]]){
    for(let t=0;t<6;t++)grass(p,x+r(-17,13),y+r(-4,3),r(3,6),r,r(8,16)*.1);
    if(x!==490&&x!==764)fern(p,x-6,y,1.1);
  }
}
function ivy(p,x,y,l,seed,c=green){
  const r=dice(seed),{T,P,B}=p;
  for(let j=0;j<6;j++){
    const a=x+r(-23,26),h=r(15,l),k=r(2,4),off=r(-8,6);
    T(c[1],a,y,a+off,y+h*.48,a+off-2,y+h*.7,a+off*2,y+h);
    for(let i=0;i<h;i+=r(4,8)){
      const u=a+Math.round(2*i*off/h)+r(-4,4),v=y+i,t=k+r(0,1);
      P(c[t-1],u-6,v-2,u,v-4,u+6,v-2,u+4,v+2,u-1,v+7,u-5,v+4);
      P(c[t],u-6,v-1,u-2,v-5,u,v-2,u+4,v-3,u+3,v+1,u-1,v+5);
      T(c[t+2],u-5,v-2,u-3,v-4,u,v-2);
    }
  }
  tuft(p,x,y,29,12,c,4,r);
}
function foliage(p){
  undergrowth(p);
  ivy(p,363,112,82,65);ivy(p,451,116,54,125);
  ivy(p,951,113,94,239);ivy(p,1002,181,54,55,pine);
  ivy(p,1196,177,72,97);ivy(p,1241,175,42,158,copper);
  ivy(p,80,182,60,521);
}
function front(p){
  const {B,O}=p;
  for(const [a,b,y] of [[-8,316,653],[972,324,672]]){
    wall(p,a,y,b,4,18,5,639+b);coping(p,a-2,y-23,b+4,19,11,44+b,7);
    const x=a<0?292:996;
    B(rock[1],x-26,y-23,52,96);
    for(let j=0;j<4;j++)stone(p,x-25,y-13+22*j,51,22,5,dice(400+j),rock,j%2);
    coping(p,x-30,y-45,60,27,12,x,7);
    B(rock[5],x-18,y-39,36,16);B(rock[6],x-17,y-38,35,14);
    B(rock[7],x-18,y-23,36,2);
    ivy(p,x+(a<0?-52:52),y-12,49,x);
  }
  for(const [x,y,w,h,k] of [[12,657,113,65,3],[105,703,102,60,3],[204,748,114,64,3],[323,747,73,48,3],[1250,568,95,61,3],[1230,660,161,105,3],[1107,691,106,84,3],[1010,768,95,67,3]]){
    bough(p,x,y,w,h,pine,k,x+8);
  }
  bough(p,77,742,80,48,copper,3,19); bough(p,1256,626,76,60,green,4,839);
  bough(p,1157,728,81,48,green,4,843);
}
module.exports={lowGrowth,foliage,front,ivy,grass,fern};
