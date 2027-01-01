'use strict';
const {ramp,ink}=require('../paper.cjs');
const {key}=require('../v02/light.cjs');
const {facade}=require('./masonry.cjs');
const {wash}=require('../v02/stonework.cjs');
const cool=ramp('19182c 262239 373148 49415a 5e566c 746d81 877f91 a3979a c6ab97 e2c48f');
const half=ramp('211a2d 312338 473041 62414a 805454 986862 b68570 d59974 e7ab75 f9ca83');
const hot=ramp('352032 513040 75403b 925139 b96c40 d58c52 e7a35c f5bb6c fdd189 ffe6ad');
const oak=ramp('170f22 251729 391e2c 55232b 6e302c 8e3e2c a95130 c47138 de9c52 f3bc70');
const dark=ramp('141323 201628 2e192c 431f30 562635 6c3333 824334 9e5542 b16a49 cc905e');
const iron=ramp('121120 211c2d 312b3c 474056 645866 90726b c89664 f5b76a');
const warm=(x,y)=>x<Math.min(1.42*y-22,2.3*y+6)&&x<-18+.3*y?hot:x<Math.min(1.42*y+4,20+.77*y)?half:cool;

// An unbroken moulding wraps each opening. The vertical jamb starts at the
// actual tangent of the arch. Stone joints stop at its inner and outer fillets.
function surround(p,door,lit){
  const {B,T,P,L}=p;
  const a=door?54:23,b=door?73:33,foot=door?67:43,n=door?15:9,k=(n-1)/2;
  const order=door?[5,5,6,5,6,5,5,7,5,6,5,5,6,5,5]:[5,5,6,5,7,6,5,6,5];
  const hue=(x,y)=>door?warm(x,y):lit&&x>16&&y>4?half:cool;
  for(let y=-b-6;y<=foot;y++)for(let x=-b-5;x<=b+5;x++){
    const r=Math.hypot(x,Math.min(0,y)),q=Math.round(r);
    const seg=y<0?(Math.atan2(x,-y)/Math.PI+.5)*n:y/(door?20:17);
    const part=Math.floor(seg),joint=Math.abs(seg-Math.round(seg));
    const key=y<0&&part===k;
    const ext=key?(door?4:2):0,outer=b+ext;
    if(q>outer+(door?5:2))continue;
    const stone=hue(x,y),color=order[y<0?part:(part+(x<0?3:0))%n];
    let tone;
    if(q<a-(door?5:3))tone=0;
    else if(q<a)tone=(q===a-2&&x>0?3:q<a-1?1:2);
    else if(q<a+2)tone=q===a?3:(x>0&&y>0?6:5);
    else if(q===a+2)tone=2;
    else if(q<=outer){
      const d=joint*(y<0?Math.PI*r/n:door?20:17);
      if(d<.63&&y!==0)tone=2;
      else if(d<1.54)tone=seg-part>.5?color-1:color+1;
      else if(q===outer)tone=color-2;
      else if(q===outer-1)tone=color+(x<3?2:0);
      else if(q===a+3)tone=color-1;
      else if(q===a+4&&door)tone=color+(x>0?1:0);
      else tone=color-(q>=outer-3&&x>12?1:0);
    }else if(door)tone=[2,4,x<0?7:5,4,1][q-outer-1];
    else tone=q===outer+1?2:1;
    B(stone[tone],x,y);
  }
  if(door){
    P(cool[1],-10,-77,10,-77,6,-52,0,-49,-6,-52);
    P(cool[4],-9,-76,9,-76,5,-53,0,-51,-5,-53);
    P(cool[6],-8,-75,7,-75,4,-56,0,-54,-4,-56);
    T(cool[8],-5,-58,-8,-75,5,-75);B(cool[7],-6,-74,10,2);
    P(cool[3],-5,-64,0,-71,5,-64,0,-58);
    P(half[6],-3,-64,0,-69,3,-64,0,-60);T(half[8],-3,-64,0,-68,1,-66);
  }else{
    P(cool[2],-6,-35,6,-35,4,-23,0,-21,-4,-23);
    P(cool[6],-5,-34,5,-34,3,-24,0,-23,-3,-24);
    B(cool[7],-5,-34,9,2);T(cool[5],4,-32,3,-25,0,-23);
  }
  for(const d of [-1,1]){
    const c=hue(d*60,4),X=t=>d*t;
    const ledge=(lo,hi,y,h,col=c)=>{
      const H=y+h;
      P(col[1],X(lo),y+1,X(lo+2),y,X(hi-2),y,X(hi),y+2,X(hi),H-1,X(hi-2),H+1,X(lo+1),H+1,X(lo),H);
      P(col[4],X(lo+1),y+2,X(lo+2),y+1,X(hi-2),y+1,X(hi-1),y+2,X(hi-1),H-2,X(hi-3),H-1,X(lo+1),H-1);
      B(col[6],d<0?-hi+2:lo+1,y+1,hi-lo-3,2);
      B(col[7],d<0?-hi+2:lo+1,y+1,door?14:6);
      B(col[3],d<0?-lo-4:hi-3,y+3,2,h-4);
    };
    if(door){
      ledge(54,77,0,8);ledge(52,80,-6,8);
      ledge(54,77,47,7,hue(d*68,40));ledge(52,80,53,15,hue(d*68,55));
      if(d<0){B(c[4],-68,-17,4);B(c[6],-66,-16,5);}
    }else{
      ledge(22,36,-3,6);
      B(c[3],d<0?-34:24,4,11,2);
    }
  }
}
function strap(p,small,d,y){
  const {B,T,L,P,O}=p,z=d<0?1:0;
  const c=iron,x=d*(small?20:50),len=small?14:32;
  const at=t=>x-d*t;
  B(c[0],d<0?x:x-len,y-(small?2:3),len+1,small?5:8);
  B(c[2+z],d<0?x:x-len,y-(small?1:2),len+1,small?3:5);
  B(c[4+z],d<0?x:x-len,y-(small?1:2),len-1);
  if(!small){
    for(const v of [-1,1]){
      T(c[0],at(8),y,at(15),y+v*6,at(19),y+v*7,at(21),y+v*5,at(19),y+v*5);
      T(c[2+z],at(9),y,at(15),y+v*5,at(19),y+v*6);
    }
    P(c[0],at(23),y,at(30),y-6,at(39),y,at(30),y+6);
    P(c[3],at(25),y,at(30),y-4,at(36),y,at(30),y+4);
    T(c[5],at(26),y-2,at(30),y-4,at(33),y-2);
  }
  const cx=at(small?11:30);
  for(const u of [at(small?4:7),cx]){
    B(c[0],u-1,y-1,small?2:3,small?3:4);B(c[5+z],u-1,y-1,2);B(c[3],u-1,y,1);
  }
  const w=small?2:3,h=small?4:6;
  B(c[0],x-w,y-h,2*w+1,2*h+1);B(c[3],x-w+1,y-h+1,2*w-1,2*h-1);
  B(c[4+z],x-w+1,y-h+2,small?1:2,2*h-4);B(c[1],x+w-1,y-h+2,1,2*h-3);
  B(c[5+z],x-w+1,y-h+1,small?2:3);
}
function panels(p,door){
  const {B,T,P,O,L,A}=p,r=door?48:19,floor=door?66:41;
  for(let x=-r;x<=r;x++){
    const a=Math.abs(x),top=-Math.round(Math.sqrt(r*r-x*x)),w=door?10:7,i=Math.floor((a-1)/w);
    const step=(a-1)%w;
    for(let y=top;y<=floor;y++){
      const lit=door&&x<y*1.42+10 && !(y>31&&x>y*1.42-80&&x<y*1.42-33);
      const wood=lit?oak:dark;
      let k=(x<0?[5,6,5,5,4]:[5,4,5,4,5])[i]||4;
      if(y<top+5||a>r-2)k-=1;
      if(y<top+2)k-=1;
      if(y>floor-5)k--;
      if(step===0)k=2;else if(step===1)k++;
      if(a===0||a===1&&door)k=0;
      if(a===2&&door)k=x<0?3:7;
      B(wood[Math.max(k,0)],x,y);
    }
  }
  if(door){
    for(const [x,y,l] of [[-43,23,18],[-36,-13,24],[-23,-28,8],[-17,-30,31],[-6,22,17],[7,-23,15],[17,-32,12],[24,3,16],[34,-12,22],[46,25,13]]){
      const c=x<0?oak:dark;T(c[3],x,y,x,y+4,x-1,y+7,x-1,y+l);
      B(c[6],x+2,y+3,1,l*.6);
    }
    // Both leaves end against the same curved rebate. A thin warm arris
    // on the inner wooden frame makes the dark setback visible in shadow.
    for(let y=-51;y<66;y++)for(let x=-51;x<=51;x++){
      const j=Math.round(Math.hypot(x,Math.min(0,y)));
      if(j>=48&&j<=51)B((x<y*1.42+10?oak:dark)[[1,4,5,1][j-48]],x,y);
    }
    for(const d of [-1,1]){
      const x=d<0?-47:3,c=d<0?oak:dark;
      for(const y of [6,43]){
        B(c[1],x,y,45,12);B(c[4],x,y+1,45,9);
        B(c[6],x,y+1,44);B(c[3],x+5,y+9,36);
      }
      strap(p,false,d,12);strap(p,false,d,49);
      A(d*11,30,()=>{
        const g=ramp('291327 572934 894131 b96936 e19540 f7be5c ffe29b');
        P(ink,-6,-6,0,-12,6,-6,5,3,0,9,-5,3);
        P(iron[2],-5,-5,0,-10,5,-5,4,3,0,7,-4,3);
        O(ink,0,2,6,7);O(g[3],0,2,5,6);O(g[0],0,2,3,4);O(c[3],0,3,2,3);
        T(g[5],-4,3,-4,0,-2,-3,0,-3);T(g[4],1,7,4,5,5,2);
        B(g[1],-3,-7,7,6);B(g[4],-2,-7,5,5);B(g[5],-2,-7,4,2);B(g[6],-2,-6,2);B(g[3],0,-6,2,2);
        B(g[4],-1,8,3);
      });
      B(c[1],x,58,45,7);B(c[3],x+1,59,43,5);B(c[5],x+1,59,42);
      for(const j of [4,40]){B(iron[0],x+j,61,2,2);B(iron[5],x+j,61,2);}
    }
    B('#27192c',-53,66,107,6);B('#704647',-51,68,102,3);B('#915745',-49,68,53);
    B('#d39155',-48,69,47);B('#ab6e49',-46,71,78);
  }else{
    for(const d of [-1,1]){
      strap(p,true,d,9);strap(p,true,d,34);
    }
    // Warm seam at the meeting stile. A turned latch crosses both boards.
    B(dark[7],1,5,1,15);B('#e89043',0,13,1,7);B('#c37336',0,26,1,6);
    B(iron[0],-7,20,14,5);B(iron[4],-6,21,12,2);B(iron[5],-6,21,5);
    B(iron[1],3,19,4,7);B(iron[5],4,20,2,3);
  }
}
function window(p,x,open){
  const {B,T,P,L,O,A}=p;
  A(x,203,()=>{
    surround(p,false,open);
    if(!open)panels(p,false);
    else{
      const g=ramp('421e2b 6b2629 9f3827 c85627 e9812d f5a33c fdc558 ffdf80');
      for(let i=-19;i<=19;i++){
        const top=-Math.round(Math.sqrt(19*19-i*i));
        for(let y=top;y<42;y++){
          let k=(y>17?6:y>4?5:y>-10?4:3)-(y<top+5?1:0)-(Math.abs(i)>16?1:0);
          const lead=(i+y+324)%12===0||(i-y+324)%12===0;
          B(g[lead?Math.max(0,k-4):k],i,y);
        }
      }
      for(const i of [-18,-1,16]){
        const y=i===-1?-18:-7;
        B(oak[1],i,y,3,42-y);B(oak[5],i+2,y+1,1,40-y);
      }
      B(oak[1],-19,1,39,5);B(oak[4],-19,1,39);B(oak[6],-19,5,37);
      B(oak[1],-19,39,39,4);B(oak[6],-18,40,37);
      B('#ffde79',-13,32,2,4);B('#ffcd59',-12,32,3);B('#ffe092',12,24,2,5);B('#fec658',13,24,2);
      // Open shutters have curved outer shoulders matching the closed pair.
      for(const d of [-1,1]){
        const c=d<0?dark:oak;
        for(let i=0;i<19;i++){
          const u=d*(35+i),t=1-Math.round(Math.sqrt(19*19-(18-i)**2));
          B(c[0],u,t,1,42-t);if(i===0||i===18)continue;
          B(c[(i%6===0)?2:i%6===1?5:4],u,t+2,1,38-t);
          B(c[6],u,t+1);
        }
        L(c[1],d*37,35,d*51,7,5);L(c[5],d*37,34,d*51,6,3);
        for(const y of [8,34]){
          B(c[1],d<0?-52:35,y-3,18,6);B(c[5],d<0?-52:35,y-2,18,3);
          B(iron[0],d<0?-46:32,y-1,15,4);B(iron[4],d<0?-45:32,y-1,13);
          B(iron[1],d<0?-36:33,y-3,4,8);B(iron[5],d<0?-36:33,y-2,2,3);
        }
      }
    }
    for(const d of [-1,1]){
      const u=d*23;
      P(cool[1],u-5,46,u+5,46,u+4,57,u+1,61,u-4,61);
      B(cool[3],u-4,50,7,9);B(cool[4],u-4,55,3,4);
    }
    const c=open?half:cool;
    P(cool[1],-37,52,-37,45,-33,41,33,41,37,45,37,52,34,54,-35,54);
    B(cool[4],-36,46,72,5);B(c[5],-35,47,65,3);
    P(c[6],-36,46,-32,42,-22,42,-19,43,22,43,25,42,32,42,36,46);
    B(c[7],-35,46,67);B(c[8],-34,46,18);
    B(c[3],-36,51,70,2);B(c[4],-27,51,28);if(!open){B(c[4],19,46,5);B(c[3],20,47,3);B(c[6],21,48,4);}
    if(open){B('#cf7641',-14,44,32);B('#e99642',-11,45,19);}
  });
}
function house(p){
  facade(p);
  const {P,B,T}=p;
  wash(p.s,({B,P})=>{
    B(key[1],344,148,617,123);
    P(key[0],761,144,986,141,978,298,918,296,832,236,845,217);
    P(key[2],381,133,564,131,753,262,751,316,563,309,512,243,468,238,427,212);
    P(key[3],400,137,513,136,600,195,586,198,666,253,624,247,705,301,581,301,521,224);
    B(key[0],324,101,654,41);
    P(key[1],340,138,442,131,474,162,498,188,478,186,501,198,459,190,451,217,351,178);
    P(key[0],340,138,428,138,475,161,426,164,432,171,354,184);
    P(key[0],355,213,386,218,435,242,417,242,461,265,411,259,459,286,395,274);
    P(key[3],434,202,471,221,482,235,451,224);
    P(key[3],486,250,521,268,527,293,494,277);
    B(key[2],772,181,3,50);
  });

  B('#b48164',483,180,1,46);B('#d99c6b',485,227,7,1);
  B('#85727a',940,202,1,11); B('#9c8080',940,228,1,13);
  window(p,420,true);window(p,868,false);
  p.A(636,201,()=>{surround(p,true,true);panels(p,true);});
}
module.exports={house};
