'use strict';
// Pose 03. Compose the v12 stance with a raised, ridged visor. Review only.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'../../../../../..');
const surface = require(path.join(root,'tools/characters/raster.cjs'));
const sample = require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {pools,castMask} = require('../../../../scenes/common/scene_sample/source/v02/light.cjs');
const {cut,paper,reload,blend} = sample;
const {cell:reference,anchor:[ax,ay]} = require('./pre-v14.cjs').original();
const out = suffix => path.join(__dirname,'../drafts/CHR_XIX_IDLE_v13_'+suffix);
const save = (name,canvas) => fs.writeFileSync(out(name+'.png'),canvas.png());
const sheet = id => reload(path.relative(sample.dir,path.join(root,'requirements/08_characters/sprites',id)));
const prior = suffix => path.join(__dirname,'../drafts/CHR_XIX_IDLE_v12_'+suffix);
const previous = reload(path.relative(sample.dir,prior('strip')));
const meta = JSON.parse(fs.readFileSync(prior('timing.json'),'utf8'));
const {size, durations, milliseconds:loop}=meta;
if(size!==128 || meta.anchor.join()!==[ax,ay].join() || previous.height!==size ||
   previous.width!==size*durations.length || durations.reduce((s,n)=>s+n,0)!==loop) {
  throw Error('Check v12 pose registration and timing.');
}

// H01. The low ridge is part of the shell. Two arched edges frame a
// split slit. The perforated cheek of the raised visor tapers to the
// copper pivot, which stays in the original layer alongside the face.
const iron={'#':'#16131c',0:'#20232f',1:'#2e3948',2:'#485a6a',3:'#698798',4:'#9fb9bf',5:'#e8f2e0'};
const rows=[
  '         ###',
  '      ###451###',
  '    ##342431122##',
  '   #3544243112221#',
  '  #344332431222211#',
  '  #433345433332211#',
  '  #321000320001122#',
  ' #30344544333330011#',
  ' #343020242202233101#',
  '#33320202422020222121#',
  '#32334444433333222321#',
  '#233311111111133333221#',
];
const helmet=paper(23,rows.length);
rows.forEach((row,y)=>{
  for(let x=0;x<row.length;x++) if(row[x]!==' ') helmet.B(iron[row[x]],x,y);
});
const pixel=(s,x,y)=>s.data.readUInt32BE(y*s.stride+1+x*4);
const pose=i=>cut(previous,[i*size,0,size,size]);
function render(base) {
  // v12 has 11 rows of steel above the open face. Lock the lower edge
  // to the same brow and hinge throughout both breaths and the blink.
  const brow=(pixel(base,63,13)&255)?24:25;
  if(pixel(base,63,brow-11)!==0x16131cff || pixel(base,63,brow-1)!==0x2e3948ff)
    throw Error('Check v12 helmet registration.');
  const cell=surface(size,size);
  cell.paste(base,0,brow,1,0,brow,size,size-brow);
  cell.paste(helmet.s,53,brow-rows.length);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++){
    if(y>=brow-rows.length && y<brow && x>=53 && x<=75) continue;
    if(pixel(base,x,y)!==pixel(cell,x,y))throw Error('Unexpected change '+[x,y]);
  }
  return cell;
}
const last=pose(0), first=render(last);

function shadow(layer,cell,x,y) {
  for(let v=0;v<ay;v++) for(let u=0;u<128;u++) {
    if(cell.data[v*cell.stride+4*u+4]) {
      layer.B(pools[3],x+u-ax+Math.round((ay-v)*.76),y+Math.round((ay-v)*.34),2,1);
    }
  }
  const close=cell===first||cell===last;
  const rear=close?3:4;
  layer.O(pools[2],x,y-2,close?18:21,5);
  layer.O(pools[0],x-(close?9:11),y-1,close?8:10,2);
  layer.O(pools[0],x+(close?7:10),y-rear,8,2);
  layer.O(sample.shade[4],x-(close?9:12),y-1,close?5:7,1);
  layer.O(sample.shade[4],x+(close?7:9),y-rear,close?5:6,1);
}
function place(bg,cell,x,y) { bg.paste(cell,x-ax,y-ay); }
const yard=()=>reload('v02/SC_SCENE_SAMPLE_ENV_v02');
const courtX=762,courtY=468;
function review(){
  const scene=yard(), plain=reload('v02/checks/plain_env');
  const shadows=paper(), boy=cut(sheet('boy'),[0,0,128,128]);
  const group=[reference,last,first,boy], x0=530;
  group.forEach((s,i)=>shadow(shadows,s,x0+i*75,courtY));
  blend(scene,castMask(shadows.s));
  group.forEach((s,i)=>{
    place(scene,s,x0+i*75,courtY);
    place(plain,s,x0+i*75,courtY);
  });
  save('scene',scene);
  save('detail',cut(scene,[x0-38,courtY-97,300,113],4));
  save('plain',cut(plain,[x0-38,courtY-97,300,113],4));
  const solo=yard(), silhouette=paper();
  shadow(silhouette,first,courtX,courtY);
  blend(solo,castMask(silhouette.s));
  const bg=cut(solo,[courtX-80,courtY-101,160,120]);
  save('court',bg);
  const gray=paper(1200,452);
  gray.B('#efefef',0,0,1200,452);
  group.forEach((s,i)=>gray.s.paste(s,300*i,16,4,30,8,75,106));
  const {data,stride,width,height}=gray.s;
  for(let y=0;y<height;y++) for(let i=y*stride+1;i<y*stride+width*4;i+=4){
    data[i]=data[i+1]=data[i+2]=Math.round(.2126*data[i]+.7152*data[i+1]+.0722*data[i+2]);
  }
  save('gray',gray.s);
  return bg;
}
save('first',first);
const court=review();
function lineup(cells) {
  const width=cells.length*72;
  const board=paper(width,108);
  board.B('#f4ecde',0,0,width,108);
  board.B('#e4d9c8',0,94,width,14);
  cells.forEach((cel,i)=>{
    const x=33+72*i;
    board.O('#d4c7b4',x,95,19,3);
    board.O('#baaa96',x-9,96,7,1);
    board.O('#baaa96',x+7,94,6,1);
    place(board.s,cel,x,97);
  });
  return board.s;
}
const study=lineup([last,first]);
save('proof',cut(study,[0,0,144,108],6));
function closeup(name,x,y,w,h,scale) {
  const pair=paper(w*scale*2,h*scale);
  pair.B('#f4ecde',0,0,pair.s.width,pair.s.height);
  [last,first].forEach((s,i)=>pair.s.paste(s,i*w*scale,0,scale,x,y,w,h));
  save(name,pair.s);
}
closeup('head',45,8,38,36,13);
if(process.argv.includes('--first')) process.exit(0);

const encode=require('./gif-v03.cjs');
const strip=surface(size*durations.length,size), poses=paper(8*168,Math.ceil(durations.length/8)*204);
poses.B('#ded6ca',0,0,poses.s.width,poses.s.height);
const alone=[], together=[], heads=[];
durations.forEach((ms,i)=>{
  const base=pose(i), cel=render(base);
  strip.paste(cel,i*size,0);
  const x=i%8*168, y=Math.floor(i/8)*204;
  if(i%2===0) poses.B('#f4ebdc',x,y,168,204);
  poses.s.paste(cel,x,y,2,24,10,84,102);
  const stage=cut(court,[0,0,160,120]);
  place(stage,cel,80,101);
  alone.push(cut(stage,[0,0,160,120],5));
  const board=lineup([base,cel]);
  together.push(cut(board,[0,0,144,108],6));
  const pair=paper(76,36);
  pair.B('#f4ecde',0,0,76,36);
  pair.s.paste(base,0,0,1,45,8,38,36);
  pair.s.paste(cel,38,0,1,45,8,38,36);
  heads.push(cut(pair.s,[0,0,76,36],13));
});
save('strip',strip);
save('keys',poses.s);
save('solo',alone[0]);
fs.writeFileSync(out('timing.json'),JSON.stringify(meta,null,2)+'\n');
for(const [name,frames] of [['loop',alone],['compare',together],['head',heads]]){
  fs.writeFileSync(out(name+'.gif'),encode(frames,durations));
}
require('./view-v13.cjs');
console.log('Idle loop',loop,'ms,',durations.length,'poses');
