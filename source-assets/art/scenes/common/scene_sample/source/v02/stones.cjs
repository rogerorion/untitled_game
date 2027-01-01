'use strict';
const {ramp, paper, dice}=require('../paper.cjs');
const {get,put,num}=require('./light.cjs');
// Each light family is a separate hand-picked set of paving colours.
const colors=['38364b 47445c 4f516d 575774 616383 6b6b87 737390 777c98 82889e',
'474152 595364 696074 736d80 82798a 90838e 998e90 a69693 b8a099',
'685058 876a67 9b7970 ac897c b99282 c89e87 d4ab8c e0b99b f3c49c',
'86605a a87b60 bd9069 d3a479 e4b483 eebe89 f4c691 fad49d ffdfa4',
'926955 b98557 d69c62 e5af72 f1be78 f7ce86 fbd793 fbe2ab ffe9bf'].map(r=>ramp(r).map(num));
const mk=ramp('111111 222222 333333 444444 555555 666666 777777 888888 999999');
function floor(p,region=[0,0,1280,720]){
  const {A,B,P,T}=p;
  for(let y=-3,j=0;y<720;j++){
    const r=dice(2347+j*18409),h=r(17,28), first=-r(2,54);
    for(let x=first;x<1280;){
      const w=r(25,64),q=dice(14951+x*77+y*591);
      if(!(x+w<region[0]||x>=region[0]+region[2]||y+h<region[1]||y>=region[1]+region[3]))A(x,y,()=>{
        B(mk[2],0,0,w,h);const k=q.one([3,4,4,4,5,5,5,6]),a=q(2,7),b=q(1,5),u=q(2,6),v=q(2,7),c=mk;
        P(c[k-1],0,a, a,1,w-b,0,w-1,b,w-1,h-u,w-u,h,v,h-1,0,h-v);
        P(c[k],0,a+1,a,1,w-b-1,0,w-2,b,w-2,h-u,w-u-1,h-2,v,h-2,1,h-v);
        if(q(0,2))T(c[k+1],0,a+2,a,1,a+q(2,10),1);
        if(q(0,5)===1)T(c[1],w-b-1,0,w-1,b-1,w-1,b+2);
        if(!q(0,3)){
          const f=q(2,6);P(c[k+1],2,a+2,a+2,2,w*.65,1,w*.52,4,w*.27,4,w*.21,f+2,4,f+4);
        }
        const m=q(3,w-19),n=q(4,9);
        if(!q(0,2)){B(c[k-1],m,n,8,2);B(c[k-1],m+5,n-2,q(5,10),2);B(c[k+1],m+13,n-1,3);}
        if(!q(0,5)){P(c[2],w-1,h-13,w-1,h,w-20,h,w-16,h-3,w-8,h-4,w-6,h-8,w-4,h-8);
          T(c[k+1],w-16,h-4,w-9,h-5,w-7,h-9,w-3,h-11);B(c[1],w-9,h-2,5);}
        if(!q(0,6)&&!(x>508&&x<785&&y>346&&y<530)){
          if(a>3)T(c[2],m,h,m+2,h-4,m+6,h-6,m+9,h-11,m+12,h-11);
          else T(c[2],m+12,0,m+8,4,m,6,m+2,9);
        }
      });
      x+=w;
    }y+=h;
  }
}
function stoneLight(s,m,region=[0,0,1280,720]){
  for(let j=region[1];j<region[1]+region[3];j++)for(let i=region[0];i<region[0]+region[2];i++){
    const a=(get(s,i,j)/0x111111)-1,b=get(m,i,j)/65793-1;
    put(s,i,j,colors[b][a]);
  }
}
module.exports={floor,stoneLight};
