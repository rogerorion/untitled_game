'use strict';
const {ramp}=require('../paper.cjs');
const {pools}=require('../v02/light.cjs');
const w=ramp('21192b 3d2332 5b2f37 723838 884733 a15a38 b97543 d49257 e6ad6b');
const m=ramp('1c1929 31293e 494358 65687b 97877b cba576');
const canvas=ramp('252338 35344d 424e67 566981 728891 9b9d99');
// The box and shafts lean forward together around a level axle.
// Their incline does not rotate the wheels off vertical.
const axle=42;
const foot=(u,v)=>[Math.round(1157+u+.2*v),Math.round(339-.13*u+.66*v)];
const pt=(u,v,z)=>[Math.round(1157+u+.2*v-.18*z),Math.round(314-.305*u+.66*v-.9*z)];

function wheel({A,B,L,O,T},v){
  const near=v>0;
  A(...pt(0,v,0),()=>{
    function disk(dx,dy,lo,hi,tone){
      for(let y=-26;y<=26;y++)for(let x=-28;x<=28;x++){
        const h=(y+.09*x)/.89,r=Math.hypot(x,h);
        if(lo<=r&&r<=hi)B(tone(x,h,r),x+dx,y+dy);
      }
    }
    for(let k=-4;k<1;k++)disk(0,k,20,28,(x,h,r)=>
      r<22||k===-4?m[0]:h<-5?x<-4?m[3]:m[2]:m[1]);
    for(let i=0;i<4;i++){
      const a=i*Math.PI/4+.18,x=Math.round(23*Math.cos(a)),y=Math.round(20*Math.sin(a)-.09*x);
      L(w[0],-x,-y,x,y,5);L(w[3],-x,-y,x,y,3);
      L(w[near?6:4],-x-1,-y-1,x-1,y-1);
    }
    disk(0,0,20,28,(x,y,r)=>r>26||r<21?m[0]:r>25?m[1]:
      r<22.5?w[3]:y<0?w[5]:w[4]);
    for(const [x,y] of [[-20,-9],[10,-19],[20,9],[-10,19]]){
      L(m[0],x*.92,y*.92,x*1.17,y*1.17,3);L(m[2],x*.95,y*.95,x*1.16,y*1.16);
      B(m[3],x-1,y-1,2);
    }
    T(m[4],-16,-22,-10,-25,-4,-26,1,-26);
    B(m[3],-23,-15,2,2);
    O(w[0],0,0,8,7);O(w[5],0,0,7,6);O(w[3],0,1,7,5);
    O(m[0],1,1,5,5);O(m[2],1,0,4,3);O(m[1],2,1,3,3);
    B(m[4],-2,-2,3);B(m[3],-1,-1,2);B(m[0],1,1,2,2);
  });
}
function wagonBed({B,L,P,T}){
  const [k,d,b,r,t,f,g,h,a]=w;
  const panel=(color,...pts)=>P(color,...pts.flatMap(q=>pt(...q)));
  const stroke=(color,p,q,n=1)=>L(color,...pt(...p),...pt(...q),n);
  function timber(x,X,y,Y,z,Z,top,side,end){
    const l=[x,y,Z],u=[X,y,Z],v=[X,Y,Z],n=[x,Y,Z],i=[x,y,z],j=[x,Y,z],o=[X,Y,z];
    panel(end,l,n,j,i);panel(side,n,v,o,j);panel(top,l,u,v,n);
    for(const [a,b] of [[l,u],[u,v],[v,o],[o,j],[j,i],[i,l]])stroke(k,a,b);
  }
  // Each stave is also a shaft. The polished grip is the part touching the paving.
  for(const side of [-1,1]){
    const v=side*20;
    stroke(k,[-144,v,3],[43,v,3],7);
    stroke(b,[-144,v,3],[43,v,3],5);
    stroke(t,[-144,v,4],[43,v,4],3);
    stroke(g,[-141,v,6],[-62,v,6]);
    stroke(k,[-145,v,3],[-124,v,3],6);
    stroke(f,[-144,v,3],[-124,v,3],4);
    stroke(h,[-144,v,5],[-126,v,5]);
    stroke(r,[-140,v,2],[-130,v,2]);
    stroke(f,[-117,v,4],[-109,v,4]);
    stroke(b,[-93,v,2],[-87,v,2]);
    for(const u of [-124,-82]){
      stroke(m[0],[u,v,1],[u-1,v,5],5);
      stroke(m[2],[u,v,1],[u-1,v,5],3);
      B(m[4],...pt(u-2,v,6),2);
    }
  }
  timber(-65,-58,-29,30,2,11,t,d,b);
  timber(-17,18,23,32,-5,12,r,b,r);
  timber(38,45,-29,30,3,11,t,d,r);
  timber(-63,43,-28,28,7,13,r,b,r);
  for(let i=0;i<6;i++){
    const v=-27+i*9;
    panel([b,t,f,g,g,t][i],[-61,v,13],[42,v,13],[42,v+9,13],[-61,v+9,13]);
    stroke(b,[-60,v,13],[41,v,13]);
    stroke([r,t,g,g,h,f][i],[-46+i*6,v+2,13],[-34+i*6,v+2,13]);
  }
  timber(-62,43,-29,-25,11,28,f,b,r);
  stroke(d,[-59,-25,20],[40,-25,20]);
  stroke(r,[-57,-25,24],[31,-25,24],2);
  stroke(g,[-48,-27,28],[-16,-27,28]);
  timber(40,44,-27,29,11,31,f,b,t);
  stroke(b,[40,-25,22],[40,25,22]);
  stroke(h,[41,-22,31],[41,17,31]);
  // A few lengths of wood on the far side. Stagger the cut ends.
  for(const [x,v,z,len] of [[-23,-18,19,55],[-28,-9,19,58],[-19,-14,27,48]]){
    stroke(d,[x,v,z],[x+len,v,z],10);
    stroke(b,[x,v,z],[x+len,v,z],8);
    stroke(z>20?f:t,[x,v,z+2],[x+len,v,z+2],5);
    stroke(g,[x,v,z+4],[x+len-3,v,z+4]);
    stroke(t,[x+9,v,z+2],[x+24,v,z+2]);
    const [X,Y]=pt(x-2,v,z);
    P(d,X-3,Y-4,X+2,Y-5,X+4,Y,X+2,Y+4,X-3,Y+4,X-5,Y);
    P(g,X-2,Y-3,X+2,Y-4,X+3,Y,X+1,Y+3,X-3,Y+2,X-4,Y);
    T(h,X-3,Y,X-2,Y-2,X+1,Y-3);
    B(r,X-2,Y+1,3);
  }
  for(const u of [-9,17]){
    stroke(d,[u,-19,29],[u,-8,32],4);
    stroke(d,[u,-8,32],[u,-4,15],4);
    stroke(g,[u,-19,29],[u,-8,32],2);
    stroke(f,[u,-8,31],[u,-4,15],2);
    B(a,...pt(u-1,-18,31),2);
  }
  // Long weathered side with a thin line of daylight between its two rails.
  timber(-63,-58,-29,30,9,22,f,b,r);
  stroke(b,[-63,-26,15],[-63,25,15]);
  stroke(h,[-61,-25,22],[-61,-2,22]);
  timber(-64,45,26,30,7,16,t,r,t);
  timber(-65,46,26,30,18,29,g,t,r);
  stroke(h,[-61,28,29],[-28,28,29]);
  stroke(r,[12,30,22],[34,30,22],2);
  stroke(f,[-54,30,26],[-42,30,26]);
  stroke(b,[-47,30,21],[-29,30,21]);
  stroke(f,[-49,30,13],[-34,30,13]);
  stroke(d,[-55,30,9],[-24,30,9]);
  stroke(f,[30,30,25],[35,30,25]);
  stroke(d,[28,30,10],[37,30,10]);
  stroke(g,[-49,30,27],[-40,30,27]);
  stroke(g,[-44,30,23],[-39,30,23]);
  // Blue-grey worn linen over the low rail, its bottom pulled straight down by gravity.
  const fold=(i,...corners)=>panel(canvas[i],...corners);
  fold(0,[-60,13,14],[-39,10,14],[-35,24,28],[-34,32,28],[-34,32,8],[-43,32,4],[-53,32,8],[-54,33,26],[-57,24,28]);
  fold(2,[-58,14,14],[-40,12,14],[-36,23,28],[-35,32,28],[-35,32,10],[-43,32,6],[-52,32,8],[-54,32,27],[-56,24,28]);
  fold(3,[-58,13,14],[-42,11,14],[-38,23,28],[-36,30,29],[-54,30,29],[-56,24,28]);
  fold(4,[-56,25,30],[-41,23,29],[-38,26,29],[-49,27,29],[-53,31,28]);
  stroke(canvas[3],[-54,28,28],[-38,28,28],3);
  stroke(canvas[4],[-53,28,29],[-46,28,29]);
  stroke(canvas[5],[-56,26,29],[-52,26,29]);
  stroke(canvas[4],[-52,26,28],[-43,26,28],2);
  fold(3,[-52,32,27],[-49,32,27],[-45,32,19],[-45,32,11],[-50,32,12]);
  fold(1,[-46,30,28],[-42,30,28],[-39,32,12],[-36,32,9],[-42,32,10]);
  stroke(canvas[4],[-52,32,25],[-51,32,15]);
  stroke(canvas[3],[-50,32,10],[-46,32,10]);
  stroke(canvas[3],[-42,32,10],[-38,32,11]);
  for(const [u,v] of [[-61,-28],[40,-28],[-61,29],[-31,29],[39,29]]){
    const cap=u===-31?30:34;
    timber(u-3,u+3,v-2,v+4,5,cap,g,b,t);
    stroke(f,[u-2,v+4,9],[u-2,v+4,cap-2]);
    timber(u-4,u+4,v-3,v+5,cap-7,cap-3,m[3],m[1],m[2]);
    B(m[4],...pt(u-2,v+2,cap-3),2);
    if(v>0){B(k,...pt(u,v+5,12),2,2);B(m[3],...pt(u,v+5,12));}
  }
}
function cart(p){
  wheel(p,-axle);
  p.L(w[0],...pt(0,-axle,0),...pt(0,axle,0),11);
  p.L(w[2],...pt(0,-axle,0),...pt(0,axle,0),8);
  wagonBed(p);
  wheel(p,axle);
}
function cartShade({O,P,L}){
  P(pools[3],1087,343,1186,303,1229,315,1251,334,1212,360,1116,368,1093,360);
  P(pools[2],1097,337,1191,307,1220,339,1191,360,1120,366,1091,355);
  P(pools[1],1097,338,1186,315,1206,334,1151,355,1104,355);
  for(const v of [-20,20]){
    const [x,y]=foot(-145,v);
    L(pools[2],x,y,x+79,y-7,6);
    L(pools[0],x,y-1,x+15,y-3,4);
  }
  for(const v of [-axle,axle]){
    const [x,y]=foot(0,v);
    O(pools[3],x+19,y+1,37,9);O(pools[1],x+3,y-2,21,6);O(pools[0],x,y-1,12,3);
  }
}
module.exports={cart,cartShade};
