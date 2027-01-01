'use strict';
// Same frame rectangles, phase and direction order as the approved walk.
// No change to final/, the gallery or the in-game atlases.
const fs=require('node:fs');
const {paper,cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {exportStudy}=require('./armor-v01.cjs');
const gif=require('./gif-v03.cjs');
const v03={
  version:'v03',
  baseline:require('./armor-v02.cjs'),
  plates:require('./armor-plates-v03.cjs'),
  bounds:[
    [[42,32,55,45],[70,32,84,45],[51,85,75,107]],
    [[62,39,76,53],[68,54,75,75],[48,88,80,103]],
    [[52,39,67,53],[53,54,60,75],[48,87,83,103]],
    [[53,25,75,36],[45,35,53,45],[75,35,83,45],[54,87,73,108]]
  ],
  detail(oldIdle,idle,oldSide,side,oldBack,back){
    // Local pairs read left to right, with a stronger division between
    // subjects. Same pose and magnification on either side of each join.
    const v=paper(195,85);
    v.B('#f4ecde',0,0,195,85);
    v.B('#b9a994',107,0,1,85);
    v.B('#b9a994',0,39,195,1);
    v.B('#dacdbd',52,0,1,85);
    v.B('#dacdbd',152,0,1,85);
    v.B('#dacdbd',110,62,85,1);
    for(const [n,f] of [oldIdle,idle].entries()){
      const g=[oldSide,side][n],h=[oldBack,back][n];
      v.s.paste(f,n*53,0,1,38,20,52,39);
      v.s.paste(h,110+n*43,0,1,43,6,42,39);
      v.s.paste(g,n*53,40,1,38,33,52,45);
      v.s.paste(f,110+n*43,40,1,43,86,42,22);
      v.s.paste(g,110+n*43,63,1,45,86,42,22);
    }
    return cut(v.s,[0,0,195,85],6);
  },
  extra({out,walk,prior,lineup,gifDurations,frame}){
    const backs=gifDurations.map((_,i)=>lineup([prior,walk].map(w=>[frame(w,i,3),3]),i,5));
    fs.writeFileSync(out('back.gif'),gif(backs,gifDurations));
    const steps=gifDurations.map((_,i)=>{
      const v=paper(100,68);
      for(let d=0;d<4;d++){
        const row=lineup([[frame(walk,i,d),d]],i,1);
        v.s.paste(row,d%2*50,d<2?0:34,1,14,74,50,34);
      }
      v.B('#ccbdad',0,33,100,1);
      v.B('#ccbdad',49,0,1,68);
      return cut(v.s,[0,0,100,68],8);
    });
    fs.writeFileSync(out('steps.gif'),gif(steps,gifDurations));
  }
};
module.exports=v03;
if(require.main===module)exportStudy(v03,v03.baseline);
