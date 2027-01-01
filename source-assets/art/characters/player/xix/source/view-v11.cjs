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
  return { durations, sheet: png(version, 'strip', size * durations.length, size), court: png(version, 'court', 160, 120) };
}
function png(version, name, w, h) {
  const bytes = fs.readFileSync(file(version, name + '.png'));
  if (bytes.readUInt32BE(16) !== w || bytes.readUInt32BE(20) !== h) {
    throw Error(version + ' — unexpected ' + name + ' dimensions.');
  }
  return 'data:image/png;base64,' + bytes.toString('base64');
}
const previous = readDraft('v10_tall'), current = readDraft('v11');
const mount = png('v11', 'mount', 120, 50);
const {durations} = current;
if (JSON.stringify(previous.durations) !== JSON.stringify(durations)) {
  throw Error('The two drafts must share the same frame timings.');
}

function player(durations) {
  const id = name => document.getElementById(name);
  const range = id('timeline'), play = id('play'), zoom = id('zoom');
  const versions = ['v10_tall', 'v11'];
  const start = [0];
  for (const ms of durations) start.push(start[start.length - 1] + ms);
  const count = durations.length, period = start[count];
  range.max = count - 1;
  // Each crop is registered to the same ground point in the 160 × 120 courtyard.
  // The sprite origin is (16,-4) here. Allow for the furthest wind-blown hem.
  const crops = { body:[37,3,92,110], head:[58,2,44,43], sword:[73,41,46,55] };
  const mount = id('mount');
  const panes = versions.map(version => id(version).closest('.viewport'));
  let mode = 'both', crop = crops.body, court = false, running = false;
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
    const dual = mode === 'both';
    const gap = dual ? parseFloat(getComputedStyle(stage).columnGap) : 0;
    const pane = Math.floor((id('toolbar').clientWidth - gap) / (dual ? 2 : 1));
    const [, , nativeWidth, nativeHeight] = crop;
    const whole = crop === crops.body;
    const available = Math.max(140, Math.floor(innerHeight - controls - 4));
    const fit = Math.max(1, Math.min(whole ? 8 : 14, Math.floor(pane / (whole ? 68 : nativeWidth)),
      Math.floor(available / nativeHeight)));
    const scale = Number(zoom.value) || fit;
    const paneWidth = Math.min(Math.max(144, nativeWidth * scale), pane);
    stage.style.width = (paneWidth * (dual ? 2 : 1) + gap) + 'px';
    stage.style.setProperty('--width', nativeWidth * scale + 'px');
    stage.style.setProperty('--height', nativeHeight * scale + 'px');
    stage.style.setProperty('--available', available + 'px');
    id('auto').textContent = '自动 · ' + fit + '×';
    for (const view of panes) {
      view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
      view.scrollTop = (view.scrollHeight - view.clientHeight) / 2;
    }
  }
  function show(next) {
    if (mode === next) return;
    const dual = next === 'both';
    const wasDual = mode === 'both';
    const previous = wasDual ? panes[0] : id(mode).closest('.viewport');
    const left = previous.scrollLeft, top = previous.scrollTop;
    mode = next;
    for (const button of id('modes').children) button.setAttribute('aria-pressed', button.value === mode);
    for (const version of versions) id(version).closest('figure').hidden = !dual && mode !== version;
    id('stage').classList.toggle('dual', dual);
    if (dual || wasDual) layout();
    else id(mode).closest('.viewport').scrollTo(left, top);
  }
  for (const button of id('modes').children) button.onclick = () => show(button.value);
  // Maintain registration even when panning on small screens at high zoom.
  panes.forEach((view, i) => {
    const other = panes[1 - i];
    view.onscroll = () => {
      if (mode === 'both' && (view.scrollLeft !== other.scrollLeft || view.scrollTop !== other.scrollTop)) {
        other.scrollTo(view.scrollLeft, view.scrollTop);
      }
    };
  });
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
  id('gray').onclick = () => {
    id('gray').setAttribute('aria-pressed', document.body.classList.toggle('gray'));
  };
  for (const button of [id('court'), id('plain')]) button.onclick = () => {
    court = button === id('court');
    id('court').setAttribute('aria-pressed', court);
    id('plain').setAttribute('aria-pressed', !court);
    render(true);
  };
  let resume = false;
  function sizeMount() {
    const scale = Math.max(1, Math.min(10, Math.floor((innerWidth - 40) / 120),
      Math.floor((innerHeight - 140) / 50)));
    mount.style.setProperty('--mount-width', scale * 120 + 'px');
  }
  id('showMount').onclick = () => {
    resume = running;
    setPlaying(false);
    sizeMount();
    mount.showModal();
  };
  id('closeMount').onclick = () => mount.close();
  mount.onclose = () => setPlaying(resume);
  zoom.onchange = layout;
  window.addEventListener('resize', () => {
    layout();
    if (mount.open) sizeMount();
  });
  id('prev').onclick = () => seek(frame - 1);
  id('next').onclick = () => seek(frame + 1);
  range.oninput = () => seek(Number(range.value));
  play.onclick = () => setPlaying(!running);
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select')) return;
    if (mount.open) {
      if (event.code === 'Digit4') mount.close();
      return;
    }
    if (event.code === 'Digit1') show('v10_tall');
    else if (event.code === 'Digit2') show('v11');
    else if (event.code === 'Digit3') show('both');
    else if (event.code === 'Digit4') id('showMount').click();
    else if (event.code === 'KeyB') id('body').click();
    else if (event.code === 'KeyH') id('head').click();
    else if (event.code === 'KeyW') id('sword').click();
    else if (event.code === 'KeyS') id('slow').click();
    else if (event.target === range && event.code !== 'Space') return;
    else if (event.key === 'ArrowLeft') seek(frame - 1);
    else if (event.key === 'ArrowRight') seek(frame + 1);
    else if (event.code === 'Space' && !event.target.closest('button')) play.click();
    else return;
    event.preventDefault();
  });
  // Read visible height from the first cel. The separate courtyard contains the shadow.
  const probe = document.createElement('canvas');
  probe.width = probe.height = 128;
  const ctx = probe.getContext('2d');
  for (const version of versions) {
    ctx.clearRect(0, 0, 128, 128);
    ctx.drawImage(id(version + 'Sheet'), 0, 0, 128, 128, 0, 0, 128, 128);
    const {data} = ctx.getImageData(0, 0, 128, 128);
    let top = 128, bottom = -1;
    for (let p = 3; p < data.length; p += 4) {
      if (!data[p]) continue;
      const y = Math.floor(p / 512);
      top = Math.min(top, y);
      bottom = y;
    }
    id(version + 'Height').textContent = (bottom - top + 1) + ' px';
  }
  id('body').click();
  setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
}

const page = `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>十九 · 半盔与佩剑</title>
<style>
:root{color-scheme:dark;--gold:#e8ba7e;--paper:#f7eddf;--line:#584852;--dim:#bdaea1}
*{box-sizing:border-box}
body{margin:0;background:#29242b;color:var(--paper);font:15px/1.45 "Microsoft YaHei","PingFang SC",sans-serif}
main{max-width:1172px;margin:auto;padding:18px 16px;min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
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
.gray canvas,.gray #mount img{filter:grayscale(1)}
#showMount,#closeMount{color:var(--gold);border-color:#be986b}
#mount{background:#29242b;color:var(--paper);padding:14px;margin:auto;border:1px solid #ab895f;border-radius:6px;width:max-content;max-width:calc(100vw - 4px);max-height:calc(100svh - 4px)}
#mount::backdrop{background:#151017db}
#mount header{border:0}
#mount h2{font-size:clamp(15px,2vw,21px);margin:0;font-weight:500}
#mount img{image-rendering:pixelated;display:block;width:var(--mount-width);height:auto}
#mount figcaption{display:grid;grid-template-columns:repeat(3,1fr);font-size:clamp(12px,1.5vw,14px);color:var(--dim)}
#mount span:last-child{color:var(--gold)}
.viewport{overflow:auto;max-height:var(--available);scrollbar-width:none;outline:1px solid #806855;background:#201d23}
.viewport::-webkit-scrollbar{display:none}
canvas{image-rendering:pixelated;display:block;margin:auto;width:var(--width);height:var(--height)}
figcaption{text-align:center;font-size:14px;color:var(--dim);padding-top:7px;white-space:nowrap}
figure:last-child figcaption{color:var(--gold)}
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
 #crops{width:100%}
 #crops button{padding:0 3px}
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
  <h1><span>十九</span> · 半盔与佩剑</h1>
  <nav aria-label="画面">
    <div id="modes" class="group" role="group" aria-label="对比方式">
      <button value="v10_tall" aria-pressed="false" aria-keyshortcuts="1" title="按 1 单看上一版">v10 E</button>
      <button value="v11" aria-pressed="false" aria-keyshortcuts="2" title="按 2 单看新版">v11</button>
      <button value="both" aria-pressed="true" aria-keyshortcuts="3" title="按 3 并排对照">并排</button>
    </div>
    <div class="group" role="group" aria-label="背景">
      <button id="plain" aria-pressed="true">浅底</button>
      <button id="court" aria-pressed="false">庭院</button>
    </div>
  </nav>
</header>
  <nav class="inspect" aria-label="查看细节">
    <div class="group" id="crops" role="group" aria-label="画面范围">
      <button id="body" value="body" aria-pressed="true" aria-keyshortcuts="B" title="按 B 查看全身">全身</button>
      <button id="head" value="head" aria-pressed="false" aria-keyshortcuts="H" title="按 H 查看头盔">头盔</button>
      <button id="sword" value="sword" aria-pressed="false" aria-keyshortcuts="W" title="按 W 查看佩剑">佩剑</button>
    </div>
    <div class="tools">
      <button id="showMount" aria-haspopup="dialog" aria-keyshortcuts="4" title="按 4 对照前臂遮挡的鞘口">鞘口分解</button>
      <button id="gray" aria-pressed="false">灰度</button>
      <select id="zoom" aria-label="倍率">
        <option value="0" id="auto">自动</option>
        ${[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(n => '<option value="' + n + '">' + n + '×</option>').join('')}
      </select>
    </div>
  </nav>
<section id="stage" class="dual" aria-label="静立预览">
  <figure><div class="viewport"><canvas id="v10_tall" aria-label="v10 方案 E"></canvas></div><figcaption>v10 E · <span id="v10_tallHeight"></span></figcaption></figure>
  <figure><div class="viewport"><canvas id="v11" aria-label="v11 新版"></canvas></div><figcaption>v11 · <span id="v11Height"></span></figcaption></figure>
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
<dialog id="mount" aria-labelledby="mountHeading">
  <header><h2 id="mountHeading">鞘口与左手 · 静立首帧</h2><button id="closeMount" autofocus>返回</button></header>
  <figure>
    <img src="${mount}" alt="对照两版佩剑，中央隐去新版左手和前臂，露出护手与剑鞘的连接处">
    <figcaption><span>v10 E</span><span>v11 隐去前臂</span><span>v11</span></figcaption>
  </figure>
</dialog>
<div hidden>
<img id="v10_tallSheet" alt="" src="${previous.sheet}">
<img id="v10_tallCourt" alt="" src="${previous.court}">
<img id="v11Sheet" alt="" src="${current.sheet}">
<img id="v11Court" alt="" src="${current.court}">
</div>
<script>
window.addEventListener('load', () => (${player.toString()})(${JSON.stringify(durations)}));
</script>
</html>`;
fs.writeFileSync(file('v11', 'preview.html'), page);
