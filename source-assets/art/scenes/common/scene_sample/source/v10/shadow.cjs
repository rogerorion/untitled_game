'use strict';
const {paper,shade}=require('../paper.cjs');
const {pools,castMask}=require('../v02/light.cjs');

// v14, facing slightly to screen left. The light travels down-right.
// Draw each boot at its actual sole, then the two converging shin shadows.
// The cloak hangs behind the legs. The sword is on the near side of the hem.
function shadow([x,y],step=false){
  const {s,A,P,O,B,T}=paper();
  A(x,y,()=>{
    const c=pools[2];
    if(step){
      // The lower lip breaks the silhouette across riser and next tread.
      P(c,-12,-2,-4,-4,12,-4,25,-7,34,-6,40,-3,51,-1,57,2,60,6,55,7,
        54,10,37,10,31,8,20,8,14,6,3,5,-5,3,-11,2);
      P(pools[3],34,9,54,9,55,13,61,14,67,17,68,21,63,23,53,22,49,19,
        43,19,40,16,35,15);
      P(c,18,6,34,8,40,13,27,13,22,11);
    }else{
      P(c,-13,-2,-9,-4,-4,-4,5,-1,13,2,21,5,22,11,15,10,5,6,-6,3,-12,1);
      P(c,3,-4,9,-6,15,-5,20,-3,27,0,31,6,22,7,10,2,5,0,3,-2);
      // A pair of uneven notches separate the two folds from the sheath.
      P(c,10,5,14,-1,19,-2,23,-6,27,-7,30,-6,32,-4,35,-5,39,-3,
        47,2,52,3,58,4,64,7,64,12,54,18,31,19,20,16,15,10);
      P(c,33,0,34,-3,38,-3,49,0,58,4,59,6,51,6,42,3,36,4);
      // Mail, lowered arms, shoulder plates and the short collar.
      P(c,18,11,28,3,45,2,60,6,66,8,69,11,69,14,66,15,64,17,67,20,64,24,
        60,26,55,26,52,24,52,22,48,23,41,21,38,21,36,24,32,24,29,22,29,19,24,18,21,16);
      // Round half-helm with projecting brow and a two-pixel crest.
      P(c,59,15,63,16,68,18,72,17,76,18,81,21,82,23,82,24,84,25,
        84,27,81,28,79,30,72,30,68,29,66,28,65,25,60,23);
      B(c,66,27,4);B(c,38,21,2);
    }
    // Two small penumbras, then two separate short contact lines.
    O(pools[3],-7,-1,11,3);O(pools[3],8,-3,10,3);
    O(pools[1],-8,-1,9,2);O(pools[1],8,-3,8,2);
    O(pools[0],-9,-1,7,1);O(pools[0],8,-3,6,1);
    B(shade[4],-13,0,9);B(shade[4],4,-2,9);
    T(pools[1],-4,0,0,1,3,1);
  });
  return castMask(s);
}
module.exports={shadow};
