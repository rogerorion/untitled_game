'use strict';
// Published model sheets for the art guide. Labels and contact shadows stay
// out of the transparent masters. Rebuild after the character atlas.
const fs=require('node:fs'),path=require('node:path');
const tools=require('node:module').createRequire(path.resolve(__dirname,'../../../../../../tools/package.json'));
const {createCanvas}=tools('@napi-rs/canvas');
const surface=tools('./characters/raster.cjs');
const {cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {lineup}=require('./walk-v01.cjs').composition(64,105);
const encode=require('./gif-v03.cjs');
const {durations}=require('../final/CHR_XIX_IDLE.json');
const {gifDurations}=require('../final/CHR_XIX_WALK.json');
const read=f=>surface.fromPng(fs.readFileSync(path.join(__dirname,f)));
const atlas=id=>read('../../../../../../requirements/08_characters/sprites/'+id+'.png');
const pair=name=>['','_CLOSED'].map(suffix=>read('../final/CHR_XIX_'+name+suffix+'.png'));
const at=(s,i=0,row=0)=>cut(s,[128*i,128*row,128,128]);
const save=(name,bytes)=>fs.writeFileSync(path.join(__dirname,'../final/CHR_XIX_'+name),bytes);
const idle=pair('IDLE'),walk=pair('WALK'),stops=pair('STOPS');
const dirs=['正面','向左','向右','背面'];
const paper='#f4ecde',ink='#292936',wine='#712e3a',rule='#c89c60';
function board(w,h){
  const c=createCanvas(w,h).getContext('2d');
  const bar=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(x,y,a,b)};
  function label(s,x,y,size,col,bold=false){
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;
    c.font=(bold?'bold ':'')+size+'px "Microsoft YaHei", "SimHei", sans-serif';
    c.fillText(s,x,y);
  }
  function base(){
    const raw=Buffer.from(c.getImageData(0,0,w,h).data.buffer),out=surface(w,h);
    for(let i=0;i<h;i++)raw.copy(out.data,i*out.stride+1,i*w*4,(i+1)*w*4);
    return out;
  }
  bar(0,0,w,h,paper);
  return {bar,label,base};
}
function strip(file,headers,notes,samples){
  const {bar,label,base}=board(1248,576);
  bar(0,0,1248,64,ink);bar(0,62,1248,2,rule);
  headers.forEach((t,k)=>{
    const x=k*312+156;
    if(k)bar(x-156,18,1,26,'#757079');
    label(t,x,29,25,paper,true);
    label(notes[k],x,546,21,wine);
  });
  const out=base();
  out.paste(lineup(samples.map(s=>[at(s),-1]),0,4),0,64);
  save(file+'.png',out.png());
}
strip('EVOLUTION',['原站姿','静立定稿  v14','护甲  v11  ·  开盔','护甲  v11  ·  合盔'],
  ['手搭剑柄','收回脚步，左手扶鞘','双肩起棱，面甲上掀','中脊分开两道眼缝'],
  [read('../history/pre-v14/xix.png'),read('../history/pre-armor-v11/CHR_XIX_IDLE.png'),...idle]);
strip('CHAPTERS',['初入伍','第七次守夜','荒村受伤','离开渡口'],
  ['下颌干净，右手贴新腰带','松肩站定，左手轻扶剑鞘','左肩甲错位，靴尖沾泥','右手缠布，背负右肩片'],
  ['recruit','xix','wounded','towpath'].map(atlas));

function twoRows(title,labels,cellWidth,cellHeight){
  const width=112+cellWidth*4,height=56+2*cellHeight+2;
  const {bar,label,base}=board(width,height);
  bar(0,0,width,56,ink);bar(0,0,112,56,wine);bar(0,54,width,2,rule);
  label(title,56,26,23,paper,true);
  bar(0,56,112,2*cellHeight+2,'#363644');
  bar(0,56+cellHeight,width,2,'#c5b39e');
  labels.forEach((t,k)=>label(t,112+(k+.5)*cellWidth,26,22,paper,true));
  ['开盔','合盔'].forEach((t,r)=>label(t,56,56+r*2+(r+.5)*cellHeight,23,paper,true));
  return base();
}
const helms=twoRows('面甲',dirs,252,246);
stops.forEach((s,r)=>dirs.forEach((_,d)=>{
  helms.paste(s,112+d*252,56+248*r,6,128*d+43,4,42,41);
}));
save('HELMETS.png',helms.png());
const header=twoRows('行走',dirs,234,342);
const cycles=gifDurations.map((_,i)=>{
  const out=surface(header.width,header.height);
  header.data.copy(out.data);
  walk.forEach((s,r)=>out.paste(lineup(dirs.map((_,d)=>[at(s,i,d),d]),i,3),112,56+r*344));
  return out;
});
save('GAIT.gif',encode(cycles,gifDurations,walk));
save('BREATH.gif',encode(durations.map((_,i)=>lineup(idle.map(s=>[at(s,i),-1]),i,4)),durations,idle));
