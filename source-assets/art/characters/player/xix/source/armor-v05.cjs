'use strict';
// CHR_XIX_ARMOR · the reference shows the eighth right-facing stride.
// Replay the same frame for every crop, including the shin on the far leg.
const {paper,cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {exportStudy}=require('./armor-v01.cjs');
const v04=require('./armor-v04.cjs');
const v05={
  version:'v05',baseline:v04,plates:require('./armor-plates-v05.cjs'),sideFocus:true,
  bounds:[
    [[53,84,72,96]],
    [[48,16,69,28],[72,68,75,75],[50,81,78,94]],
    [[59,16,80,28],[53,68,56,75],[50,81,78,94]],
    [[55,83,71,97]]
  ],
  detail(_a,_b,before,after){
    const board=paper(85,83);
    board.B('#f4ecde',0,0,85,83);
    board.B('#cdbdab',42,0,1,83);
    board.B('#cdbdab',0,31,85,1);
    board.B('#cdbdab',0,55,85,1);
    [before,after].forEach((v,i)=>{
      board.s.paste(v,43*i,0,1,47,10,42,31);
      board.s.paste(v,43*i,32,1,42,55,42,23);
      board.s.paste(v,43*i,56,1,42,78,42,27);
    });
    return cut(board.s,[0,0,85,83],10);
  },
  extra:v04.extra
};
module.exports=v05;
if(require.main===module)exportStudy(v05,v04);
