'use strict';
// v04 motion and compositing. Change only the free hem in the walking profiles.
const base=require('./walk-v04.cjs');
const cloth=require('./walk-cloth-v04.cjs');
const {paper}=require('../../../../scenes/common/scene_sample/source/paper.cjs');

// Extra offsets per step, in native pixels: tip travel, rise, inner pleat
// travel, pleat rise and curl. The inner fold reverses before the tip.
const hem=[
  [ 2,  2,  0,   .25, 1.5],
  [ 1,  1, -.6, -.25,  .7],
  [-1,  0, -.4, -.5,    0],
  [-1, -1,  .4,    0,   0],
  [ 0,  0, 1.2,  .75,  .3],
  [ 2,  1,   1,  1.5, 1.1]
];
const mantle={
  profile({B},i,still,right,down){
    // Both passes sit between the same far and near arms. Lock the upper
    // contour to the old grid, including the outside of the elbow.
    const draw=(select,offsets)=>cloth.profile({
      B:(color,x,y)=>{if(select(y))B(color,x,y);}
    },i,still,right,down,offsets);
    draw(y=>y<69);
    draw(y=>y>=69,hem[i%6]);
  }
};
function side(i,dir,still=false){
  return still?base.side(i,dir,true):base.side(i,dir,false,mantle);
}
// The left pair of the lossless comparison board faces right. Enlarge just
// the waist-to-boot area from 3x to 6x, keeping the headers at their own scale.
function detail(frame){
  const board=paper(792,396);
  for(const col of [0,1]){
    const x=col*396, source=col*234;
    board.B(col?'#74303a':'#302c35',x,0,396,48);
    board.s.paste(frame,x+81,0,1,source,0,234,48);
    board.s.paste(frame,x,48,2,source+3,183,198,174);
  }
  board.B('#b9a994',395,48,2,348);
  return board.s;
}
const review={
  rows:[2,1],versions:['v04','v05'],labels:['上版披风 · v04','侧面下摆 · v05']
};
module.exports={...base,side,baseline:base,review,detail};
if(require.main===module)require('./walk-v01.cjs')('v05',module.exports);
