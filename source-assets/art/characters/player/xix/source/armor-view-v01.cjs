'use strict';

// Both versions are the actual exports, sampled on one clock and one crop.
module.exports = function preview(original, candidate, idleDurations, previous, version, closed, previousClosed) {
  if (idleDurations.length !== 38 || idleDurations.some(ms => !Number.isFinite(ms) || ms <= 0) ||
      idleDurations.reduce((sum, ms) => sum + ms, 0) !== 7000) {
    throw Error('请核对十九 v14 正面静立时序');
  }
  function sheet(data, key, cols, rows) {
    const png = data[key];
    if (png.readUInt32BE(16) !== cols * 128 || png.readUInt32BE(20) !== rows * 128) {
      throw Error('请核对十九帧表尺寸 ' + key);
    }
    return '<img hidden alt="" data-key="' + key + '" src="data:image/png;base64,' + png.toString('base64') + '">';
  }
  const titles = {
    v02:'护甲细化 v02', v03:'护甲与重靴 v03', v04:'侧背轮廓 v04', v05:'面罩、后腰与护胫 v05',
    v06:'活动面甲 v06', v07:'合盔细化 v07', v08:'合盔中脊与盔顶 v08', v09:'佩剑细化 v09',
    v10:'盔顶与面罩透气孔 v10', v11:'头盔背面横脊与竖脊 v11'
  };
  if (titles[version] && !previous) throw Error('护甲对照页缺少上版帧表');
  const reviseClosed = version === 'v07' || version === 'v08';
  const sword = version === 'v09';
  const openPose = {v09:[0, 0, 0], v10:[0, 0, 0], v11:[1, 3, 3]}[version];
  const compareOpen = Boolean(openPose);
  const visor = version === 'v06' || reviseClosed || compareOpen;
  if (visor && !closed) throw Error('面甲对照页缺少合盔帧表');
  if ((reviseClosed || compareOpen) && !previousClosed) throw Error('面甲对照页缺少上版合盔帧表');
  const title = titles[version] || '肩甲与护膝';
  const priorVersion = previous ? 'v' + String(Number(version.slice(1)) - 1).padStart(2,'0') : '';
  const baseline = previous ? (reviseClosed ? '合盔 ' : '上版试稿 ') + priorVersion : '原版';
  const current = previous ? '本次试稿 ' + version : '候选版';
  const initialPose = openPose ?? (visor ? [1, 2, 3] : version === 'v05' ? [1, 2, 7] : null);
  // Each detail can open at a specific pose [action, direction, zero-based frame].
  // Leave the boots on the frame being viewed so turns keep the same footfall.
  const details = sword ? [
    // Keep the moving chape in view. Change the horizontal crop only on a turn.
    {label:'佩剑特写', box:[52, 46, 50, 54], xByDirection:[52, 41, 39, 26],
     hint:'随朝向查看剑柄、护手和剑鞘', initial:true}
  ] : visor ? [
    {label:'头盔特写', box:[43, 5, 42, 42], hint:'保留当前方向和帧位', initial:true}
  ] : version === 'v05' ? [
    {label:'面罩', box:[46, 9, 36, 32], pose:[1, 2, 7], hint:'回到向右行走第 8 帧'},
    {label:'后腰', box:[42, 53, 44, 27], pose:[1, 2, 7], hint:'回到向右行走第 8 帧'},
    {label:'护胫', box:[39, 74, 50, 37], hint:'保留当前帧，可切换方向'}
  ] : version === 'v04' ? [
    {label:'侧背特写', box:[44, 32, 40, 46], pose:[1, 2, 7], hint:'回到向右行走第 8 帧', initial:true},
    {label:'背甲与腰带', box:[50, 39, 28, 35], hint:'保留当前方向和帧位'}
  ] : version === 'v03' ? [
    {label:'双肩', box:[37, 28, 54, 31], pose:[0, 0, 0], hint:'正面静立首帧'},
    {label:'侧背', box:[44, 31, 40, 48], pose:[1, 2, 7], hint:'向右行走第 8 帧'},
    {label:'后盔', box:[46, 8, 36, 34], pose:[1, 3, 0], hint:'背面行走首帧'},
    {label:'靴子', box:[39, 79, 50, 35], hint:'保留当前帧，可切换方向'}
  ] : previous ? [
    {label:'肩胸', box:[38, 32, 52, 31]}, {label:'腰胯', box:[43, 54, 42, 30]},
    {label:'手臂', box:[37, 33, 54, 46]}
  ] : [
    {label:'肩甲', box:[38, 32, 52, 27]}, {label:'护膝', box:[41, 67, 46, 29]}
  ];
  const buttons = details.map(({label, hint}) =>
    `<button${hint ? ' title="' + hint + '"' : ''}>${label}</button>`).join('');
  function sheets(data) {
    return sheet(data, 'idle', 38, 1) + sheet(data, 'walk', 12, 4) + sheet(data, 'stops', 4, 1);
  }
  function pane(data, label, letter, options) {
    const left = letter === 'A';
    const caption = options ? `<select id="${left ? 'baseline' : 'variant'}" aria-label="${left ? '左' : '右'}侧对照版本">
        ${Object.entries(options).map(([key, text]) => `<option value="${key}">${text}</option>`).join('')}
      </select>` : label;
    return `<figure>
      <figcaption><b>${letter}</b>${caption}</figcaption>
      <div class="mat"><canvas aria-label="${label}的十九"></canvas></div>
      ${sheets(data)}
    </figure>`;
  }
  // Closed-visor revisions share v06's raised visor. Embed it only once.
  const openLabel = compareOpen ? '开盔 ' + version : '开盔 v06', closedLabel = '合盔 ' + version;
  const references = compareOpen ? {previous:'开盔 ' + priorVersion, previousClosed:'合盔 ' + priorVersion, original:'正式版'}
                                 : previous ? {previous:baseline, original:'正式版'} : null;
  const leftOptions = reviseClosed || compareOpen ? {...references, open:openLabel, closed:closedLabel}
                                                  : {open:openLabel, ...references, closed:closedLabel};
  const rightOptions = compareOpen ? {open:openLabel, closed:closedLabel} : {closed:closedLabel, open:openLabel};
  const states = ['states', '开盔与合盔', 'open', 'closed'];
  const shortcuts = compareOpen ? [
    ['revisions', '开盔对照', 'previous', 'open'], ['lowered', '合盔对照', 'previousClosed', 'closed'],
    states, ['official', '正式版', 'original', 'open']
  ] : reviseClosed ? [
    ['revisions', '合盔修改前后', 'previous', 'closed'], states, ['official', '对照正式版', 'original', 'closed']
  ] : [states, ['revisions', '开盔修改前后', 'previous', 'open']];
  const [, , initialLeft, initialRight] = shortcuts[0];
  return `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>十九 · ${title}｜来年无我</title>
<style>
*{box-sizing:border-box}
:root{color-scheme:dark;--gold:#ebc184;--muted:#b4b8c5;--line:#424652;--paper:#f5e9d2}
body{margin:0;background:#171a22;color:var(--paper);font:14px/1.5 "Microsoft YaHei","PingFang SC",sans-serif}
main{width:min(1056px,96%);margin:clamp(12px,2.4vh,36px) auto}
header,.tools,.row,.playback,figcaption,footer{display:flex;align-items:center;gap:12px}
header,.tools,footer{justify-content:space-between;flex-wrap:wrap}
header{padding-bottom:14px;border-bottom:1px solid var(--line)}
h1{font:700 clamp(22px,3vw,29px)/1.3 "Songti SC","SimSun",serif;letter-spacing:.06em;margin:0}
h1 span{color:var(--gold)}
.tools{margin:14px 0}
.row{flex-wrap:wrap}
.set{display:flex;border:1px solid var(--line);border-radius:5px;overflow:hidden}
button,select{font:inherit;color:#dce0eb;background:#242935;border:0;cursor:pointer;min-height:36px;padding:5px 13px}
button:hover:not(:disabled),select:hover{background:#363c4a}
button[aria-pressed=true],button[aria-pressed=true]:hover:not(:disabled),#play:not(:disabled){background:var(--gold);color:#241b18;font-weight:600}
button:focus-visible,select:focus-visible{outline:2px solid white;outline-offset:-3px}
button:disabled,select:disabled{opacity:.5;cursor:default}
.board{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px}
figure{margin:0;background:#282e3b}
figcaption{padding:8px;justify-content:center;letter-spacing:.1em}
figcaption b{font:600 13px monospace;border:1px solid currentColor;padding:1px 5px}
.revised figcaption{height:52px;gap:6px;letter-spacing:.04em;white-space:nowrap}
figcaption select{color:var(--gold);border:1px solid var(--line);padding:4px 6px;min-width:0}
figure+figure figcaption{background:#50303a;color:#ffdb9c}
.mat{display:grid;place-items:center;height:clamp(330px,calc(100svh - 276px),560px);background:#e5dac6}
.dark .mat{background:#363d4c}
.gray canvas{filter:grayscale(1)}
canvas{display:block;image-rendering:pixelated}
.playback{margin:12px 0}
.playback .set{flex-shrink:0}
input{flex:1;min-width:0;cursor:pointer;accent-color:var(--gold);margin:0}
output,#scale{font:14px monospace;white-space:nowrap;color:var(--gold)}
select{border-radius:4px}
footer{color:var(--muted);font-size:13px;gap:6px}
@media(max-width:740px){
  main{width:calc(100% - 20px)}
  .tools,header,.row,.playback{gap:8px}
  .tools{margin:10px 0}
  .row,.playback{justify-content:space-between;flex-wrap:wrap;width:100%}
  button,select{font-size:13px;padding:5px clamp(6px,2vw,12px)}
  .revised figcaption{font-size:13px;padding:4px;gap:4px}
  .mat{height:clamp(238px,68vw,342px)}
  input{order:-1;flex-basis:100%;height:26px}
  .keys{display:none}
}
</style>
<main>
  <header>
    <h1><span>十九</span> · ${title}</h1>
    ${visor ? `<div id="comparison" class="set" role="group" aria-label="快捷对照">
      ${shortcuts.map(([id, text, a, b]) => `<button id="${id}" data-a="${a}" data-b="${b}">${text}</button>`).join('')}
    </div>` : ''}
    <div class="set">
      <button id="dark" aria-pressed="false">深色底</button>
      <button id="gray" aria-pressed="false">灰度</button>
    </div>
  </header>
  <div class="tools">
    <div class="row">
      <div id="action" class="set" role="group" aria-label="动作">
        <button>静立</button><button>行走</button><button>站定</button>
      </div>
      <div id="direction" class="set" role="group" aria-label="朝向">
        <button>正面</button><button>向左</button><button>向右</button><button>背面</button>
      </div>
    </div>
    <div class="set" id="crop" role="group" aria-label="取景">
      <button>全身</button>${buttons}<button>原寸</button>
    </div>
  </div>
  <div class="${previous ? 'board revised' : 'board'}">
    ${visor ? pane(candidate, leftOptions[initialLeft], 'A', leftOptions)
           : pane(previous || original, baseline, 'A', references)}
    ${visor ? pane(closed, rightOptions[initialRight], 'B', rightOptions)
           : pane(candidate, current, 'B')}
  </div>
  ${visor ? `<div hidden id="previous">${sheets(reviseClosed ? previousClosed : previous)}</div>` : ''}
  ${compareOpen ? `<div hidden id="previousClosed">${sheets(previousClosed)}</div>` : ''}
  ${previous ? `<div hidden id="original">${sheets(original)}</div>` : ''}
  <div class="playback">
    <div class="set">
      <button id="prev">上一帧</button><button id="play">播放</button><button id="next">下一帧</button>
    </div>
    <input type="range" min="0" max="37" step="1" value="0" aria-label="同步选帧" id="scrub">
    <output id="counter" for="scrub" aria-live="off"></output>
    <select id="rate" aria-label="播放速度">
      <option value=".25">0.25×</option><option value=".5">0.5×</option><option value="1" selected>1×</option>
    </select>
  </div>
  <footer>
    <span id="status">正在载入帧表…</span>
    <span class="keys">空格播放或暂停　← → 逐帧</span>
    <span id="scale"></span>
  </footer>
</main>
<script>
window.addEventListener('load', () => (${viewer.toString()})(${JSON.stringify(idleDurations)}, ${JSON.stringify(details)}, ${JSON.stringify(initialPose)}));
</script>
</html>`;
};

function viewer(idleDurations, details, initialPose) {
  const get = id => document.getElementById(id);
  const baseline = get('baseline');
  const sheetsOf = container => Object.fromEntries(Array.from(container.querySelectorAll('img'), img => [img.dataset.key, img]));
  const panels = Array.from(document.querySelectorAll('figure'), figure => ({
    mat: figure.querySelector('.mat'),
    ctx: figure.querySelector('canvas').getContext('2d'),
    sheets: sheetsOf(figure)
  }));
  if (Array.from(document.images).some(img => !img.naturalWidth)) {
    get('status').textContent = '有帧表未能载入，请重新导出对照页。';
    return;
  }
  const actions = ['idle', 'walk', 'stops'];
  const timings = [idleDurations, Array(12).fill(990 / 12), [Infinity]];
  const full = [28, 6, 72, 110];
  const crops = [full, ...details.map(detail => detail.box), full];
  const scrub = get('scrub');
  let action = 0, direction = 0, crop = 0, frame = 0, scale = 1;
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let last, elapsed = 0, request;

  function draw() {
    const [left, y, width, height] = crops[crop];
    const x = details[crop - 1]?.xByDirection?.[direction] ?? left;
    const col = action === 2 ? direction : frame;
    const row = action === 1 ? direction : 0;
    for (const {ctx, sheets} of panels) {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.drawImage(sheets[actions[action]], col * 128 + x, row * 128 + y, width, height,
                    0, 0, width * scale, height * scale);
    }
    const digits = n => String(n).padStart(2, '0');
    scrub.value = frame;
    scrub.setAttribute('aria-valuetext', '第 ' + (frame + 1) + ' 帧');
    get('counter').textContent = digits(frame + 1) + ' / ' + digits(timings[action].length);
  }

  function fit() {
    const [, , width, height] = crops[crop];
    const {mat} = panels[0];
    scale = crop === crops.length - 1 ? 1 : Math.max(1, Math.floor(Math.min(mat.clientWidth / width, mat.clientHeight / height)));
    for (const {ctx} of panels) {
      ctx.canvas.width = scale * width;
      ctx.canvas.height = scale * height;
      ctx.imageSmoothingEnabled = false;
    }
    get('scale').textContent = scale + '×';
    draw();
  }

  function tick(now) {
    const times = timings[action];
    elapsed += Math.max(0, now - last) * Number(get('rate').value);
    last = now;
    const old = frame;
    while (elapsed >= times[frame]) {
      elapsed -= times[frame];
      frame = (frame + 1) % times.length;
    }
    if (frame !== old) draw();
    request = requestAnimationFrame(tick);
  }

  function refresh() {
    const single = action === 2;
    scrub.max = timings[action].length - 1;
    for (const id of ['scrub', 'play', 'rate', 'prev', 'next']) get(id).disabled = single;
    get('play').textContent = !single && playing ? '暂停' : '播放';
    get('status').textContent = ['正面静立 · 7 秒一轮', '四向行走 · 0.99 秒一轮', '站定 · 单帧'][action];
    cancelAnimationFrame(request);
    if (playing && !single && !document.hidden) {
      last = performance.now();
      request = requestAnimationFrame(tick);
    }
    draw();
  }

  function seek(target) {
    if (action === 2) return;
    const n = timings[action].length;
    playing = false;
    elapsed = 0;
    frame = (target + n) % n;
    refresh();
  }
  function toggle() {
    if (action === 2) return;
    playing = !playing;
    refresh();
  }
  function choose(id, value) {
    if (id === 'crop') crop = value;
    if (id === 'direction') direction = value;
    const old = action;
    if (id === 'action') {
      action = value;
      if (action === 0) direction = 0;
    }
    // Only the front has an idle loop. Keep the same stride on a walk turn.
    if (action === 0 && direction !== 0) action = 2;
    if (action !== old) frame = elapsed = 0;
    const pose = id === 'crop' && details[crop - 1]?.pose;
    if (pose) {
      [action, direction, frame] = pose;
      elapsed = 0;
      playing = false;
    }
    for (const [group, choice] of Object.entries({action, direction, crop})) {
      Array.from(get(group).children).forEach((button, i) => button.setAttribute('aria-pressed', i === choice));
    }
    if (id === 'crop') fit();
    refresh();
  }
  for (const id of ['action', 'direction', 'crop']) {
    Array.from(get(id).children).forEach((button, i) => { button.onclick = () => choose(id, i); });
  }
  for (const id of ['dark', 'gray']) {
    get(id).onclick = () => get(id).setAttribute('aria-pressed', document.body.classList.toggle(id));
  }
  if (baseline) {
    // Keep a stable copy of the initial sheet references so that either
    // panel can change without resetting the pose, crop or playback clock.
    const variant = get('variant');
    const shortcuts = get('comparison')?.children;
    const versions = {
      original: sheetsOf(get('original')),
      previous: variant ? sheetsOf(get('previous')) : panels[0].sheets,
      open: panels[0].sheets,
      closed: panels[1].sheets
    };
    if (get('previousClosed')) versions.previousClosed = sheetsOf(get('previousClosed'));
    const select = (panel, menu) => {
      panel.sheets = versions[menu.value];
      panel.ctx.canvas.setAttribute('aria-label', menu.selectedOptions[0].textContent + '的十九');
    };
    const compare = (a, b) => {
      baseline.value = a;
      select(panels[0], baseline);
      if (variant) {
        variant.value = b;
        select(panels[1], variant);
        for (const button of shortcuts) {
          button.setAttribute('aria-pressed', a === button.dataset.a && b === button.dataset.b);
        }
      }
      draw();
    };
    baseline.onchange = () => compare(baseline.value, variant?.value);
    if (variant) {
      variant.onchange = baseline.onchange;
      for (const button of shortcuts) {
        button.onclick = () => compare(button.dataset.a, button.dataset.b);
      }
      const {a, b} = shortcuts[0].dataset;
      compare(a, b);
    } else baseline.value = 'previous';
  }
  get('prev').onclick = () => seek(frame - 1);
  get('next').onclick = () => seek(frame + 1);
  get('play').onclick = toggle;
  scrub.oninput = () => seek(Number(scrub.value));
  document.addEventListener('visibilitychange', refresh);
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.tagName === 'SELECT') return;
    if (e.key === ' ') {
      e.preventDefault();
      if (!e.repeat) toggle();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      seek(frame + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  window.addEventListener('resize', fit);
  if (initialPose) {
    [action, direction, frame] = initialPose;
    playing = false;
  }
  choose('crop', details.findIndex(detail => detail.initial) + 1);
}
