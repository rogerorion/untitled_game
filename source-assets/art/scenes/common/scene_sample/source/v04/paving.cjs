'use strict';
const {ramp,dice}=require('../paper.cjs');
const {stoneLight}=require('../v02/stones.cjs');
const {fissure}=require('./wear.cjs');
const mk=ramp('111111 222222 333333 444444 555555 666666 777777 888888 999999');
// Follow the old paving bond and palette. The light field and puddles are
// independent of the local wear. x,y are always world coordinates.
function floor(p,region=[0,0,1280,720]){
  const {A,B,P,T}=p,c=mk;
  for(let y=-3,j=0;y<720;j++){
    const r=dice(2347+j*18409),h=r(17,28),first=-r(2,54);
    for(let x0=first;x0<1280;){
      const width=r(25,64),q=dice(14951+x0*77+y*591);
      const start=x=>y===392&&x===628?615:x;
      const x=start(x0),w=start(x0+width)-x;
      x0+=width;
      if(x+w<region[0]||x>=region[0]+region[2]||y+h<region[1]||y>=region[1]+region[3])continue;
      const k=q.one([3,4,4,4,5,5,5,6]);
      A(x,y,()=>{
        const a=q(1,4),b=q(1,3),u=q(2,4),v=q(2,4),left=q(0,1),edge=q.one([1,1,1,2]);
        const top=q(0,1),t=q(9,w-8),j=q(5,h-6),cut=q(0,4)===0;
        // Broken, bedded joints. Retain broad planes for the reflections.
        B(c[2],0,0,w,h);
        P(c[3],0,a,a,0,w-b,0,w-1,b,w-1,h-u,w-u,h-1,v,h-1,0,h-v);
        P(c[k-1],0,a+1,a+1,0,w-b-1,0,w-1,b,w-1,h-u,w-u,h-1,v+1,h-1,0,h-v);
        P(c[k],left,a+1,a,top,t,top,w-b-2,0,w-2,b,w-2,j,w-edge-1,h-u-1,w-u-1,h-2,v,h-2,1,h-v);
        if(q(0,3)){
          T(c[k+1],left,a+q(0,2),a,top,a+q(3,9),top);
          if(q(0,2))B(c[k+1],a+7,top+1,q(3,7));
        }
        if(cut){
          const f=q(3,6);
          P(c[k+1],2,a+2,a+2,2,w*.64,1,w*.48,3,w*.24,4,w*.21,f+1,4,f+2);
        }
        const n=q(5,h-6);
        if(q(0,3)===1){
          const l=q(3,w-17);
          P(c[k-1],l,n,l+4,n-2,l+10,n-2,l+8,n,l+13,n,l+10,n+1,l+4,n+1);
          B(c[k+1],l+3,n+1,4);
        }
        if(q(0,4)===0){
          P(c[3],w-1,j-4,w-3,j-3,w-5,j,w-3,j+2,w-1,j+4);
          B(c[2],w-2,j-1,2,3);B(c[k+1],w-5,j+1,2);
        }
        const clear=(x<691&&x+w>570&&y<514&&y>342)||(x<901&&x+w>764&&y<425&&y>320);
        // A few well-travelled corners get their own edges. A long shallow
        // cleft spreads away from the joint, narrowing to the local half tone.
        const spot=x+','+y;
        if(['809,440','556,513','681,626','161,576','647,576','1073,467','376,553','840,532','435,653'].includes(spot)){
          const old=['809,440','681,626','1073,467','376,553'].includes(spot);
          const o=old?1:-1;
          A(old?0:w-1,old?h-1:0,()=>{
            const lines=(i,...args)=>T(c[Math.min(8,Math.max(1,i))],...args.map(t=>t*o));
            const face=(i,...args)=>P(c[Math.min(8,Math.max(1,i))],...args.map(t=>t*o));
            if(spot==='556,513'||spot==='376,553'||spot==='1073,467'){
              face(2,0,-6,3,-6,4,-4,9,-2,9,0,0,0);
              lines(k+1,1,-7,4,-7,5,-5,11,-3);
              lines(2,4,-6,8,-8,11,-8,14,-11);
              if(spot==='556,513')lines(3,13,-11,19,-11,21,-13,28,-14);
              else lines(k-1,11,-8,13,-6,20,-5);
              return;
            }
            if(spot==='647,576'||spot==='435,653'){
              face(3,0,-8,10,-5,17,-1,18,0,0,0);
              lines(2,1,-4,5,-4,12,-2,14,0);
              lines(k+1,3,-8,11,-6,15,-3,22,-2);
              return;
            }
            face(2,0,-10,3,-10,6,-6,11,-4,15,-1,14,0,0,0);
            face(k-1,1,-12,7,-9,10,-9,13,-5,19,-3,15,-2,12,-4,7,-5,4,-9);
            lines(k+1,2,-12,6,-10,10,-10,13,-6,18,-4);
            lines(1,1,-8,6,-5,9,-4,12,-1);
            if(spot==='161,576'||spot==='840,532')return;
            lines(Math.max(2,k-2),10,-8,16,-9,19,-13,23,-13);
            if(spot==='681,626')lines(k-1,23,-13,24,-15,29,-16,33,-16);
            else lines(k-1,21,-13,23,-17,28,-18);
            lines(k+1,15,-8,17,-9,20,-12,22,-12);
            lines(k-1,18,-12,16,-14,12,-14);
          });
          return;
        }
        const which=q(0,22);
        if(!clear&&w>31&&which<5){
          const side=q.one([1,-1]),ox=side>0?q(6,w-23):q(22,w-7);
          const back=which===2||which===4;
          const m=back?0:h-1;
          fissure(p,c,k,ox,m,side,back?1:-1,which);
        }else if(which===6&&w>34){
          const s=q(6,w-16);
          P(c[k-1],s,h-2,s+4,h-4,s+12,h-4,s+9,h-2,s+7,h-1,s+3,h-1);
          B(c[2],s+5,h-2,5);B(c[k+1],s+4,h-5,5);
        }
      });
    }y+=h;
  }
}
module.exports={floor,stoneLight};
