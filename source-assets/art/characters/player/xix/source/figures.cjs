// Three hand-pixelled, single-cell studies. All coordinates are local to the
// same 128 × 128 cell, with the origin 80 px above its standard sole anchor.
'use strict';
const fs=require('node:fs'), path=require('node:path');
const lib=path.resolve(__dirname,'../../../../../../tools/characters');
const surface=require(path.join(lib,'raster.cjs'));
const {pixels,ramp,ink,ice:m,boots:d,steel}=new Function(
  fs.readFileSync(path.join(lib,'pixels.js'),'utf8')+'\nreturn {pixels,ramp,ink,ice,boots,steel}')();
const head=require('./heads.cjs');
const red=ramp('301925 49202b 682733 8b3740 ae5150 ce7862');
const copper=ramp('392023 653524 91502e b97840 d9a260 eac585');
const wool=ramp('201c28 302938 483745 61444a');
const root=path.join(__dirname,'../drafts');
const poses={
 // head, shoulder caps, elbow, grip, loose hand, feet, scabbard point
 a:{face:[-2,-1], near:[-13,26], far:[13,25], arm:[-14,41], grip:[2,43], loose:[17,48],
    front:[-11,79], back:[9,76], tip:[30,73]},
 b:{face:[0,1], near:[-17,25], far:[16,25], arm:[-17,44], grip:[3,45], loose:[19,47],
    front:[-14,79], back:[13,78], tip:[34,68]},
 c:{face:[2,0], near:[-14,25], far:[13,27], arm:[-13,45], grip:[5,41], loose:[19,52],
    front:[8,79], back:[-9,74], tip:[24,74]}
};
function render(id){
  const s=surface(128,128), pose=poses[id], strong=id==='b', light=id==='c';
  const {box:B,line:L,path:T,poly:P,oval:O,at:A}=pixels(s);
  const c=red, g=copper;
  // Outline follows the external pixel steps, including the point of a cloth fold.
  const shape=(color,...p)=>{P(color,...p);T(ink,...p,p[0],p[1])};
  const turn=(side,paint)=>{s.save();if(side<0){s.translate(1,0);s.scale(-1,1)}paint();s.restore()};
  function cloak(){
    if(id==='a'){
      shape(c[0],-12,25,10,21,18,31,21,40,34,52,39,55,33,56,38,62,32,61,35,65,
        25,66,20,70,19,67,14,68,5,66,-1,68,-3,66,-8,68,-11,65,-17,67,-16,62,-20,64,-16,53);
      P(c[1],-12,30,10,27,23,51,20,66,13,65,4,61,-4,65,-13,62,-16,65,-14,54);
      P(c[2],-13,40,-9,49,-13,64,-14,61,-18,62,-15,54);T(c[3],-14,50,-16,58,-18,61);
      P(c[2],9,27,17,31,21,43,37,55,31,55,37,62,30,60,34,65,24,65,21,69,16,60);
      P(c[3],14,28,17,32,22,43,31,50,37,55,29,54,34,60,26,57,19,47);
      P(c[4],18,40,26,47,34,53,28,51,21,46);
      P(c[3],14,42,18,46,23,56,25,64,22,62,17,56);
      T(c[1],16,47,19,54,26,61,32,63);T(c[3],24,57,29,61,32,61);T(c[2],20,45,27,51,32,53);T(c[2],-1,55,-1,63,-5,66);
    }else if(strong){
      shape(c[0],-14,24,14,24,20,39,25,56,23,55,25,63,20,61,19,65,11,62,7,66,
        1,63,-8,65,-15,61,-21,65,-21,62,-26,65,-25,60,-31,62,-29,56,-32,57,-25,47,-21,33);
      P(c[1],-16,31,16,32,22,50,24,62,18,59,18,63,10,60,-6,63,-16,58,-24,62,-21,55);
      P(c[2],-17,26,-10,35,-19,60,-20,63,-21,60,-25,63,-24,59,-30,61,-28,55,-31,56,-23,47);
      P(c[3],-19,31,-16,37,-25,56,-29,59,-27,54,-29,55,-24,49);
      P(c[4],-23,45,-24,50,-29,55);
      P(c[3],-18,43,-18,54,-24,62,-22,56);
      P(c[2],15,38,20,44,23,55,21,53,23,60,20,58);
      B(c[1],-23,61,2,2);
      T(c[1],-16,47,-24,58,-27,59);T(c[2],0,51,4,61,8,62);
    }else{
      shape(c[0],-12,23,12,25,16,34,22,60,25,67,22,66,22,70,17,67,12,70,
        8,67,3,70,0,68,-7,70,-12,66,-16,69,-16,65,-22,68,-21,64,-26,66,-22,54,-19,36);
      P(c[1],-13,29,11,28,17,55,20,68,15,66,11,68,5,64,-5,68,-10,64,-17,66);
      P(c[2],-12,25,-6,37,-11,60,-16,68,-16,64,-21,67,-20,62,-25,65,-21,51,-18,34);
      P(c[3],-14,29,-10,40,-17,54,-22,63,-24,64,-20,49,-18,35);
      P(c[4],-18,39,-16,44,-20,53,-23,60,-21,50);
      P(c[3],-11,45,-13,58,-18,63,-21,66,-17,57);
      P(c[1],-10,43,-10,57,-15,64,-12,55);
      P(c[2],13,33,18,46,21,60,24,66,19,63,17,53);
      T(c[1],-21,66,-20,65,-19,65);B(c[2],-20,64,3,2);B(c[1],-17,65);
      T(c[3],19,56,21,62,21,65);T(c[2],1,55,-1,63,-5,67);
    }
  }
  function leg([x,y],front){
    const sign=Math.sign(x),hip=(strong?8:6)*sign;
    const knee=front?x-1:Math.round((x+hip)/2), ky=y-(strong?18:19), w=strong?6:5;
    const side=x<0?-1:1;
    L(ink,hip,46,knee,ky,w*2+1); L(wool[1],hip,46,knee,ky,w*2-1);
    L(wool[2],hip-2,50,knee-2,ky,3);
    L(m[0],knee,ky+1,x,y-7,w*2);L(m[1],knee,ky+1,x,y-7,w*2-2);
    P(m[2],knee-w+1,ky,knee+2,ky,x,y-6,x-4,y-8);
    L(m[3],knee-3,ky+2,x-3,y-7,2);T(m[4],knee-4,ky+4,x-4,y-11);
    T(m[2],knee+w-2,ky+4,x+3,y-11);
    // Soft brown walking boots below the shin plates, weight on the sole.
    A(x,y,()=>{
      const toe=front?8:7;
      turn(side,()=>{
        shape(d[1],-4,-10,4,-9,4,-5,toe,-3,toe+1,-1,toe,0,-4,0,-5,-2);
        P(d[2],-3,-8,3,-8,3,-5,toe,-2,3,-2,-2,-3);
        T(d[1],-3,-5,0,-6,2,-5);
        B(d[3],-3,-7,2,2);B(d[2],toe,-2);B(d[2],3,-3,3,2);
        B(d[0],-4,-2,6);B(d[1],3,-2,toe-3);B(d[1],-4,-1,3);B(d[1],2,-1,toe-2);
        T(d[3],0,-4,4,-4,toe-1,-3);
        T(d[3],-3,-9,1,-8,3,-8);
        B(d[4],2,-4,4);B(d[3],-2,-6,3);
        B(d[1],0,-9,2,3);B(g[3],1,-8,2,1);
      });
      B(d[4],-4,-9,2);B(d[3],-3,-7);B(m[2],-4,-11,8);
      B(m[4],-3,-11,3);B(ink,-4,-10,7);
      if(side<0)B(d[5],-6,-4,2);
      T(d[2],-4,-4,-2,-3,-1,-3);B(d[3],-3,-5,2);B(d[0],-4,-6);
      if(strong){B(d[3],1,-6,3);B(d[4],-2,-6,2);}
    });
    A(knee,ky,()=>{
      shape(m[1],-w,-2,-2,-5,2,-5,w,-2,w,2,1,5,-w+1,3);
      P(m[3],1-w,-2,-2,-4,1,-4,3,1,0,4,1-w,2);
      P(m[2],0,-3,w-1,-1,w-1,2,1,4);
      T(m[4],1-w,-1,-2,-3,1,-3);B(m[4],-3,0,2,2);
      B(m[5],-2,-3,2);T(m[3],2,2,w-2,1,w-2,0);B(m[2],-3,2,3);
      if(strong){B(m[4],-w+1,1,1,2);B(m[3],w-1,-1)}
    });
  }
  function trunk(){
    const w=strong?15:12;
    shape(wool[1],-w,39,w,39,w+1,52,4,53,4,56,-4,56,-6,53,-w-2,53);
    P(wool[2],-7,43,-1,44,-4,54,-7,54);
    T(wool[0],0,46,2,54,4,55);T(steel[2],-5,54,-1,54,1,55);
    if(!strong)P(c[1],-3,45,0,45,-1,55,-6,56,-4,51);
    for(const side of [-1,1])turn(side,()=>{
      A(w-5,44,()=>{
        for(let i=2;i>=0;i--)A(i,i*3,()=>{
          shape(m[1],-5,0,4,-1,6,3,3,5,-5,5);
          P(m[2],-4,1,3,0,5,3,1,4,-4,4);
          T(m[3],-4,4,2,4,4,3);
          B(m[side===-1?4:3],side===-1?1:-3,4,3);
          B(m[1],-3,2);
        });
      });
    });
    shape(m[0],-w-2,29,-7,22,8,22,w+2,29,w-1,41,w-4,45,-w+2,45,-w,38);
    const fold=strong?0:light?3:-4;
    P(m[1],-w-1,29,-6,25,6,25,w+1,29,w-2,39,fold,42,2-w,39);
    P(m[2],-w,30,fold,28,fold,39,2-w,38);
    P(m[3],1-w,30,fold-1,29,fold-1,34,fold-4,36,2-w,34);
    T(m[3],fold,31,fold,39,fold+1,40);
    if(strong){
      T(m[3],-12,34,-8,35,-5,34);T(m[2],4,36,7,33,9,33);
      B(m[4],-10,36,2);B(m[2],-7,34,2);
    }
    T(m[2],w-3,32,w-4,36,fold+3,39);T(m[0],1-w,36,fold,39,w-3,35);
    T(m[2],2-w,37,fold,40,w-4,37);B(m[4],fold-2,39,3);
    if(light){T(m[4],-8,33,-5,31,0,31);B(m[4],-5,34,2)}
    // Sun stamped into blackened iron, below the clasp.
    A(fold,34,()=>{
      O(m[1],0,0,3,3);O(m[2],0,0,2,2);B(m[1],-1,-1,3,3);
      B(m[3],-1,-2,3);B(m[3],-2,0);B(m[4],-2,-2);
    });
    shape(d[1],1-w,40,0,42,w-2,40,w-2,45,0,47,1-w,45);
    T(d[3],2-w,41,0,43,w-4,41);T(d[2],1-w,43,0,45,w-3,43);
    A(fold-1,44,()=>{
      B(ink,-4,-2,8,6);B(g[2],-3,-2,6,5);B(g[4],-3,-2,5);
      B(d[0],-2,-1,4,3);B(g[3],-3,0,3);B(g[4],-3,-1,1,2);
    });
    A(-w+1,strong?47:46,()=>{
      shape(d[1],-4,-4,3,-4,4,-1,3,5,-4,5,-5,1);
      B(d[2],-3,-3,6,6);B(d[1],-3,0,6,2);B(d[3],-3,-3,5);B(g[3],-1,-1,2,2);
      B(g[4],-1,-1);B(d[4],-4,-2,1,2);
    });
  }
  function cap(x,y,side){
    const w=strong?8:6;
    A(x,y,()=>{
      // Plate edges taper in towards the armpit.
      for(let j=1;j>=0;j--)A(j*side,5+3*j,()=>{
        shape(m[0],-w+1,-3,w-2,-3,w,1,0,4,-w,2);
        P(m[2],1-w,-2,w-2,-2,w,1,0,3,1-w,2);
        T(m[3],1-w,2,-1,3,w-2,1);B(m[4],2-w,1,3);
      });
      shape(m[1],-w-1,3,-w,-2,-w+4,-5,2,-5,w-1,-3,w+1,3,w,5,1,6,-w,5);
      P(m[2],-w,3,1-w,-2,4-w,-4,2,-4,w-2,-2,w,4,1,5,1-w,4);
      P(m[3],1-w,-1,4-w,-4,2,-4,4,-1,2,3,1-w,3);
      P(m[4],1-w,-1,5-w,-4,2,-3,0,-1,-2,1,1-w,1);
      T(m[4],-w,3,1-w,4,0,5,4,4);B(m[5],3-w,-2,3);
      T(m[3],w-2,0,w-1,3,w-2,4);B(m[0],w-2,2);
      if(strong){
        T(m[1],-5,-1,-3,-1,-4,1);B(m[3],-6,2);B(m[4],-3,1);
        T(m[2],2,0,4,-2);B(m[4],3,0);
      }else if(!light){B(m[3],-2,-2,1,2);B(m[4],1,2,2)}
    });
  }
  function vambrace(x,y,X,Y,up){
    const width=strong?11:9;
    const o=Math.floor(width/2);
    if(up){
      shape(m[1],x-o,y-1,x-2,y-o,x+3,y-o,X,Y-3,X+1,Y+3,X-3,Y+4,x-1,y+o,x-o,y+2);
      P(m[2],x-o+1,y-1,x-1,y-o+1,x+3,y-o+1,X,Y-2,X,Y+2,x-1,y+o-1,x-o+1,y+1);
      P(m[3],x-o+1,y-1,x-2,y-o+1,X,Y-2,X-2,Y+1,x-2,y);
      T(m[4],x-o+2,y-2,x-2,y-o+1,x,y-o+1);
      T(m[2],x-2,y+o-1,X-1,Y+3);
    }else{
      shape(m[1],x-o,y,x+o-2,y-2,x+o,y,x+o,y+3,X+4,Y+2,X-3,Y+3);
      P(m[2],x-o+1,y,x+1,y-1,X+2,Y,X-2,Y+2);
      P(m[3],x-o+1,y+1,x-1,y,X,Y+1,X-2,Y+1);
      T(m[2],x+o-2,y,x+o-1,y+1,X+3,Y);B(m[1],X+3,Y+1,1,2);
    }
    if(up){
      L(m[4],x-1,y-o+1,X-3,Y-2);L(m[1],X-2,Y-3,X-3,Y+3,2);
      L(m[3],X-3,Y-3,X-4,Y+2);B(m[4],X-3,Y-3);
      T(m[0],x+1,y-3,x,y+1,x-3,y+3);B(m[4],x-2,y+1,2);
    }else{
      L(m[4],x-3,y-1,X-3,Y-2);T(m[0],X-3,Y-2,X,Y,X+3,Y-1);
      B(m[3],X-2,Y-1,2);B(m[1],X+2,Y-3,1,3);
    }
  }
  function sword(x,y){
    const [tx,ty]=pose.tip;
    const [dx,dy]=strong?[9,6]:light?[5,9]:[7,7],u=x+dx,v=y+dy;
    L(ink,u,v,tx,ty,6);L(d[1],u,v,tx,ty,4);L(d[2],u+1,v,tx+1,ty,2);
    L(d[3],u+2,v+1,tx+1,ty-1);
    L(d[1],u+4,v+3,u+1,v+6,2);
    B(g[3],u+4,v+3);B(g[2],u+3,v+4);
    A(tx,ty,()=>{
      shape(g[1],-4,0,0,-4,3,-2,3,2,0,3,-2,3);
      T(g[3],-3,0,0,-3,2,-2,2,1);T(g[2],-2,1,1,1,1,-1);B(g[4],0,-3,2);
    });
    // Red-wrapped W01 grip. Keep visible winding between the leather glove and guard.
    const px=x-3,py=y-(strong?3:5);
    L(ink,px,py,u,v,5);L(c[2],px,py,u,v,3);
    L(c[4],px+1,py,u+1,v);
    for(const dist of [0.5,0.76]) {
      const i=x+Math.round(dx*dist),j=y+Math.round(dy*dist);
      L(c[0],i-1,j+1,i+1,j-1);B(c[5],i+1,j-1);
    }
    O(ink,px,py,3,3);O(g[2],px,py,2,2);B(g[4],px-1,py-1,3,2);B(g[5],px-1,py-1);
    const ex=strong?3:5,ey=light?4:5;
    L(ink,u-ex,v+ey,u+ex,v-ey,4);L(g[2],u-ex,v+ey,u+ex,v-ey,2);
    L(g[4],u-ex-1,v+ey-1,u+ex-1,v-ey-1);
    for(const sign of [-1,1]){
      const i=u+sign*ex,j=v-sign*ey;
      O(ink,i,j,2,2);B(g[3],i-1,j-1,3,3);B(g[4],i-1,j-1,2);B(g[2],i,j+1,2);
    }
    O(g[1],u,v,2,2);B(g[3],u-1,v-1,3,3);B(g[5],u-1,v-1,2);
  }
  function arms(){
    const [x,y]=pose.grip, [ex,ey]=pose.arm,[u,v]=pose.loose;
    const a=pose.near,b=pose.far;
    L(ink,b[0],b[1]+5,u+1,v-7,10);L(wool[1],b[0],b[1]+5,u+1,v-7,8);
    vambrace(strong?u+1:u-1,v-(light?13:10),u,v-5,false);
    if(strong) {
      T(m[3],u+1,36,u+3,37,u+3,39,u+2,41);B(m[4],u+2,37);
    }
    cap(...b,1);
    // Free left thumb pinning the short cloth tail against the wrist strap.
    A(u,v,()=>{
      shape(d[1],-4,-5,4,-5,4,1,2,4,-2,4,-4,2);
      B(d[3],-3,-4,6);B(g[3],1,-4,2,2);B(g[1],1,-3);
      B(d[2],-3,-2,6,4);
      T(d[3],-2,-2,0,0,2,0);B(d[0],0,1,1,3);
      B(d[0],2,1,1,2);B(d[3],-2,1,1,2);
      T('#897364',-2,-3,-3,1,-3,4,-4,5);
      T('#d6b483',-1,-3,-2,0,-2,3,-3,4);
      B(d[1],-4,-1,4,2);B(d[3],-4,-1,3);
    });
    L(ink,a[0],a[1]+6,ex,ey,10);L(wool[1],a[0],a[1]+6,ex,ey,8);
    T(m[2],ex-3,ey-6,ex+2,ey-4,ex+4,ey-5);
    cap(...a,-1);
    if(id==='a'){
      // The old mantle is pulled over the far corner of the pauldron.
      shape(c[1],-10,22,-16,23,-20,27,-22,34,-21,38,-18,36,-16,32,-10,29,-7,25);
      P(c[3],-9,23,-16,24,-19,27,-21,34,-16,30,-11,28);
      T(c[4],-19,29,-16,25,-11,24);
      T(c[2],-20,34,-16,29,-12,27);B(c[4],-17,28,2);
    }
    sword(x,y);
    vambrace(ex,ey,x-5,y+1,true);
    // Rolled glove cuff: preserve a strip of leather between vambrace and hilt.
    A(x-6,y,()=>{
      shape(d[1],-2,-3,1,-4,3,-2,2,3,-1,4,-2,3);
      B(d[2],-1,-2,2,5);B(d[3],-1,-2,1,4);B(d[4],-1,-2);
      B(m[3],-3,1,1,2);
    });
    // The back of the right glove lies across the hilt, not over the guard.
    A(x,y,()=>{
      shape(d[1],-6,-3,-2,-4,1,-3,4,-1,4,1,2,4,-2,4,-6,2);
      P(d[2],-5,-2,-2,-3,1,-2,4,0,1,4,-4,2);
      T(d[3],-4,-2,0,-2,3,0,1,1);B(d[4],-3,-2,3);
      T(d[0],-5,-2,-4,0,-5,2);B(g[3],-5,-1,2);
      T(d[1],0,0,-1,2,0,3);B(d[3],1,1,1,2);
      T(d[1],2,1,1,3);B(d[4],2,0);
      T(d[3],-3,-1,-1,-2,1,-1);B(d[3],-3,0,2);B(d[4],0,-1);
      if(light){T(d[3],0,-1,4,0,4,2);B(d[4],2,-1)}
    });
  }
  function collar(){
    const x=light?5:strong?0:-5, y=strong?32:light?30:31;
    shape(c[0],-13,25,-10,21,-6,19,9,19,14,23,13,27,6,30,x,y,-10,30);
    if(id==='a'){
      P(c[2],-12,24,-7,21,7,20,12,24,12,27,3,29,-4,30,-10,29);
      P(c[3],-12,25,-9,22,2,24,11,21,13,24,9,26,-3,28,-9,27);
      T(c[4],-11,24,-6,26,1,26,8,23,10,23);
      T(c[3],-13,24,-10,26,-7,27);T(c[2],-12,26,-11,27,-9,27);
      T(c[1],-6,28,1,28,9,25);T(c[3],2,29,8,28,11,26);
    }else if(strong){
      P(c[2],-12,24,-7,21,9,21,13,23,10,28,0,31,-9,28);
      P(c[3],-12,24,-7,23,1,27,10,24,13,23,9,27,0,29,-9,27);
      T(c[4],-12,24,-8,24,-4,26,2,27);
      T(c[1],-8,27,1,30,9,27);
    }else{
      P(c[2],-12,23,-8,20,6,24,11,21,14,25,5,29,-4,28,-10,27);
      P(c[3],-12,23,-8,21,2,25,10,24,13,23,10,27,2,28,-7,26);
      T(c[4],-11,23,-6,25,3,26,9,25);T(c[1],-9,26,-1,28,4,28);
      T(c[3],-4,28,0,29,3,29);B(c[4],-11,24,2);
    }
    const k=light?-9:2;
    for(let i=0;i<3;i++){
      let u=k+i*3,v=(strong?27:26)+(light?(i>0?1:0):(i===2?-1:0));
      B('#d7b28b',u,v);B('#aa7866',u-1,v+1);
    }
    A(x,y,()=>{
      T(g[1],-4,-3,0,-1,4,-3);
      O(ink,0,0,4,4);O(g[2],0,0,3,3);O(g[1],0,0,2,2);
      T(g[3],-3,0,-2,-2,0,-3,2,-2);T(g[3],2,2,0,3,-2,2);
      B(g[3],-2,0,5);B(g[3],0,-2,1,5);B(g[5],-2,-2);
      B(g[1],-1,-1,3,3);B(g[4],0,0);B(g[3],2,1);B(g[3],-2,2);B(g[3],2,-2);B(g[4],0,-3);
    });
  }
  A(64,25,()=>{
    cloak();leg(pose.back,false);leg(pose.front,true);trunk();
    arms();collar();
    A(...pose.face,()=>head({B,L,T,P,O,iron:m,ink,bronze:g},id));
  });
  return s;
}
for(const id of 'abc'){
  const cell=render(id), crop=surface(36,32);
  crop.paste(cell,0,0,1,46+poses[id].face[0],22,36,32);
  fs.writeFileSync(path.join(root,'CHR_XIX_IDLE_v01_'+id+'.png'),cell.png());
  fs.writeFileSync(path.join(root,'CHR_XIX_FACE_v01_'+id+'.png'),crop.png());
}
