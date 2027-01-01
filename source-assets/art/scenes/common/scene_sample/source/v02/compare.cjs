// Local review sheet. The divider only clips the supplied PNGs.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const base=path.resolve(__dirname,'../../drafts'),dir=path.join(base,'v02');
const img=file=>'data:image/png;base64,'+fs.readFileSync(path.join(base,file+'.png')).toString('base64');
const data=[['SC_SCENE_SAMPLE_v01','v02/SC_SCENE_SAMPLE_v02'],['SC_SCENE_SAMPLE_v01_steps_4x','v02/SC_SCENE_SAMPLE_v02_steps_4x'],['SC_SCENE_SAMPLE_v01_wood_4x','v02/SC_SCENE_SAMPLE_v02_wood_4x'],['SC_SCENE_SAMPLE_ENV_v01','v02/SC_SCENE_SAMPLE_ENV_v02']].map(pair=>pair.map(img));
const html=`<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>来年无我 · 仓前小院 · 样图对照</title>
<style>
*{box-sizing:border-box}body{background:#12131b;color:#f9ecdc;font:15px "Microsoft YaHei",sans-serif;margin:0}main{max-width:1320px;padding:20px;margin:auto}header,footer,nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header{justify-content:space-between;margin-bottom:14px}h1{font:600 22px/1.5 "Microsoft YaHei",sans-serif;margin:0}small{font-size:13px;color:#baad9f;margin-left:8px}button{color:#cdc5bd;cursor:pointer;font:inherit;font-size:14px;border:1px solid #474451;background:#1e1e29;padding:7px 13px;border-radius:5px}button[aria-pressed=true],button:hover{background:#49312b;border-color:#c3925c;color:#ffdc9e}figure{touch-action:none;position:relative;margin:auto;cursor:ew-resize;user-select:none;max-width:100%}img{width:100%;display:block;pointer-events:none;image-rendering:pixelated}#second{position:absolute;inset:0;clip-path:inset(0 0 0 var(--pos))}i{position:absolute;left:var(--pos);top:0;bottom:0;width:1px;background:#ffdd99;box-shadow:0 0 4px #181522}footer{margin:14px 0;flex-wrap:nowrap}input{flex:1;min-width:40px;accent-color:#e9b26d}p{margin:8px 0;color:#b3adac;text-align:center;font-size:13px}
</style><main><header><h1>仓前小院 <small>来年无我　/　候选对照</small></h1><nav>
<button>同屏</button><button>石阶 4×</button><button>木件 4×</button><button>无人环境</button>
</nav></header><figure style="--pos:38%"><img id="first" alt="v01"><img id="second" alt="v02"><i></i></figure>
<footer><button id="old">v01</button><input aria-label="对照分界" type="range" min="0" max="100" step=".1" value="38"><button id="newer">v02</button></footer>
<p>左右拖动分界线，或点版本号看整张图。两版均为离线候选稿。</p></main>
<script>
const data=${JSON.stringify(data)},q=s=>document.querySelector(s),f=q('figure'),r=q('input'),buttons=Array.from(document.querySelectorAll('nav button'));
function choose(n){q('#first').src=data[n][0];q('#second').src=data[n][1];buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));f.style.width=(n===1||n===2?1248:1280)+'px'}
function move(v){r.value=v;f.style.setProperty('--pos',r.value+'%');q('i').hidden=+r.value===0||+r.value===100}
function drag(e){const box=f.getBoundingClientRect();move(100*(e.clientX-box.left)/box.width)}
f.onpointerdown=e=>{f.setPointerCapture(e.pointerId);drag(e)};f.onpointermove=e=>{if(f.hasPointerCapture(e.pointerId))drag(e)};
r.oninput=()=>move(r.value);q('#old').onclick=()=>move(100);q('#newer').onclick=()=>move(0);
buttons.forEach((b,i)=>b.onclick=()=>choose(i));choose(0);
</script></html>`;
fs.writeFileSync(path.join(dir,'compare.html'),html);
