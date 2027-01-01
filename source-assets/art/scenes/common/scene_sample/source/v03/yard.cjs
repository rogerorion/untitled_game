'use strict';
const {shade,cut,paper,original,blend,W,H,ramp}=require('../paper.cjs');
const {pools,castMask,oak,get,put,palette}=require('../v02/light.cjs');
function hero(bg,[x,y],step=false,lit=true){
  const out=cut(bg,[0,0,W,H]),{cell,anchor}=original();
  if(lit){
    const p=paper(),{P,O,A,T}=p;
    A(x,y,()=>{
      if(step){
        P(pools[2],-16,-4,6,-9,29,-6,37,-2,42,5,37,6,38,9,31,11,23,10,19,6,0,5,-13,3);
      }else{
        // Project the two boots separately. Their shadows join at the
        // skirt of the mail. A narrow neck remains visible behind the helm.
        P(pools[2],-19,-3,-8,-4,11,1,16,0,4,-7,20,-6,26,-3,36,-3,44,-4,48,-2,42,2,48,4,54,4,56,8,51,10,56,13,61,13,69,16,70,20,66,22,62,22,58,24,50,22,48,19,43,17,40,19,36,17,33,16,30,15,23,17,19,16,19,13,11,11,8,8,-4,7,-13,3);
        P(pools[2],12,-2,25,-1,50,11,54,14,50,14,18,5);
        P(pools[2],29,13,41,15,53,20,54,23,50,24,44,22,40,20,34,19);
        P(pools[2],21,9,35,2,47,5,58,8,62,13,60,16,52,17,51,20,43,18,34,16);
        P(pools[2],52,14,61,13,68,15,72,18,72,21,67,24,61,24,55,21);
        T(pools[2],45,21,48,22,53,22);
      }
      O(pools[1],0,-1,21,5);O(pools[0],-12,-1,10,2);O(pools[0],10,-4,9,2);
      O(shade[4],-12,-1,8,1);O(shade[4],9,-4,7,1);
    });
    blend(out,castMask(p.s));
  }
  out.paste(cell,x-anchor[0],y-anchor[1]);
  return out;
}

const band=['282532 40404a 545966 6d7881 949995','1e1b33 35354c 505671 787784 dca669'];
const wood=['36232a 54312b 754330 955e39 b8804a cd985a daa966','27192b 482439 663137 914938 c9783d e79948 fac174'];
const cloth=['41282a 674431 8c6140 a87c4e c29560 dab17a e4c18c','362034 54303b 734040 9a5d47 c58958 e8ae6c f6c77d'];
function block(p,trial){
  if(trial)require('../yard.cjs').cask(p,869,399);
  else require('../stores.cjs').goods({...p,A(x,y,paint){
    // Move the small crate forward onto the lid and separate the sacks.
    if(x===888&&y===254)p.A(x+1,y+7,paint);
    else if(x===950&&y===354)p.A(966,364,paint);
    else if(x!==956||y!==393)p.A(x,y,paint);
  }},[869,399]);
  // Keep the warmest oak and iron for the sunlit curve of the barrel.
  const lit=palette(oak,band,wood,cloth);
  const dim=palette([oak[0],'171728 292033 392638 4e2c38 67373a 8c4d40 ad6848 c48055 d49d64'],
    [cloth[0],'302136 4a3040 62414a 825454 b07b5a d49f6b deb781']);
  for(let y=246;y<400;y++)for(let x=821;x<=990;x++){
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
    B('#3c2131',889,308,42,2);B('#643234',900,310,32,2);
    B('#c28758',827,295,23); B('#de9956',824,294,10);
    B('#cf8c52',883,287,5);B('#c48756',890,262,9);

    B('#393249',857,316,8); B('#282036',858,317,7,2);
  }
}

function stores(p,trial){
  block(p,trial);
  if(trial)return;
  const {B,T,P,A,L,O}=p;
  // Front edge of the crate lids, a darker rebate and a stray length
  // of binding cord help separate the low sides from the upper plane.
  const w=ramp('201629 382134 592d38 743839 8c473c 9a5540 b56d47 d28e52 e9a35b');
  for(const [x,y,width] of [[824,314,54],[882,306,60],[889,278,41]]){
    B(w[1],x+2,y+4,width-4,2);B(w[3],x+7,y+6,width-14);
    B(w[6],x+8,y+2,width-16);B(w[5],x+11,y+1,6);B(w[7],x+10,y-2,9);
    B(w[4],x+8,y-7,12);B(w[6],x+11,y-6,4);
  }
  // Put the small case on the lower lid. The shadow turns down the lip.
  B(w[1],888,308,43,2);B(w[3],889,310,43,1);
  B(w[3],894,311,38,1);T(w[2],930,290,935,297,935,307,932,308);
  P(w[3],930,291,935,298,935,307,930,308);
  B(w[2],931,302,2,5);
  B(w[7],892,262,19);
  for(const [x,y] of [[848,325],[901,318],[912,288]]){
    B(w[3],x,y,1,6);B(w[4],x+1,y+2,1,4);
  }
  // A side seam disappears into the folded rear sack, its tie hanging
  // to the right. The short front sack flattens against the wet paving.
  const canvas=ramp('1b1629 372035 5d3540 81504c a76c51 c28a60 d79f68 e2ac6c f2c67e');
  A(966,364,()=>{
    P(canvas[1],-15,-9,-9,-10,0,-10,9,-7,14,-7,17,-3,15,0,3,2,-4,0,-11,1);
    P(canvas[3],-13,-9,-2,-13,8,-10,15,-6,13,-2,2,-3,-8,-2);
    P(canvas[4],-13,-12,-7,-24,-7,-16,8,-12,11,-8,4,-9,0,-7,-8,-8);
    T(canvas[2],-7,-33,-10,-27,-10,-23,-8,-19);B(canvas[5],-9,-27,1,5);
    P(canvas[4],-7,-36,-4,-35,-3,-30,2,-24,-3,-27);
    T(canvas[1],-3,-38,1,-36,2,-28,4,-27);
    T(canvas[5],-3,-37,0,-35,0,-29,2,-27);
    P(canvas[2],-13,-44,-14,-48,-8,-47,-4,-45,-4,-40,-11,-41);
    B(canvas[4],-11,-46,4,4);B(canvas[5],-11,-45,2);
  });
  A(956,393,()=>{
    P(canvas[0],-18,-2,-22,-5,-21,-12,-18,-24,-12,-31,-6,-36,-4,-39,-8,-46,-6,-50,0,-48,8,-49,10,-45,6,-42,4,-36,6,-35,11,-33,17,-28,21,-17,21,-9,19,-6,22,-3,19,0,13,-1,9,1,-2,1,-15,1,-21,0);
    P(canvas[2],-18,-2,-21,-6,-19,-19,-12,-30,-4,-35,4,-36,14,-29,19,-20,20,-10,17,-6,20,-2,13,-3,6,0,-16,0,-19,-1);
    P(canvas[3],-20,-8,-17,-21,-10,-30,-3,-35,4,-35,13,-28,17,-19,14,-11,17,-6,12,-8,7,-4,-10,-3,-15,-3);
    P(canvas[4],-19,-11,-15,-23,-6,-32,0,-34,7,-31,13,-26,14,-16,10,-12,14,-9,7,-10,3,-7,-5,-6,-11,-8,-14,-11,-10,-15);
    P(canvas[5],-18,-14,-14,-24,-6,-31,-1,-33,-5,-23,-1,-26,3,-30,6,-26,9,-21,2,-24,-6,-20,4,-18,9,-14,-2,-12,-11,-14);
    P(canvas[6],-16,-20,-10,-28,-6,-29,-11,-22,-10,-19);
    T(canvas[3],-12,-21,-8,-24,-5,-32);T(canvas[2],7,-6,13,-9,10,-11);
    T(canvas[4],-15,-9,-10,-6,-6,-6);B(canvas[4],2,-8,4);
    T(canvas[5],-4,-8,4,-10,7,-11);
    P(canvas[2],-4,-37,-7,-45,-6,-48,-1,-45,7,-48,8,-46,4,-42,3,-37);
    P(canvas[5],-4,-41,-6,-45,-5,-46,-1,-42,3,-46,5,-46,1,-40);
    B(canvas[1],-6,-40,11,5);B(w[6],-5,-39,9,2);B(w[7],-4,-39,4);
    T(w[1],-6,-39,-9,-38,-7,-35,-5,-37,-9,-32,-10,-27);
    T(w[5],-5,-39,-8,-37,-6,-36,-9,-33);
    T(canvas[3],4,-34,6,-29,11,-24);
    T(canvas[2],15,-16,16,-13,16,-10);
    B(canvas[3],-19,-7,3,2);
    T(canvas[4],-2,-31,0,-27,-1,-24);T(canvas[4],3,-32,4,-29,8,-25);
    T(canvas[4],-10,-15,-4,-13,3,-13);B(canvas[5],-2,-11,4);
    T(canvas[5],-13,-10,-9,-8,-5,-8);
    T(canvas[2],19,-9,17,-7,13,-7);B(canvas[3],15,-5,3);
    B(canvas[5],-6,-43,2);B(canvas[7],-2,-39,4);
  });
}
function goodsCast(p,trial){
  const {P,O,B}=p;
  if(!trial){
    for(const [x,y,w] of [[824,350,54],[882,346,60]]){
      P(pools[2],x,y,x+w+4,y-27,x+w+52,y-10,x+w+52,y+24,x+47,y+24);
      B(pools[1],x-1,y-7,w+9,12);B(pools[0],x-1,y-3,w+4,5);
    }
    for(const [x,y] of [[966,364],[921,379],[956,393]]){
      O(pools[2],x+22,y+1,34,11);O(pools[1],x+3,y-2,22,8);O(pools[0],x,y-4,17,6);
    }
  }
  p.A(869,399,()=>{
    // A barrel's shadow is wider at the hoops and rounded at the end.
    P(pools[2],-15,0,-4,-19,13,-20,37,-13,48,-10,52,-7,56,-2,55,5,51,10,46,13,37,15,28,14,14,10,-12,5);
    O(pools[1],5,-4,25,10);O(pools[0],1,-5,21,8);O(shade[4],0,-7,19,8);
  });
  if(!trial){O(pools[1],957,389,24,8);O(pools[0],956,391,20,4);}
}
module.exports={hero,stores,goodsCast};
