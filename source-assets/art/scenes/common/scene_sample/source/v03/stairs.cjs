'use strict';
const {dice,ramp,paper}=require('../paper.cjs');
const {pools}=require('../v02/light.cjs');
// Five courses in dressed stone. The breaks in the nosing, treads, risers
// and return walls all use the same local height, including the worn middle.
const shade=ramp('211d33 30283e 40364e 54485e 695a6b 7e7080 93838a ab9290 bfa599 d6bb9d');
const rose=ramp('341f31 4b2a3b 664046 88534b 9e6750 b47f60 c4936e d8a776 ecb87e f6ce98');
const gold=ramp('482737 723a33 995135 b76d42 ce8b52 e19f5c edb16a f6c47c fdd28a ffe7a8');
const lilac=ramp('201d33 28243d 353149 49445d 5d576f 726b81 8a8091 9d90a0 afa2ab c2b5ac');
const clr=[lilac,shade,rose,gold];
const ten=(k)=>Math.min(9,Math.max(0,k));
function field(){
  const m=paper(),{B,P}=m,keys=['#010101','#020202','#030303','#040404'];
  const [blue,violet,tan,sun]=keys;
  B(blue,460,225,350,165);
  P(violet,488,236,667,241,775,302,798,386,467,386);
  P(tan,495,228,531,228,608,276,624,270,728,326,757,325,790,363,788,386,560,386,474,302);
  P(sun,502,241,528,243,590,275,623,285,612,286,674,313,651,308,730,349,716,348,781,379,728,380,708,376,568,386,513,328,542,335,492,287);
  P(tan,547,287,588,299,564,298,581,304,553,300);
  P(violet,498,303,534,328,523,325,558,349,544,346,573,370,534,358,567,380,467,380,467,314);
  P(tan,556,333,571,335,586,343,568,340);
  P(violet,675,280,730,294,769,305,745,319,701,308,718,308);
  P(sun,516,248,531,250,540,263,521,260);
  P(tan,719,339,745,345,728,346,740,351,725,348);
  P(sun,552,314,571,315,594,326,564,322);
  P(tan,507,343,518,342,537,355,533,358,512,352);
  return (x,y)=>m.s.data[m.s.stride*y+x*4+1]-1;
}
function run({B,T,P},light){
  const r=dice(377);
  const rows=[
    [273,[[538,0],[581,0],[667,1],[701,0],[734,1]]],
    [292,[[536,1],[610,0],[677,0],[736,0]]],
    [312,[[531,0],[571,0],[646,1],[699,0],[741,1]]],
    [333,[[524,1],[598,0],[668,0],[747,0]]],
    [354,[[510,1],[557,0],[612,1],[681,0],[726,1],[762,1]]]
  ];
  const length=[19,20,21,21,24];
  const cuts=[[557,2,3],[615,3,2],[696,2,1],[579,1,2],[670,2,1],[541,2,2],[571,3,2],[620,3,1],[685,1,1],[603,3,2],[692,2,2],[711,3,1],[532,4,2],[601,3,2],[672,4,3],[719,1,1]];
  const lip=(x,id)=>[0,0,1,1,2][id]-Math.round(Math.max(0,1-Math.pow((x-634)/95,2))*[1,1,2,2,3][id]);
  for(let j=0;j<5;j++){
    const [y,divs]=rows[j],h=length[j],rise=j===4?8:7;
    const joint=divs.map(([x])=>[x,r(-2,2)]);
    for(let x=divs[0][0];x<divs.at(-1)[0];x++){
      const offset=lip(x,j),face=y+h-rise+offset;
      let chip=0;
      for(const [mid,w,d] of cuts.slice(j*3,j===4?16:j*3+3))if(Math.abs(mid-x)<w+1)chip=Math.max(chip,Math.round(d*(1-Math.abs(x-mid)/(w+1))));
      for(let Y=y+(j?lip(x,j-1):0);Y<y+h+offset;Y++){
        const t=Y-face,back=Y-y-(j?lip(x,j-1):0),front=t>=0;
        const Ylight=Y-(front?5:0);
        let u=x+(front?4:-3)+[3,-6,4,-2,4][j];
        let palette=light(u,Ylight);
        const end=Math.min(x-divs[0][0],divs.at(-1)[0]-x);
        if(end<14)palette=Math.max(0,palette-1);
        const c=clr[palette];
        let q=0;
        const seam=i=>joint[i][0]+Math.round(joint[i][1]*Math.min(1,back/(h-rise)));
        while(q+1<joint.length-1&&x>=seam(q+1))q++;
        const a=x-seam(q),b=seam(q+1)-x-1;
        let k=(front?4:7)-divs[q][1];
        if(back<1)k=2;else if(back===1)k=5;
        if(t===-1-chip)k=8;
        if(t===-2-chip&&x%59<24)k++;
        if(t===0-chip)k=9;
        if(chip>0&&t>=1-chip&&t<=1)k=4-chip;
        if(t===1)k=3;
        if(t===rise-2)k=3;
        if(t===rise-1)k=1;
        if(a===0)k=front?1:3;
        if(b===0)k--;
        if(a===1&&t<0)k++;
        if(Math.min(a,b)<2&&Math.abs(t)<2)k-=2;
        if(end<9)k-=1;
        if(end<4)k-=2;
        B(c[ten(k)],x,Y);
      }
    }
    // Broken bevel glints are deliberately confined to the path of feet.
    for(let i=0;i<8;i++){
      const x=r(547,719),y1=y+h-rise+lip(x,j),w=r(4,13),c=clr[light(x,y1-3)];
      if(i%3){
        B(c[6],x,y1-r(3,6),w,1);B(c[7],x-4,y1-2,r(6,15),1);
      }else{
        B(c[3],x,y1+3,w,1);B(c[5],x-3,y1+4,r(3,9));
      }
    }
  }
  // Individual damage locations are offset from the hero's boot marks.
  T(rose[3],581,274,581,276,586,278,585,282,588,284);B(gold[8],584,278,3);
  T(rose[4],597,333,597,336,594,338,595,341,590,342);B(gold[8],591,341,2);
  T(shade[4],700,314,699,318,701,320,706,321);B(shade[7],702,319,4);
  P(rose[4],664,370,669,368,675,367,678,370,677,371,669,372);
  B(gold[9],671,366,4);B(gold[5],672,370,5);
  T(rose[3],677,369,682,369,685,365,690,364);T(gold[8],682,370,686,366,690,365);
  B(gold[7],667,372,11);B(gold[3],670,374,3);
  T(shade[3],540,356,545,358,547,362,550,362,551,365);B(shade[7],546,359,3);
}
// The copings roll outward as the cheek walls approach the yard. Each
// joint crosses the full bed, with the vertical face in shadow below it.
function side(p,d,light){
  const {B,P,T,A,O,L}=p;
  const center=y=>636+d*(108+Math.round(27*Math.max(0,(y-248)/91)**2));
  for(let y=249;y<=356;y++){
    const u=center(Math.min(y,339)),w=14+Math.floor((y-249)/35);
    for(let x=u-w-1;x<=u+w+1;x++){
      const off=d*(x-u), inward=w+off;
      const v=y-250-Math.round(.22*off*Math.pow((y-244)/103,2));
      const c=clr[light(x+3,y)];
      const m=y>329?1:0;
      let k=6+Number(v>21&&v<47);
      if((u-x)>w-3)k=8;
      if(x>u+w-5)k=4;
      if(inward<6)k=4;
      if(inward===5)k=8;
      if(inward===4||inward===1)k=3;
      if(inward===2)k=d<0?4:7;
      if(Math.abs(off)>=w)k=2;
      if(Math.abs(off)>w)k=1;
      for(const a of [1,22,48,75]){
        if(v===a)k=2;
        if(v===a+1&&k>3)k=8;
        if(v===a-1&&k>3)k=4;
      }
      if(y>336&&y<350)k-=2;
      if(y>=350)k=3;
      B(c[ten(k-m)],x,y);
    }
  }
  // a wedge-shaped base fills the return between the stairs and newels
  const x=636+d*135;
  A(x,336,()=>{
    const X=t=>d*t;
    P(shade[1],X(-30),-15,X(-8),-7,X(8),35,X(-26),41,X(-26),27,X(-29),23);
    P(shade[3],X(-29),-12,X(-14),-2,X(-18),37,X(-24),37,X(-24),24,X(-28),22);
    B(shade[1],d===1?-28:16,16,11,2);
    B(shade[4],d===1?-27:15,15,12);
    const plinth=(top,w,h,fall,curve,C,k)=>{
      for(let i=-w;i<=w;i++){
        const t=Math.abs(i)/w,dy=Math.round(curve*(1-Math.pow(t,3)));
        const v=top+dy;
        const q=i<-w*.79?1:i<-w*.52?2:i>w*.73?-2:i>w*.51?-1:0;
        B(C[1],i,top-3,1,h+dy+4);
        if(t>.97)continue;
        B(C[ten(k+q)],i,v,1,h-1);
        B(C[ten(k-1+q)],i,v+h-2);
        B(C[ten(k+1+q)],i,v,1,fall);
        B(C[2],i,v+h-1);
      }
    };
    plinth(26,21,14,3,5,shade,4);
    plinth(25,20,7,2,5,shade,4);
    plinth(5,17,20,3,6,shade,4);
    plinth(6,19,8,2,5,shade,4);
    plinth(0,22,9,2,9,shade,4);
    T(shade[2],6,27,5,29,0,30,-1,34,-6,35,-7,38);
    B(shade[5],0,32,3);B(shade[6],-11,33,2);
    const top=d<0?shade:lilac;
    // Thick caps and shallow weathered circular stone bosses.
    O(shade[1],0,0,23,13);O(top[4],0,-2,22,12);
    O(top[6],-1,-4,21,11);O(top[7],-2,-5,19,10);
    O(top[5],0,-4,15,8);O(top[8],-1,-6,14,8);
    O(top[6],0,-6,13,7);O(top[4],0,-7,12,6);
    O(top[6],0,-9,11,6);O(top[7],-1,-10,9,5);
    P(top[8],-10,-10,-6,-14,0,-15,6,-13,0,-12,-7,-9);
    P(top[5],1,-5,7,-10,10,-11,10,-8,6,-5);
    T(top[8],-20,-3,-16,1,-11,3,-6,4,-2,4);
    B(top[4],10,5,3,2);B(top[3],12,7,3);B(top[5],12,8,2,2);
    B(shade[6],-13,19,2,6);B(shade[3],1,18,9);B(shade[5],3,19,5);
    if(d===1){
      T(rose[6],-20,-6,-18,-8,-13,-11);B(rose[7],-19,-6,3);
      T(shade[6],-11,-10,-6,-14,1,-15,4,-14);B(shade[8],-7,-14,4);
      B(rose[5],-13,23,4,2);B(rose[5],-19,33,5);
      T(shade[3],8,18,7,21,9,24,8,25);
    }else{
      P(rose[6],-19,-8,-13,-13,-8,-14,-11,-11,-12,-8,-19,-4);
      T(gold[8],-18,-8,-14,-11,-11,-12);B(rose[7],-9,-14,6);
      B(rose[5],-12,22,3,2);B(rose[6],-21,33,3);
    }
  });
  const nick=(x,y,c)=>{
    T(c[3],x,y,x-3,y+2,x-3,y+4,x-6,y+4,x-8,y+6);
    B(c[7],x-6,y+5,3);B(c[5],x-2,y+2,2);
  };
  if(d<0){
    nick(531,284,gold);nick(513,305,shade);
    B(gold[9],519,266,6);B(rose[6],529,280,4);
  }else{
    nick(749,287,lilac);nick(763,318,shade);
  }
}
function flight(p){
  const light=field();
  run(p,light);
  side(p,-1,light);side(p,1,light);
}
function contact({O,P,B}){
  for(const x of [501,771]){
    P(pools[3],x-12,370,x+11,353,x+64,378,x+65,386,x+46,392,x+29,391,x+8,381);
    O(pools[2],x+9,378,32,8);O(pools[1],x+3,376,24,6);O(pools[0],x,377,20,4);
  }
}
function leavesOnStone(p){
  const {A,T,P,B}=p;
  const rust=ramp('533140 843d33 af4827 d2682c ed963e f6b447');
  for(const [x,y,k,d] of [[546,337,2,-1],[555,337,3,1],[551,334,4,-1],[561,340,2,1],
    [578,285,3,1],[692,311,2,-1],[727,357,3,-1],[721,358,2,1],[534,365,2,1],
    [492,88,1,-1],[513,81,2,1],[726,86,2,1],[904,65,1,-1],[889,40,2,-1],[882,37,1,1],[810,117,2,1]]){
    A(x,y,()=>{
      T(rust[0],-3,1,0,2,5,2);
      P(rust[k],-5,d,-2,-2,1,-1,4,-d,2,2,-3,2);
      B(rust[k+1],-2,-1,3);B(rust[k-1],3,0,3);
    });
  }
  B(rose[5],575,284,4);B(shade[3],728,358,3);
}
module.exports={flight,contact,leavesOnStone};
