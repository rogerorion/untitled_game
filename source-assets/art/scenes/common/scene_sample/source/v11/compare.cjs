'use strict';
const fs=require('node:fs'),path=require('node:path');
const {reload,cut,paper,png,dir}=require('../paper.cjs');
const dest=path.join(dir,'v11');
const base='SC_SCENE_SAMPLE_';
const file=(v,name='',raw=false)=>v+'/'+(name==='env'?base+'ENV_'+v:
  (name?'checks/'+name:base+v)+(raw?'_raw':''));
const from=(s,b,n)=>b?cut(s,b,n):s;
const rows=[
 ['总览','',null,1],['院中','',[494,361,312,176],4],
 ['树荫','shade',[182,246,312,182],4],['货堆','wood',[731,237,312,190],4],
 ['石阶','steps',[478,180,312,214],4],['浅水','rain',[203,394,312,184],4],
 ['门前','door',[480,106,312,232],4],['车旁','cart',[968,229,312,264],4]];
const env=[
 ['全景','',null,1],['树冠','env',[0,0,414,235],3],
 ['卸货','env',[795,211,485,250],2],['石路','env',[447,367,412,220],3],
 ['屋瓦','env',[366,0,637,168],2],['院外','env',[978,0,302,194],4],['无人','env',null,1]];
const data=[rows,env].map((r,g)=>r.map(([label,name,b,n])=>{
  const frames=[g?file('v10',name):file('v11',name,true),file('v11',name)].map(id=>from(reload(id),b,n));
  return [label,frames[0].width,n,...frames.map(s=>'data:image/png;base64,'+s.png().toString('base64'))];
}));
// All review-board crops start on a source pixel, including the shadow.
for(const [name,x,y] of [['',631,491],['wood',806,406],['shade',307,406]])
  for(const raw of [true,false])png('v11/work/board/'+(name||'open')+(raw?'_raw':''),cut(reload(file('v11',name,raw)),[x-48,y-107,128,140],3));
const strips=[[0,0,318,166],[923,302,318,104],[505,387,318,156],[962,0,318,149],[632,0,318,100]];
const out=paper(1320,76+strips.reduce((a,b)=>a+2*b[3]+10,0));
out.B('#191926',0,0,out.s.width,out.s.height);
const font={v:[0,0,17,17,17,10,4],0:[14,17,17,17,17,17,14],1:[4,12,4,4,4,4,14]};
for(const [v,x,c] of [['v10',16,'#b6b0bd'],['v11',668,'#f6ca84']]){
  const s=reload(file(v,'env'));
  out.B('#524651',x,33,261);out.B('#524651',x+375,33,261);
  [...v].forEach((ch,i)=>font[ch].forEach((row,y)=>{
    for(let j=0;j<5;j++)if(row&(16>>j))out.B(c,x+289+i*21+j*3,23+y*3,3,3);
  }));
  let y=64;
  for(const b of strips){out.s.paste(s,x,y,2,...b);y+=b[3]*2+10;}
}
png('v11/'+base+'v11_compare',out.s);

const html=`<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>来年无我 · 雨后斜阳 · v11 同屏审看</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#13141c;color:#f4e8d9;font:15px 'Microsoft YaHei',sans-serif}main{max-width:1320px;padding:16px 20px;margin:auto}
header,nav,footer,section{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header{justify-content:space-between}
h1{font-size:20px;margin:0;font-weight:600}small{font-size:13px;margin-left:10px;font-weight:400;color:#b6a6a1}nav{margin:12px 0}
button{cursor:pointer;font:inherit;color:#d0c4ba;border:1px solid #494451;background:#20202b;padding:6px 13px;border-radius:5px}
button[aria-pressed=true],button:hover{background:#49312b;border-color:#be8e54;color:#ffda97}
figure{position:relative;user-select:none;touch-action:none;cursor:ew-resize;margin:auto;max-width:100%;overflow:hidden}
img{display:block;width:100%;image-rendering:pixelated;pointer-events:none}#b{position:absolute;inset:0;clip-path:inset(0 0 0 var(--pos))}
i{position:absolute;left:var(--pos);top:0;bottom:0;width:1px;background:#ffda8c;box-shadow:0 0 5px #211721}
footer{margin:12px 0;flex-wrap:nowrap}input{min-width:40px;flex:1;accent-color:#f0c07a}
p{margin:8px 0;color:#bcb2aa;text-align:center;font-size:13px}#scale{margin-left:auto}
@media(max-width:650px){main{padding:12px}button{font-size:13px;padding:5px 9px}}
</style><main><header><h1>雨后斜阳<small>仓前小院　/　候选 v11</small></h1>
<section><button>人物受光</button><button>场景调整</button></section></header>
<nav></nav><figure style="--pos:0%"><img id="a" alt=""><img id="b" alt=""><i hidden></i></figure>
<footer><button id="left"></button><input aria-label="对照分界" type="range" min="0" max="100" value="0" step=".1"><button id="right"></button></footer>
<p id="note"></p><p>拖动画面或滑杆对照，点击两端按钮可单看。按住空格暂看左图，松开恢复。</p></main>
<script>
const groups=${JSON.stringify(data)};
const q=s=>document.querySelector(s),f=q('figure'),r=q('input'),l=q('#left'),b=q('#right'),modes=[...document.querySelectorAll('section button')];
let g=0,saved=null;
function move(v){r.value=v;f.style.setProperty('--pos',r.value+'%');q('i').hidden=+r.value===0||+r.value===100;
 l.setAttribute('aria-pressed',+r.value===100);b.setAttribute('aria-pressed',+r.value===0);}
function select(i){
 const [label,w,n,first,second]=groups[g][i];
 q('#a').src=first;q('#b').src=second;f.style.width=w+'px';
 q('#a').alt=label+l.textContent;q('#b').alt=label+b.textContent;
 [...q('nav').children].forEach((a,j)=>a.setAttribute('aria-pressed',i===j));
 q('#note').textContent=label+'　/　'+(n===1?'1280 × 720 原图':n+' 倍最近邻局部')+'　·　'+(g?'对照 v10 和 v11 的相同取景':'两侧共用 v11 环境和同一份投影，只切换人物受光层');
 saved=null;move(0);
}
function setGroup(k){g=k;modes.forEach((a,j)=>a.setAttribute('aria-pressed',g===j));
 l.textContent=k?'v10':'十九原色';b.textContent=k?'v11':'环境受光';
 const nav=q('nav');nav.replaceChildren();groups[k].forEach(([t],i)=>{const a=document.createElement('button');a.textContent=t;a.onclick=()=>select(i);nav.append(a)});select(0);}
function drag(e){const box=f.getBoundingClientRect();move(100*(e.clientX-box.left)/box.width);}
f.onpointerdown=e=>{f.setPointerCapture(e.pointerId);drag(e)};f.onpointermove=e=>{if(f.hasPointerCapture(e.pointerId))drag(e)};
l.onclick=()=>move(100);b.onclick=()=>move(0);r.oninput=()=>move(r.value);
modes.forEach((a,i)=>a.onclick=()=>setGroup(i));
function release(){if(saved!==null){move(saved);saved=null;}}
window.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();if(saved===null){saved=r.value;move(100)}}};
window.onkeyup=e=>{if(e.code==='Space'){e.preventDefault();release()}};window.onblur=release;setGroup(0);
</script></html>`;
fs.writeFileSync(path.join(dest,'compare.html'),html,'utf8');
