'use strict';
// Same skeleton, timings, foot contacts and stops as v01. The only new
// drawings are the cape, its lining, and the edges where cloth meets armour.
const first=require('./walk-front-v01.cjs');
const profile=require('./walk-side-v01.cjs');
const rear=require('./walk-back-v01.cjs');
const cloth=require('./walk-cloth-v04.cjs');
const finish=require('./walk-seams.cjs');
const {paper,cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');

function front(i,ease=false,armor) {
  const cell=first.front(i,ease,cloth,armor);
  finish(cell,0,i,(x,y)=>y>=67&&(x<52||x>78));
  return cell;
}
function side(i,dir,standing=false,mantle=cloth,armor) {
  const cell=profile.side(i,dir,standing,mantle,armor);
  finish(cell,dir===1?2:1,i,(x,y)=>y>=68&&dir*(x-64)<-4);
  return cell;
}
function back(i,standing=false,armor) {
  const cell=rear.back(i,standing,cloth,armor);
  finish(cell,3,i,x=>Math.abs(x-64)>=12);
  return cell;
}

function compareFrame(before,after,i,lineup,{rows=[3,1],versions=['v01','v04']}={}){
  const w=78, sheet=paper(w*4,130);
  const type={v:[17,17,17,17,10,10,4],0:[14,17,17,17,17,17,14],
    1:[4,12,4,4,4,4,14],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30]};
  const cells=rows.flatMap(row=>[row,row]).map((row,col)=>{
    const x=col*w, current=col%2;
    sheet.B(current?'#74303a':'#302c35',x,0,w,16);
    Array.from(versions[current]).forEach((c,j)=>type[c].forEach((bits,y)=>{
      for(let k=0;k<5;k++)if(bits&(16>>k))sheet.B('#f5d6a5',x+30+j*7+k,4+y);
    }));
    return [cut(current?after:before,[i*128,row*128,128,128]),row];
  });
  sheet.s.paste(lineup(cells,i,1),0,16);
  sheet.B('#b9a994',2*w,16,1,114);
  return cut(sheet.s,[0,0,w*4,130],3);
}

module.exports={front,side,back,compareFrame};
if(require.main===module)require('./walk-v01.cjs')('v04',module.exports);
