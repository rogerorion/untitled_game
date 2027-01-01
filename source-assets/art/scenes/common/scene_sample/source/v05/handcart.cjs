'use strict';
const {ramp}=require('../paper.cjs');
const {pools}=require('../v02/light.cjs');
const oak=ramp('1b1626 2e1b2b 462431 602e32 773a36 914b38 ad603b c97c43 e09a56 f1ba74');
const steel=ramp('151626 262238 37344c 505069 71768a 9a9394 c7ab84');
const cloth=ramp('1c1c30 282944 36405c 4c607b 667f96 93a3ad');
const hemp=ramp('321f2d 5f3330 93603e c68f50 deb16c f0c881');
// Local axes: +u down the bed towards the tail, +v along the axle
// towards the viewer, +z up. No second "camera" for any part of a wheel.
function handcart({elevation=48,yaw=28,cx=1136,cy=335,rake=0.065}={}){
  const rad=Math.PI/180;
  const d=Math.sin(rad*elevation),h=Math.cos(rad*elevation);
  const c=Math.cos(rad*yaw),s=Math.sin(rad*yaw);
  const R=32,track=43,pole=126,grip=3;
  const sin=rake,cos=Math.sqrt(1-sin*sin);
  const world=(u,v,z)=>[cx+c*u+s*v,cy+d*(-s*u+c*v)-h*z];
  const drop=(R-grip-sin*pole)/(pole-53);
  const local=(u,v,z=0)=>[cos*u-sin*z,v,R+sin*u+cos*z+Math.min(u+53,0)*drop];
  const project=(...q)=>world(...local(...q));
  const pt=(...q)=>project(...q).map(Math.round);
  const hub=v=>world(0,v,R);
  const foot=v=>world(0,v,0).map(Math.round);
  const points={far:hub(-track).map(Math.round),near:hub(track).map(Math.round),
    tread:foot(track),grips:[pt(-pole,-21,-3),pt(-pole,21,-3)],tail:pt(53,-31,43)};
  function wheel({B},far){
    const v=far?-track:track;
    const m=steel,w=oak;
    const [x0,y0]=hub(v),tau=2*Math.PI;
    // The projected steel band is continuous. Shade the curved face
    // separately from its thickness instead of outlining every slice.
    function layer(offset,r,paint){
      const x=x0+s*offset,y=y0+c*d*offset;
      const bx=Math.ceil(r*c),by=Math.ceil(r*Math.hypot(d*s,h));
      for(let j=Math.floor(y-by);j<=y+by;j++)for(let i=Math.floor(x-bx);i<=x+bx;i++){
        const u=(i-x)/c,z=(y-j-d*s*u)/h,a=Math.hypot(u,z);
        if(a>r)continue;
        const col=paint(u,z,a,Math.atan2(z,u));
        if(col)B(col,i,j);
      }
    }
    const ring=fn=>(u,z,r,t)=>r<23?null:fn(u,z,r,t);
    layer(-4,R+.4,ring(()=>m[0]));
    for(let k=-3;k<=3;k++){
      layer(k,R,ring((u,z,r,t)=>{
        if(r<25)return z<0?m[1]:w[1];
        if(k===-3||k===3)return m[0];
        const patch=(t+tau+.15)%(tau/10);
        if(patch<.046)return m[1];
        return z<0?m[1]:u<-6?k===-2?m[4]:m[3]:u<13?m[3]:m[2];
      }));
    }
    // Slender spokes: use distance to the projected centres so that the
    // two most foreshortened ones still have an uninterrupted lit edge.
    layer(1,26,(u,z,r,t)=>{
      const a=Math.round((t-.065)/(tau/8))*(tau/8)+.065;
      const X=c*Math.cos(a),Y=-s*d*Math.cos(a)-h*Math.sin(a);
      const len=Math.hypot(X,Y);
      const dist=(u*Math.sin(a)-z*Math.cos(a))*c*h/len;
      const light=dist*((X-Y*.4)>0?1:-1);
      if(light>2.9||light< -2.5)return;
      if(light>1.65||light< -1.8)return w[0];
      if(light<-.67)return w[r<20?6:7];
      return light<.85?w[r<11?4:5]:w[3];
    });
    layer(3,R,ring((u,z,r,t)=>{
      if(r<24.45||r>30.8)return m[0];
      if(r>29.3)return z>7?u<2?m[3]:m[2]:m[1];
      if(r>28.75)return w[1];
      const joint=(t+.31+tau)%(tau/8);
      if(joint<.053)return w[2];
      return z-u*.45>7?r>27.2?w[7]:w[5]:r>26?w[4]:w[5];
    }));
    const crest=(a,r,off=0)=>world(Math.cos(a)*r,v+off,R+Math.sin(a)*r).map(Math.round);
    if(!far){
      for(const [begin,end] of [[1.64,1.84],[2.02,2.25]]){
        for(let a=begin;a<end;a+=.022)B(m[4],...crest(a,31,-1));
      }
    }
    // Shoulder of the axle and a single pin. No repeated outlines along
    // the barrel of the hub where they would break into isolated points.
    layer(-1,9.3,()=>m[0]);
    for(let k=0;k<=4;k++){
      layer(k,8.1,(u,z,r)=>{
        if(k===4)return m[1];
        return z>u*.3+2?(u<0?w[6]:w[5]):w[3];
      });
    }
    layer(5,8.6,(u,z,r)=>r>7.3?m[0]:r>5.6?(z>0?w[5]:w[3]):r>4.7?m[0]:z-u*.4>1?m[3]:m[1]);
    const [x,y]=hub(v+5).map(Math.round);
    B(m[0],x-1,y-1,4,3);B(m[3],x-1,y-2,3,2);B(m[5],x-1,y-2,2);
  }
  function body(p){
    const {P,B,L,T}=p,w=oak,m=steel;
    const line=(col,q,r,n=1)=>L(col,...pt(...q),...pt(...r),n);
    const face=(col,...pts)=>P(col,...pts.flatMap(q=>pt(...q)));
    const path=(col,...pts)=>T(col,...pts.flatMap(q=>pt(...q)));
    function box(a,b,f,g,l,t,top,side,end,edge=w[0]){
      const i=[a,f,t],j=[b,f,t],k=[b,g,t],o=[a,g,t];
      const u=[a,f,l],v=[a,g,l],z=[b,g,l],q=[b,f,l];
      face(side,o,k,z,v);
      if(h*s*cos>d*sin){
        face(end,i,o,v,u);path(edge,i,u,v,z,k);
      }else{
        face(end,j,k,z,q);path(edge,v,z,q,j);
      }
      face(top,i,j,k,o);
      path(edge,i,j,k,z,v,o,i);line(w[2],o,k);
    }
    wheel(p,true);
    line(m[0],[0,-41,0],[0,41,0],9);line(w[2],[0,-41,0],[0,41,0],7);
    for(const v of [-21,21]){
      box(-107,-52,v-3.4,v+3.4,-3,4,w[6],w[4],w[3]);
      box(-54,47,v-3.4,v+3.4,-3,4,w[5],w[3],w[3]);
      line(w[7],[-102,v-2,4],[-70,v-2,4]);
      line(w[6],[-94,v+3,3],[-78,v+3,3]);
      line(w[4],[-100,v+3,-1],[-90,v+3,-1]);
      line(w[5],[-96,v+1,4],[-84,v+1,4]);
      line(w[0],[-pole,v],[-103,v],7);line(w[4],[-pole,v],[-103,v],5);
      line(w[6],[-pole,v,2],[-104,v,2],3);
      line(w[8],[-124,v-1,2],[-112,v-1,2]);
      const [x,y]=pt(-pole,v);B(w[3],x-2,y,3,2);B(w[6],x-2,y-2,2,2);
      for(const a of [-109,-63]){
        box(a,a+5,v-4,v+4,-3,5,m[3],m[1],m[2],m[0]);
        line(m[4],[a+1,v-2,5],[a+1,v+3,5]);B(m[5],...pt(a+1,v-2,5),2);
      }
    }
    for(const a of [-54,40])box(a,a+8,-33,33,2,10,w[5],w[3],w[3]);
    box(-54,51,-31,31,9,14,w[5],w[3],w[3]);
    for(let n=0;n<6;n++){
      const v=-30+n*10;
      face(w[[4,4,5,6,5,5][n]],[-53,v,14],[50,v,14],[50,v+10,14],[-53,v+10,14]);
      line(w[2],[-53,v,14],[50,v,14]);
      line(w[n<2?5:7],[-48,v+1,14],[29,v+1,14]);
      line(w[4],[-27+n*6,v+6,14],[4+n*5,v+6,14]);
    }
    function rail(near){
      const f=near?27:-32,g=f+5;
      for(let n=0;n<2;n++){
        const z=10+n*14;
        box(-54,51,f,g,z,z+14,w[7],w[(near?4:3)+n],w[3]);
        line(w[near?6:5],[-52,g,z+12],[49,g,z+12]);
        line(w[near?3:2],[-33,g,z+5],[-12,g,z+5]);
        line(w[near?4:3],[19,g,z+9],[35,g,z+9]);
        if(n)line(w[8],[-43,f+1,z+14],[-15,f+1,z+14]);
      }
      line(w[1],[-53,g,24],[50,g,24]);
      for(const a of [-54,-21,44]){
        const b=near?30:-35;
        box(a,a+7,b,b+6,5,42,w[7],w[4],w[3]);
        line(w[6],[a+1,b+6,10],[a+1,b+6,38]);
        if(a!==-21){
          box(a-.5,a+7.5,b-.5,b+6.5,32,39,m[3],m[2],m[1]);
          line(m[4],[a+1,b+1,39],[a+1,b+5,39]);
        }
        if(a!==-21)line(m[4],[a,b,39],[a+5,b,39]);
        if(near)for(const z of [16,33]){
          B(m[0],...pt(a+3,b+6,z+1),3,3);B(m[4],...pt(a+3,b+6,z+1),2);
        }
      }
    }
    rail(false);
    box(46,51,-28,28,11,37,w[7],w[4],w[3]);
    line(w[8],[47,-24,37],[47,12,37]);
    line(w[2],[46,-26,24],[46,26,24]);
    line(w[5],[46,-19,31],[46,17,31]);
    // Short lengths of firewood laid across the width. The cut ends are
    // parallel to the wheel face; part of the board floor remains visible.
    face(w[3],[-47,-23,14],[-3,-23,14],[7,-10,14],[8,12,14],[4,23,14],[-41,24,14]);
    face(w[2],[-48,-21,14],[-6,-19,14],[5,17,14],[-42,19,14]);
    line(w[4],[10,-17,14],[39,-17,14]);line(w[6],[16,-12,14],[37,-12,14]);
    line(w[7],[13,-8,14],[24,-8,14]);line(w[5],[16,-7,14],[26,-7,14]);
    line(w[3],[7,0,14],[35,0,14]);line(w[6],[11,2,14],[21,2,14]);
    function billet(u,z,len,v,r,shade){
      const a=[u,v-len,z],b=[u,v,z];
      const [bx,by]=pt(...b);
      const end=(u0,v0,z0,t,rad)=>pt(u0+rad*Math.cos(t),v0,z0+rad*Math.sin(t));
      function cutEnd(q,rad,col){
        const path=[];
        for(let k=0;k<24;k++)path.push(...end(...q,k*Math.PI/12,rad));
        P(col,...path);T(col,...path,path[0],path[1]);
      }
      const strip=(i,j,col)=>{
        const path=[end(...a,i,r),end(...b,i,r),end(...b,j,r),end(...a,j,r)].flat();
        P(col,...path);T(col,...path,path[0],path[1]);
      };
      cutEnd(a,r,w[1]);strip(-.42,.61,w[1]);strip(.61,1.35,w[shade]);
      strip(1.35,2.29,w[shade+1]);strip(2.29,3.04,w[shade]);
      L(w[1],...end(...a,.18,r),...end(...b,.18,r));
      L(w[2],...end(...a,2.89,r),...end(...b,2.89,r));
      line(w[shade+2],[u-2,v-len+6,z+r],[u-2,v-len+19,z+r]);
      line(w[shade-1],[u+5,v-15,z+3],[u+5,v-4,z+3]);
      cutEnd(b,r+.2,w[1]);cutEnd(b,r-1.5,w[shade+2]);
      line(w[shade+3],[u-3,v,z+2],[u,v,z+4]);
      B(w[shade],bx-1,by-1,3,2);B(w[shade+1],bx,by-1,2);
      B(w[shade-1],bx+2,by+1,2);
    }
    billet(-9,21,39,17,7,4);
    billet(-23,21,41,21,7,4);
    billet(-37,21,43,20,7,4);
    billet(-16,33,39,19,7,4);
    billet(-30,33,41,20,7,5);
    billet(-23,45,34,16,7,5);
    const rope=(v,shift)=>{
      const points=[[-45,v,21],[-43,v,29],[-32,v,45],[-27,v,52],[-22,v,53],
        [-17,v,51],[-8,v,39],[-2,v,29],[0,v,23]].map(([x,y,z])=>pt(x,y+shift*(x+42),z));
      for(let i=0;i<points.length-1;i++)L(hemp[0],...points[i],...points[i+1],4);
      for(let i=0;i<points.length-1;i++)L(hemp[i>4?2:i===0?3:4],...points[i],...points[i+1],2);
    };
    rope(-4,.015);rope(0,.01);
    const [kx,ky]=pt(-26,-4,53);
    T(hemp[1],kx-3,ky+1,kx,ky-2,kx+3,ky,kx+1,ky+3,kx-4,ky+4);
    B(hemp[3],kx-2,ky,4,3);B(hemp[4],kx-2,ky,3);
    T(hemp[3],kx-1,ky+2,kx-3,ky+5,kx-3,ky+8);
    B(hemp[2],kx-4,ky+6,2,2);
    box(-54,-49,-28,28,5,32,w[6],w[4],w[3]);
    line(w[7],[-53,-25,32],[-53,11,32]);
    line(w[2],[-54,-26,19],[-54,27,19]);
    line(w[4],[-54,-26,17],[-54,25,17]);
    line(w[5],[-54,-22,30],[-54,24,30]);
    line(w[4],[-54,-12,27],[-54,15,27]);
    // Lower sill continues behind the wheel to meet the corner posts.
    box(-52,49,27,31,3,10,w[3],w[2],w[2]);
    line(w[3],[-47,31,7],[43,31,7]);
    rail(true);
    line(w[6],[-39,32,33],[-27,32,33]);
    path(w[3],[-10,32,27],[-4,32,28],[4,32,28],[8,32,29],[11,32,29]);
    line(w[6],[-5,32,29],[6,32,29]);
    line(w[8],[1,29,38],[12,29,38]);
    line(w[5],[-43,32,16],[-32,32,16]);
    line(w[5],[-36,32,18],[-31,32,18]);
    line(w[3],[-43,32,11],[-25,32,11]);
    // A single worn blue fold sits over the rear corner, returning down
    // the inside face, with an uneven hem against the two planks outside.
    const clothFace=(i,...pts)=>face(cloth[i],...pts);
    clothFace(0,[18,1,15],[21,14,18],[17,23,34],[21,30,41],[22,34,38],[21,36,23],[27,37,18],[37,36,19],[42,36,24],[41,34,33],[43,30,39],[40,24,40],[40,14,20],[44,3,16],[37,2,14]);
    clothFace(2,[20,3,15],[23,15,18],[19,23,34],[22,29,40],[24,35,35],[23,36,23],[28,36,20],[36,36,21],[41,35,25],[40,34,34],[42,30,39],[39,24,39],[39,14,20],[42,5,16],[37,4,14]);
    clothFace(3,[20,3,15],[23,15,18],[19,23,34],[22,29,40],[25,34,38],[24,36,26],[29,36,21],[32,36,27],[29,34,34],[29,29,41],[24,22,33],[29,13,18],[30,3,15]);
    clothFace(4,[24,13,18],[19,23,35],[22,30,41],[27,33,40],[27,35,29],[28,35,39],[24,23,35]);
    clothFace(4,[33,14,20],[33,23,37],[37,31,40],[38,33,27],[39,30,39],[38,24,39]);
    path(cloth[1],[23,36,23],[28,36,20],[36,36,21],[41,35,25]);
    path(cloth[3],[33,36,24],[37,36,24],[39,35,26]);
    line(cloth[1],[33,35,28],[34,34,32]);
    line(cloth[4],[24,32,39],[32,32,40]);
    line(cloth[5],[22,29,41],[25,29,41]);
    box(-6,6,30,36,-6,8,w[3],w[2],w[1]);
    line(m[0],[0,31],[0,45],12);
    line(w[3],[0,31],[0,45],9);
    line(w[4],[-3,31,3],[-3,42,3],3);
    line(m[1],[-4,36,2],[3,36,2],3);
    line(m[2],[-4,36,4],[1,36,4]);
    wheel(p,false);
  }
  function shadow({O,P,L}){
    const floor=(u,v,z=0)=>{
      const [x,y,alt]=local(u,v,z);
      const [i,j]=world(x,y,0);
      return [Math.round(i+.49*alt),Math.round(j+.21*alt)];
    };
    const sh=(col,...q)=>P(col,...q.flatMap(a=>floor(...a)));
    sh(pools[3],[-54,-31], [51,-32], [51,-32,38],[51,32,38],[-54,32,38],[-54,32]);
    sh(pools[2],[-54,-30],[51,-30],[51,30],[-54,30]);
    sh(pools[1],[-51,-19],[28,-23],[37,29],[-47,29]);
    for(const v of [-21,21]){
      const [x,y]=floor(-pole,v);
      L(pools[2],x,y,...floor(-49,v),8);
      L(pools[1],x,y,...floor(-87,v),5);
      L(pools[1],x-1,y,...floor(-114,v),5);
      O(pools[0],x+1,y,6,2);
    }
    for(const v of [-track,track]){
      const [x,y]=foot(v);
      for(const [k,u,r] of [[2,10,31],[1,0,20],[0,-1,13]]){
        L(pools[k],x+u-r*c,y+u*.38+r*s*d,x+u+r*c,y+u*.38-r*s*d,k===2?9:5);
      }
    }
  }
  return {body,shadow,points};
}
module.exports={handcart};
