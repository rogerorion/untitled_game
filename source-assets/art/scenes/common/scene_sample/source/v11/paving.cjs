'use strict';
// Only the walk from the sunny flagstones to the stair. Keep the course
// heights and the large colour breaks that describe the slanting sun.
function paving({s,P,B,T}){
  const oblique='#e5af72',warm='#f1be78',cream='#f7ce86',sun='#fbd793';
  // Carry a fragment of leaf shadow through the joint under the last step.
  P(sun,573,410,589,410,589,413,573,413);
  B(cream,573,413,16);B('#d69c62',573,414,16);
  P('#a69693',572,410,578,411,583,413,580,413,575,412,573,413);
  T('#95868c',572,412,575,412,581,413,584,413);
  B('#82798a',573,414,4);
  // Sun and repeated wear flatten short sections of dark mortar. Use
  // discrete grades and ragged ends, with a few unbroken intersections.
  function burnish(x,y,length,dy,level){
    const at=1+4*x+s.stride*y,step=dy?s.stride:4;
    for(let t=0;t<length;t++)for(let j=-1;j<=1;j++){
      const k=at+t*step+j*(dy?4:s.stride);
      const tone=s.data.readUInt32BE(k)>>>8;
      const width=Math.min(t,length-t-1);
      const strong=level&&width>3&&(j===0||width>6);
      if(tone===0xd69c62||tone===0xe5af72&&strong)
        B(strong?warm:oblique,x+(dy?j:t),y+(dy?t:j));
    }
  }
  for(const [x,y,len,polished] of [
    [580,414,18,1],[615,414,18,0],[650,414,20,1],[696,414,13,0],
    [582,439,21,1],[660,439,16,0],[702,439,31,1],[764,439,18,0],
    [595,466,13,0],[636,466,27,1],[679,466,18,1],[730,466,15,0],
    [561,494,14,0],[595,494,26,1],[652,494,12,0],[684,494,26,0],[759,494,32,1],
    [613,512,15,1],[638,512,9,0],[690,512,12,0],[720,512,25,1],
    [651,531,24,1],[698,531,14,0],[732,531,18,0],[701,552,14,0]
  ])burnish(x,y,len,0,polished);
  for(const [x,y,len,polished] of [
    [614,399,11,1],[676,395,11,0],[599,423,13,1],[715,418,14,0],
    [632,447,15,1],[690,440,16,1],[750,448,12,0],[621,477,12,0],
    [667,477,13,1],[715,469,15,1],[605,497,11,0],[633,495,11,1],[741,499,13,1],
    [640,514,9,1],[768,519,10,0],[683,534,16,1],[725,538,11,0]
  ])burnish(x,y,len,1,polished);
  // A few hand-cut, polished shoulders. Keep the boot area quiet.
  P(warm,688,439,694,439,692,442,690,445,687,443,681,442,682,440);
  T(sun,678,441,684,441,689,444);
  T(cream,692,446,696,443,703,442);B(cream,698,444,4);
  P(oblique,744,462,748,464,755,464,753,467,746,466,742,464);
  T(warm,738,461,744,461,748,463);B(cream,742,461,5);
  P(cream,571,466,577,465,585,466,592,468,581,469,581,470,575,469);
  P(sun,574,467,587,467,581,468,578,470,571,471);
  P(oblique,713,531,719,527,725,528,731,531,723,532,716,532);
  T(sun,718,527,721,526,725,526,728,528,731,529);B(cream,723,528,3);
  P(cream,664,495,678,495,670,497,667,499,665,499);
  T(sun,664,498,666,496,674,495);B(cream,672,497,4);
  P(cream,595,421,600,416,609,416,606,418,605,420,599,419);
  T(sun,595,420,599,417,606,417);
  // Very shallow, interrupted sweeps on the high traffic stones.
  B(cream,676,454,6);B(sun,671,455,9);B(sun,684,455,2);
  B(sun,601,478,4);B(cream,594,479,10);
  B(cream,737,487,3);B(cream,729,488,9);
  B(cream,652,536,13);B(sun,650,537,7);B(sun,664,536,3);
}
module.exports={paving};
