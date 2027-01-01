'use strict';
// Standalone review page. Both drafts have identical timing and foot anchors.
const fs = require('node:fs');
const path = require('node:path');
const file = (version, ending) => path.join(__dirname, '../drafts/CHR_XIX_IDLE_' + version + '_' + ending);
function readDraft(version) {
  const {size, anchor, durations, milliseconds} = JSON.parse(fs.readFileSync(file(version, 'timing.json'), 'utf8'));
  if (size !== 128 || anchor[0] !== 64 || anchor[1] !== 105 ||
      !Array.isArray(durations) || !durations.length || durations.some(ms => !Number.isFinite(ms) || ms <= 0) ||
      durations.reduce((sum, ms) => sum + ms, 0) !== milliseconds) {
    throw Error(version + ' — check the idle timing and foot position.');
  }
  function png(name, w, h) {
    const bytes = fs.readFileSync(file(version, name + '.png'));
    if (bytes.readUInt32BE(16) !== w || bytes.readUInt32BE(20) !== h) {
      throw Error(version + ' — unexpected ' + name + ' dimensions.');
    }
    return 'data:image/png;base64,' + bytes.toString('base64');
  }
  return { durations, sheet: png('strip', size * durations.length, size), court: png('court', 160, 120) };
}
const previous = readDraft('v07'), current = readDraft('v08');
const {durations} = current;
if (JSON.stringify(previous.durations) !== JSON.stringify(durations)) {
  throw Error('The two drafts must share the same frame timings.');
}

function player(durations) {
  const id = name => document.getElementById(name);
  const range = id('timeline'), play = id('play'), zoom = id('zoom');
  const versions = ['v07', 'v08'];
  const start = [0];
  for (const ms of durations) start.push(start[start.length - 1] + ms);
  const count = durations.length, period = start[count];
  range.max = count - 1;
  // Each crop is registered to the same ground point in the 160 × 120 courtyard.
  const crops = {body:[0,0,160,120], arms:[53,36,56,44], head:[55,9,50,48], sword:[70,42,48,54], boots:[54,64,52,44]};
  let mode = 'both', crop = crops.body, court = false, running = false;
  let elapsed = 0, epoch = 0, handle = 0, frame = -1;
  function render(force = false) {
    const phase = elapsed % period;
    const current = start.findIndex(end => end > phase) - 1;
    if (!force && frame === current) return;
    frame = current;
    for (const version of versions) {
      const ctx = id(version).getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.setTransform(1,0,0,1,-crop[0],-crop[1]);
      if (court) ctx.drawImage(id(version + 'Court'), 0, 0);
      else {
        ctx.fillStyle = '#f2e9da';
        ctx.fillRect(0, 0, 160, 120);
      }
      // Both feet share (80,101) on the same 160 × 120 grid.
      ctx.drawImage(id(version + 'Sheet'), 128 * frame, 0, 128, 128, 16, -4, 128, 128);
    }
    range.value = frame;
    range.setAttribute('aria-valuetext', '第' + (frame + 1) + '帧');
    id('count').textContent = String(frame + 1).padStart(2, '0') + ' / ' + count;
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
    elapsed = start[(index + count) % count];
    render();
  }

  function layout() {
    const dual = mode === 'both';
    const available = document.documentElement.clientWidth - 32;
    const pane = Math.floor(dual ? (available - 12) / 2 : available);
    const [left,,nativeWidth,nativeHeight] = crop;
    const whole = crop === crops.body;
    const fit = Math.max(1, Math.min(whole ? 6 : 12, Math.floor(pane / (whole ? 78 : nativeWidth)),
      Math.floor((innerHeight - (available < 820 ? 310 : 228)) / nativeHeight)));
    const scale = Number(zoom.value) || fit;
    const stage = id('stage');
    const width = Math.min(nativeWidth * scale, pane) * (dual ? 2 : 1) + (dual ? 12 : 0);
    stage.style.width = width + 'px';
    // Column 63 in the cel is the buckle center. Do not bake the guide into the pixels.
    stage.style.setProperty('--axis', (79.5 - left) * scale + 'px');
    stage.parentElement.style.setProperty('--bar', Math.max(760, Math.min(1140, width)) + 'px');
    stage.style.setProperty('--width', nativeWidth * scale + 'px');
    stage.style.setProperty('--height', nativeHeight * scale + 'px');
    id('auto').textContent = '自动 · ' + fit + '×';
    for (const view of document.querySelectorAll('.viewport')) {
      view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
    }
  }
  function show(next) {
    if (mode === next) return;
    const dual = next === 'both';
    const wasDual = mode === 'both';
    const scroll = wasDual ? 0 : id(mode).closest('.viewport').scrollLeft;
    mode = next;
    for (const button of id('modes').children) button.setAttribute('aria-pressed', button.value === mode);
    for (const version of versions) id(version).closest('figure').hidden = !dual && mode !== version;
    id('stage').classList.toggle('dual', dual);
    if (dual || wasDual) layout();
    else id(mode).closest('.viewport').scrollLeft = scroll;
  }
  for (const button of id('modes').children) button.onclick = () => show(button.value);
  // Maintain registration even when panning on small screens at high zoom.
  for (const version of versions) {
    const pane = id(version).closest('.viewport');
    const other = id(version === 'v07' ? 'v08' : 'v07').closest('.viewport');
    pane.onscroll = () => {
      if (mode === 'both' && pane.scrollLeft !== other.scrollLeft) other.scrollLeft = pane.scrollLeft;
    };
  }
  for (const button of id('crops').children) button.onclick = () => {
    crop = crops[button.value];
    for (const item of id('crops').children) item.setAttribute('aria-pressed', item === button);
    for (const version of versions) {
      id(version).width = crop[2];
      id(version).height = crop[3];
    }
    layout();
    render(true);
  };
  id('axis').onclick = () => {
    id('axis').setAttribute('aria-pressed', id('stage').classList.toggle('axis'));
  };
  id('gray').onclick = () => {
    id('gray').setAttribute('aria-pressed', id('stage').classList.toggle('gray'));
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
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select')) return;
    if (event.code === 'Digit1') show('v07');
    else if (event.code === 'Digit2') show('v08');
    else if (event.code === 'Digit3') show('both');
    else if (event.target === range && event.code !== 'Space') return;
    else if (event.key === 'ArrowLeft') seek(frame - 1);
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
<title>十九 · 双臂姿势对照</title>
<style>
:root{color-scheme:dark;--gold:#e8ba7e;--paper:#f7eddf;--line:#584852;--dim:#bdaea1}
*{box-sizing:border-box}
body{margin:0;background:#29242b;color:var(--paper);font:15px/1.45 "Microsoft YaHei","PingFang SC",sans-serif}
main{margin:auto;padding:24px 16px;min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px}
header,footer,nav,.group{display:flex;align-items:center}
header,footer,.inspect{width:min(100%,var(--bar,960px));gap:12px}
header,.inspect{justify-content:space-between;flex-wrap:wrap}
.inspect{gap:10px;justify-content:center;align-items:center}
h1{margin:0;font-size:clamp(22px,3vw,27px);letter-spacing:.05em}
h1 span{color:var(--gold)}
nav{gap:10px;max-width:100%;flex-wrap:wrap}
button,select{font:inherit;font-size:14px;color:var(--paper);background:#342d35;border:1px solid var(--line);border-radius:5px;cursor:pointer;padding:0 11px;height:38px}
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
figure{margin:0;min-width:0}
.gray canvas{filter:grayscale(1)}
.viewport{overflow:auto;scrollbar-width:none;outline:1px solid #806855}
.viewport::-webkit-scrollbar{display:none}
.plane{position:relative;width:var(--width)}
.axis .plane::after{content:"";position:absolute;inset:0 auto 0 var(--axis);width:1px;pointer-events:none;background:repeating-linear-gradient(#e9ffff 0 6px,#32484f 6px 11px);box-shadow:0 0 0 1px #252c3150}
canvas{image-rendering:pixelated;display:block;width:var(--width);height:var(--height)}
figcaption{text-align:center;font-size:14px;color:var(--dim);padding-top:8px}
figure:last-child figcaption{color:var(--gold)}
footer{border-top:1px solid var(--line);padding-top:14px}
input{flex:1;min-width:32px;height:34px;accent-color:var(--gold);margin:0;cursor:pointer}
#count{color:var(--dim);font-variant-numeric:tabular-nums;white-space:nowrap;font-size:14px}
svg{width:16px;height:16px;fill:currentColor;vertical-align:middle}
@media(max-width:850px){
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
  <h1><span>十九</span> · 双臂姿势对照</h1>
  <nav aria-label="画面">
    <div id="modes" class="group" role="group" aria-label="对比方式">
      <button value="v07" aria-pressed="false" aria-keyshortcuts="1" title="按 1 单看上一版">上一版</button>
      <button value="v08" aria-pressed="false" aria-keyshortcuts="2" title="按 2 单看双臂内收">双臂内收</button>
      <button value="both" aria-pressed="true" aria-keyshortcuts="3" title="按 3 并排对照">并排</button>
    </div>
    <div class="group" role="group" aria-label="背景">
      <button id="plain" aria-pressed="true">浅底</button>
      <button id="court" aria-pressed="false">庭院</button>
    </div>
  </nav>
</header>
  <nav class="inspect" aria-label="局部与参考线">
    <div class="group" id="crops" role="group" aria-label="画面范围">
      <button value="body" aria-pressed="true">全身</button>
      <button value="arms" aria-pressed="false">双臂</button>
      <button value="head" aria-pressed="false">头肩</button>
      <button value="sword" aria-pressed="false">佩剑</button>
      <button value="boots" aria-pressed="false">腿脚</button>
    </div>
    <button id="axis" aria-pressed="false" title="通过腰带扣中心的垂线">腰扣中线</button>
    <button id="gray" aria-pressed="false">灰度</button>
    <select id="zoom" aria-label="倍率">
      <option value="0" id="auto">自动</option>
      ${[1,2,3,4,5,6,8,10,12].map(n => '<option value="' + n + '">' + n + '×</option>').join('')}
    </select>
  </nav>
<section id="stage" class="dual" aria-label="静立预览">
  <figure><div class="viewport"><div class="plane"><canvas id="v07" width="160" height="120" aria-label="上一版"></canvas></div></div><figcaption>v07 · 上一版 · 86 px</figcaption></figure>
  <figure><div class="viewport"><div class="plane"><canvas id="v08" width="160" height="120" aria-label="双臂内收"></canvas></div></div><figcaption>v08 · 双臂内收 · 86 px</figcaption></figure>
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
<img id="v07Sheet" alt="" src="${previous.sheet}">
<img id="v07Court" alt="" src="${previous.court}">
<img id="v08Sheet" alt="" src="${current.sheet}">
<img id="v08Court" alt="" src="${current.court}">
</div>
<script>
window.addEventListener('load', () => (${player.toString()})(${JSON.stringify(durations)}));
</script>
</html>`;
fs.writeFileSync(file('v08', 'preview.html'), page);
