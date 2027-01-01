'use strict';

// All panels take their coordinates from the three original walking strips.
module.exports = function view(sheets, cycleMs) {
  const versions = [['优化前', 'v05'], ['开盔', 'v11'], ['合盔', 'v11']];
  const directions = ['正面', '向左', '向右', '背面'];
  if (!Array.isArray(sheets) || sheets.length !== versions.length || !Number.isFinite(cycleMs) || cycleMs <= 0)
    throw Error('请核对三版行走帧表和循环时长');
  const images = sheets.map((png, i) => {
    if (!Buffer.isBuffer(png) || png.length < 24 || png.readUInt32BE(16) !== 1536 || png.readUInt32BE(20) !== 512)
      throw Error('请核对行走帧表尺寸 ' + versions[i].join(' '));
    return `<img hidden alt="" src="data:image/png;base64,${png.toString('base64')}">`;
  }).join('\n');
  const tabs = ['总览', ...directions].map((label, i) =>
    `<button aria-pressed="${i === 0}" data-dir="${i - 1}">${label}</button>`).join('');
  const board = versions.map(([label, version], i) => {
    const cells = directions.map((name, d) =>
      `<button data-row="${i}" data-dir="${d}" aria-label="${label} ${version} · ${name}"><canvas></canvas></button>`
    ).join('');
    return `<h2>${label}<small>${version}</small></h2>${cells}`;
  }).join('\n');
  return `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>十九 · 四向行走对照｜来年无我</title>
<style>
*{box-sizing:border-box}
:root{color-scheme:dark;--ink:#191c25;--panel:#292e3a;--line:#464b58;--gold:#efc585;--text:#f6ecdb}
body{margin:0;color:var(--text);background:#12151d;font:14px/1.4 "Microsoft YaHei","PingFang SC",sans-serif}
main{--label:clamp(86px,10vw,132px);--columns:var(--label) repeat(4,minmax(0,1fr));
  width:min(100%,1440px);height:100vh;height:100dvh;min-height:422px;margin:auto;display:grid;
  grid-template-rows:clamp(46px,calc(10vh - 26px),66px) clamp(32px,4vh,42px) 1fr;background:var(--ink)}
header,.controls,.group,h2{display:flex;align-items:center}
header{padding:0 clamp(12px,2vw,28px);gap:clamp(18px,5vw,84px)}
h1{margin:0;white-space:nowrap;font:600 21px "Songti SC","SimSun",serif;letter-spacing:.08em}
h1 span{color:var(--gold)}
.controls{flex:auto;gap:clamp(8px,1.5vw,22px)}
.group{gap:1px;background:var(--line);border:1px solid var(--line);border-radius:5px;overflow:hidden}
button{font:inherit;color:inherit;border:none;padding:0;cursor:pointer;background:var(--panel);touch-action:manipulation}
button:hover{background:#3b4251}
button:focus-visible,input:focus-visible{outline:2px solid #ffb446;outline-offset:-3px}
.group button{min-height:32px;min-width:54px;padding:0 10px}
#play,.group [aria-pressed="true"]{color:var(--ink);background:var(--gold);font-weight:bold}
input{min-width:48px;width:0;flex:auto;margin:0;height:28px;accent-color:var(--gold);cursor:pointer}
output{white-space:nowrap;color:var(--gold);font:600 14px monospace}
nav,#board{display:grid;grid-template-columns:var(--columns);gap:1px;background:var(--line)}
nav{border-block:1px solid var(--line)}
nav button{color:#e2dfdb;letter-spacing:.08em}
nav [aria-pressed="true"]{background:#60333d;color:#ffe0a9;box-shadow:inset 0 -2px var(--gold)}
#board{grid-template-rows:repeat(3,minmax(0,1fr));min-height:0;row-gap:2px}
h2{margin:0;justify-content:center;flex-direction:column;gap:5px;background:#292e3a;font-size:16px;letter-spacing:.08em}
h2:first-child{background:#242832}
small{font:14px monospace;color:var(--gold)}
#board button{position:relative;overflow:hidden;cursor:zoom-in;background:#f4ecde}
#board button:hover{background:#fcf6eb;box-shadow:inset 0 0 0 2px #ce965f}
#board.solo{grid-auto-flow:column;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:38px 1fr}
#board.solo h2{flex-direction:row;gap:9px}
#board.solo button{cursor:zoom-out}
canvas{display:block;position:absolute;inset:0;margin:auto;image-rendering:pixelated;pointer-events:none}
@media(max-width:730px){
  main{--label:clamp(43px,14vw,76px);grid-template-rows:82px 34px 1fr;min-height:450px}
  header{display:grid;gap:0;padding:3px 8px 6px}
  h1{font-size:18px}
  .controls{gap:6px}
  .group button{font-size:12px;min-width:36px;padding:0 4px}
  output{font-size:12px}
  h2,small,nav button{font-size:12px;letter-spacing:0}
}
@media(max-width:356px){
  main{--label:42px}
  .controls{gap:4px}
  header{padding-inline:4px}
  input{min-width:28px}
}
</style>
<main>
  <header>
    <h1><span>十九</span> · 四向行走对照</h1>
    <div class="controls">
      <div class="group" role="group" aria-label="同步播放">
        <button id="prev" title="←">上一帧</button><button id="play" title="空格">暂停</button><button id="next" title="→">下一帧</button>
      </div>
      <input id="seek" aria-label="同步选帧" type="range" min="0" max="11" step="1" value="0">
      <output id="counter" for="seek">01 / 12</output>
      <div class="group" id="speed" role="group" aria-label="播放速度">
        <button data-speed="0.5" aria-pressed="false">0.5×</button><button data-speed="1" aria-pressed="true">1×</button>
      </div>
    </div>
  </header>
  <nav aria-label="选择方向放大对照">${tabs}</nav>
  <section id="board" aria-label="三版同步行走">${board}</section>
</main>
${images}
<script>
window.addEventListener('load', () => (${viewer.toString()})(${cycleMs}));
</script>
</html>`;
};

function viewer(cycleMs) {
  const byId = id => document.getElementById(id);
  const images = Array.from(document.images);
  const board = byId('board');
  if (images.some(img => img.naturalWidth !== 1536 || img.naturalHeight !== 512)) {
    board.textContent = '帧表载入失败，请重新导出对照页。';
    return;
  }
  const panels = Array.from(board.querySelectorAll('button'), button => ({
    button, sheet: images[Number(button.dataset.row)], direction: Number(button.dataset.dir),
    ctx: button.querySelector('canvas').getContext('2d')
  }));
  const tabs = document.querySelectorAll('nav button');
  const scrub = byId('seek');
  // Across all 144 cels the opaque bounds are x 32–96, y 9–109.
  // Leave the foot anchor (64, 105) at exactly the same point in every crop.
  const w = 68, h = 106;
  let phase = 0, speed = 1, playing = true, last, request;
  let visible = panels;

  function draw() {
    const frame = Math.floor(phase);
    for (const {sheet, direction, ctx} of visible) {
      const {width, height} = ctx.canvas;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(sheet, frame * 128 + 30, direction * 128 + 7, w, h, 0, 0, width, height);
    }
    scrub.value = frame;
    scrub.setAttribute('aria-valuetext', '第 ' + (frame + 1) + ' 帧');
    byId('counter').textContent = String(frame + 1).padStart(2, '0') + ' / 12';
  }
  function fit() {
    const bounds = visible.map(p => p.button.getBoundingClientRect());
    const room = Math.min(...bounds.map(r => Math.min(r.width / w, r.height / h)));
    const density = window.devicePixelRatio || 1;
    const scale = Math.max(1, Math.floor(room * density));
    const css = Math.min(room, scale / density);
    for (const {ctx} of visible) {
      ctx.canvas.width = w * scale;
      ctx.canvas.height = h * scale;
      ctx.canvas.style.width = w * css + 'px';
      ctx.canvas.style.height = h * css + 'px';
      ctx.imageSmoothingEnabled = false;
    }
    draw();
  }
  function focus(direction) {
    board.classList.toggle('solo', direction !== -1);
    for (const tab of tabs) tab.setAttribute('aria-pressed', Number(tab.dataset.dir) === direction);
    for (const {button, direction: d} of panels) {
      button.hidden = direction !== -1 && direction !== d;
      button.title = direction === -1 ? '放大此方向' : '回到总览';
    }
    visible = panels.filter(p => !p.button.hidden);
    fit();
  }
  for (const tab of tabs) tab.onclick = () => focus(Number(tab.dataset.dir));
  for (const {button, direction} of panels) {
    button.onclick = () => focus(board.classList.contains('solo') ? -1 : direction);
  }
  window.addEventListener('resize', fit);

  function tick(now) {
    const before = Math.floor(phase);
    phase = (phase + Math.max(0, now - last) * speed * 12 / cycleMs) % 12;
    last = now;
    if (Math.floor(phase) !== before) draw();
    request = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(request);
    byId('play').textContent = playing ? '暂停' : '播放';
    if (!playing || document.hidden) return;
    last = performance.now();
    request = requestAnimationFrame(tick);
  }
  function seek(frame) {
    playing = false;
    phase = (frame + 12) % 12;
    sync();
    draw();
  }
  byId('play').onclick = () => { playing = !playing; sync(); };
  byId('prev').onclick = () => seek(Math.floor(phase) - 1);
  byId('next').onclick = () => seek(Math.floor(phase) + 1);
  scrub.oninput = () => seek(Number(scrub.value));
  for (const button of byId('speed').children) {
    button.onclick = () => {
      speed = Number(button.dataset.speed);
      for (const item of byId('speed').children) item.setAttribute('aria-pressed', item === button);
    };
  }
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') focus(-1);
    if (e.key === ' ') {
      e.preventDefault();
      if (!e.repeat) byId('play').click();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      seek(Math.floor(phase) + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  focus(-1);
  sync();
}
