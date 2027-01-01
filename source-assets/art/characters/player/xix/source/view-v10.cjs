'use strict';
// Standalone review page. All three drafts have identical timing and foot anchors.
const fs = require('node:fs');
const path = require('node:path');
const file = (version, ending) => path.join(__dirname, '../drafts/CHR_XIX_IDLE_' + version + '_' + ending);
function png(version, name, w, h) {
  const bytes = fs.readFileSync(file(version, name + '.png'));
  if (bytes.readUInt32BE(16) !== w || bytes.readUInt32BE(20) !== h) {
    throw Error(version + ' — unexpected ' + name + ' dimensions.');
  }
  return 'data:image/png;base64,' + bytes.toString('base64');
}
function readDraft(version) {
  const {size, anchor, durations, milliseconds} = JSON.parse(fs.readFileSync(file(version, 'timing.json'), 'utf8'));
  if (size !== 128 || anchor[0] !== 64 || anchor[1] !== 105 ||
      !Array.isArray(durations) || !durations.length || durations.some(ms => !Number.isFinite(ms) || ms <= 0) ||
      durations.reduce((sum, ms) => sum + ms, 0) !== milliseconds) {
    throw Error(version + ' — check the idle timing and foot position.');
  }
  return { durations, sheet: png(version, 'strip', size * durations.length, size), court: png(version, 'court', 160, 120) };
}
const previous = readDraft('v09'), current = readDraft('v10');
const tall = readDraft('v10_tall');
const study = png('v10', 'study', 360, 108);
const {durations} = current;
if ([previous, tall].some(draft => JSON.stringify(draft.durations) !== JSON.stringify(durations))) {
  throw Error('All drafts must share the same frame timings.');
}

function player(durations) {
  const id = name => document.getElementById(name);
  const range = id('timeline'), play = id('play'), zoom = id('zoom');
  const sources = {A:'v09', D:'v10', E:'v10_tall'};
  const versions = Object.values(sources);
  const modes = document.querySelectorAll('#modes button');
  const pane = key => id(sources[key]).closest('.viewport');
  const start = [0];
  for (const ms of durations) start.push(start[start.length - 1] + ms);
  const count = durations.length, period = start[count];
  range.max = count - 1;
  // Each crop is registered to the same ground point in the 160 × 120 courtyard.
  // The sprite origin is (16,-4) here. Allow for the furthest wind-blown hem.
  const crops = {
    body:[0,3,160,109], cloak:[50,32,68,62], hand:[50,54,32,30],
    arms:[53,36,56,44], head:[52,4,56,55], sword:[70,42,48,54], boots:[54,64,52,44]
  };
  let pair = 'AE', mode = pair, crop = crops.body, court = false, running = false;
  let elapsed = 0, epoch = 0, handle = 0, frame = -1, speed = 1;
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
    elapsed = Math.max(0, now - epoch) * speed;
    render();
    handle = requestAnimationFrame(tick);
  }
  function setPlaying(enabled) {
    running = enabled;
    play.textContent = running ? '暂停' : '播放';
    cancelAnimationFrame(handle);
    if (running) {
      epoch = performance.now() - elapsed / speed;
      handle = requestAnimationFrame(tick);
    }
  }
  id('slow').onclick = () => {
    speed = speed === 1 ? 0.5 : 1;
    id('slow').setAttribute('aria-pressed', speed !== 1);
    setPlaying(running);
  };
  function seek(index) {
    setPlaying(false);
    elapsed = start[(index + count) % count];
    render();
  }

  // Measure wrapped controls before choosing the nearest integer scale.
  function layout() {
    const stage = id('stage');
    const main = stage.parentElement;
    const styles = getComputedStyle(main);
    const margin = parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom)
      + (main.children.length - 1) * parseFloat(styles.rowGap);
    const controls = Array.from(main.children).reduce((h, child) =>
      h + (child === stage ? stage.querySelector('figure:not([hidden]) figcaption') : child)
        .getBoundingClientRect().height, margin);
    const dual = mode.length === 2;
    const gap = dual ? parseFloat(getComputedStyle(stage).columnGap) : 0;
    const available = Math.floor((id('toolbar').clientWidth - gap) / (dual ? 2 : 1));
    const [left,,nativeWidth,nativeHeight] = crop;
    const whole = crop === crops.body;
    const fit = Math.max(1, Math.min(whole ? 8 : 12, Math.floor(available / (whole ? 72 : nativeWidth)),
      Math.floor((innerHeight - controls - 4) / nativeHeight)));
    const scale = Number(zoom.value) || fit;
    // Keep the two figures close. Surplus yard pixels are available by panning.
    const paneWidth = Math.min(Math.max(158, (whole && dual ? 104 : nativeWidth) * scale), available);
    stage.style.width = (paneWidth * (dual ? 2 : 1) + gap) + 'px';
    stage.style.setProperty('--axis', (79.5 - left) * scale + 'px');
    stage.style.setProperty('--width', nativeWidth * scale + 'px');
    stage.style.setProperty('--height', nativeHeight * scale + 'px');
    id('auto').textContent = '自动 · ' + fit + '×';
    for (const view of document.querySelectorAll('.viewport')) {
      view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2 + (whole ? 3 * scale : 0);
    }
  }
  function show(next) {
    if (mode === next) return;
    const sameSize = mode.length === next.length;
    const scroll = pane(mode[0]).scrollLeft;
    mode = next;
    const dual = mode.length === 2;
    if (dual) pair = mode;
    for (const button of modes) button.setAttribute('aria-pressed', button.value === mode);
    for (const key of Object.keys(sources)) {
      const figure = pane(key).closest('figure');
      figure.hidden = !mode.includes(key);
      figure.classList.toggle('highlight', key === mode[mode.length - 1]);
    }
    id('stage').classList.toggle('dual', dual);
    if (sameSize) {
      // Maintain the selected detail when switching between pairs at high zoom.
      for (const key of mode) pane(key).scrollLeft = scroll;
    } else layout();
  }
  for (const button of modes) button.onclick = () => show(button.value);
  for (const key of Object.keys(sources)) {
    const view = pane(key);
    view.onscroll = () => {
      if (mode.length !== 2 || !mode.includes(key)) return;
      const other = pane(mode[0] === key ? mode[1] : mode[0]);
      if (other.scrollLeft !== view.scrollLeft) other.scrollLeft = view.scrollLeft;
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
  // The static study uses its own five-up source at an integer scale. Keep the
  // animation's selected frame, playback speed and crop intact behind it.
  const study = id('study');
  let resume = false;
  function fitStudy() {
    const scale = Math.max(1, Math.min(6, Math.floor((innerWidth - 32) / 360),
      Math.floor((innerHeight - 150) / 108)));
    study.style.setProperty('--study-width', (360 * scale) + 'px');
  }
  id('openStudy').onclick = () => {
    resume = running;
    setPlaying(false);
    fitStudy();
    study.showModal();
  };
  id('back').onclick = () => study.close();
  study.onclose = () => {
    show(pair);
    setPlaying(resume);
  };
  zoom.onchange = layout;
  window.addEventListener('resize', () => {
    layout();
    if (study.open) fitStudy();
  });
  id('prev').onclick = () => seek(frame - 1);
  id('next').onclick = () => seek(frame + 1);
  range.oninput = () => seek(Number(range.value));
  play.onclick = () => setPlaying(!running);
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select')) return;
    if (study.open) {
      if (event.code === 'Digit3' || event.code === 'Digit4') {
        event.preventDefault();
        study.close();
      }
      return;
    }
    if (event.code === 'Digit1') show(pair[0]);
    else if (event.code === 'Digit2') show(pair[1]);
    else if (['KeyA', 'KeyD', 'KeyE'].includes(event.code)) show(event.code.slice(-1));
    else if (event.code === 'Digit3') show(pair);
    else if (event.code === 'Digit4') id('openStudy').click();
    else if (event.code === 'KeyH') id('head').click();
    else if (event.code === 'KeyB') id('body').click();
    else if (event.code === 'KeyS') id('slow').click();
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
<title>十九 · 头身比例对照</title>
<style>
:root{color-scheme:dark;--gold:#e8ba7e;--paper:#f7eddf;--line:#584852;--dim:#bdaea1}
*{box-sizing:border-box}
body{margin:0;background:#29242b;color:var(--paper);font:15px/1.45 "Microsoft YaHei","PingFang SC",sans-serif}
main{max-width:1192px;margin:auto;padding:18px 16px;min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
main>*{flex:none}
header,footer,nav,.group{display:flex;align-items:center}
header,footer,.inspect{width:100%;gap:12px}
header,.inspect{justify-content:space-between;flex-wrap:wrap}
.inspect{gap:10px;align-items:center}
.inspect .tools{display:flex;align-items:center;gap:8px}
#zoom{min-width:110px}
#crops{max-width:100%;flex-wrap:wrap;justify-content:center}
#crops button{flex:auto;white-space:nowrap}
header{padding-bottom:10px;border-bottom:1px solid var(--line)}
h1{margin:0;font-size:clamp(22px,3vw,27px);letter-spacing:.05em}
h1 span{color:var(--gold)}
.heading,#modes{display:flex;align-items:center;gap:10px}
#modes button{font-variant-numeric:tabular-nums;white-space:nowrap;min-width:34px}
#openStudy,#back{color:var(--gold);border-color:#b18b61}
#openStudy:hover,#back:hover{border-color:var(--gold);background:#4a3437}
#study{padding:12px;margin:auto;width:max-content;max-width:calc(100vw - 4px);max-height:calc(100svh - 4px);background:#29242b;color:var(--paper);border:1px solid #94775e;border-radius:6px}
#study::backdrop{background:#141117e8}
#study header{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;border:none}
#study h2{font-size:clamp(17px,2vw,22px);margin:0}
#study .lineup{overflow-x:auto;max-width:calc(100vw - 32px);padding-block:2px}
#study figure{width:var(--study-width,360px)}
#v10Study{display:block;width:100%;image-rendering:pixelated;background:#f2e9da}
#study figcaption{display:grid;grid-template-columns:repeat(5,1fr);font-size:clamp(12px,1.5vw,14px);line-height:1.65;color:var(--paper)}
#study b{display:block;color:var(--dim);font-weight:normal;font-size:.9em}
#study span:last-child,#study span:last-child b{color:var(--gold)}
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
.viewport{overflow:auto;scrollbar-width:none;outline:1px solid #806855;background:#201d23}
.viewport::-webkit-scrollbar{display:none}
.plane{position:relative;width:var(--width);margin:auto;overflow:hidden}
.axis .plane::after{content:"";position:absolute;inset:0 auto 0 var(--axis);width:1px;pointer-events:none;background:repeating-linear-gradient(#e9ffff 0 6px,#32484f 6px 11px);box-shadow:0 0 0 1px #252c3150}
canvas{image-rendering:pixelated;display:block;width:var(--width);height:var(--height)}
figcaption{text-align:center;font-size:14px;color:var(--dim);padding-top:7px;white-space:nowrap}
figure.highlight figcaption{color:var(--gold)}
#count{min-width:55px;text-align:right}
footer{border-top:1px solid var(--line);padding-top:14px}
input{flex:1;min-width:32px;height:34px;accent-color:var(--gold);margin:0;cursor:pointer}
#count{color:var(--dim);font-variant-numeric:tabular-nums;white-space:nowrap;font-size:14px}
svg{width:16px;height:16px;fill:currentColor;vertical-align:middle}
@media(max-width:850px){
 main{padding:12px;gap:10px}
 header{gap:8px}
 .inspect,nav{justify-content:center;gap:6px}
 button,select{padding:0 8px;font-size:13px;height:36px}
 footer{gap:8px;padding-top:9px}
 #play{min-width:54px}
 #crops button{padding:0 6px}
 figcaption{font-size:13px}
}
@media(max-width:530px){
 #toolbar{flex-direction:column}
 #modes{gap:6px}
 #modes button{min-width:28px;padding:0 5px}
 #toolbar nav button{padding:0 5px}
 #stage figcaption{font-size:12px}
 #crops{width:100%}
 #crops button{padding:0 3px}
 .heading{width:100%;justify-content:space-between}
 #stage{gap:8px}
 #count{font-size:12px;min-width:44px}
}
@media(max-height:480px){
 main{gap:6px;padding-block:6px}
 header,footer{padding-block:0;border:none}
 button,select{height:32px}
}
</style>
<main>
<header id="toolbar">
  <div class="heading">
    <h1><span>十九</span> · 头身比例对照</h1>
    <button id="openStudy" aria-haspopup="dialog" aria-controls="study" aria-keyshortcuts="4" title="按 4 查看五种头身比例的静立首帧">五版首帧</button>
  </div>
  <nav aria-label="画面">
    <div id="modes">
      <div class="group" role="group" aria-label="并排对照" title="按 1 或 2 单看左侧或右侧，按 3 返回当前对照">
        <button value="AE" aria-pressed="true" title="上一版与 89 px 新版">A/E</button>
        <button value="AD" aria-pressed="false" title="同为 86 px，比较头身比例">A/D</button>
        <button value="DE" aria-pressed="false" title="调整头身后的 86 px 与 89 px">D/E</button>
      </div>
      <div class="group" role="group" aria-label="单独预览">
        <button value="A" aria-pressed="false" aria-keyshortcuts="A" title="单看 A · 上一版 86 px">A</button>
        <button value="D" aria-pressed="false" aria-keyshortcuts="D" title="单看 D · 调整头身 86 px">D</button>
        <button value="E" aria-pressed="false" aria-keyshortcuts="E" title="单看 E · 调整头身 89 px">E</button>
      </div>
    </div>
    <div class="group" role="group" aria-label="背景">
      <button id="plain" aria-pressed="true">浅底</button>
      <button id="court" aria-pressed="false">庭院</button>
    </div>
  </nav>
</header>
  <nav class="inspect" aria-label="局部与参考线">
    <div class="group" id="crops" role="group" aria-label="画面范围">
      <button id="body" value="body" aria-pressed="true" aria-keyshortcuts="B" title="按 B 查看全身">全身</button>
      <button id="head" value="head" aria-pressed="false" aria-keyshortcuts="H" title="按 H 查看头盔、面部和肩甲">头肩</button>
      <button value="cloak" aria-pressed="false">披风</button>
      <button value="hand" aria-pressed="false" title="画面左侧自然下垂的手">右手</button>
      <button value="arms" aria-pressed="false">双臂</button>
      <button value="sword" aria-pressed="false">佩剑</button>
      <button value="boots" aria-pressed="false">腿脚</button>
    </div>
    <div class="tools">
      <button id="axis" aria-pressed="false" title="通过腰带扣中心的垂线">腰扣中线</button>
      <button id="gray" aria-pressed="false">灰度</button>
      <select id="zoom" aria-label="倍率">
        <option value="0" id="auto">自动</option>
        ${[1,2,3,4,5,6,7,8,10,12].map(n => '<option value="' + n + '">' + n + '×</option>').join('')}
      </select>
    </div>
  </nav>
<section id="stage" class="dual" aria-label="静立预览">
  <figure><div class="viewport"><div class="plane"><canvas id="v09" width="160" height="109" aria-label="A 上一版 v09"></canvas></div></div><figcaption>A · 上一版 v09 · 86 px</figcaption></figure>
  <figure hidden><div class="viewport"><div class="plane"><canvas id="v10" width="160" height="109" aria-label="D 调整头身"></canvas></div></div><figcaption>D · 调整头身 · 86 px</figcaption></figure>
  <figure class="highlight"><div class="viewport"><div class="plane"><canvas id="v10_tall" width="160" height="109" aria-label="E 调整头身并增高"></canvas></div></div><figcaption>E · 调整头身 · 89 px</figcaption></figure>
</section>
<footer>
  <div class="group">
    <button id="prev" aria-label="上一帧" title="← 上一帧" aria-keyshortcuts="ArrowLeft"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h2v12H2zm3 6 9-6v12z"/></svg></button>
    <button id="play" aria-keyshortcuts="Space" title="空格播放或暂停">暂停</button>
    <button id="next" aria-label="下一帧" title="→ 下一帧" aria-keyshortcuts="ArrowRight"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M12 2h2v12h-2zM2 2l9 6-9 6z"/></svg></button>
  </div>
  <button id="slow" aria-pressed="false" aria-keyshortcuts="S" title="按 S 切换半速">半速</button>
  <input id="timeline" type="range" min="0" value="0" step="1" aria-label="选择帧">
  <span id="count"></span>
</footer>
</main>
<div hidden>
<img id="v09Sheet" alt="" src="${previous.sheet}">
<img id="v09Court" alt="" src="${previous.court}">
<img id="v10Sheet" alt="" src="${current.sheet}">
<img id="v10Court" alt="" src="${current.court}">
<img id="v10_tallSheet" alt="" src="${tall.sheet}">
<img id="v10_tallCourt" alt="" src="${tall.court}">
</div>
<dialog id="study" aria-labelledby="studyTitle">
  <header>
    <h2 id="studyTitle">五版首帧对照</h2>
    <button id="back" title="按 Esc 返回双人动画" autofocus>返回双人动画</button>
  </header>
  <div class="lineup" tabindex="0" aria-label="五幅首帧，窄屏可左右滚动">
    <figure aria-label="十九的五种头身比例，最右侧为加高后的方案">
      <img id="v10Study" alt="" src="${study}">
      <figcaption>
        <span><b>A · 86 px</b>上一版</span>
        <span><b>B</b>只缩小头部</span>
        <span><b>C</b>只放大躯干</span>
        <span><b>D · 86 px</b>同时调整</span>
        <span><b>E · 89 px</b>再增高 3 px</span>
      </figcaption>
    </figure>
  </div>
</dialog>
<script>
window.addEventListener('load', () => (${player.toString()})(${JSON.stringify(durations)}));
</script>
</html>`;
fs.writeFileSync(file('v10', 'preview.html'), page);
