'use strict';
// CHR_XIX_ARMOR v11 · H01 rear. Both visor positions have the same join.
const {ice,paper,cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {exportStudy,renderSheets}=require('./armor-v01.cjs');
const v08=require('./armor-v08.cjs');
const v10=require('./armor-v10.cjs');

// Relative to the head, x=-3..3. Keep the lit edge, middle and shadow
// of the upright rib above the transverse band. Fade into the V at the nape.
const join=[
  ' 24312 ',
  ' 24312 ',
  ' 14311 ',
  '4253133',
  '2143122',
  '1143011',
  ' 24312 ',
  ' 24312 ',
  ' 23211 ',
  ' 13211 ',
  '  332  '
];
function joined(plates){
  return {...plates,rearHelm(B){
    plates.rearHelm(B);
    join.forEach((row,y)=>{
      for(let x=0;x<row.length;x++)if(row[x]!==' ')B(ice[row[x]],x-3,21+y);
    });
  }};
}

// Columns: old, new. Rows: raised, lowered. Same footfall in all four.
function detail(_idle,_newIdle,...heads){
  const b=paper(73,75);
  b.B('#f4ecde',0,0,73,75);
  b.B('#cdbdab',0,37,73,1);
  b.B('#dacdbc',36,0,1,75);
  heads.forEach((cell,i)=>b.s.paste(cell,i%2*37,i<2?0:38,1,47,5,36,37));
  return cut(b.s,[0,0,73,75],11);
}
const bounds=[[],[],[],[[60,20,68,32]]];
const v11={
  version:'v11',baseline:v10,rows:v10.rows,plates:joined(v10.plates),bounds,
  closed:{...v10.closed,version:'v11-closed',plates:joined(v10.closed.plates),bounds},
  compareOpen:true,rearOnly:true,detailViews:[[3,3],[3,3,'closed']],detail,
  extra:input=>v08.extra({...input,headWidth:40})
};
// Only this approved revision can publish. A normal invocation remains a
// preview, and publishing never reads or writes the preview directory.
function publish(){
  const fs=require('node:fs'),path=require('node:path');
  const {deepStrictEqual}=require('node:assert');
  const archive=require('./pre-armor-v11.cjs');
  deepStrictEqual(require('../final/CHR_XIX_IDLE.json'),archive.idle);
  deepStrictEqual(require('../final/CHR_XIX_WALK.json'),archive.walk);
  const {candidate,closed}=renderSheets(v11);
  for(const [suffix,strips] of [['',candidate],['_CLOSED',closed]]){
    for(const [action,png] of Object.entries(strips)){
      const name='CHR_XIX_'+action.toUpperCase()+suffix+'.png';
      fs.writeFileSync(path.join(__dirname,'../final',name),png);
      console.log(name,png.length,'bytes');
    }
  }
}
module.exports=v11;
if(require.main===module){
  if(process.argv.includes('--publish'))publish();
  else exportStudy(v11,v10);
}
