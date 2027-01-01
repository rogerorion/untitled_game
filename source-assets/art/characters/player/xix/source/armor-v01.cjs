'use strict';
// B01 · Local comparison only. Never publish a wardrobe study to the atlas.
const fs=require('node:fs'), path=require('node:path');
const surface=require('../../../../../../tools/characters/raster.cjs');
const {cut,paper,reload}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const gait=require('./walk-v05.cjs');
const gif=require('./gif-v03.cjs');
const preview=require('./armor-view-v01.cjs');
const archive=require('./pre-armor-v11.cjs');
const {durations,anchor}=archive.idle;
const {gifDurations,rows,columns}=archive.walk;
const frame=(s,col,row=0)=>cut(s,[128*col,128*row,128,128]);
const layout={idle:[durations.length,1],walk:[columns,rows.length],stops:[rows.length,1]};
const keys=Object.keys(layout);

// Front, left, right, back. Compare only aligned frames at native resolution.
// The shoulder seam can cover a sliver of collar, but never the emblem.
// The folded edge may expose trouser or shin pixels directly at the joint.
const v01={
  version:'v01',
  plates:require('./armor-plates-v01.cjs'),
  bounds:[
    [[41,34,55,53],[67,34,85,53],[50,70,76,92]],
    [[55,38,73,52],[49,73,73,88]],
    [[56,38,73,52],[49,73,79,88]],
    [[42,36,54,52],[73,36,85,52]]
  ],
  detail(before,after){
    const detail=paper(108,53);
    detail.B('#f4ecde',0,0,108,53);
    detail.B('#ccbdad',0,26,108,1);
    for(const [n,v] of [before,after].entries()){
      detail.s.paste(v,n*54,0,1,36,31,54,26);
      detail.s.paste(v,n*54,27,1,36,69,54,26);
    }
    return cut(detail.s,[0,0,108,53],9);
  }
};
function check(a,b,d,i,{bounds,version}){
  for(let y=0;y<128;y++)for(let x=0;x<128;x++){
    const k=y*a.stride+1+4*x;
    if(a.data.readUInt32BE(k)===b.data.readUInt32BE(k))continue;
    if(!bounds[d].some(([l,t,r,u])=>x>=l&&x<=r&&y>=t&&y<=u))
      throw Error('Check plate placement '+[version,d,i,x,y]);
  }
}
function pose(d,i,stop,armor){
  if(d===0)return gait.front(i,false,armor);
  if(d===3)return gait.back(i,stop,armor);
  return gait.side(i,d===1?-1:1,stop,armor);
}

// Each study draws on the untouched original. Its comparison may be a
// previous study, rebuilt in memory so stale or missing drafts never matter.
function render(source,study,previous){
  const result={};
  for(const key of keys){
    const [count,lines]=layout[key];
    const original=surface.fromPng(source[key]),strip=surface(count*128,lines*128);
    if(original.width!==strip.width||original.height!==strip.height)
      throw Error('Review frame layout for '+key);
    const before=previous?surface.fromPng(previous[key]):original;
    for(let r=0;r<lines;r++)for(let c=0;c<count;c++){
      const stop=key==='stops',d=stop?c:r,i=stop?3:c;
      const base=frame(before,c,r);
      let v;
      if(key==='idle'||(stop&&d===0)){
        v=study.plates.idle(frame(original,c,r),c);
      }else{
        if(!previous&&!pose(d,i,stop,null).data.equals(base.data))
          throw Error('Gait has changed '+[key,d,i]);
        v=pose(d,i,stop,study.plates);
      }
      check(base,v,d,c,study);
      strip.paste(v,c*128,r*128);
    }
    result[key]=strip.png();
  }
  return result;
}

function renderSheets(study,baseline=study.baseline){
  const reference=frame(surface.fromPng(fs.readFileSync(archive.file('xix.png'))),0);
  const source={};
  for(const key of keys){
    source[key]=fs.readFileSync(archive.file('CHR_XIX_'+key.toUpperCase()+'.png'));
  }
  // Rebuild each generation so its coverage check always compares adjacent
  // revisions on the same timing, including when drafts/ is empty.
  function renderBaseline(stamp){
    if(!stamp)return {};
    const prev=renderBaseline(stamp.baseline);
    return {
      open:render(source,stamp,prev.open),
      closed:stamp.closed && render(source,stamp.closed,prev.closed || prev.open)
    };
  }
  const {open:previous,closed:previousClosed}=renderBaseline(baseline);
  const candidate=render(source,study,previous);
  const closed=study.closed && render(source,study.closed,previousClosed || previous);
  if(!reference.data.equals(frame(surface.fromPng(source.idle),0).data))
    throw Error('Check the archived idle and atlas registrations');
  for(const strips of [candidate,closed]){
    if(strips&&!frame(surface.fromPng(strips.idle),0).data.equals(frame(surface.fromPng(strips.stops),0).data))
      throw Error('Check the idle and stop registrations');
  }
  return {source,reference,previous,previousClosed,candidate,closed};
}

function exportStudy(study,baseline){
  const {source,reference,previous,previousClosed,candidate,closed}=renderSheets(study,baseline);
  const {place,lineup}=require('./walk-v01.cjs').composition(...anchor);
  const folder=path.join(__dirname,'../drafts');
  const out=name=>path.join(folder,'CHR_XIX_ARMOR_'+study.version+'_'+name);
  const save=(name,v)=>fs.writeFileSync(out(name+'.png'),v.png());
  // A refinement of the closed visor compares the two lowered poses.
  // The base sheets are still the open ones for the state selector.
  const reviseClosed=!!(closed && previousClosed && !study.compareOpen);
  const compareOld=reviseClosed ? previousClosed : previous;
  const decode=strips=>Object.fromEntries(keys.map(k=>[k,surface.fromPng(strips[k])]));
  const open=decode(candidate);
  const {idle,walk,stops}=reviseClosed ? decode(closed) : open;
  const old=surface.fromPng((compareOld||source).idle),before=frame(old,0);
  const first=frame(idle,0),openFirst=frame(open.idle,0);

  fs.mkdirSync(folder,{recursive:true});
  for(const key of keys)fs.writeFileSync(out(key+'.png'),candidate[key]);
  save('first',openFirst);
  if(closed){
    if(previousClosed)save('closed_first',reviseClosed?first:frame(surface.fromPng(closed.idle),0));
    for(const key of keys)fs.writeFileSync(out('closed_'+key+'.png'),closed[key]);
  }
  fs.writeFileSync(out('preview.html'),preview(source,candidate,durations,previous,study.version,closed,previousClosed));

  // Same centre, frame and timing in both panels, using the delivered PNGs.
  const direction=study.rearOnly?3:2;
  const step=study.rearOnly?3:previous?7:9;
  const motionFocus=study.rearOnly||study.profileOnly||study.sideFocus;
  if(!study.profileOnly&&!study.rearOnly){
    const pairs=durations.map((_,i)=>lineup([[frame(old,i),-1],[frame(idle,i),-1]],i,5));
    if(!motionFocus)save('compare',pairs[0]);
    fs.writeFileSync(out('idle.gif'),gif(pairs,durations));
  }
  const motion=gifDurations.map((_,i)=>lineup(rows.map((_,d)=>[frame(open.walk,i,d),d]),i,3));
  fs.writeFileSync(out('walk.gif'),gif(motion,gifDurations));
  if(previous){
    const prior=surface.fromPng(compareOld.walk);
    const pair=i=>[prior,walk].map(sheet=>[frame(sheet,i,direction),direction]);
    const views=study.detailViews || (reviseClosed ? [[2,3],[1,3]] : [[2,7],[3,0]]);
    const details=views.flatMap(([d,i,state])=>{
      const sheets=state==='closed'?[previousClosed,closed].map(s=>surface.fromPng(s.walk)):[prior,walk];
      return sheets.map(sheet=>frame(sheet,i,d));
    });
    save('detail',study.detail(before,first,...details));
    const comparison=gifDurations.map((_,i)=>lineup(pair(i),i,5));
    if(motionFocus)save('compare',comparison[step]);
    fs.writeFileSync(out(study.rearOnly?'rear.gif':'side.gif'),gif(comparison,gifDurations));
    if(study.extra)study.extra({out,prior,lineup,gifDurations,frame,closed,durations,place,
      ...open,headWidth:reviseClosed?40:36});
  }else{
    save('detail',study.detail(before,first));
  }

  // Camera at 1:1 with the approved courtyard. Check near the stairs and on
  // the darker paving. The shadow is never part of the transparent artwork.
  const scene=reload('../final/SC_SCENE_SAMPLE_ENV');
  const boy=surface.fromPng(fs.readFileSync(path.join(__dirname,
    '../../../../../../requirements/08_characters/sprites/boy.png')));
  const other=study.rearOnly?2:3;
  const group=motionFocus?
    [frame(surface.fromPng(compareOld.walk),step,direction),frame(walk,step,direction),frame(walk,3,1),first,frame(walk,6,other),frame(boy,0)]:
    [before,first,frame(walk,3,1),frame(walk,step,2),frame(walk,6,3),frame(boy,0)];
  const directions=motionFocus?[direction,direction,1,-1,other,-1]:[-1,-1,1,2,3,-1];
  const poses=motionFocus?[step,step,3,0,6,0]:[0,0,3,step,6,0];
  if(previous)place(scene,403,491,reference,-1,0);
  const gray=paper(432,112);
  gray.B('#ececec',0,0,432,112);
  group.forEach((v,j)=>{
    place(scene,479+76*j,491,v,directions[j],poses[j]);
    gray.s.paste(v,72*j,0,1,28,6,72,112);
  });
  place(scene,340,414,frame(stops,0),-1,0);
  save('scene',scene);
  const {data,stride,height}=gray.s;
  for(let y=0;y<height;y++)for(let k=1+y*stride;k<(y+1)*stride;k+=4){
    data[k]=data[k+1]=data[k+2]=Math.round(.2126*data[k]+.7152*data[k+1]+.0722*data[k+2]);
  }
  save('gray',cut(gray.s,[0,0,432,112],3));
  const grid=paper(72*12,112*4);
  for(let d=0;d<4;d++)for(let i=0;i<12;i++){
    grid.B((d+i)%2?'#efe5d3':'#f8efe2',i*72,d*112,72,112);
    grid.s.paste(frame(walk,i,d),i*72,d*112,1,28,6,72,112);
  }
  save('keys',cut(grid.s,[0,0,864,448],2));
  console.log('B01 · '+keys.map(k=>k+' '+candidate[k].length+' bytes').join(', '));
}

module.exports={exportStudy,renderSheets,v01};
if(require.main===module)exportStudy(v01);
