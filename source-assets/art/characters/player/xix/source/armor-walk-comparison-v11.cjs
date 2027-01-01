'use strict';
// Three existing walk sheets. Nothing is redrawn, mirrored or re-timed.
const fs=require('node:fs'),path=require('node:path');
const {createRequire}=require('node:module');
const tools=createRequire(path.resolve(__dirname,'../../../../../../tools/package.json'));
const {createCanvas}=tools('@napi-rs/canvas');
const surface=tools('./characters/raster.cjs');
const {cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {composition}=require('./walk-v01.cjs');
const encode=require('./gif-v03.cjs');
const timing=require('../final/CHR_XIX_WALK.json');
const {anchor,milliseconds,gifDurations,rows,size,columns}=timing;
const {lineup}=composition(...anchor);

const target=name=>path.resolve(__dirname,'../drafts/CHR_XIX_ARMOR_v11_'+name);
const sheets=[
  require('./pre-armor-v11.cjs').file('CHR_XIX_WALK.png'),
  path.resolve(__dirname,'../final/CHR_XIX_WALK.png'),
  path.resolve(__dirname,'../final/CHR_XIX_WALK_CLOSED.png')
].map(file=>fs.readFileSync(file));
const layers=sheets.map(s=>surface.fromPng(s));
if(rows.join()!=='down,left,right,up'||columns!==12||size!==128||
   gifDurations.length!==columns||gifDurations.reduce((sum,t)=>sum+t,0)!==milliseconds||
   layers.some(s=>s.width!==size*columns||s.height!==size*rows.length))
  throw Error('请核对三版行走方向、帧数和时序');

const zoom=3,w=78*zoom,h=114*zoom,rail=144,top=66,gap=3;
const width=rail+4*w,height=top+3*h+2*gap;
const yOf=r=>top+r*(h+gap);
function headings(){
  // Type is rendered once, outside the pixel artwork.
  const c=createCanvas(width,height).getContext('2d');
  function fill(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function label(text,x,y,font,color){
    c.font=font;c.fillStyle=color;
    c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y);
  }
  const ink='#262735',cream='#f7ecda',gold='#e4bd7d',line='#bba78c';
  fill(ink,0,0,width,height);
  fill('#632d38',0,0,rail,top);
  fill('#333542',rail,0,width-rail,top);
  fill('#c8a272',0,top-gap,width,gap);
  label('十九',rail/2,top/2-2,'bold 32px "Noto Serif SC", SimSun',cream);
  ['正面','向左','向右','背面'].forEach((name,d)=>{
    const x=rail+w*d;
    if(d)fill('#62606a',x,18,1,26);
    label(name,x+w/2,top/2-2,'bold 25px "Microsoft YaHei", sans-serif',cream);
  });
  ['优化前','开盔','合盔'].forEach((name,r)=>{
    const x=rail/2,y=yOf(r)+h/2;
    if(r){
      fill('#524e50',0,yOf(r)-gap,rail,gap);
      fill(line,rail,yOf(r)-gap,width-rail,gap);
    }
    label(name,x,y-16,'bold 27px "Microsoft YaHei", sans-serif',cream);
    label(r?'v11':'v05',x,y+24,'bold 22px "Segoe UI", sans-serif',gold);
    for(const dx of [-46,27])fill('#897359',x+dx,y+23,19,2);
  });
  // The GIF encoder reserves the sprite palette before resolving text shades.
  const out=surface(width,height);
  const pixels=Buffer.from(c.getImageData(0,0,width,height).data.buffer);
  for(let y=0;y<height;y++)pixels.copy(out.data,1+y*out.stride,y*width*4,(y+1)*width*4);
  return out;
}

function render(){
  fs.mkdirSync(path.resolve(__dirname,'../drafts'),{recursive:true});
  const view=require('./armor-walk-view-v11.cjs');
  const html=view(sheets,milliseconds);
  const base=headings();
  const frames=gifDurations.map((_,i)=>{
    const out=surface(width,height);
    base.data.copy(out.data);
    layers.forEach((sheet,r)=>{
      const entries=rows.map((_,d)=>[cut(sheet,[size*i,size*d,size,size]),d]);
      out.paste(lineup(entries,i,zoom),rail,yOf(r));
    });
    return out;
  });
  fs.writeFileSync(target('walk_comparison.gif'),encode(frames,gifDurations,layers));
  fs.writeFileSync(target('walk_comparison.png'),frames[3].png());
  fs.writeFileSync(target('walk_comparison.html'),html);
}

if(require.main===module)render();
