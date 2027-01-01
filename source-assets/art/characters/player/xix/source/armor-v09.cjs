'use strict';
// CHR_XIX_ARMOR v09 · W01 sheathed, same sword on both helmet states.
const fs=require('node:fs');
const {paper,cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {exportStudy}=require('./armor-v01.cjs');
const equipped=require('./armor-sword-v09.cjs');
const v08=require('./armor-v08.cjs');
const gif=require('./gif-v03.cjs');

// Tightly frame each view of the same left-hand sword. The front uses
// idle, the profiles a passing pose, the rear a clear view of the chape.
function detail(...cells){
  const crops=[[58,40],[40,50],[38,50],[30,35]];
  const width=crops.reduce((w,[,n])=>w+n+1,-1);
  const board=paper(width,105);
  board.B('#f4ecde',0,0,width,105);
  board.B('#cdbdab',0,52,width,1);
  let x=0;
  crops.forEach(([u,w],d)=>{
    const pair=cells.slice(d*2,d*2+2);
    if(d)board.B('#dacdbc',x-1,0,1,105);
    pair.forEach((v,j)=>board.s.paste(v,x,j*53,1,u,46,w,52));
    x+=w+1;
  });
  return cut(board.s,[0,0,width,105],6);
}
function variants(inputs){
  v08.extra({...inputs,headWidth:40});
  const {out,prior,walk,frame,lineup,gifDurations}=inputs;
  const pairs=gifDurations.map((_,i)=>lineup(
    [0,1].flatMap(d=>[prior,walk].map(s=>[frame(s,i,d),d])),i,4));
  fs.writeFileSync(out('sword.gif'),gif(pairs,gifDurations));
}
const bounds=[
  [[66,48,84,70],[73,71,92,96]],
  [[43,51,64,73],[60,69,88,96]],
  [[65,51,87,73],[40,69,69,96]],
  [[42,60,55,69],[35,70,53,96]]
];
const v09={
  version:'v09',baseline:v08,plates:equipped(v08.plates),bounds,
  closed:{...v08.closed,version:'v09-closed',plates:equipped(v08.closed.plates),bounds},
  compareOpen:true,detailViews:[[1,3],[2,3],[3,5]],detail,extra:variants
};
module.exports=v09;
if(require.main===module)exportStudy(v09,v08);
