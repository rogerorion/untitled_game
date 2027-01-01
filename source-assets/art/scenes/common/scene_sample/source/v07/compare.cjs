// V06 and V07 remain independent. All comparison views below are lossless PNGs.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {reload,cut,paper,png}=require('../paper.cjs');
const dir=path.resolve(__dirname,'../../drafts/v07');
const views=[
  ['长椅',1152,[306,263,192,132],6],['院子左侧',1060,[36,100,530,370],2],
  ['同屏',1280],['无人',1280,'env'],['透视校对',1152,'guide']
];
// A single image, nearest-neighbour throughout, for review outside the browser.
function details(){
  const rows=[[310,266,184,128]];
  const W=1520,H=64+rows.reduce((n,row)=>n+4*row[3]+10,0);
  const {B,s}=paper(W,H);B('#151420',0,0,W,H);
  const font={v:[0,0,17,17,17,10,4],0:[14,17,17,17,17,17,14],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8]};
  for(const [version,X,gold] of [['v06',16,'#b3aab2'],['v07',768,'#efc483']]){
    const back=reload(version+'/SC_SCENE_SAMPLE_ENV_'+version);
    let Y=54;
    B('#484052',X,28,317);B('#484052',X+419,28,317);
    version.split('').forEach((c,i)=>font[c].forEach((row,y)=>{
      for(let j=0;j<5;j++)if(row&(16>>j))B(gold,X+340+i*21+j*3,17+y*3,3,3);
    }));
    for(const [x,y,w,h] of rows){
      s.paste(back,X,Y,4,x,y,w,h);Y+=4*h+10;
    }
  }
  png('v07/SC_SCENE_SAMPLE_v07_compare',s);
}
details();
// Show the same joinery centres as the drawing. This overlay is for
// inspection only, and is not part of any layer or scene view.
function construction(){
  const {points:{seat,rails,feet,high}}=require('./bench.cjs').bench();
  const [x,y,w,h]=[306,263,192,132],z=6;
  const {s,B,L}=paper(w*z,h*z);
  s.paste(reload('v07/SC_SCENE_SAMPLE_ENV_v07'),0,0,z,x,y,w,h);
  const marks=[...seat,...rails,...feet,...high].map(([i,j])=>[(i-x)*z+3,(j-y)*z+3]);
  const lines=[[0,3,0],[1,2,0],[0,1,1],[3,2,1],[4,5,1],[7,6,1],
    [8,12,2],[9,5,2],[10,6,2],[11,13,2]];
  const colors=['#ffd181','#8ee7e8','#fff9e0'];
  // Dashed lines mark the rear foot plane and connect the shoulders.
  for(const [a,b,off] of [[8,11,0],[9,10,0],[12,13,6*z]]){
    const [i,j]=marks[a],[k,l]=marks[b];
    for(let X=i+1;X<=k;X++){
      if((X-i)%19>9)continue;
      const y=j+(X-i)*(l-j)/(k-i)+off;
      B('#231e2c',X,y-2,1,4);B('#f3bd7c',X,y-1,1,2);
    }
  }
  for(const edge of [true,false])for(const [a,b,k] of lines){
    L(edge?'#231e2c':colors[k],...marks[a],...marks[b],edge?5:2);
  }
  for(const [i,j] of marks){
    B('#201d2b',i-5,j-5,10,10);B('#fff1c7',i-3,j-3,6,6);
  }
  png('v07/SC_SCENE_SAMPLE_v07_guide',s);
}
construction();
const data=views.map(([label,width,region,n])=>{
  if(region==='guide'){
    const normal=cut(reload('v07/SC_SCENE_SAMPLE_ENV_v07'),[306,263,192,132],6);
    return [width,...[normal,reload('v07/SC_SCENE_SAMPLE_v07_guide')].map(s=>'data:image/png;base64,'+s.png().toString('base64'))];
  }
  return [width,...['v06','v07'].map(v=>{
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
<title>来年无我 · 仓前小院 · 长椅视角对照</title>
<style>
*{box-sizing:border-box}body{background:#12131b;color:#f9ecdc;font:15px "Microsoft YaHei",sans-serif;margin:0}main{max-width:1320px;padding:20px;margin:auto}header,footer,nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header{justify-content:space-between;margin-bottom:14px}h1{font:600 22px/1.5 "Microsoft YaHei",sans-serif;margin:0}small{font-size:13px;color:#baad9f;margin-left:8px}button{color:#cdc5bd;cursor:pointer;font:inherit;font-size:14px;border:1px solid #474451;background:#1e1e29;padding:7px 13px;border-radius:5px}button[aria-pressed=true],button:hover{background:#49312b;border-color:#c3925c;color:#ffdc9e}figure{touch-action:none;position:relative;margin:auto;cursor:ew-resize;user-select:none;max-width:100%}img{width:100%;display:block;pointer-events:none;image-rendering:pixelated}#second{position:absolute;inset:0;clip-path:inset(0 0 0 var(--pos))}i{position:absolute;left:var(--pos);top:0;bottom:0;width:1px;background:#ffdd99;box-shadow:0 0 4px #181522}footer{margin:14px 0;flex-wrap:nowrap}input{flex:1;min-width:40px;accent-color:#e9b26d}p{margin:8px 0;color:#b3adac;text-align:center;font-size:13px}
</style><main><header><h1>仓前小院 <small>来年无我　/　长椅　/　离线候选</small></h1><nav>
${views.map(([label])=>'<button>'+label+'</button>').join('')}
</nav></header><figure style="--pos:0%"><img id="first" alt="v06"><img id="second" alt="v07"><i></i></figure>
<footer><button id="old">v06</button><input aria-label="对照分界" type="range" min="0" max="100" step=".1" value="0"><button id="newer">v07</button></footer>
<p>拖动分界线对照两版，点击版本号即可单看。按住空格可暂看 v06，松开返回。</p></main>
<script>
const data=${JSON.stringify(data)},q=s=>document.querySelector(s),f=q('figure'),r=q('input'),buttons=Array.from(document.querySelectorAll('nav button'));
const help=q('p'),message=help.textContent;
function choose(n){
const guide=n===data.length-1;
q('#old').textContent=q('#first').alt=guide?'原图':'v06';
q('#newer').textContent=q('#second').alt=guide?'透视线':'v07';
help.textContent=guide?'拖动分界线对照 v07 长椅和结构线。金色为长边，浅蓝为进深与扶手，白色为立柱和椅腿。':message;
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
