'use strict';
const {ramp}=require('../paper.cjs');
const {pools}=require('./light.cjs');
const wood=ramp('201c2c 3b2230 583040 754034 945235 b37043 d18c51 e6ac6a');
const iron=ramp('201c2f 35334a 4f5266 73768a b49276');
const rag=ramp('202031 33394e 41546c 586f83 7a9299 adaa91');

// u runs from handles to tail, v runs along the axle. Both wheels sit on z = -23.
const pt=(u,v,z)=>[Math.round(1140+u+.22*v),Math.round(334-.22*u+v-z)];
function wheel(p,v){
  const {L,A,B,O}=p;
  A(...pt(0,v,0),()=>{
    const near=!v;
    function rim(ox,oy,rx,ry,shade){
      for(let i=-ry;i<=ry;i++){
        const r=Math.round(rx*Math.sqrt(1-i*i/(ry+.18)**2));
        const hole=Math.abs(i)>17?-1:Math.round(19*Math.sqrt(1-i*i/17.4**2));
        const c=shade(i);
        if(hole===-1)B(c,ox-r,oy+i,r*2+1);
        else if(r>hole){B(c,ox-r,oy+i,r-hole);B(c,ox+hole+1,oy+i,r-hole);}
      }
    }
    rim(-1,-3,26,23,i=>near&&i<-16?iron[2]:iron[0]);
    rim(0,-1,26,23,i=>near&&i<-14?iron[1]:iron[0]);
    for(const [x,y] of [[19,-4],[17,10],[5,17],[-11,15]]){
      L(wood[0],-x,-y,x,y,5);
      L(near?wood[3]:wood[2],-x,-y,x,y,3);
      if(near)L(wood[5],-x-1,-y-1,x-1,y-1);
    }
    rim(0,0,26,23,()=>iron[0]);
    rim(0,0,25,22,i=>i<0&&near?wood[4]:wood[2]);
    rim(0,0,22,20,i=>near&&i>=0?wood[4]:wood[3]);
    if(near){
      B(iron[4],-11,-24,11);B(wood[6],-9,-21,10);
      B(wood[5],-19,-16,5,2);B(iron[3],-24,-12,2,4);
      for(const [x,y] of [[-21,-9],[11,-18],[21,8],[-10,18]]){
        L(iron[1],x*.92,y*.92,x*1.11,y*1.11,3);
        B(iron[3],x-1,y-1,2);
      }
    }
    O(wood[0],0,0,8,7);O(wood[3],0,0,7,6);O(wood[5],-1,-1,6,5);
    O(iron[0],1,1,5,5);O(iron[2],1,0,4,3);O(iron[1],2,1,3,3);
    B(iron[3],-1,-3,4);B(wood[1],0,0,4,2);
  });
}
function cart(p){
  const {A,B,L,O,P,T}=p;
  const [k,d,b,r,t,f,g]=wood;
  const quad=(c,...pts)=>P(c,...pts.flatMap(a=>pt(...a)));
  const rail=(c,v,z,a,b,w)=>L(c,...pt(a,v,z),...pt(b,v,z),w);
  wheel(p,-48);
  // The two handles continue underneath the box. Their props meet the ground behind the grips.
  for(const v of [-39,-9]){
    L(k,...pt(-54,v,2),...pt(-60,v,-20),8);
    L(b,...pt(-54,v,2),...pt(-60,v,-20),6);
    L(t,...pt(-56,v,0),...pt(-62,v,-20),2);
    B(k,...pt(-65,v,-20),10,3);
    rail(k,v,5,-109,48,8);rail(b,v,5,-109,48,6);
    rail(t,v,6,-109,-44,4);rail(f,v,8,-109,-36,2);rail(g,v,8,-101,-83,1);
    for(const a of [-91,-59]){
      rail(iron[0],v,5,a,a,8);rail(iron[1],v,5,a,a,6);rail(iron[3],v,7,a,a,3);
    }
  }
  L(k,...pt(-44,-44,6),...pt(-44,-4,6),8);
  quad(d,[-43,-44,9],[46,-44,9],[46,-5,9],[-43,-5,9]);
  quad(b,[-43,-45,8],[46,-45,8],[49,-45,31],[-46,-45,31]);
  rail(k,-45,31,-46,49,5);rail(t,-45,32,-45,48,3);
  quad(d,[46,-45,9],[46,-5,9],[49,-5,33],[49,-45,33]);
  L(k,...pt(49,-45,33),...pt(49,-5,33),6);
  L(f,...pt(49,-45,34),...pt(49,-5,34),3);
  // Stagger the split logs and leave the ochre end grain visible on the left.
  for(const [u,v,z,len] of [[-40,-38,23,82],[-44,-26,23,83],[-38,-14,23,79],
    [-41,-36,34,78],[-38,-24,34,78],[-42,-12,34,85],[-30,-30,44,72],[-35,-18,44,69]]){
    rail(k,v,z,u,u+len,13);rail(b,v,z,u,u+len,11);
    rail(r,v,z+3,u+1,u+len-1,6);rail(t,v,z+5,u,u+len-2,2);
    rail(f,v,z+5,u+5,u+17,1);
    A(...pt(u,v,z),()=>{
      P(d,-6,-6,2,-7,6,-2,5,5,-3,7,-7,2);
      P(f,-5,-5,2,-6,5,-1,4,4,-3,5,-6,1);
      P(g,-5,-4,1,-5,3,-2,-4,2,-6,1);
      T(r,-1,1,2,1,4,3);
    });
  }
  // Slatted end gate and the line that binds the loose wood just behind it.
  quad(k,[-45,-44,24],[-45,-5,24],[-49,-4,5],[-49,-44,5]);
  quad(k,[-45,-44,24],[-49,-44,5],[-49,-44,24]);
  L(r,...pt(-47,-42,20),...pt(-47,-6,20),5);
  L(f,...pt(-47,-42,23),...pt(-47,-6,23),3);
  L(g,...pt(-47,-42,23),...pt(-47,-24,23));
  L(d,...pt(-22,-37,42),...pt(-22,-12,47),4);
  L(f,...pt(-22,-37,42),...pt(-22,-12,47),2);
  L(d,...pt(-22,-12,47),...pt(-22,-5,32),4);
  L(f,...pt(-22,-12,47),...pt(-22,-5,32),2);
  L(g,...pt(-23,-35,43),...pt(-23,-29,44));
  L(k,...pt(0,-21,1),...pt(0,0,0),13);
  L(d,...pt(0,-21,1),...pt(0,0,0),9);
  for(const z of [12,21,30]){
    rail(k,-5,z,-45,47,11);rail(z===30?t:r,-5,z,-45,47,9);
    rail(z===30?g:f,-5,z+4,-46,47,1);
    rail(z===30?r:b,-5,z-3,-44,47,2);
  }
  for(const u of [-43,42]){
    A(...pt(u,-5,5),()=>{
      B(k,-4,-35,9,40);B(t,-3,-34,7,37);B(f,-3,-33,2,34);B(g,-3,-34,6,2);
      for(const y of [-28,-6]){B(iron[0],-4,y,9,5);B(iron[1],-3,y,7,4);B(iron[3],-3,y,4);}
    });
  }
  rail(f,-5,19,-36,-28,1);rail(t,-5,13,-35,-21,2);
  rail(r,-5,29,-33,-30,1);rail(g,-5,34,-42,-23,1);
  rail(f,-5,25,-32,-13,1);
  // A folded blue cloth is tucked across the stack and hangs over the tailboard.
  A(...pt(23,-5,33),()=>{
    P(rag[0],-23,-42,-4,-47,6,-45,8,-31,13,-21,12,-14,16,-10,14,-1,18,12,13,19,5,18,-1,23,-9,20,-12,8,-16,-8,-14,-21);
    P(rag[2],-21,-42,-4,-46,5,-44,5,-33,12,-21,11,-14,14,-9,13,-1,16,12,11,18,4,17,-1,21,-9,19,-11,7,-14,-9,-13,-22);
    P(rag[3],-21,-42,0,-45,5,-42,5,-33,10,-21,11,-11,6,-8,-4,-9,-13,-5,-14,-9,-13,-21);
    P(rag[4],-20,-42,-8,-45,-11,-37,-5,-29,-7,-18,-4,-13,-11,-9,-13,-18,-13,-23);
    P(rag[1],-3,-4,2,-7,1,-18,-3,-34,3,-25,6,-10,5,-2,11,14,5,17,0,2,0,17,-5,20,-3,10);
    P(rag[3],-12,-4,-7,-7,-8,12,-6,17,-9,15);
    T(rag[3],12,-6,12,4,14,11,12,14);
    T(rag[4],-8,15,-3,17,1,14);
    B(rag[5],-19,-42,5);B(rag[4],-10,-10,6,2);
  });
  wheel(p,0);
}
function cartShade({O,P}){
  P(pools[3],1028,328,1163,294,1222,312,1225,342,1146,365,1077,362);
  P(pools[2],1071,324,1186,312,1214,332,1186,347,1124,355,1083,350);
  for(const v of [-39,-9]){
    const [x,y]=pt(-60,v,-22);
    O(pools[1],x+3,y,11,3);O(pools[0],x,y,6,2);
  }
  for(const v of [-48,0]){
    const [x,y]=pt(0,v,-23);
    O(pools[2],x+20,y+3,36,8);O(pools[1],x+4,y-1,19,5);O(pools[0],x,y,11,3);
  }
}
module.exports={cart,cartShade};
