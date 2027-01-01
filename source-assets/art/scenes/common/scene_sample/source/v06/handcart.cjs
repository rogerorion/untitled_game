'use strict';
const {ramp}=require('../paper.cjs');
const {pools}=require('../v02/light.cjs');
const w=ramp('1b1525 2a1a2b 3f2331 572c33 723734 8c4938 a65d3a bd7542 d7924e eeb561');
const m=ramp('151627 282237 3d374f 4e4d64 717085 978580 d0a167');
const linen=ramp('201d31 2d2c46 374563 50647e 728699 94a3a8');
const rope=ramp('311e2b 623737 85513a ab7746 cf9a56 e6bd77');
// Axes read from the user's box sketch. Use a common integer grid for the
// wood, the two cylindrical faces, both wheel centres and the shafts.
// A single position is rounded after all local offsets have been added.
function handcart({x0=1140,y0=321,lift=5,lip=26,rx=.844,load=5,under=12,slide=3,tip=-126,pitch=.048}={}){
const pt=(u,v,z=0)=>[Math.round(x0+u+.8*v),Math.round(y0-.23*u+.24*v-z)];
// The bed leans slightly down towards the grips. Account for its slope
// when projecting ground points, so the contacts meet the lower plane.
const drop=24+lift+tip*pitch;
const shaft=(u,v,z=0)=>pt(u,v,z-under-(drop-under)*Math.max(0,(-u-52)/(-tip-52)));
const points={near:pt(0,39,-lift),far:pt(0,-39,-lift),contact:pt(0,39,-27-lift),
  grips:[shaft(tip,-21),shaft(tip,21)],
  top:[pt(-52,-30,32),pt(-52,30,32),pt(48,30,32),pt(48,-30,32)]};
function wheel(p,near){
  const {A,B,L,T,O}=p,v=near?39:-39;
  A(...pt(0,v,-lift),()=>{
    // The projected circle is foreshortened horizontally. A steel tyre
    // wraps the wooden felloes, with the width of its crown visible.
    const edge=(a,r,ox=0,oy=0)=>[ox+Math.round(r*rx*Math.cos(a)),oy+Math.round(r*(Math.sin(a)-.23*rx*Math.cos(a)))];
    const arc=(c,r,lo,hi,dx=0,dy=0)=>{
      const pts=[];
      for(let i=lo;i<=hi;i++)pts.push(...edge(i*Math.PI/32,r,dx,dy));
      T(c,...pts);
    };
    function ring(x,y,r,t,outer,inner){
      for(let j=-r-1;j<=r+1;j++)for(let i=-r;i<=r;i++){
        const s=Math.hypot(i/rx,j+.23*i);
        if(s>r+.3||s<t-.3)continue;
        B(s>r-.8||s<t+.8?outer:inner(i,j),x+i,y+j);
      }
    }
    for(let n=6;n>=1;n--){
      ring(-n,-Math.round(n*.30),27,21,m[0],(i,j)=>j<-6?m[2]:w[2]);
    }
    for(let y=-29;y<26;y++)for(let x=-30;x<12;x++){
      const d=Math.hypot((x+4)/rx,y+1+.23*(x+4));
      if(d>=24.3&&d<27.3)B(y<-8?m[3]:m[2],x,y);
    }
    // Solid steel band along the visible inner tread.
    for(let j=-24;j<=15;j++)for(let i=-30;i<=-10;i++){
      const rear=Math.hypot((i+6)/rx,j+2+.23*(i+6));
      const front=Math.hypot(i/rx,j+.23*i);
      if(rear<=26.3&&front>26.8)B(j<-6?m[3]:m[2],i,j);
    }
    arc(m[4],26,34,40,-4,-1);arc(m[4],26,42,45,-4,-1);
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
  line(w[0],[0,-39,-lift],[0,39,-lift],11);line(w[2],[0,-39,-lift],[0,39,-lift],8);
  timber(-12,10,18,33,-lift-4,5,w[3],w[2],w[1]);
  // Each shaft mounts on the crossbeam. Both grips are the same distance
  // from it. The far shaft lies behind the near one in the drawing order.
  timber(-51,-42,-28,28,-3,4,w[4],w[3],w[2]);
  for(const v of [-21,21]){
    const bar=(k,a,b,z,width,offset=0)=>L(k,...shaft(a,v+offset,z),...shaft(b,v+offset,z),width);
    bar(w[0],-59,-45,0,7);
    bar(w[3],-59,-45,0,5);
    bar(w[5],-59,-45,1,3);
    bar(w[6],-59,-45,2,1);

    // Redraw the long bevel as a single run on the final grid.
    for(let u=tip-1;u<-56;u++){
      const [i,j]=shaft(u,v);
      B(w[0],i,j-3);B(w[0],i,j+3);
      B(w[3],i,j+2);B(w[4],i,j,1,2);B(w[5],i,j-1);
      B(u<tip+16||u>=-91&&u<-69?w[7]:w[6],i,j-2);
      if(u>tip+2&&u<tip+8)B(w[8],i,j-2);
    }
    const [x,y]=shaft(tip,v);
    B(w[0],x-4,y-2,4,7);B(w[3],x-3,y-1,3,5);B(w[5],x-3,y-1,3,2);B(w[6],x-2,y-1,2);B(w[2],x+3,y+1,3);
    for(const a of [tip+20,-56]){
      const f=(du,dv,z)=>shaft(a+du,v+dv,z);
      P(m[1],...f(-3,-3,4),...f(2,-3,4),...f(2,3,4),...f(2,3,-4),...f(-3,3,-4),...f(-3,-3,-4));
      P(m[2],...f(-3,-3,4),...f(-3,3,4),...f(-3,3,-4),...f(-3,-3,-4));
      P(m[3],...f(-3,-3,4),...f(2,-3,4),...f(2,3,4),...f(-3,3,4));
      T(m[0],...f(-3,-3,-4),...f(-3,-3,4),...f(2,-3,4),...f(2,3,4),...f(2,3,-4),...f(-3,3,-4),...f(-3,-3,-4));
      L(m[0],...f(-3,3,4),...f(-3,3,-4));
      L(m[4],...f(-2,-2,3),...f(-2,2,3));
      B(m[4],...f(-2,-1,2),1,3);B(m[3],...f(0,3,1),2);
    }
    // Show the tenon entering its iron shoe rather than ending outside
    // the wood. Keep the under-frame continuous with the front sill.
    timber(-48,-38,v-4,v+4,-under,3,w[4],w[3],w[2]);
    line(w[0],[-52,v,-under],[-27,v,-6],8);
    line(w[3],[-52,v,-under],[-27,v,-6],6);
    line(w[5],[-52,v,2-under],[-27,v,-4],2);
    line(w[2],[-52,v,2-under],[-52,v,-under-3]);
    timber(-45,43,v-3,v+3,-3,4,w[5],w[4],w[2]);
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
      const z=3+j*14,h=z+13;
      timber(-52,48,y,v,z,h,w[7],w[4],w[d<0?3+j:4+j]);
      line(w[d<0?4:6],[-49,v,h-2],[44,v,h-2]);
      line(w[d<0?2:3],[-38,v,z+3],[-7,v,z+3]);
      line(w[4],[19,v,z+6],[37,v,z+6]);line(w[8],[-39,y+2,h],[-21,y+2,h]);
    }
    for(const u of [-50,-19,42]){
      const k=d<0?y-3:y+2;
      timber(u,u+6,k,k+6,0,35,w[7],w[5],w[3]);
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
  line(w[8],[46,-22,30],[46,15,30]);
  line(w[5],[44,-19,27],[44,14,27]);
  // A short bundle rests on two visible boards. End grain faces the
  // handles. Each piece of wood uses one highlight on the upper ridge.
  const cargo=(u,v,z)=>pt(u+slide,v,z+load);
  const logs=[[-41,-15,18,6,48],[-43,-3,18,6,52],[-43,10,18,6,57],[-40,-10,28,6,47],[-40,3,28,6,50]];
  for(const [u,v,z,r,len] of logs){
    const a=cargo(u,v,z),b=cargo(u+len,v,z);
    const c=v===10?3:4;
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
    const shape=[cargo(u,-22,22),cargo(u,-19,30),cargo(u,-13,34),cargo(u,3,34),cargo(u,10,29),cargo(u,13,19),cargo(u,13,12)];
    for(let j=1;j<shape.length;j++)L(rope[0],...shape[j-1],...shape[j],4);
    for(let j=1;j<shape.length;j++)L(rope[j<4?4:3],...shape[j-1],...shape[j],2);
  }
  L(rope[2],...cargo(-22,-18,30),...cargo(-21,-10,33));
  L(rope[1],...cargo(-19,2,32),...cargo(-22,4,31));
  L(rope[3],...cargo(-20,5,31),...cargo(-23,10,26));
  // The end boards face left. Each course closes against the near
  // side wall at its real corner, even when a cap covers the junction.
  timber(-52,-48,-27,27,2,lip,w[7],w[4],w[3]);
  line(w[2],[-52,-26,15],[-52,26,15]);
  line(w[5],[-52,-25,14],[-52,24,14]);
  line(w[6],[-52,-25,lip-2],[-52,25,lip-2]);
  line(w[7],[-51,-24,lip],[-51,22,lip]);
  line(w[5],[-52,-21,20],[-52,-1,20]);
  line(w[3],[-52,-6,8],[-52,13,8]);
  line(w[4],[-52,-14,lip-6],[-52,3,lip-6]);
  for(const v of [-24,23])for(const z of [8,lip-6]){
    B(w[1],...pt(-52,v,z),2,2);B(m[4],...pt(-52,v,z));
  }
  // Continuous light on the narrow end-grain strip above the dark face.
  for(let j=-19;j<=20;j++){
    const [x,y]=pt(-52,j,lip);
    B(w[1],x,y-2);B(w[7],x,y-1,1,2);B(w[4],x,y+1);
  }
  // Front corner tongue passes in front of the two board ends.
  timber(-54,-48,-32,-26,0,35,w[6],w[5],w[3]);
  line(w[6],[-54,-31,4],[-54,-31,28]);
  timber(-55,-47,-33,-25,27,32,m[3],m[2],m[1]);
  B(m[4],...pt(-55,-30,31),2,2);
  B(m[1],...pt(-54,-29,20),2,2);
  B(m[3],...pt(-54,-29,20),2);
  B(m[1],...pt(-54,-29,8),2,2);
  B(m[3],...pt(-54,-29,8),2);
  line(w[6],[-52,-26,lip-1],[-52,26,lip-1]);
  line(w[6],[-52,-22,14],[-52,-8,14]);
  line(w[5],[-52,3,21],[-52,17,21]);
  line(w[4],[-52,-6,8],[-52,4,8]);
  line(w[3],[-52,8,9],[-52,14,9]);
  line(w[2],[-52,-25,3],[-52,21,3]);
  line(w[2],[-52,-25,lip-1],[-52,-25,4]);
  B(m[4],...pt(-52,-20,lip-5),2);
  B(m[3],...pt(-52,-20,8),2);
  // Lower sill and shade under the two main side planks.
  timber(-49,46,26,30,-2,4,w[4],w[2],w[2]);
  cheek(1);
  // One folded scrap of sackcloth laps the upper corner.
  const fold=(u,v,z)=>[u+5,v,Math.min(32,Math.max(31-(26-v)*.18,z))];
  const cloth=(k,...points)=>face(linen[k],...points.map(([u,v,z])=>v<26?fold(u,v,z):[u,v,z]));
  cloth(0,[23,14,18],[22,19,22],[21,27,31],[25,32,32],[24,34,12],[31,35,8],[39,34,10],[38,32,31],[37,28,32],[39,11,13]);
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
  line(w[7],[38,30,30],[42,30,30]);
  line(w[7],[-39,30,29],[-29,30,29]);
  // Restate the seam once, without a repeated chain of bright pinholes
  // where the two plank edges touch. Keep the plane in shade near the hub.
  for(let u=-44;u<42;u++){
    if((u>=-21&&u<-12)||u>=18||u<=-41)continue;
    let [x,y]=pt(u,30,16);
    B(w[5],x,y-3,1,3);B(w[2],x,y);B(w[4],x,y+1,1,2);
    [x,y]=pt(u,30,30);
    B(w[1],x,y-2);B(w[6],x,y-1);B(w[7],x,y);B(w[4],x,y+1);
  }
  // Separate the wood grain from the seam and close the near iron cap.
  line(w[4],[-40,30,12],[-25,30,12]);
  line(w[3],[-40,30,9],[-34,30,9]);
  face(w[5],[-41,30,19],[-23,30,19],[-23,30,25],[-41,30,25]);
  line(w[5],[-40,30,20],[-26,30,20]);
  line(w[6],[-39,30,26],[-32,30,26]);
  line(w[7],[-41,30,29],[-30,30,29]);
  for(let u=-41;u<=-22;u++){
    const [i,j]=pt(u,30,16);
    B(w[5],i,j-6,1,6);B(w[2],i,j);B(w[4],i,j+1,1,3);
    if(u<=-31)B(w[6],i,j-1);
    if(u>=-35&&u<=-26)B(w[5],i,j+1);
  }
  line(w[4],[-34,30,21],[-27,30,21]);
  line(w[5],[-38,30,11],[-31,30,11]);
  timber(-51,-43,27,35,27,32,m[3],m[2],m[1]);
  line(m[4],[-51,27,31],[-51,34,31]);B(m[4],...pt(-49,35,30),2);
  // Ends of a hemp binding overlap under the hitch.
  const [a,b]=cargo(-20,-11,34);
  P(rope[1],a-5,b+4,a-3,b,a+2,b-1,a+6,b+3,a+4,b+6,a,b+4,a-4,b+6);
  B(rope[3],a-3,b+1,6,3);B(rope[4],a,b,3);B(rope[2],a+2,b+2,3,2);
  T(rope[2],a,b+3,a-4,b+5,a-5,b+9);
  B(rope[3],a-3,b+4,2,2);
  wheel(p,true);
}
function cartShade({P,O,L}){
  const ground=(u,v)=>pt(u,v,-27-lift-pitch*u);
  const cover=(k,points)=>P(pools[k],...points.flat());
  const shadow=(u,v,z)=>{const [x,y]=ground(u,v);return [x+Math.round(z*.85),y+Math.round(z*.32)];};
  cover(3,[ground(-53,-31),ground(46,-34),shadow(48,-32,52),shadow(50,11,48),shadow(49,32,45),shadow(0,39,36),ground(-45,30)]);
  cover(2,[ground(-52,-30),ground(49,-30),shadow(47,18,30),shadow(17,35,32),ground(-40,32)]);
  cover(1,[ground(-46,-19),ground(38,-24),ground(47,24),ground(14,34),ground(-40,22)]);
  for(const v of [-21,21]){
    L(pools[2],...shadow(tip,v,2),...shadow(-47,v,27+lift-under-47*pitch),7);
    L(pools[1],...ground(tip,v),...ground(tip+19,v),5);
    O(pools[0],...ground(tip,v),6,2);

  }
  for(const v of [-39,39]){
    const [x,y]=ground(0,v);
    O(pools[2],x+9,y+1,27,7);O(pools[1],x+2,y,17,4);O(pools[0],x,y-1,11,3);
  }
}
return {body:cart,shadow:cartShade,points,pt};
}
module.exports={handcart};
