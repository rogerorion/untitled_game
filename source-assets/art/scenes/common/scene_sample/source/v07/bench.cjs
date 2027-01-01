'use strict';
// The peg joints, three seat boards, braces and feet all share the two
// directions of the v06 cart. Height is vertical on the display grid.
const {ramp}=require('../paper.cjs');
const {pools}=require('../v02/light.cjs');
const oak=ramp('1a1528 301d30 492536 673439 85433a a2583e bc7345 d78b48 eda85d f5c47d');
const iron=ramp('201b2d 383144 534550 81706a b99a74');
function bench({cx=403,cy=355,width=94,depth=32,rise=.23,reach=.80,fall=.24,seat=23,arm=37,top=53}={}){
  const pt=(u,v,z=0)=>[Math.round(cx+u+reach*v),Math.round(cy-rise*u+fall*v-z)];
  const a=width/2,b=depth/2,leg=a-5,run=b-4,ends=[-leg,leg];
  const plate=(u,v,z)=>[pt(-u,-v,z),pt(-u,v,z),pt(u,v,z),pt(u,-v,z)];
  const points={feet:plate(leg,run,0),seat:plate(a,b,seat),
    rails:plate(leg,run,arm),high:ends.map(u=>pt(u,-run,top))};
  function shadow({P,O,L}){
    const ground=(u,v,dx=0,dy=0)=>{
      const [x,y]=pt(u,v);return [x+dx,y+dy];
    };
    const shape=(k,...p)=>P(pools[k],...p.flat());
    // The shadow of the backboard lands past the front apron, towards
    // screen right. Leave a gap between its far end and the stone post.
    shape(3,ground(-a,-b),ground(a,-b),ground(a,-b,26,9),
      ground(a,b,15,7),ground(a-10,b,19,10),ground(-a+6,b,10,9),ground(-a,b));
    shape(2,ground(-a,-b),ground(a,-b),ground(a,b,12,3),ground(a-3,b,11,7),
      ground(-a+5,b,8,6),ground(-a,b));
    shape(1,ground(-leg,-run),ground(leg,-run),ground(leg,run,4,2),
      ground(-leg,run,1,2));
    for(const u of ends)for(const v of [-run,run]){
      const [x,y]=pt(u,v);
      L(pools[1],x,y,x+11,y+4,5);
      O(pools[1],x+2,y+1,9,3);O(pools[0],x,y+1,6,2);
      if(u>0&&v<0)O(pools[0],x+1,y+1,8,2);
    }
  }
  function body({P,B,L,T,A}){
    const c=oak;
    const line=(k,p,q,n=1)=>L(k,...pt(...p),...pt(...q),n);
    const face=(k,...path)=>P(k,...path.flatMap(q=>pt(...q)));
    const path=(k,...q)=>T(k,...q.flatMap(a=>pt(...a)));
    const strip=(k,start,end,v,z,h=1)=>{
      for(let u=start;u<=end;u++)B(k,...pt(u,v,z),1,h);
    };
    function peg(u,v,z,lit=false){
      const [x,y]=pt(u,v,z);
      B(iron[0],x-1,y-1,3,3);B(iron[1],x-1,y-1,2,2);
      B(iron[lit?4:3],x-1,y-1,2);
    }
    // Exposed left end, sunlit top and broad front face. Keep the dark
    // exterior contour and a shallower line along the worn upper arris.
    function timber(x,X,y,Y,z,Z,tint,side,front){
      const f=[x,y,Z],g=[x,Y,Z],h=[X,Y,Z],i=[X,y,Z];
      const j=[x,y,z],k=[x,Y,z],l=[X,Y,z];
      face(c[side],f,g,k,j);
      face(c[front],g,h,l,k);
      face(c[tint],f,i,h,g);
      path(c[0],f,i,h,l,k,j,f);
      line(c[1],g,k);line(c[2],f,g);
      line(c[front+1],g,h);
    }
    function legPost(u,v,H){
      timber(u-3,u+3,v-3,v+3,0,H,6,3,4);
      line(c[5],[u-2,v+3,5],[u-2,v+3,13]);
      line(c[3],[u+1,v+3,5],[u+1,v+3,14]);
      line(c[2],[u-2,v+3,13],[u+2,v+3,13]);
      strip(c[1],u-2,u+2,v+3,seat-8,3);
      if(v>0){
        line(c[6],[u-2,v+3,6],[u-2,v+3,9]);
        strip(c[3],u-1,u+1,v+3,10);
      }
      line(c[2],[u-3,v-2,1],[u-3,v+2,1]);
      strip(c[2],u-2,u+2,v+3,3,3);
      strip(c[3],u-2,u+1,v+3,4);
      if(v<0){
        if(u>0){
          line(c[1],[u+3,v+3,0],[u+3,v+3,10]);
          line(c[4],[u-2,v+3,1],[u-2,v+3,8]);
          line(c[3],[u,v+3,1],[u,v+3,8]);
          line(c[2],[u-3,v-1,1],[u-3,v-1,8]);
        }
        line(c[6],[u-2,v+3,top-10],[u-2,v+3,top-2]);
        strip(c[7],u-3,u,v,top);
      }
    }
    for(const u of ends)legPost(u,-run,top);
    // The broad back rail retains the original shallow raised shoulder,
    // warm pin lights and a sliver of daylight below it.
    const low=seat+7,railTop=top-7,back=-run+4;
    for(let u=-leg-1;u<=leg+1;u++){
      const end=leg-Math.abs(u);
      const crest=railTop+(end<5?0:end<10?1:end<17?2:3);
      const [x,y]=pt(u,back,crest);
      const height=crest-low;
      B(c[0],x,y-2,1,height+3);
      B(c[6],x,y-1,1,2);B(c[5],x,y+1,1,2);
      B(c[4],x,y+3,1,height-5);B(c[3],x,y+height-3,1,2);
      B(c[2],x,y+height-1);
      if(end<1)B(c[2],x,y+1,1,height-1);
      if(end===0)B(c[1],x,y,1,height);
      if(end===1)B(c[5],x,y+2,1,height-3);
    }
    strip(c[5],-leg+5,-14,back,top-11,2);
    strip(c[3],-leg+10,-leg+27,back,low+4);
    strip(c[3],-leg+14,3,back,low+3);
    strip(c[3],9,leg-7,back,top-9);
    strip(c[6],-3,11,back,low+6);
    strip(c[5],2,21,back,low+5);
    strip(c[5],14,leg-10,back,low+2);
    strip(c[5],-leg+6,leg-6,back,low+1);
    strip(c[7],-leg+17,-9,back,top-3);
    strip(c[6],-leg+17,-16,back,top-6,2);
    strip(c[8],-leg+20,-leg+27,back,top-3);
    strip(c[7],4,11,back,top-3);
    strip(c[5],-10,5,back,top-6,2);
    // Sun from upper left is broken into a handful of broad facets.
    face(c[6],[-30,back,railTop],[-23,back,railTop+1],[-17,back,railTop-1],
      [-16,back,railTop-3],[-10,back,railTop-5],[-19,back,railTop-5],
      [-24,back,railTop-3],[-32,back,railTop-4],[-31,back,railTop-2]);
    strip(c[7],-28,-19,back,railTop);
    strip(c[6],-22,-13,back,railTop-3);
    strip(c[5],-12,-1,back,railTop-5,2);
    strip(c[6],-7,4,back,low+5);strip(c[7],-3,1,back,low+5);
    strip(c[3],2,11,back,low+4);
    strip(c[6],14,23,back,low+2);
    strip(c[7],17,24,back,railTop+1);
    strip(c[2],28,34,back,low+4);
    strip(c[4],23,28,back,low+3);
    strip(c[5],-31,-23,back,low+2);
    strip(c[3],-36,-32,back,low+2);
    strip(c[3],-33,-27,back,low+6);
    strip(c[5],-25,-15,back,low+7);

    strip(c[3],23,31,back,low+8);strip(c[5],24,28,back,low+7);
    strip(c[3],11,24,back,low+9);
    strip(c[2],-leg+6,-leg+10,back,low+1);
    // Seat frame and under-seat knee braces. The back feet must remain
    // visible on the ground when looking through the shallow side.
    for(const u of ends){
      timber(u-3,u+3,-run,run,seat-9,seat-3,3,3,2);
      const s=u<0?1:-1;
      const limb=(k,U,V,width)=>line(c[k],[u+s*U,run,5],[u+s*V,run,seat-5],width);
      const end=u>0?13:16;
      limb(0,2,end,5);limb(2,2,end,3);limb(4,3,end+1,1);
      legPost(u,run,seat);
    }
    for(const u of ends){
      const sign=u<0?1:-1;
      face(c[1],[u,run,seat-4],[u+sign*13,run,seat-4],[u+sign*4,run,seat-14],[u,run,seat-14]);
      line(c[3],[u+sign*4,run,seat-12],[u+sign*8,run,seat-8]);
    }
    timber(-leg-2,leg+2,run-2,run+2,seat-8,seat-2,4,2,2);
    strip(c[3],-leg+4,leg-6,run+2,seat-6);
    line(c[0],[leg-10,run+2,seat-8],[leg+2,run+2,seat-8]);
    line(c[2],[leg-9,run+2,seat-9],[leg-2,run+2,seat-9]);
    // Three long boards. Sample along the intersection with a column,
    // so their common diagonal never opens up into isolated holes.
    timber(-a,a,-b,b,seat-5,seat,5,3,3);
    const px=(u,v)=>cx+u+reach*v,py=(u,v)=>cy-rise*u+fall*v-seat;
    for(let x=Math.floor(px(-a,-b));x<=Math.ceil(px(a,b));x++){
      const v0=Math.max(-b,(x-cx-a)/reach),v1=Math.min(b,(x-cx+a)/reach);
      if(v1<v0)continue;
      const row=v=>Math.round(py(x-cx-reach*v,v));
      const lo=row(v0),hi=row(v1);
      for(let y=lo+1;y<=hi;y++){
        const v=(y-cy+seat+rise*(x-cx))/(fall+rise*reach),u=x-cx-reach*v;
        const band=Math.max(0,Math.min(2,Math.floor((v+b)*3/depth)));
        const rim=row(-b+band*depth/3),front=row(-b+(band+1)*depth/3);
        let k=band===1?5:6;
        if(v<-b+5)k=4;
        if(y===rim+1)k=4;
        if(y===front-1)k=6;
        if(Math.abs(u)>leg-1)k=4;
        if(u<-leg+12&&v<-2)k=3;
        if((u> -20&&u< -4&&band===0)||(u> -6&&u<17&&band===1)||(u>7&&u<31&&band===2))k++;
        if(y===front&&band<2||y===rim&&band>0)k=2;
        if(y===hi&&v1===b)k=u>5&&u<30?8:7;
        if(y===hi&&v1<b)k=3;
        B(c[k],x,y);
      }
    }
    strip(c[4],-a+1,a-2,b,seat-1,2);
    strip(c[3],-a+1,a-1,b,seat-3,2);
    strip(c[6],-leg+5,-leg+22,b,seat-1);
    strip(c[5],-8,23,b,seat-1);
    strip(c[6],18,33,b,seat-1);
    strip(c[5],8,19,b,seat-2);
    strip(c[8],-17,-10,-8,seat);
    strip(c[7],-3,12,1,seat,2);
    strip(c[6],-24,-13,1,seat);
    strip(c[5],-26,-21,-9,seat);
    strip(c[8],4,10,2,seat);
    strip(c[7],19,28,12,seat);
    strip(c[5],-32,-21,11,seat);
    strip(c[8],10,16,13,seat);
    strip(c[7],-20,-9,-8,seat);
    strip(c[6],-9,-4,-8,seat);
    strip(c[4],18,32,-9,seat);
    // End grain on each seat board. Its bevel turns the corner above
    // a darker side stretcher, leaving visible joinery beneath the arm.
    for(let j=0;j<3;j++){
      const v=-b+j*depth/3,t=v+depth/3;
      const lo=j===0?0:1;
      face(c[j===0?4:5],[-a,v,seat],[-a,t,seat],[-a,t,seat-4],[-a,v,seat-4]);
      line(c[2],[-a,v,seat-4],[-a,t,seat-4]);
      line(c[lo],[-a,v,seat],[-a,v,seat-4]);
      line(c[j===0?6:7],[-a,v+1,seat],[-a,t-1,seat]);
      line(c[4],[-a,v+2,seat-2],[-a,t-3,seat-2]);
    }
    line(c[1],[-a,b,seat-1],[-a,b,seat-4]);
    line(c[1],[-leg-3,-run,seat-6],[-leg-3,run-3,seat-6]);
    line(c[4],[-leg-3,-run,seat-7],[-leg-3,run-3,seat-7]);
    strip(c[2],-a+1,-a+4,b,seat-3,2);
    strip(c[2],a-3,a-1,b,seat-3,2);
    strip(c[7],-a+2,-a+5,b,seat);
    strip(c[4],-leg+10,-leg+23,b,seat-3);
    strip(c[2],7,21,b,seat-4);
    strip(c[5],25,34,b,seat-2);
    // Armrests are set on the same posts as the legs. The shadow of
    // the left-hand rail falls across the boards, not across the grass.
    face(c[3],[-leg-1,-run,seat],[-leg+9,-run,seat],[-leg+17,run-1,seat],[-leg+6,run,seat]);
    for(const u of ends){
      timber(u-3,u+3,run-3,run+3,seat,arm-3,5,3,4);
      line(c[5],[u-2,run+3,seat+2],[u-2,run+3,arm-5]);
      strip(c[2],u-2,u+2,run+3,arm-4,2);
      timber(u-4,u+4,-run+1,run+4,arm-4,arm,6,4,4);
      line(c[7],[u-3,-run+1,arm],[u-3,run+3,arm]);
      line(c[5],[u-4,-run+2,arm-2],[u-4,run+2,arm-2]);
      line(c[3],[u-4,-run+2,arm-3],[u-4,run+2,arm-3]);
      line(c[4],[u+1,-run+6,arm],[u+1,run-4,arm]);
      strip(c[7],u-3,u+3,run+4,arm);
      strip(c[3],u-3,u+2,run+4,arm-2);
      strip(c[6],u-3,u+1,run+4,arm-1);
      line(c[8],[u-3,-run+5,arm],[u-3,-run+11,arm]);
      strip(c[5],u-3,u-2,run+3,arm-6,3);
      peg(u,run+3,arm-8,false);
    }
    // Pinch the corners of the post caps. Two short bevels catch the
    // same sunlight as the crest; the inner edges stay in shade.
    for(const u of ends){
      const [x,y]=pt(u,-run,top);
      B(c[0],x-5,y-1,1,3);B(c[0],x-4,y-2,7);B(c[0],x+3,y-1,2);
      B(c[6],x-3,y-1,6);B(c[5],x-1,y,5);
      B(c[7],x-3,y-1,3);B(c[8],x-2,y-1,2);
      B(c[4],x+1,y+1,3);B(c[3],x+1,y+2,2);
      B(c[6],x,y+2,1,3);
    }
    // Dapple on the upper bevel; a worn patch on the front board.
    strip(c[6],-leg+10,-leg+15,back,top-6);
    strip(c[7],-leg+17,-leg+28,back,top-5);
    strip(c[8],-leg+18,-leg+23,back,top-4);
    strip(c[5],-leg+8,-leg+16,back,low+9,2);
    strip(c[6],-leg+11,-leg+14,back,low+10);
    strip(c[7],4,10,back,top-5);
    strip(c[6],12,16,back,top-6);
    strip(c[3],4,13,back,low+7);
    strip(c[3],-8,1,back,low+3);
    strip(c[5],10,14,back,low+4);
    strip(c[6],20,30,b,seat-1);
    strip(c[7],17,22,b,seat-1);
    strip(c[2],-14,-10,b,seat-3);
    strip(c[4],-26,-15,b,seat-2);
    strip(c[3],24,30,-5,seat);
    strip(c[5],16,22,-4,seat);
    strip(c[6],-24,-18,-9,seat);
    strip(c[4],-9,-5,-8,seat);
    for(const u of [-leg+5,leg-5]){
      const [x,y]=pt(u,back,low+12);
      B(c[2],x-1,y-1,3,3);B(iron[0],x-1,y-1,2,2);
      B(iron[3],x-1,y-1,2);B(iron[4],x-1,y-1);
    }
    // Rejoin the apron under the overhang on one staircase. In this view
    // the right rear foot is visible below the seat, behind the right brace.
    for(let u=-a+2;u<=a-1;u++){
      const [x,y]=pt(u,b,seat);
      B(c[1],x,y+5);
      if(u> -leg+2&&u<leg-2){
        B(c[2],x,y+5,1,2);
        B(c[0],x,y+7);
        B(c[u>0&&u<15?4:3],x,y+5);
      }
      if(u> -leg+7&&u<leg-15){
        B(c[3],x,y+3,1,2);
        B(c[u>6&&u<17?5:4],x,y+2);
      }
    }
    for(const u of ends){
      const [x,y]=pt(u,run,arm);
      B(c[1],x+2,y+3,3);
      B(c[5],x+1,y,3);
    }
    const [jx,jy]=pt(leg,-run,0);
    B(c[1],jx+4,jy-4,1,5);
    B(c[3],jx+2,jy-3,2,3);
    B(c[2],jx-2,jy-5,2,5);
    B(c[1],jx-4,jy,9);
    B(c[0],jx-3,jy+1,7);
    // A curled oak leaf and a smaller fragment caught in the front seam.
    const [i,j]=pt(-20,5,seat);
    A(i,j,()=>{
      P(c[2],-4,1,0,-1,6,1,1,3,-2,2);
      P('#a93f2a',-4,0,-1,-3,4,-1,3,1,0,2,-3,1);
      T('#e5722b',-3,0,0,-2,2,-2);B('#efa241',-1,-2,3);B('#c9522a',-1,-1,4);
      T('#894035',1,0,3,-1,5,-1);
      B('#8a4234',8,1,5);B('#cc632d',9,0,4);B('#e19943',9,0,2);
    });
  }
  return {body,shadow,points,pt};
}
module.exports={bench};
