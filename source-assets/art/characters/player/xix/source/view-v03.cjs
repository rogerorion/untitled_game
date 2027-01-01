'use strict';
// Offline review. Pack the three PNGs and durations into a single file:// page.
const fs = require('node:fs');
const path = require('node:path');
const file = ending => path.resolve(__dirname, '../drafts/CHR_XIX_IDLE_v03_' + ending);
const sheet = fs.readFileSync(file('strip.png'));
const court = fs.readFileSync(file('court.png'));
const original = fs.readFileSync(require('./pre-v14.cjs').file);
const { durations } = JSON.parse(fs.readFileSync(file('timing.json'), 'utf8'));
const count = sheet.readUInt32BE(16) / 128;
if (!Array.isArray(durations) || !count || count !== durations.length ||
    durations.some(ms => !Number.isFinite(ms) || ms <= 0) || sheet.readUInt32BE(20) !== 128) {
  throw Error('Expected a single row of 128 px frames and a positive duration for each frame.');
}
if (court.readUInt32BE(16) !== 160 || court.readUInt32BE(20) !== 120 ||
    original.readUInt32BE(16) !== 12 * 128 || original.readUInt32BE(20) < 128) {
  throw Error('Check the court crop and original idle row.');
}
const png = bytes => 'data:image/png;base64,' + bytes.toString('base64');

function player(durations) {
  const id = name => document.getElementById(name);
  const range = id('timeline'), play = id('play'), zoom = id('zoom');
  const oldCtx = id('before').getContext('2d'), newCtx = id('after').getContext('2d');
  const start = [0];
  for (const ms of durations) start.push(start[start.length - 1] + ms);
  const count = durations.length, period = start[count];
  range.max = count - 1;

  let dual = false, court = true, running = false;
  let elapsed = 0, epoch = 0, handle = 0, frame = -1, oldFrame = -1;
  function draw(ctx, sprite, index) {
    ctx.imageSmoothingEnabled = false;
    if (court) ctx.drawImage(id('courtImage'), 0, 0);
    else {
      ctx.fillStyle = '#f6eddf';
      ctx.fillRect(0, 0, 160, 120);
    }
    // Align (64,105) in the cell with (80,101) in the courtyard.
    ctx.drawImage(sprite, 128 * index, 0, 128, 128, 16, -4, 128, 128);
  }
  function render(force = false) {
    const phase = elapsed % period;
    const current = start.findIndex(end => end > phase) - 1;
    if (force || current !== frame) {
      frame = current;
      draw(newCtx, id('sheet'), frame);
      range.value = frame;
      range.setAttribute('aria-valuetext', '第' + (frame + 1) + '帧');
      id('count').textContent = String(frame + 1).padStart(2, '0') + ' / ' + count;
    }
    // Preserve the original's 3286 ms loop while both use one transport.
    const ref = Math.floor((elapsed % 3286) * 12 / 3286);
    if (dual && (force || ref !== oldFrame)) {
      oldFrame = ref;
      draw(oldCtx, id('reference'), ref);
    }
  }
  function tick(now) {
    elapsed = Math.max(0, now - epoch);
    render();
    handle = requestAnimationFrame(tick);
  }
  function setPlaying(enabled) {
    running = enabled;
    play.textContent = running ? '暂停' : '播放';
    cancelAnimationFrame(handle);
    if (running) {
      epoch = performance.now() - elapsed;
      handle = requestAnimationFrame(tick);
    }
  }
  function seek(index) {
    setPlaying(false);
    // Step across the loop seam without resetting the original each cycle.
    elapsed = Math.floor(elapsed / period) * period + start[(index + count) % count];
    if (index >= count) elapsed += period;
    if (index < 0 && elapsed >= period) elapsed -= period;
    render();
  }
  function layout() {
    const available = document.documentElement.clientWidth - 32;
    const pane = Math.floor(dual ? (available - 12) / 2 : available);
    const fit = Math.max(1, Math.min(6, Math.floor(pane / 84),
      Math.floor((innerHeight - (available < 650 ? 230 : 190)) / 120)));
    const scale = Number(zoom.value) || fit;
    // A narrow screen crops the scenery before any subject. Keep zoom integral.
    const columns = dual ? 2 : 1;
    const stage = id('stage');
    const width = Math.min(160 * scale, pane) * columns + (dual ? 12 : 0);
    stage.style.width = width + 'px';
    stage.parentElement.style.setProperty('--bar', Math.max(640, width) + 'px');
    stage.style.setProperty('--width', 160 * scale + 'px');
    stage.style.setProperty('--height', 120 * scale + 'px');
    id('auto').textContent = '自动 · ' + fit + '×';
    for (const view of document.querySelectorAll('.viewport')) {
      view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
    }
  }

  id('compare').onclick = () => {
    dual = !dual;
    id('compare').setAttribute('aria-pressed', dual);
    id('oldPane').hidden = !dual;
    id('stage').classList.toggle('dual', dual);
    layout();
    render(true);
  };
  for (const button of [id('court'), id('plain')]) button.onclick = () => {
    court = button === id('court');
    id('court').setAttribute('aria-pressed', court);
    id('plain').setAttribute('aria-pressed', !court);
    render(true);
  };
  zoom.onchange = layout;
  window.addEventListener('resize', layout);
  id('prev').onclick = () => seek(frame - 1);
  id('next').onclick = () => seek(frame + 1);
  range.oninput = () => seek(Number(range.value));
  play.onclick = () => setPlaying(!running);
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select,input')) return;
    if (event.key === 'ArrowLeft') seek(frame - 1);
    else if (event.key === 'ArrowRight') seek(frame + 1);
    else if (event.code === 'Space' && !event.target.closest('button')) play.click();
    else return;
    event.preventDefault();
  });
  layout();
  render();
  setPlaying(true);
}

const page = `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>十九 · 轻扶剑鞘</title>
<style>
:root{color-scheme:dark;--gold:#e8ba7e;--paper:#f7eddf;--line:#584852;--dim:#bdaea1}
*{box-sizing:border-box}
body{margin:0;background:#29242b;color:var(--paper);font:15px/1.45 "Microsoft YaHei","PingFang SC",sans-serif}
main{margin:auto;padding:24px 16px;min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px}
header,footer,nav,.group{display:flex;align-items:center}
header,footer{width:min(100%,var(--bar,960px));gap:12px}
header{justify-content:space-between;flex-wrap:wrap}
h1{margin:0;font-size:clamp(22px,3vw,27px);letter-spacing:.05em}
h1 span{color:var(--gold)}
nav{gap:10px;flex-wrap:wrap}
button,select{font:inherit;font-size:14px;color:var(--paper);background:#342d35;border:1px solid var(--line);border-radius:5px;cursor:pointer;padding:0 14px;height:38px}
button:hover,select:hover{border-color:var(--gold)}
button[aria-pressed=true],#play{color:#302428;border-color:var(--gold);background:var(--gold);font-weight:bold}
.group button{border-radius:0}
.group :first-child{border-radius:5px 0 0 5px}
.group :last-child{border-radius:0 5px 5px 0}
#play{min-width:72px}
button,select,input{touch-action:manipulation}
:focus-visible{outline:2px solid var(--paper);outline-offset:3px}
#stage{display:grid;max-width:100%;gap:12px;grid-template-columns:minmax(0,1fr)}
#stage.dual{grid-template-columns:repeat(2,minmax(0,1fr))}
figure{margin:0}
.viewport{overflow:auto;scrollbar-width:none;outline:1px solid #806855}
.viewport::-webkit-scrollbar{display:none}
canvas{image-rendering:pixelated;display:block;width:var(--width);height:var(--height)}
figcaption{display:none;text-align:center;font-size:14px;color:var(--dim);padding-top:8px}
.dual figcaption{display:block}
.dual figure:last-child figcaption{color:var(--gold)}
footer{border-top:1px solid var(--line);padding-top:14px}
input{flex:1;min-width:32px;height:34px;accent-color:var(--gold);margin:0;cursor:pointer}
#count{color:var(--dim);font-variant-numeric:tabular-nums;white-space:nowrap;font-size:14px}
svg{width:16px;height:16px;fill:currentColor;vertical-align:middle}
@media(max-width:670px){
 main{padding:16px;gap:14px}
 header{flex-direction:column}
 nav{justify-content:center;gap:6px}
 button,select{padding:0 9px;font-size:13px}
 footer{gap:8px}
 #play{min-width:54px}
}
</style>
<main>
<header>
  <h1><span>十九</span> · 轻扶剑鞘</h1>
  <nav aria-label="画面">
    <button id="compare" aria-pressed="false">对照原版</button>
    <div class="group" role="group" aria-label="背景">
      <button id="court" aria-pressed="true">庭院</button>
      <button id="plain" aria-pressed="false">纯底</button>
    </div>
    <select id="zoom" aria-label="倍率">
      <option value="0" id="auto">自动</option>
      ${[1,2,3,4,5,6].map(n => '<option value="' + n + '">' + n + '×</option>').join('')}
    </select>
  </nav>
</header>
<section id="stage" aria-label="静立预览">
  <figure id="oldPane" hidden><div class="viewport"><canvas id="before" width="160" height="120" aria-label="原版"></canvas></div><figcaption>原版 · 扶剑柄</figcaption></figure>
  <figure><div class="viewport"><canvas id="after" width="160" height="120" aria-label="轻扶剑鞘"></canvas></div><figcaption>03 · 轻扶剑鞘</figcaption></figure>
</section>
<footer>
  <div class="group">
    <button id="prev" aria-label="上一帧" title="上一帧"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h2v12H2zm3 6 9-6v12z"/></svg></button>
    <button id="play">暂停</button>
    <button id="next" aria-label="下一帧" title="下一帧"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M12 2h2v12h-2zM2 2l9 6-9 6z"/></svg></button>
  </div>
  <input id="timeline" type="range" min="0" value="0" step="1" aria-label="选择帧">
  <span id="count"></span>
</footer>
</main>
<div hidden>
<img id="sheet" alt="" src="${png(sheet)}">
<img id="reference" alt="" src="${png(original)}">
<img id="courtImage" alt="" src="${png(court)}">
</div>
<script>
window.addEventListener('load', () => (${player.toString()})(${JSON.stringify(durations)}));
</script>
</html>`;
fs.writeFileSync(file('preview.html'), page);
