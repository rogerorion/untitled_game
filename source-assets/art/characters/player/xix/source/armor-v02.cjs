'use strict';
// B01 · Chest, arms and tassets. Keep the v01 knees and every footfall.
const {paper,cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {exportStudy,v01}=require('./armor-v01.cjs');
const v02={
  version:'v02',
  baseline:v01,
  plates:require('./armor-plates-v02.cjs'),
  // Native envelopes relative to v01. Leave the collar centre, the head,
  // the legs below the tassets and the middle of the rear cloak untouched.
  bounds:[
    [[41,35,56,52],[68,35,85,52],[43,43,86,61],[43,62,54,68],[77,62,86,66],
      [57,66,74,70],[57,71,68,75]],
    [[52,41,72,59],[55,60,72,74]],
    [[54,41,76,57],[51,58,79,68],[57,69,73,74]],
    [[41,53,53,66],[74,53,86,70]]
  ],
  detail(oldIdle,idle,oldSide,side){
    // Same shoulder-to-hip crop in both pairs. Full reach leaves the flank clear.
    const w=60,h=50,gap=5,width=w*4+gap;
    const view=paper(width,h);
    view.B('#f4ecde',0,0,width,h);
    view.B('#ccbdad',w*2+2,0,1,h);
    [oldIdle,idle,oldSide,side].forEach((v,n)=>{
      view.s.paste(v,w*n+(n>=2?gap:0),0,1,34,30,w,h);
    });
    return cut(view.s,[0,0,width,h],5);
  }
};

module.exports=v02;
if(require.main===module)exportStudy(v02,v01);
