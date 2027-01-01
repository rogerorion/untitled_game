'use strict';
// CHR_XIX_ARMOR · H01. Separate animation strips for the two end poses.
// The old version remains available as a third reference in the viewer.
const fs=require('node:fs');
const surface=require('../../../../../../tools/characters/raster.cjs');
const {paper,cut,reload}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {exportStudy}=require('./armor-v01.cjs');
const v05=require('./armor-v05.cjs');
const {open,closed}=require('./armor-helm-v06.cjs');
const gif=require('./gif-v03.cjs');

function detail(oldFront,front,oldProfile,profile,oldRear,rear){
  const board=paper(110,73);
  board.B('#f4ecde',0,0,110,73);
  board.B('#cdbdab',0,36,110,1);
  [oldFront,oldProfile,oldRear,front,profile,rear].forEach((v,i)=>{
    board.s.paste(v,i%3*37,i<3?0:37,1,46,6,36,36);
  });
  return cut(board.s,[0,0,110,73],9);
}
function variants({out,walk,stops,idle,durations,closed,lineup,gifDurations,frame,place,headWidth=36}){
  const down=Object.fromEntries(Object.entries(closed).map(([k,v])=>[k,surface.fromPng(v)]));
  if(!frame(down.idle,0).data.equals(frame(down.stops,0).data))
    throw Error('Closed visor is not registered with its stop');
  const save=(name,v)=>fs.writeFileSync(out(name+'.png'),v.png());
  const animate=(name,times,entries,zoom)=>{
    const cells=times.map((_,i)=>lineup(entries(i),i,zoom));
    fs.writeFileSync(out(name+'.gif'),gif(cells,times));
  };
  // Columns: front, right, left, rear. Both rows use the actual planted cels.
  const order=[0,2,1,3];
  const width=(headWidth+1)*4-1;
  const heads=paper(width,77);
  heads.B('#f4ecde',0,0,width,77);
  heads.B('#cdbdab',0,38,width,1);
  const scene=reload('../final/SC_SCENE_SAMPLE_ENV');
  for(const [j,sheet] of [stops,down.stops].entries()){
    order.forEach((d,i)=>{
      const cell=frame(sheet,d);
      heads.s.paste(cell,i*(headWidth+1),j*39,1,64-headWidth/2,5,headWidth,38);
      place(scene,385+70*(4*j+i),491,cell,d||-1,d?3:0);
    });
  }
  save('states',cut(heads.s,[0,0,width,77],8));
  save('states_scene',scene);
  const pair=(a,b,i,d)=>[a,b].map(s=>[frame(s,i,d),d]);
  save('full',lineup([0,2].flatMap(d=>[stops,down.stops].map(s=>[frame(s,d),d||-1])),3,4));
  animate('states_idle',durations,i=>[idle,down.idle].map(s=>[frame(s,i),-1]),5);
  animate('states_walk',gifDurations,i=>[0,2].flatMap(d=>pair(walk,down.walk,i,d)),4);
  animate('closed_walk',gifDurations,i=>[0,1,2,3].map(d=>[frame(down.walk,i,d),d]),3);
}
const v06={
  version:'v06',baseline:v05,plates:open,detail,extra:variants,
  bounds:[
    [[52,9,76,28]],[[48,9,70,28]],[[58,9,80,28]],[[52,9,76,27]]
  ],
  closed:{
    version:'v06-closed',plates:closed,
    bounds:[
      [[52,12,76,39]],[[48,12,72,39]],[[56,12,80,39]],[[52,23,76,27]]
    ]
  }
};
module.exports=v06;
if(require.main===module)exportStudy(v06,v05);
