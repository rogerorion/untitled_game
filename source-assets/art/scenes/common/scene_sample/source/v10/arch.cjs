'use strict';
// A new head for the v04 doorway. The jambs, hinge pins, ring mounts
// and foot of the doors are fixed. All coordinates are on the 1:1 grid.
const {ramp}=require('../paper.cjs');
const grey=ramp('19182c 262239 373148 49415a 5e566c 746d81 877f91 a3979a c6ab97 e2c48f');
const dusk=ramp('211a2d 312338 473041 62414a 805454 986862 b68570 d59974 e7ab75 f9ca83');
const amber=ramp('352032 513040 75403b 925139 b96c40 d58c52 e7a35c f5bb6c fdd189 ffe6ad');
const oak=ramp('170f22 251729 391e2c 55232b 6e302c 8e3e2c a95130 c47138 de9c52 f3bc70');
const dark=ramp('141323 201628 2e192c 431f30 562635 6c3333 824334 9e5542 b16a49 cc905e');
const blocks=[5,5,6,5,6,5,5,7,5,6,5,5,6,5,5];
function arch({A,B,T,P}){
  // Spring line 201 -> 191. The timber follows a single 48 px radius.
  // The outer stone edging flattens under the beam. Keep the full width
  // of the shoulders and the original three rows of darkness over the key.
  A(636,191,()=>{
    for(let y=-69;y<=3;y++)for(let x=-78;x<=78;x++){
      const v=Math.max(0,-y),u=Math.abs(x),h=y-10;
      const r=Math.hypot(x,v),q=Math.round(r);
      const outer=Math.round(Math.hypot(x,v*78/69));
      if(outer>78)continue;
      if(q<52){
        // Extend the staves to the new arch. Only repaint the upper bevel
        // and the part of the old rebate now inside the leaves.
        if(Math.hypot(x,h)<42.5)continue;
        const c=x<h*1.42+10?oak:dark;
        if(q>=48){B(c[[1,4,5,1][q-48]],x,y);continue;}
        const n=Math.floor((u-1)/10),seam=(u-1)%10;
        const top=-Math.round(Math.sqrt(48*48-x*x));
        let k=(x<0?[5,6,5,5,4]:[5,4,5,4,5])[n]||4;
        if(y<top+5||u>46)k--;
        if(y<top+2)k--;
        if(seam===0)k=2;else if(seam===1)k++;
        if(u<2)k=0;else if(u===2)k=x<0?3:7;
        B(c[Math.max(0,k)],x,y);continue;
      }
      const c=x<Math.min(1.42*h-22,2.3*h+6,-18+.3*h)?amber:
        x<Math.min(1.42*h+4,20+.77*h)?dusk:grey;
      // Aim the stone joints at the top of the existing impost blocks.
      const f=(Math.atan2(x,4-y)/Math.PI+.5)*15;
      const id=Math.min(14,Math.floor(f)),value=blocks[id];
      const dist=Math.abs(f-Math.round(f))*Math.PI*r/15;
      let k=value;
      if(q<=56)k=[x>0?3:1,2,3,5,2][q-52];
      else if(outer>=74)k=[2,4,x<0?7:5,4,1][outer-74];
      else if(dist<.63&&v)k=2;
      else if(dist<1.54&&v)k+=(f-id>.5?-1:1);
      else if(outer===73)k-=2;
      else if(outer===72&&x<3)k+=2;
      else if(q===57)k--;
      else if(q===58&&x>0)k++;
      else if(outer>=70&&x>12)k--;
      B(c[k],x,y);
    }
    // Cut a short keystone with the original recessed brass lozenge.
    P(grey[1],-10,-68,10,-68,6,-53,0,-51,-6,-53);
    P(grey[4],-9,-67,9,-67,5,-54,0,-52,-5,-54);
    P(grey[6],-8,-66,7,-66,4,-55,0,-54,-4,-55);
    T(grey[8],-5,-56,-8,-66,5,-66);B(grey[7],-6,-65,10);
    P(grey[3],-4,-60,0,-65,4,-60,0,-55);
    P(dusk[6],-3,-60,0,-63,3,-60,0,-57);T(dusk[8],-2,-60,0,-63,1,-62);
    // Short continuations of grain on either side of the centre stile.
    B(dark[3],-18,-39,1,8);B(dark[6],-16,-36,1,7);
    T(dark[3],15,-38,15,-34,17,-31,17,-27);
    B(dark[6],18,-33,1,6);
  });
}
module.exports={arch};
