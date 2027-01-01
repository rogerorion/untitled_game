'use strict';
const {ramp,dice,shade,ink,ice,boots}=require('./paper.cjs');
// Sun-bleached limestone. Keep the joints within a step of the face, use shorter bright edges.
const paving=ramp('827970 96897a a59883 b0a38d bbaf97 c4b79d cbbea2 d0c4a8 d8caac');
function flags({B,P,T,A},limit=720){
  const c=paving;
  for(let j=0,y=1;y<limit;j++){
    const r=dice(1871+412*j),h=r(21,31);
    for(let x=-r(6,56);x<1280;){
      const w=r(33,68),k=r.one([4,5,5,5,5,6,6]),a=r(1,5),b=r(1,4),m=r(3,8),n=r(4,10);
      A(x,y,()=>{
        B(c[2],0,-1,w,h);
        P(c[3],0,a, a,0,w-b,0, w-1,b,w-1,h-3,w-4,h-1,2,h-1,0,h-4);
        P(c[k],1,a,a+2,0, w-b,0,w-2,b, w-2,h-5,w-5,h-2,4,h-2,1,h-4);
        if(r(1,4)===1)P(c[k-1],w-n-9,h-3,w-n,h-6,w-n+2,h-8,w-5,h-m-6,w-2,h-m-7,w-2,h-5,w-5,h-2);
        if(r(0,1))P(c[k+1],2,a,a+2,1,m+12,1,m+8,3,m+2,3,m,5,5,5,2,8);
        B(c[k+1],a+1,0,r(9,w-9));
        if(r(0,2)===0){B(c[k-1],m,h-5,n);B(c[k-1],m+3,h-6,n-3);}
        if(!r(0,8)){
          const t=r(8,w-16);
          if(t%4===1){
            T(c[3],t,h-1,t+3,h-5,t+8,h-6,t+9,h-10,t+15,h-13);
            T(c[k+1],t+2,h-1,t+4,h-4,t+9,h-5);
          }else if(t%4===2){
            T(c[3],t+6,0,t+4,4,t,5,t+2,8,t-1,10);
            B(c[k+1],t+2,6,3);
          }else if(t%4===0){
            P(c[3],1,h-2,1,h-11,4,h-9,5,h-6,11,h-4,14,h-2);
            T(c[k+1],4,h-10,6,h-7,12,h-5,14,h-3);
          }
        }
        if(r(0,3)===0){B(c[1],w-3,h-2,4,2);B(c[1],w-5,h-1,3);}
      });
      // Scuffs and weeds collect where the slabs meet the verge. Keep the spot used for the study intact.
      if(y>377&&(y>454||x<670||x>992)){
        const q=dice(167*x+419*y),outer=x<400||x>984||y>592;
        if(q(0,outer?4:8)===0){
          const t=x+q(5,15),v=y+q(5,12),l=q(9,16);
          B(c[k-1],t,v,l,2);B(c[k-1],t+5,v-2,l-4,2);
          B(c[k+1],t+1,v+2,l-3);B(c[4],t-4,v+2,4);B(c[4],t+10,v+5,6,2);
        }
        if(q(0,outer?6:16)===1&&!(x>490&&x<790)){
          const a=q(4,12),b=q(5,14);
          P(c[2],x-a,y-2,x-4,y-3,x+1,y-3,x+3,y-2,x+b,y-1,x+4,y+1,x+2,y+q(2,5),x-2,y+2);
          B(c[1],x-3,y-1,q(4,10),2);B(c[1],x-1,y,2,q(1,4));
          B(c[3],x-a-2,y+3,5,2);B(c[3],x+10,y-5,4);
          if(outer&&q(0,2)===0){
            P('#7a7245',x-13,y,x-7,y-2,x+6,y-1,x+5,y+2,x-3,y+3);
            T('#99914c',x-7,y-4,x-3,y,x-5,y-6);B('#938744',x+1,y-2,6,2);
            B('#958650',x+8,y-1,4);B('#b2a05a',x-5,y-3,2,2);
          }
        }
      }
      x+=w;
    }y+=h;
  }
}
function caskShade({A,O,P},x,y){
  A(x,y,()=>{
    P(shade[1],-16,-4,-11,-14,16,-17,36,-7,41,0,41,6,36,11,28,14,17,14,-8,4);
    O(shade[2],5,-4,23,9);O(shade[3],2,-6,20,9);O(shade[4],0,-7,18,8);
  });
}
// Hoops follow the changing stave curvature. Read a single-pixel rim against the lid.
function cask({A,B,O,P,T,L},x,y){
  const w=ramp('36232a 54312b 754330 955e39 b8804a cd985a daa966');
  const iron=ramp('282532 40404a 545966 6d7881 949995');
  A(x,y,()=>{
    for(let j=0;j<43;j++){
      const r=18+Math.round(3*Math.sin(j*Math.PI/42));
      O(ink,0,-50+j,r,8);
    }
    for(let j=0;j<42;j++){
      const r=17+Math.round(3*Math.sin(j*Math.PI/42));
      O(w[1],0,-50+j,r,8);O(w[2],-3,-50+j,r-4,8);
      O(w[3],-6,-51+j,r-8,8);O(w[4],-10,-52+j,r-13,8);
    }
    for(const [t,off,dy] of [[-15,-3,-4],[-10,-2,-1],[-4,-1,0],[3,0,0],[10,2,-1],[15,3,-4]]){
      const col=t>8?w[0]:w[1];
      T(col,t,-41+dy,t+off,-27+dy,t+off,-18+dy,t,-2+dy);
    }
    B(w[5],-15,-32,1,6);B(w[5],-10,-26,1,5);T(w[3],6,-31,6,-26,7,-24,7,-22);
    B(w[4],0,-26,1,4);B(w[1],13,-33,1,8);
    B(w[0],12,-32,1,17); B(w[1],3,-30,1,20);B(w[2],-11,-29,1,9);
    B(w[3],-6,-29,1,13);B(w[4],-8,-10,2,3);
    for(const [h,r] of [[-47,18],[-38,21],[-18,21],[-10,19]]){
      const tall=h===-38||h===-18?4:3;
      for(let i=-r;i<=r;i++){
        const dy=Math.round(8*Math.sqrt(1-Math.pow(i/(r+.25),2))),u=h+dy;
        B(ink,i,u-1,1,tall+1);
        if(Math.abs(i)<r){
          B(iron[i< -15?1:i< -4?3:i<5?2:i<12?1:0],i,u,1,tall-1);
          if((i>=-14&&i<=-9)||(i>=0&&i<=3))B(iron[i<0?4:3],i,u);
        }
      }
      if(tall===4){B(iron[1],-8,h+8,2,2);B(iron[4],-8,h+8);B(iron[2],11,h+6,2);}
    }
    O(ink,0,-51,18,9);O(w[4],0,-51,17,8);O(w[6],-3,-52,14,7);
    O(w[1],0,-51,15,7);O(w[3],0,-50,14,6);
    O(w[4],-1,-49,13,5);
    T(w[2],-12,-53,-6,-52,11,-52);T(w[2],-13,-49,-3,-48,13,-48);
    B(w[5],-11,-51,10);B(w[5],0,-47,5);B(w[3],5,-50,7);
    B(w[5],-10,-45,4);B(w[2],10,-57,2,2);B(w[3],-9,-45,1,2);
    B(w[6],-16,-49,2);B(w[5],-5,-43,6);B(w[1],2,-43,1,2);
  });
}
module.exports={flags,cask,caskShade};
