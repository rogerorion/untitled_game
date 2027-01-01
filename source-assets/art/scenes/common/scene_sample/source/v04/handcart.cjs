'use strict';
const {ramp}=require('../paper.cjs');
const {pools}=require('../v02/light.cjs');
const w=ramp('1b1525 2a1a2b 3f2331 572c33 723734 8c4938 a65d3a bd7542 d7924e eeb561');
const m=ramp('151627 282237 3d374f 4e4d64 717085 978580 d0a167');
const linen=ramp('201d31 2d2c46 374563 50647e 728699 94a3a8');
const rope=ramp('311e2b 623737 85513a ab7746 cf9a56 e6bd77');
// An open-ended farm cart. Positive u runs uphill to the tailboard, v is
// measured along the axle. Both grips rest on the ground. The wheel stays
// upright as the bed pivots down. Round the projected vertices only once.
const pt=(u,v,z=0)=>[Math.round(1141+u+.34*v),Math.round(317-.33*u+.64*v-z)];
function wheel(p,near){
  const {A,B,L,T,P,O}=p,v=near?38:-38;
  A(...pt(0,v),()=>{
    // The projected circle is foreshortened horizontally. A steel tyre
    // wraps the wooden felloes, with the width of its crown visible.
    const edge=(a,r,ox=0,oy=0)=>[ox+Math.round(r*.942*Math.cos(a)),oy+Math.round(r*(Math.sin(a)-.1*Math.cos(a)))];
    const arc=(c,r,lo,hi,dx=0,dy=0)=>{
      const pts=[];
      for(let i=lo;i<=hi;i++)pts.push(...edge(i*Math.PI/32,r,dx,dy));
      T(c,...pts);
    };
    function ring(x,y,r,t,outer,inner){
      for(let j=-r-1;j<=r+1;j++)for(let i=-r;i<=r;i++){
        const s=Math.hypot(i/.942,j+.106*i);
        if(s>r+.3||s<t-.3)continue;
        B(s>r-.8||s<t+.8?outer:inner(i,j),x+i,y+j);
      }
    }
    for(let n=5;n>=1;n--){
      ring(-Math.round(n*.55),-n,27,21,m[0],(i,j)=>j<-9?m[2]:w[2]);
    }
    // Highlight the visible steel tread as an unbroken band.
    for(let y=-30;y<0;y++)for(let x=-28;x<21;x++){
      const d=Math.hypot((x+2)/.942,y+3+.106*(x+2));
      if(d>=24.8&&d<27.3)B(x<-11?m[3]:m[2],x,y);
    }
    arc(m[4],26,35,42,-2,-4);arc(m[4],26,48,53,-2,-4);
    for(let s=0;s<8;s++){
      const a=.18+s*Math.PI/4;
      const [x,y]=edge(a,23),[i,j]=edge(a,6);
      L(w[0],i,j,x,y,5);L(w[3],i,j,x,y,3);
      L(w[5],i,j-1,x,y-1,2);L(w[7],i-1,j-1,x-1,y-1);
    }
    ring(0,0,27,20,m[0],(i,j)=>Math.abs(i+j)>18?m[1]:m[2]);
    ring(0,0,24,20,w[2],(i,j)=>j<8?(i<0?w[6]:w[5]):w[4]);
    arc(w[7],23,30,44);arc(w[6],21,1,16);
    for(let i=1;i<8;i+=2){
      const a=(i*8-2)*Math.PI/32;
      L(m[1],...edge(a,20),...edge(a,25),2);
      B(m[4],...edge(a,23),2);
    }
    O(m[0],0,0,9,9);O(w[4],0,-1,8,7);
    O(w[6],0,-2,7,6);O(w[2],2,1,7,7);O(m[0],2,1,6,6);
    O(m[3],2,0,5,5);O(m[1],3,2,4,4);B(m[4],0,-3,4);B(m[5],-1,-2,2);
    B(m[0],1,0,4,4);B(m[4],1,0,3,2);B(m[2],3,2,2);
    if(near){arc(m[4],26,35,40);arc(m[3],26,57,61);}
  });
}
function cart(p){
  const {B,L,P,O,T,A}=p;
  const line=(col,a,b,n=1)=>L(col,...pt(...a),...pt(...b),n);
  const face=(c,...v)=>P(c,...v.flatMap(q=>pt(...q)));
  function timber(x,u,y,v,z,h,c1,c2,c3){
    const a=[x,y,h],b=[u,y,h],c=[u,v,h],d=[x,v,h];
    const e=[x,y,z],f=[x,v,z],g=[u,v,z];
    face(c2,a,d,f,e);face(c3,d,c,g,f);face(c1,a,b,c,d);
    for(const [q,r] of [[a,b],[b,c],[c,g],[g,f],[f,e],[e,a],[d,f]])line(w[0],q,r);
  }
  wheel(p,false);
  line(w[0],[0,-38,0],[0,38],11);line(w[2],[0,-38,0],[0,38],8);
  for(const v of [-21,21]){
    timber(-109,48,v-2,v+2,-2,4,w[6],w[4],w[3]);
    // Lighter, tapered shafts. The turned grips are set into iron collars.
    line(w[0],[-131,v,0],[-106,v,0],7);
    line(w[4],[-131,v,0],[-106,v,0],5);
    line(w[6],[-131,v,2],[-106,v,2],3);
    line(w[7],[-130,v,3],[-116,v,3]);
    line(w[8],[-127,v,3],[-124,v,3]);
    line(w[5],[-96,v+2,3],[-66,v+2,3]);
    line(w[7],[-84,v,4],[-64,v,4]);
    line(w[4],[-106,v+2,0],[-86,v+2,0]);
    for(const a of [-111,-61]){
      timber(a,a+4,v-3,v+3,-2,5,m[4],m[3],m[2]);
      line(m[5],[a+1,v-2,5],[a+1,v+2,5]);
      B(m[3],...pt(a+1,v+3,3),2,2);
    }
    timber(-6,6,v-6,v+6,-5,9,w[4],w[3],w[2]);
  }
  for(const u of [-50,38])timber(u,u+6,-32,32,1,8,w[5],w[4],w[2]);
  timber(-51,48,-29,29,7,12,w[5],w[4],w[3]);
  for(let i=0;i<5;i++){
    const v=-26+i*10;
    face(w[[3,4,5,6,5][i]],[-50,v,12],[47,v,12],[47,v+10,12],[-50,v+10,12]);
    line(w[2],[-51,v,12],[45,v,12]);line(w[i===3?7:6],[-49,v+1,12],[11,v+1,12]);
    line(w[4],[-40,v+6,12],[-24+i*3,v+6,12]);
  }
  function cheek(d){
    const y=d<0?-30:26,v=y+4;
    for(let j=0;j<2;j++){
      const z=9+j*11,h=z+10;
      timber(-52,48,y,v,z,h,w[7],w[4],w[d<0?3+j:4+j]);
      line(w[d<0?4:6],[-49,v,h-2],[44,v,h-2]);
      line(w[d<0?2:3],[-38,v,z+3],[-7,v,z+3]);
      line(w[4],[19,v,z+6],[37,v,z+6]);line(w[8],[-39,y+2,h],[-21,y+2,h]);
    }
    for(const u of [-50,-19,42]){
      const k=d<0?y-3:y+2;
      timber(u,u+6,k,k+6,3,35,w[7],w[5],w[3]);
      line(w[6],[u+1,k+6,7],[u+1,k+6,32]);
      for(const z of [12,25]){
        B(m[0],...pt(u+2,k+6,z+1),3,3);B(m[4],...pt(u+2,k+6,z+1),2);
      }
      if(u!==-19){
        timber(u-1,u+7,k-1,k+7,27,32,m[3],m[2],m[1]);
        line(m[4],[u,k-1,31],[u,k+5,31]);B(m[4],...pt(u+1,k+7,30),2);
      }
    }
  }
  cheek(-1);
  timber(44,48,-27,26,10,30,w[7],w[4],w[3]);
  line(w[2],[44,-27,20],[44,26,20]);
  line(w[5],[44,-22,19],[44,24,19]);
  // A short bundle rests on two visible boards. End grain faces the
  // handles. Each piece of wood uses one highlight on the upper ridge.
  const logs=[[-43,-14,18,7,54],[-43,6,18,6,65],[-46,-5,18,6,65],[-34,-10,28,6,54],[-39,1,27,6,57]];
  for(const [u,v,z,r,len] of logs){
    const a=pt(u,v,z),b=pt(u+len,v,z);
    const c=v===6?3:4;
    L(w[0],...a,...b,2*r+1);L(w[c],...a,...b,2*r-1);
    L(w[c+1],a[0],a[1]-3,b[0],b[1]-3,3);L(w[c+2],a[0],a[1]-5,b[0],b[1]-5);
    L(w[2],a[0]+3,a[1]+3,b[0]-8,b[1]+5,2);
    A(...a,()=>{
      O(w[1],0,0,r,r);O(w[6],-1,-1,r-1,r-1);O(w[7],-1,-1,r-2,r-2);
      O(w[5],-1,0,2,2);B(w[7],-1,0,2);B(w[8],-4,-3,3);
      T(w[4],1,r-1,1,r-3,-1,r-3);
    });
  }
  for(const u of [-23,-19]){
    const shape=[pt(u,-22,22),pt(u,-19,30),pt(u,-13,34),pt(u,3,34),pt(u,10,29),pt(u,13,19),pt(u,13,12)];
    for(let j=1;j<shape.length;j++)L(rope[0],...shape[j-1],...shape[j],4);
    for(let j=1;j<shape.length;j++)L(rope[j<4?4:3],...shape[j-1],...shape[j],2);
  }
  line(rope[2],[-22,-18,30],[-21,-10,33]);
  line(rope[1],[-19,2,32],[-22,4,31]);
  line(rope[3],[-20,5,31],[-23,10,26]);
  // Shallow retaining board between the shafts keeps the bundle in the bed.
  timber(-52,-48,-27,26,8,16,w[6],w[4],w[2]);
  line(w[5],[-52,-20,13],[-52,17,13]);
  B(m[1],...pt(-52,15,12),2,2);
  cheek(1);
  // One folded scrap of sackcloth laps the upper corner.
  const cloth=(k,...points)=>face(linen[k],...points);
  cloth(0,[22,13,13],[19,20,20],[21,27,31],[25,32,32],[24,34,12],[31,35,8],[39,34,10],[38,32,31],[37,28,32],[39,11,13]);
  cloth(2,[23,14,14],[21,19,21],[22,27,31],[26,32,31],[25,34,14],[31,34,10],[37,33,11],[37,32,30],[36,27,31],[37,13,14]);
  cloth(3,[23,14,14],[22,21,22],[23,27,31],[27,32,31],[29,33,13],[33,33,17],[32,32,31],[29,26,31],[28,13,14]);
  cloth(4,[22,22,24],[23,27,31],[27,32,31],[28,33,23],[26,32,29],[25,26,29]);
  line(linen[4],[30,27,32],[35,28,32]);
  line(linen[1],[34,34,29],[36,34,12]);
  line(linen[3],[28,34,28],[28,34,13],2);
  line(linen[3],[32,34,10],[36,34,11]);
  line(linen[0],[26,34,12],[30,34,10]);
  line(linen[4],[25,31,31],[34,31,31]);
  line(w[4],[6,30,25],[17,30,25]);
  line(w[7],[-39,30,29],[-29,30,29]);
  // Restate the seam once, without a repeated chain of bright pinholes
  // where the two plank edges touch. Keep the plane in shade near the hub.
  for(let u=-44;u<42;u++){
    if((u>=-21&&u<-12)||u>=18)continue;
    let [x,y]=pt(u,30,20);
    B(w[5],x,y-1);B(w[2],x,y);B(w[4],x,y+1,1,2);
    [x,y]=pt(u,30,30);
    B(w[1],x,y-2);B(w[6],x,y-1);B(w[7],x,y);B(w[4],x,y+1);
  }
  for(const v of [-21,21]){
    const [x,y]=pt(-131,v);
    B(w[1],x-3,y-1,2,4);B(w[4],x-2,y-1,2,3);
    B(w[7],x-2,y-2,3);B(w[5],x-2,y-1);
    B(w[2],x+3,y+1,4);
    const [a,b]=pt(-89,v,1);
    T(w[5],a,b,a+2,b-1,a+5,b-1,a+12,b-4);
  }
  // Ends of a hemp binding overlap under the hitch.
  const [a,b]=pt(-20,-11,34);
  P(rope[1],a-5,b+4,a-3,b,a+2,b-1,a+6,b+3,a+4,b+6,a,b+4,a-4,b+6);
  B(rope[3],a-3,b+1,6,3);B(rope[4],a,b,3);B(rope[2],a+2,b+2,3,2);
  T(rope[2],a,b+3,a-4,b+5,a-5,b+9);
  B(rope[3],a-3,b+4,2,2);
  wheel(p,true);
}
function cartShade({P,O,L}){
  P(pools[3],1076,329,1178,294,1238,311,1245,326,1226,344,1195,358,1142,367,1097,356);
  P(pools[2],1087,333,1164,306,1228,318,1236,332,1186,354,1113,362);
  P(pools[1],1091,341,1158,320,1208,327,1192,340,1149,357,1101,353);
  for(const v of [-21,21]){
    const [x,y]=pt(-132,v,-1),[a,b]=pt(-44,v,0);
    L(pools[2],x+4,y+2,a+18,b+9,6);
    L(pools[1],x+1,y+1,x+19,y-4,4);O(pools[0],x+6,y,8,2);
  }
  for(const v of [-38,38]){
    const [x,y]=pt(0,v,-27);
    O(pools[2],x+8,y,28,7);O(pools[1],x+2,y-1,19,5);O(pools[0],x,y-1,11,3);
  }
}
module.exports={cart,cartShade};
