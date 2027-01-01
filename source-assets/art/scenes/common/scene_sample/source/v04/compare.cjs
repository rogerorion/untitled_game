// V03 and V04 remain independent. All comparison views below are lossless PNGs.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {reload,cut,paper,png}=require('../paper.cjs');
const dir=path.resolve(__dirname,'../../drafts/v04');
const views=[
  ['同屏',1280],['长椅',1000,[283,227,250,190],4],['木板车',1120,[976,215,280,198],4],
  ['石砖',1236,[572,457,412,226],3],['墙面',1200,[856,145,400,137],3],
  ['石阶',1248,'steps'],['木件',1248,'wood'],['无人',1280,'env']
];
// A single image, nearest-neighbour throughout, for review outside the browser.
function details(){
  const rows=[[279,269,240,116],[982,234,240,157],[957,157,240,87],[622,571,240,110]];
  const W=1488,H=64+rows.reduce((n,row)=>n+3*row[3]+10,0);
  const {B,s}=paper(W,H);B('#151420',0,0,W,H);
  const font={v:[0,0,17,17,17,10,4],0:[14,17,17,17,17,17,14],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2]};
  for(const [version,X,gold] of [['v03',16,'#b3aab2'],['v04',752,'#efc483']]){
    const back=reload(version+'/SC_SCENE_SAMPLE_ENV_'+version);
    let Y=54;
    B('#484052',X,28,309);B('#484052',X+411,28,309);
    version.split('').forEach((c,i)=>font[c].forEach((row,y)=>{
      for(let j=0;j<5;j++)if(row&(16>>j))B(gold,X+332+i*21+j*3,17+y*3,3,3);
    }));
    for(const [x,y,w,h] of rows){
      s.paste(back,X,Y,3,x,y,w,h);Y+=3*h+10;
    }
  }
  png('v04/SC_SCENE_SAMPLE_v04_compare',s);
}
details();
const data=views.map(([label,width,region,n])=>{
  return [width,...['v03','v04'].map(v=>{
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
<title>来年无我 · 仓前小院 · 样图对照</title>
<style>
*{box-sizing:border-box}body{background:#12131b;color:#f9ecdc;font:15px "Microsoft YaHei",sans-serif;margin:0}main{max-width:1320px;padding:20px;margin:auto}header,footer,nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header{justify-content:space-between;margin-bottom:14px}h1{font:600 22px/1.5 "Microsoft YaHei",sans-serif;margin:0}small{font-size:13px;color:#baad9f;margin-left:8px}button{color:#cdc5bd;cursor:pointer;font:inherit;font-size:14px;border:1px solid #474451;background:#1e1e29;padding:7px 13px;border-radius:5px}button[aria-pressed=true],button:hover{background:#49312b;border-color:#c3925c;color:#ffdc9e}figure{touch-action:none;position:relative;margin:auto;cursor:ew-resize;user-select:none;max-width:100%}img{width:100%;display:block;pointer-events:none;image-rendering:pixelated}#second{position:absolute;inset:0;clip-path:inset(0 0 0 var(--pos))}i{position:absolute;left:var(--pos);top:0;bottom:0;width:1px;background:#ffdd99;box-shadow:0 0 4px #181522}footer{margin:14px 0;flex-wrap:nowrap}input{flex:1;min-width:40px;accent-color:#e9b26d}p{margin:8px 0;color:#b3adac;text-align:center;font-size:13px}
</style><main><header><h1>仓前小院 <small>来年无我　/　雨后斜阳　/　离线候选</small></h1><nav>
${views.map(([label])=>'<button>'+label+'</button>').join('')}
</nav></header><figure style="--pos:0%"><img id="first" alt="v03"><img id="second" alt="v04"><i></i></figure>
<footer><button id="old">v03</button><input aria-label="对照分界" type="range" min="0" max="100" step=".1" value="0"><button id="newer">v04</button></footer>
<p>拖动分界线对照两版，点击版本号即可单看。按住空格可暂看 v03，松开返回。</p></main>
<script>
const data=${JSON.stringify(data)},q=s=>document.querySelector(s),f=q('figure'),r=q('input'),buttons=Array.from(document.querySelectorAll('nav button'));
function choose(n){q('#first').src=data[n][1];q('#second').src=data[n][2];buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));f.style.width=data[n][0]+'px'}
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
