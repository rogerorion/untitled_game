'use strict';
// Assemble the offline review page from the delivered sheets. No copy of the
// current walk or the approved idle is written into the candidate strip.
const fs = require('node:fs');
const path = require('node:path');
const hero = path.resolve(__dirname, '..');
const controller = require('./walk-motion-v02.cjs');
const idle = JSON.parse(fs.readFileSync(path.join(hero, 'final/CHR_XIX_IDLE.json'), 'utf8'));
if (idle.size !== 128 || idle.anchor[0] !== 64 || idle.anchor[1] !== 105 ||
    idle.durations.some(ms => !(ms > 0)) ||
    idle.durations.reduce((sum, ms) => sum + ms, 0) !== idle.milliseconds) {
  throw Error('请核对十九静立的时序与脚点');
}
function sheet(name, file, cols, rows, w=128, h=128) {
  const png = Buffer.isBuffer(file) ? file : fs.readFileSync(file);
  if (png.readUInt32BE(16) !== cols * w || png.readUInt32BE(20) !== rows * h) {
    throw Error('帧表尺寸已变更 ' + file);
  }
  return '<img alt="" id="' + name + '" src="data:image/png;base64,' + png.toString('base64') + '">';
}

function player(idleTimes, directions, createActor, track) {
  const get = id => document.getElementById(id);
  const stage = get('stage'), modes = get('modes'), zoom = get('zoom');
  const scrub = get('scrub'), play = get('play');
  const views = Array.from(stage.querySelectorAll('figure'));
  const stepMs = 990 / 12;
  let duration = 0;
  const ends = idleTimes.map(ms => duration += ms);
  const mod = (n, length) => (n % length + length) % length;
  const rows = directions.map((label, i) => ({ label, image:get('walk'), row:i }));
  const original = i => ({image:get('previous'), row:i});
  const second = get('second');
  const idle = { label:'定稿静立 · v14', image:get('idle'), row:0 };

  // Use the widest silhouette across ALL directions and both versions. Only
  // omit transparent margins so the foot anchor stays on the same grid.
  function outerWidth() {
    const check = document.createElement('canvas');
    check.width = 128;
    check.height = 128;
    const ctx = check.getContext('2d');
    for (const { image, row } of [...rows, ...rows.map((_, i) => original(i)), idle]) {
      for (let x = 0; x < image.naturalWidth; x += 128) {
        ctx.drawImage(image, x, row * 128, 128, 128, 0, 0, 128, 128);
      }
    }
    const { data } = ctx.getImageData(0, 0, 128, 128);
    let margin = 64;
    for (let p = 3; p < data.length; p += 4) {
      if (!data[p]) continue;
      const x = (p >>> 2) % 128;
      margin = Math.min(margin, x, 127 - x);
    }
    return 128 - 2 * Math.max(0, margin - 2);
  }
  const span = outerWidth();
  let visible = [], time = 0, previous = 0, frame = -1, breath = -1, playing = false, loop;
  const panes = views.map(v => v.querySelector('.pane'));
  const contexts = views.map(v => {
    const canvas = v.querySelector('canvas');
    canvas.width = span;
    return canvas.getContext('2d');
  });
  function paint(force = false) {
    const current = Math.floor(mod(time, 990) / stepMs);
    const still = ends.findIndex(end => mod(time, duration) < end);
    if (!force && current === frame && still === breath) return;
    visible.forEach(({image, row}, i) => {
      const ctx = contexts[i];
      ctx.clearRect(0, 0, span, 114);
      const x = image === idle.image ? still : current;
      ctx.drawImage(image, x * 128, row * 128, 128, 128, span / 2 - 64, -4, 128, 128);
    });
    frame = current;
    breath = still;
    scrub.value = frame;
    scrub.setAttribute('aria-valuetext', '第 ' + (frame + 1) + ' 帧');
    get('frame').textContent = String(frame + 1).padStart(2, '0');
  }
  function animate(now) {
    time += Math.max(0, now - previous) * Number(get('rate').value);
    previous = now;
    paint();
    loop = requestAnimationFrame(animate);
  }
  function run(value) {
    playing = value;
    cancelAnimationFrame(loop);
    play.setAttribute('aria-label', playing ? '暂停' : '播放');
    get('toggle').textContent = playing ? '暂停' : '播放';
    get('mark').setAttribute('d', playing ? 'M3 2h4v12H3zM10 2h4v12h-4z' : 'M3 1l12 7-12 7z');
    if (playing && !document.hidden) {
      previous = performance.now();
      loop = requestAnimationFrame(animate);
    }
  }
  function seek(n) {
    run(false);
    // Allow -1 and 12 here so stepping over the loop boundary also advances
    // the independent seven-second idle clock in the right direction.
    time = Math.floor(time / 990) * 990 + n * stepMs;
    paint();
  }
  function layout() {
    const main = stage.parentElement;
    const styles = getComputedStyle(main);
    const fixed = [...main.children].filter(el => el !== stage)
      .reduce((sum, el) => sum + el.offsetHeight, 0)
      + parseFloat(styles.rowGap) * (main.children.length - 1)
      + parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);
    const lines = views[2].offsetTop === views[0].offsetTop ? 1 : 2;
    const room = (innerHeight - fixed - 4) / lines - views[0].querySelector('figcaption').offsetHeight;
    const width = Math.min(...panes.slice(0, visible.length).map(pane => pane.clientWidth));
    const fit = Math.max(1, Math.min(4, Math.floor(width / span), Math.floor(room / 114)));
    const scale = Number(zoom.value) || fit;
    get('fit').textContent = '自动 · ' + fit + '×';
    stage.style.setProperty('--w', span * scale + 'px');
    stage.style.setProperty('--h', 114 * scale + 'px');
    for (const pane of panes) pane.scrollLeft = (pane.scrollWidth - pane.clientWidth) / 2;
  }
  // Larger manual zooms can overflow narrow panes. Pan the samples together.
  for (const pane of panes) pane.onscroll = () => {
    if (!pane.clientWidth) return;
    for (const other of panes) {
      if (other !== pane && Math.abs(other.scrollLeft - pane.scrollLeft) > 1) {
        other.scrollLeft = pane.scrollLeft;
      }
    }
  };
  function show(dir) {
    const comparing = dir >= 0;
    const first={...original(dir),label:'行走 · v01'};
    visible = !comparing ? rows : second ?
      [first, {image:second,row:dir,label:'行走 · v02'}, {...rows[dir],label:'行走 · v03'}] :
      [idle,first,{...rows[dir],label:'行走 · v02'}];
    stage.classList.toggle('compare', comparing);
    stage.setAttribute('aria-label', comparing ? directions[dir] + '行走对照' : '四向行走');
    for (const button of modes.querySelectorAll('button[value]')) {
      button.setAttribute('aria-pressed', Number(button.value) === dir);
    }
    views.forEach((view, i) => {
      view.hidden = !visible[i];
      if (view.hidden) return;
      const caption = view.querySelector('figcaption');
      const {label} = visible[i];
      view.querySelector('canvas').setAttribute('aria-label', label);
      if (comparing) caption.textContent = label;
      else {
        const button = document.createElement('button');
        button.textContent = label;
        button.title = '对照' + label + '行走';
        button.onclick = () => show(i);
        caption.replaceChildren(button);
      }
    });
    paint(true);
    layout();
  }
  for (const button of modes.querySelectorAll('button[value]')) button.onclick = () => show(Number(button.value));
  get('prev').onclick = () => seek(frame - 1);
  get('next').onclick = () => seek(frame + 1);
  get('right').onclick = () => seek(0);
  get('left').onclick = () => seek(6);
  get('night').onclick = e => e.currentTarget.setAttribute('aria-pressed', stage.classList.toggle('night'));
  get('gray').onclick = e => e.currentTarget.setAttribute('aria-pressed', stage.classList.toggle('gray'));
  play.onclick = () => run(!playing);
  scrub.onpointerdown = () => run(false);
  scrub.oninput = () => seek(Number(scrub.value));
  zoom.onchange = layout;
  window.addEventListener('resize', layout);
  document.addEventListener('visibilitychange', () => run(playing));
  document.addEventListener('keydown', e => {
    if (get('court').open || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('select')) return;
    if (e.key === 'ArrowLeft') seek(frame - 1);
    else if (e.key === 'ArrowRight') seek(frame + 1);
    else if (e.code === 'Space' && !e.target.closest('button')) run(!playing);
    else if (/^[0-4]$/.test(e.key)) show(Number(e.key) - 1);
    else return;
    e.preventDefault();
  });
  // Try the same frames on paving at their own contact distances. This
  // controller belongs exclusively to the art viewer, with no game input.
  const modal=get('court'), canvas=get('field'), scene=canvas.getContext('2d');
  const held=new Map(), buttons=[...modal.querySelectorAll('[data-dir]')];
  const arrows={ArrowDown:0,ArrowLeft:1,ArrowRight:2,ArrowUp:3,KeyS:0,KeyA:1,KeyD:2,KeyW:3};
  const demo=get('demo'), routeTime=track.reduce((sum,frame)=>sum+frame.ms,0);
  let actor,pose,index,automatic,resume,elapsed,carry,lastTick,raf;
  function renderCourt(){
    const {x,y,row,col}=pose;
    const standing=row===8 && col===0;
    const sprite=standing?get('idle'):row<4?get('walk'):get('extra');
    const u=standing?(automatic?pose.breath:ends.findIndex(end=>elapsed%duration<end)):col;
    const v=standing?0:row<4?row:row-4;
    scene.drawImage(get('ground'),0,0);
    scene.drawImage(get('shadows'),col*144,row*52,144,52,x-44,y-13,144,52);
    scene.drawImage(sprite,128*u,128*v,128,128,x-64,y-105,128,128);
    get('stageName').textContent=({start:'起步',walk:'行走',brake:'收脚',turn:'转身',rest:'静立'})[pose.kind];
  }
  function refreshKeys(){
    const current=Array.from(held.values()).pop();
    for(const b of buttons)b.setAttribute('aria-pressed',Number(b.dataset.dir)===current);
    return current;
  }
  function restart(auto){
    automatic=auto;
    held.clear();refreshKeys();index=0;elapsed=0;carry=0;
    actor=createActor(220,202);
    pose=auto?track[0]:actor.advance();
    demo.setAttribute('aria-pressed',auto);
    demo.textContent=auto?'自由试走':'看演示';
    get('reset').textContent=auto?'重播':'回原位';
    lastTick=performance.now();renderCourt();
  }
  function tick(){
    if(automatic){
      index=(index+1)%track.length;
      pose=track[index];
    }else{
      const prev=pose.kind;
      pose=actor.advance(refreshKeys());
      if(pose.kind==='rest'&&prev!=='rest')elapsed=0;
    }
    renderCourt();
  }
  function key(id,heading){
    if(heading===undefined){
      held.delete(id);refreshKeys();return;
    }
    if(automatic){
      // The manual trial takes over at the visible position.
      const facing=pose.row===8?(pose.col<4?pose.col:heading):pose.row%4;
      actor=createActor(pose.x,pose.y,facing,pose);
      automatic=false;demo.textContent='看演示';demo.setAttribute('aria-pressed',false);
      get('reset').textContent='回原位';elapsed=0;carry=0;
      held.set(id,heading);refreshKeys();tick();return;
    }
    held.set(id,heading);refreshKeys();
    if(pose.kind==='rest'){carry=0;tick();}
  }
  function interval(){return automatic?pose.ms:stepMs;}
  function clock(now){
    const dt=Math.min(150,Math.max(0,now-lastTick))*Number(get('pace').value);
    lastTick=now;elapsed+=dt;carry+=dt;
    if(automatic)carry%=routeTime;
    while(carry>=interval()){carry-=interval();tick();}
    raf=requestAnimationFrame(clock);
  }
  get('try').onclick=()=>{
    resume=playing;run(false);modal.showModal();
    restart(!matchMedia('(prefers-reduced-motion:reduce)').matches);
    raf=requestAnimationFrame(clock);
  };
  modal.onclose=()=>{cancelAnimationFrame(raf);held.clear();run(resume);};
  get('return').onclick=()=>modal.close();
  get('pace').onchange=()=>get('reset').focus();
  get('reset').onclick=()=>restart(automatic);
  demo.onclick=()=>restart(!automatic);
  window.addEventListener('blur',()=>{held.clear();refreshKeys();});
  window.addEventListener('keydown',e=>{
    if(!modal.open||e.metaKey||e.altKey||e.ctrlKey||arrows[e.code]===undefined)return;
    if(e.target===get('pace')&&e.code.startsWith('Arrow'))return;
    e.preventDefault();
    if(!e.repeat)key(e.code,arrows[e.code]);
  });
  window.addEventListener('keyup',e=>{if(modal.open) key(e.code,undefined);});
  buttons.forEach(b=>{
    b.onpointerdown=e=>{
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      key(e.pointerId,Number(b.dataset.dir));
    };
    b.onlostpointercapture=e=>key(e.pointerId,undefined);
    b.onclick=e=>{
      if(e.detail===0){key('press',Number(b.dataset.dir));key('press',undefined);}
    };
  });
  show(second?3:-1);
  run(!matchMedia('(prefers-reduced-motion:reduce)').matches);
}

module.exports=function build(prior,track,version,second){
const draft = name => path.join(hero, 'drafts', 'CHR_XIX_WALK_'+version+'_'+name);
const directions = ['正面', '向左', '向右', '背面'];
const page = `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>十九 · 四向行走 ${version} | 来年无我</title>
<style>
:root{color-scheme:dark;--gold:#efc785;--ivory:#faeedc;--muted:#c9bbad;--line:#49434b;--deep:#181821}
*{box-sizing:border-box}
body{margin:0;background:var(--deep);color:var(--ivory);font:14px/1.5 "Microsoft YaHei","PingFang SC",sans-serif}
main{max-width:1280px;margin:auto;min-height:100svh;padding:20px;display:flex;flex-direction:column;justify-content:center;gap:16px}
header,nav,h1,.tools,footer,.group,.row,button{display:flex;align-items:center}
header,.tools{justify-content:space-between;flex-wrap:wrap;gap:12px}
h1{margin:0;gap:12px;font:600 26px/1.3 "Songti SC",SimSun,serif;letter-spacing:.07em}
h1 small{letter-spacing:.08em;font:normal 13px "Microsoft YaHei",sans-serif;color:var(--gold)}
h1 svg{width:30px;height:36px}
.row,nav{gap:8px}
nav>span{color:var(--muted);margin-left:10px;font-size:13px}
button,select{white-space:nowrap;height:38px;border:1px solid var(--line);border-radius:4px;color:var(--ivory);background:#262630;cursor:pointer;justify-content:center;gap:7px;font:inherit;padding:0 13px;touch-action:manipulation}
button svg{width:16px;height:16px;fill:currentColor}
.group>*{border-radius:0}
.group>*+*{margin-left:-1px}
.group>:first-child{border-radius:4px 0 0 4px}
.group>:last-child{border-radius:0 4px 4px 0}
button[aria-pressed=true],#play{background:var(--gold);border-color:var(--gold);color:#321c23;font-weight:600;position:relative}
button:hover,select:hover{border-color:var(--gold);position:relative;z-index:1}
:focus-visible{outline:2px solid var(--ivory);outline-offset:3px;z-index:2}
#stage{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:#f2ebde;color:#604d44;--rule:#cdbfa7;--h:342px;--w:180px;
  border:1px solid #937653;border-radius:4px;overflow:hidden}
#stage.compare{grid-template-columns:repeat(3,minmax(0,1fr))}
#stage.night{background:#383e50;color:#f6e5ca;--rule:#575d6e}
#stage.gray canvas{filter:grayscale(1)}
figure{min-width:0;margin:0;padding-block:1px 0}
figure+figure{border-left:1px solid var(--rule)}
.pane{overflow-x:auto;scrollbar-width:none}
.pane::-webkit-scrollbar{display:none}
canvas{display:block;margin:auto;width:var(--w);height:var(--h);image-rendering:pixelated}
figcaption{height:40px;display:flex;align-items:center;justify-content:center;border-top:1px solid var(--rule)}
figcaption button{color:inherit;width:100%;height:100%;border:0;background:transparent;letter-spacing:.18em}
figcaption button:hover{background:#aa855327}
figcaption button:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
.compare figure:nth-child(3) figcaption{font-weight:bold;background:#a1834c17}
footer{gap:16px}
#scrub{margin:0;flex:1;min-width:35px;height:36px;cursor:pointer;accent-color:var(--gold)}
#count{font:15px Consolas,monospace;white-space:nowrap;color:var(--muted)}
#frame{color:var(--gold)}
.tools{padding-top:14px;border-top:1px solid var(--line)}
.tools span{color:var(--muted);font-size:13px}
.tools button,.tools select{height:36px;font-size:13px}
#zoom{width:105px}
@media(max-width:760px){
  main{gap:10px;padding:12px}
  header{justify-content:center;gap:8px}
  h1{font-size:21px;gap:8px}
  h1 svg{height:28px;width:24px}
  button,select{font-size:13px;padding-inline:9px;height:36px}
  nav{gap:6px}
  nav>span{margin-left:4px;font-size:12px}
  footer{gap:10px}
  figcaption{height:34px;font-size:13px}
  .tools{padding-top:10px;gap:8px}
}
@media(max-width:560px){
  header{flex-direction:column}
  #stage:not(.compare){grid-template-columns:repeat(2,minmax(0,1fr))}
  #stage:not(.compare) figure:nth-child(3){border-left:0}
  #stage:not(.compare) figure:nth-child(n+3){border-top:1px solid var(--rule)}
  .tools{justify-content:center}
  .tools span{display:none}
  #count{font-size:12px}
  footer{gap:7px}
  .row{gap:4px}
  button,select{padding-inline:7px}
  #zoom{width:90px}
}
@media(max-width:389px){
  main{padding:8px}
  nav{gap:4px}
  nav button{padding-inline:5px}
  .tools button{padding-inline:5px}
  #prev,#next,#play,#rate{padding-inline:5px}
  #play{gap:2px}
}
@media(max-height:500px){
  main{padding-block:6px;gap:6px}
  .tools{padding-top:5px}
  header{flex-direction:row}
  button,select,.tools button,.tools select{height:32px}
}
#court{width:min(896px,calc(100vw - 24px));max-width:calc(100vw - 24px);box-sizing:content-box;padding:0;color:var(--ivory);background:var(--deep);border:1px solid #937653;border-radius:6px}
#court::backdrop{background:#090811de}
#court .rail{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 14px}
#court strong{font-size:18px;letter-spacing:.08em}#stageName{font-weight:400;color:var(--gold)}
#court span{color:var(--muted);font-size:13px}
#court button[data-dir]{font-size:20px;min-width:46px;touch-action:none;user-select:none}
#try{color:var(--gold);border-color:#97764e}
#field{width:min(896px,100%);height:auto}
@media(max-width:960px),(max-height:758px){#court{width:min(448px,calc(100vw - 24px))}#field{width:100%}}
@media(max-width:960px){#court .rail{justify-content:center;padding:8px;gap:5px}#court strong{font-size:15px}}
@media(max-width:950px){header{flex-direction:column}nav{flex-wrap:wrap;justify-content:center}}
</style>
<main>
  <header>
    <h1>
      <svg viewBox="0 0 30 36" aria-hidden="true" shape-rendering="crispEdges">
        <path fill="#a34741" d="M1 1h28v27L15 35 1 28z"/>
        <path fill="#792f37" d="M2 3h25v24l-12 6-13-6z"/>
        <path fill="#efc785" d="M14 4h2v5h-2zM4 14h5v2H4zm17 0h5v2h-5zM14 21h2v5h-2zM7 7h3v3H7zm13 0h3v3h-3zM7 20h3v3H7zm13 0h3v3h-3zM11 11h8v8h-8z"/>
        <path fill="#792f37" d="M13 13h4v4h-4z"/>
      </svg>
      十九 · 行走 <small>试稿 ${version.slice(1)}</small>
    </h1>
    <nav id="modes" aria-label="预览方式">
      <button value="-1" aria-pressed="true" title="按 0 查看全部方向">四向同看</button>
      <span>${second?'三版对照':'与 v01 对照'}</span>
      <div class="group" role="group" aria-label="选择对照方向">
        ${directions.map((d,i) => '<button value="' + i + '" title="按 ' + (i + 1) + ' 对照' + d + '行走">' + d + '</button>').join('')}
      </div>
      <button id="try">小院试走</button>
    </nav>
  </header>
  <section id="stage">
    ${directions.map(() => '<figure><div class="pane"><canvas width="72" height="114"></canvas></div><figcaption></figcaption></figure>').join('\n    ')}
  </section>
  <footer>
    <div class="group">
      <button id="prev" aria-label="上一帧" aria-keyshortcuts="ArrowLeft" title="← 上一帧">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h2v12H1zM5 8l9-6v12z"/></svg>
      </button>
      <button id="play" aria-keyshortcuts="Space" title="空格播放或暂停">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path id="mark"/></svg><span id="toggle">暂停</span>
      </button>
      <button id="next" aria-label="下一帧" aria-keyshortcuts="ArrowRight" title="→ 下一帧">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 2h2v12h-2zM2 2l9 6-9 6z"/></svg>
      </button>
    </div>
    <span id="count"><b id="frame">01</b> / 12</span>
    <input id="scrub" type="range" min="0" max="11" step="1" value="0" aria-label="行走帧">
    <select id="rate" aria-label="播放速度" title="播放速度">
      <option value=".25">0.25×</option><option value=".5">0.5×</option><option value=".75">0.75×</option>
      <option value="1" selected>原速</option><option value="1.25">1.25×</option>
    </select>
  </footer>
  <div class="tools">
    <div class="row">
      <span>跳至</span>
      <button id="right" title="试稿第 1 帧">右脚落地</button>
      <button id="left" title="试稿第 7 帧">左脚落地</button>
    </div>
    <div class="row">
      <button id="night" aria-pressed="false">深底</button>
      <button id="gray" aria-pressed="false">灰度</button>
      <select id="zoom" aria-label="显示倍率" title="显示倍率">
        <option id="fit" value="0">自动</option>
        ${[1,2,3,4,5,6].map(n => '<option value="' + n + '">' + (n === 1 ? '原始 · ' : '') + n + '×</option>').join('')}
      </select>
    </div>
  </div>
</main>
<dialog id="court" aria-label="小院试走">
  <div class="rail">
    <strong>小院试走　<small id="stageName"></small></strong>
    <div class="row">
      <button id="demo">看演示</button>
      <select id="pace" aria-label="试走速度">
        <option value=".5">半速</option><option value="1" selected>原速</option><option value="1.25">1.25×</option>
      </select>
      <button id="reset">回原位</button><button id="return" autofocus>返回</button>
    </div>
  </div>
  <canvas id="field" width="448" height="296"></canvas>
  <div class="rail">
    <span>按住方向键、WASD 或箭头按钮即可接手</span>
    <div class="row">
      <button data-dir="1" aria-label="向左走">←</button>
      <button data-dir="3" aria-label="向上走">↑</button>
      <button data-dir="0" aria-label="向下走">↓</button>
      <button data-dir="2" aria-label="向右走">→</button>
    </div>
  </div>
</dialog>
<div hidden>
${sheet('ground',draft('ground.png'),1,1,448,296)}
${sheet('shadows',draft('shadows.png'),12,9,144,52)}
${sheet('extra',draft('transitions.png'),12,5)}
${sheet('walk', draft('strip.png'), 12, 4)}
${sheet('previous',prior.png(),12,4)}
${second?sheet('second',second.png(),12,4):''}
${sheet('idle', path.join(hero,'final/CHR_XIX_IDLE.png'), idle.durations.length, 1)}
</div>
<script>
window.addEventListener('load', () => (${player.toString()})(${JSON.stringify(idle.durations)}, ${JSON.stringify(directions)}, ${controller.toString()}, ${JSON.stringify(track)}));
</script>
</html>`;
fs.writeFileSync(draft('preview.html'), page);
};
