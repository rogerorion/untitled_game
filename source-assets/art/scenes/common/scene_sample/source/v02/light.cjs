'use strict';
const {ramp,cut,blend,dice,paper,original,W,H,shade,opacity}=require('../paper.cjs');
const num=h=>parseInt(h.slice(1),16);
const get=(s,x,y)=>s.data.readUInt32BE(1+y*s.stride+x*4)>>>8;
function put(s,x,y,rgb,a=255){s.data.writeUInt32BE(rgb*256+a,1+y*s.stride+4*x);}
function paintMap(s,palette){
  for(let j=0;j<s.height;j++)for(let i=1+j*s.stride;i<(j+1)*s.stride;i+=4)if(s.data[i+3]){
    const rgb=palette[s.data.readUInt32BE(i)>>>8];
    if(rgb!==undefined)s.data.writeUInt32BE(rgb*256+s.data[i+3],i);
  }
}
const pools=ramp('161626 221e37 39304c 3e3956 54485b 70575a 806157');
const key=['#010101','#020202','#030303','#040404','#050505'];
function castMask(s){
  const d=s.data;
  const table=Object.fromEntries([...pools,...shade].map((c,i)=>[num(c),i<7?[194,149,124,107,84,57,27][i]:[42,91,136,171,210][i-7]]));
  for(let j=0;j<s.height;j++)for(let i=1+j*s.stride;i<(j+1)*s.stride;i+=4)if(d[i+3]){
    const n=d.readUInt32BE(i)>>>8;
    d[i+3]=table[n]??0;
  }
  return s;
}
function hero(bg,[x,y],step=false,lit=true){
  const out=cut(bg,[0,0,W,H]),{cell,anchor}=original();
  if(lit){
    const p=paper(),{P,O,A,T}=p;
    A(x,y,()=>{
      if(step){
        P(pools[2],-16,-4,6,-9,29,-6,37,-2,42,5,37,6,38,9,31,11,23,10,19,6,0,5,-13,3);
      }else{
        P(pools[2],-19,-3,3,-7,19,-6,35,-1,52,5,50,9,56,11,61,16,68,19,71,23,67,28,55,29,51,27,40,26,37,22,19,17,7,10,-14,3);
        P(pools[3],11,1,26,0,33,4,43,5,48,10,47,17,27,17,14,11);
      }
      O(pools[1],0,-1,21,5);O(pools[0],-12,-1,10,2);O(pools[0],10,-4,9,2);
      O(shade[4],-12,-1,8,1);O(shade[4],9,-4,7,1);
    });
    blend(out,castMask(p.s));
  }
  out.paste(cell,x-anchor[0],y-anchor[1]);
  return out;
}
const oak=['241c27 36242a 49302d 613d31 784a33 925c3b ac7245 c18b55 d8aa71',
  '171728 2e1c2d 472535 61322e 884137 b86038 d88846 e8a957 f7c476'];
const band=['282532 40404a 545966 6d7881 949995','1e1b33 35354c 505671 787784 dca669'];
const wood=['36232a 54312b 754330 955e39 b8804a cd985a daa966','27192b 482439 663137 914938 c9783d e79948 fac174'];
const cloth=['41282a 674431 8c6140 a87c4e c29560 dab17a e4c18c','362034 54303b 734040 9a5d47 c58958 e8ae6c f6c77d'];
function palette(...pairs){
  const m={}; for(const [a,b] of pairs){
    const to=ramp(b);ramp(a).forEach((c,j)=>m[num(c)]=num(to[j]));
  }return m;
}
function stores(p,trial){
  if(trial)require('../yard.cjs').cask(p,869,399);
  else require('../stores.cjs').goods(p,[869,399]);
  // Keep the warmest oak and iron for the sunlit curve of the barrel.
  const lit=palette(oak,band,wood,cloth);
  const dim=palette([oak[0],'171728 292033 392638 4e2c38 67373a 8c4d40 ad6848 c48055 d49d64'],
    [cloth[0],'302136 4a3040 62414a 825454 b07b5a d49f6b deb781']);
  for(let y=246;y<400;y++)for(let x=821;x<=980;x++){
    const n=get(p.s,x,y);
    if(!n)continue;
    const colors=x>=882||x>811&&x<879&&y<=351?dim:lit;
    put(p.s,x,y,colors[n]??lit[n]??n);
  }
  const {A,B,T,P}=p;
  A(869,399,()=>{
    T('#f9c577',-17,-51,-16,-54,-13,-56,-7,-58,1,-59);
    B('#e5bb84',-19,-36,2);B('#f1b775',-15,-33,4);
    B('#c19879',-16,-13,4);B('#798798',1,-10,4);
    T('#3c2330',11,-28,10,-25,10,-17);
    B('#eaa55d',-15,-27,1,6);B('#c08851',-8,-29,1,4);
    B('#713c36',1,-53,5); B('#e9994b',4,-52,3);
  });
  if(!trial){
    B('#3c2131',889,301,42,2);B('#643234',900,303,32,2);
    B('#c28758',827,295,23); B('#de9956',824,294,10);
    B('#cf8c52',883,287,5);B('#c48756',889,255,9);
    B('#9f5946',934,303,6,2);
    B('#393249',857,316,8); B('#282036',858,317,7,2);
  }
}
function goodsCast(p,trial){
  const {A,O,P,B}=p;
  if(!trial){
    for(const [x,y,w] of [[824,350,54],[882,346,60]]){
      P(pools[2],x,y,x+w+4,y-27,x+w+52,y-10,x+w+52,y+24,x+47,y+24);
      B(pools[1],x-1,y-7,w+9,12);B(pools[0],x-1,y-3,w+4,5);
    }
    for(const [x,y] of [[950,354],[921,379],[956,393]]){
      O(pools[2],x+22,y+1,34,11);O(pools[1],x+3,y-2,22,8);O(pools[0],x,y-4,17,6);
    }
  }
  A(869,399,()=>{
    P(pools[2],-16,-3,0,-23,18,-18,50,-7,64,1,68,7,67,13,60,17,47,20,38,18,13,9);
    O(pools[1],7,-4,26,10);O(pools[0],1,-5,21,8);O(shade[4],0,-7,19,8);
  });
}
module.exports={get,put,num,castMask,palette,paintMap,pools,key,hero,stores,goodsCast,oak};
