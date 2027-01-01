// V07 and V08 remain independent. All comparison views below are lossless PNGs.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {reload,cut,paper,png}=require('../paper.cjs');
const dir=path.resolve(__dirname,'../../drafts/v08');
const views=[
  ['同屏',1280], ['货堆',1104,[765,222,276,208],4],
  ['雨后石路',1160,[207,374,580,306],2],['树下',1140,[20,144,380,304],3],
  ['屋瓦',1160,[432,0,580,166],2],['仓门',1140,[458,102,380,285],3],
  ['院外',1104,[1004,0,276,194],4],['灯座',1110,[898,531,370,189],3],
  ['无人',1280,'env']
];
// A single image, nearest-neighbour throughout, for review outside the browser.
function details(){
  const rows=[[805,242,244,178],[56,211,244,215],[326,439,244,153],[519,132,244,202],[739,0,244,108]];
  const W=1512,H=64+rows.reduce((n,row)=>n+3*row[3]+10,0);
  const {B,s}=paper(W,H);B('#151420',0,0,W,H);
  const font={v:[0,0,17,17,17,10,4],0:[14,17,17,17,17,17,14],8:[14,17,17,14,17,17,14],7:[31,1,2,4,8,8,8]};
  for(const [version,X,gold] of [['v07',16,'#b3aab2'],['v08',768,'#efc483']]){
    const back=reload(version+'/SC_SCENE_SAMPLE_ENV_'+version);
    let Y=54;
    B('#484052',X,28,317);B('#484052',X+419,28,317);
    version.split('').forEach((c,i)=>font[c].forEach((row,y)=>{
      for(let j=0;j<5;j++)if(row&(16>>j))B(gold,X+340+i*21+j*3,17+y*3,3,3);
    }));
    for(const [x,y,w,h] of rows){
      s.paste(back,X,Y,3,x,y,w,h);Y+=3*h+10;
    }
  }
  png('v08/SC_SCENE_SAMPLE_v08_compare',s);
}
details();
const data=views.map(([label,width,region,n])=>{
  return [width,...['v07','v08'].map(v=>{
    const root=v+'/SC_SCENE_SAMPLE_', file=region==='env'?root+'ENV_'+v:root+v+
      (typeof region==='string'?'_'+region+'_4x':'');
    const img=reload(file);
    const shot=Array.isArray(region)?cut(img,region,n):img;
    if(shot.width!==width)throw Error(label);
    return 'data:image/png;base64,'+shot.png().toString('base64');
  })];
});
const html=`<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>来年无我 · 仓前小院 · 雨后斜阳 · v07 与 v08</title>
<style>
*{box-sizing:border-box}body{background:#12131b;color:#f9ecdc;font:15px "Microsoft YaHei",sans-serif;margin:0}main{max-width:1320px;padding:20px;margin:auto}header,footer,nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header{justify-content:space-between;margin-bottom:14px}h1{font:600 22px/1.5 "Microsoft YaHei",sans-serif;margin:0}small{font-size:13px;color:#baad9f;margin-left:8px}button{color:#cdc5bd;cursor:pointer;font:inherit;font-size:14px;border:1px solid #474451;background:#1e1e29;padding:7px 13px;border-radius:5px}button[aria-pressed=true],button:hover{background:#49312b;border-color:#c3925c;color:#ffdc9e}figure{touch-action:none;position:relative;margin:auto;cursor:ew-resize;user-select:none;max-width:100%}img{width:100%;display:block;pointer-events:none;image-rendering:pixelated}#second{position:absolute;inset:0;clip-path:inset(0 0 0 var(--pos))}i{position:absolute;left:var(--pos);top:0;bottom:0;width:1px;background:#ffdd99;box-shadow:0 0 4px #181522}footer{margin:14px 0;flex-wrap:nowrap}input{flex:1;min-width:40px;accent-color:#e9b26d}p{margin:8px 0;color:#b3adac;text-align:center;font-size:13px}
</style><main><header><h1>仓前小院 <small>来年无我　/　雨后斜阳　/　离线候选</small></h1><nav>
${views.map(([label])=>'<button>'+label+'</button>').join('')}
</nav></header><figure style="--pos:0%"><img id="first" alt="v07"><img id="second" alt="v08"><i></i></figure>
<footer><button id="old">v07</button><input aria-label="对照分界" type="range" min="0" max="100" step=".1" value="0"><button id="newer">v08</button></footer>
<p>拖动分界线对照两版，点击版本号即可单看。按住空格可暂看 v07，松开返回。</p></main>
<script>
const data=${JSON.stringify(data)},q=s=>document.querySelector(s),f=q('figure'),r=q('input'),buttons=Array.from(document.querySelectorAll('nav button'));

function choose(n){

q('#first').src=data[n][1];q('#second').src=data[n][2];buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));f.style.width=data[n][0]+'px';move(0)}
function move(v){r.value=v;f.style.setProperty('--pos',r.value+'%');q('#old').setAttribute('aria-pressed',+r.value===100);q('#newer').setAttribute('aria-pressed',+r.value===0);q('i').hidden=+r.value===0||+r.value===100}
function drag(e){const box=f.getBoundingClientRect();move(100*(e.clientX-box.left)/box.width)}
f.onpointerdown=e=>{f.setPointerCapture(e.pointerId);drag(e)};f.onpointermove=e=>{if(f.hasPointerCapture(e.pointerId))drag(e)};
r.oninput=()=>move(r.value);q('#old').onclick=()=>move(100);q('#newer').onclick=()=>move(0);
buttons.forEach((b,i)=>b.onclick=()=>choose(i));choose(0);move(0);
let saved=null;
function release(){if(saved!==null){move(saved);saved=null;}}
window.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();if(saved===null){saved=r.value;move(100);}}};
window.onkeyup=e=>{if(e.code==='Space'){e.preventDefault();release();}};window.onblur=release;
</script></html>`;
fs.writeFileSync(path.join(dir,'compare.html'),html);
