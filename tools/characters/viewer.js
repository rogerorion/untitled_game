const $=sel=>document.querySelector(sel);
const chapters=['序章 · 丰收祭','第一章 · 十九','第二章 · 磨剑声'];
const list=$('#roster'), track=$('#track'), compare=$('#compare'), toggle=$('#toggle');
const modes=[...document.querySelectorAll('[data-mode]')];
let first=0, second=3, dual=false, mode='idle', playing=true, progress=0, last=null;
const scenes=[];
const entries=people.map((p,i)=>{
  if(i===0||people[i-1].chapter!==p.chapter){
    const heading=document.createElement('div');
    heading.className='chapter';heading.textContent=chapters[p.chapter];list.append(heading);
  }
  const b=document.createElement('button');
  b.className='entry';
  b.innerHTML='<canvas width="42" height="42" aria-hidden="true"></canvas><span></span><i class="mark"></i>';
  b.querySelector('span').textContent=p.name;
  const ctx=b.firstChild.getContext('2d');
  ctx.translate(21,p.id==='pope'?13:5);
  paintActor(ctx,p.id,'idle',0);
  b.onclick=()=>select(i);list.append(b);
  return b;
});
function makeScene(index) {
  const fig=document.createElement('figure');
  fig.className='scene';
  fig.innerHTML='<canvas class="world" width="320" height="240" aria-hidden="true"></canvas>'+
    '<div class="shadow"></div><canvas class="sprite" width="128" height="128"></canvas>'+
    '<div class="frame"><i></i><i></i><i></i><i></i></div><div class="place"></div>'+
    '<select class="pick"></select><figcaption class="caption"></figcaption>';
  const pick=fig.querySelector('.pick');
  pick.setAttribute('aria-label',index?'右侧角色':'左侧角色');
  people.forEach(p=>pick.add(new Option(p.name)));
  pick.onchange=()=>select(pick.selectedIndex,index);
  if(!index)for(const dir of [-1,1]){
    const b=document.createElement('button');
    b.id=dir===-1?'prev':'next';b.className='arrow';
    b.setAttribute('aria-label',dir===-1?'上一位':'下一位');
    b.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 4 7 12 15 20"/></svg>';
    if(dir===1)b.firstChild.style.transform='scaleX(-1)';
    b.onclick=()=>step(dir);fig.append(b);
  }
  $('#scenes').append(fig);
  const sprite=fig.querySelector('.sprite');
  const scene={fig,pick,sprite,ctx:sprite.getContext('2d'),chapter:-1};
  scenes.push(scene);
  new ResizeObserver(()=>{
    const {clientWidth:w,clientHeight:h}=fig;
    if(!w||!h)return;
    const scale=Math.min(w/122,h/135);
    const zoom=scale>=3?Math.floor(scale):scale;
    fig.style.setProperty('--size',128*zoom+'px');
  }).observe(fig);
}
makeScene(0);makeScene(1);
function info(p) {
  $('#folio').textContent='Nº  '+String(first+1).padStart(2,'0')+'   /   13';
  for(const key of ['name','story','role','note'])$('#'+key).textContent=p[key];
  $('#cue').textContent='标志动作 · '+p.action;
  $('#gear').replaceChildren(...p.gear.split('　').map(text=>{
    const span=document.createElement('span');span.textContent=text;return span;
  }));
  $('#colors').replaceChildren(...p.colors.split(' ').map(c=>{
    const span=document.createElement('span');span.title=span.style.background='#'+c;return span;
  }));
  $('.paper').scrollTop=0;
}
function select(i,slot=0){
  if(slot===0){
    if(i===second) second=first;
    first=i;
  }else{
    if(i===first) first=second;
    second=i;
  }
  if(!dual)second=first===10?12:first===12?10:first===0?3:0;
  entries.forEach((b,j)=>{
    b.setAttribute('aria-current',String(j===first));b.classList.toggle('other',dual&&j===second);
  });
  const current=entries[slot?second:first],a=list.getBoundingClientRect(),b=current.getBoundingClientRect();
  if(b.bottom>a.bottom||b.top<a.top||b.left<a.left||b.right>a.right)
    current.scrollIntoView({block:'nearest',inline:'nearest'});
  if(progress===1&&!playing)play(true);
  info(people[first]);
  refresh();
}
function step(dir){select((first+dir+people.length)%people.length)}
function refresh(){
  scenes[1].fig.hidden=!dual;
  for(let k=0;k<(dual?2:1);k++){
    const s=scenes[k],i=k?second:first,p=people[i];
    s.pick.hidden=!dual;s.pick.selectedIndex=i;
    s.fig.querySelector('.place').textContent=chapters[p.chapter];
    if(s.chapter!==p.chapter){landscape(s.fig.querySelector('.world'),p.chapter);s.chapter=p.chapter;}
    const label=mode==='pose'?p.action:mode==='walk'?'行走':p.id==='shell'?'静立 · 无息':'静立 · 呼吸';
    const caption=(p.id==='boy'&&mode!=='pose'?'生前 · ':'')+label;
    s.caption=s.fig.querySelector('.caption');
    s.caption.textContent=caption;
    s.sprite.setAttribute('aria-label',p.name+' · '+caption);
  }
  modes.forEach(b=>b.setAttribute('aria-pressed',String(mode===b.dataset.mode)));
  progress=0;last=null;
  draw();
}
function showingLesson(){
  return mode==='pose'&&(people[first].id==='elder'||dual&&people[second].id==='elder');
}
function draw(){
  for(let k=0;k<(dual?2:1);k++){
    const {ctx,caption}=scenes[k], {id,action}=people[k?second:first];
    if(id==='xix'&&mode==='pose'){
      const phase=progress<.42?'收紧绑带':progress<.76?'侧身迎战':'松肩垂剑';
      if(caption.textContent!==phase)caption.textContent=phase;
    }else if(id==='boy'&&mode==='pose'){
      const phase=progress<.32?'披甲跪守':progress<.54?'报晓 · 凝霜':progress<.94?'十九合盔':'守夜已尽';
      if(caption.textContent!==phase)caption.textContent=phase;
    }else if(id==='elder'&&mode==='pose'){
      const phase=progress<offerEnd?'递出剑柄':action;
      if(caption.textContent!==phase)caption.textContent=phase;
    }
    ctx.clearRect(0,0,128,128);
    ctx.save();ctx.translate(id==='boy'&&mode==='pose'?48:64,22);
    // In the comparison, the cast copies the drill but never the greeting.
    paintActor(ctx,id,mode,id==='shell'&&showingLesson()?drillTime(progress):progress);
    ctx.restore();
  }
  track.value=Math.round(1000*progress);track.style.setProperty('--t',progress*100+'%');
}
function play(next) {
  if(next&&progress>=1)progress=0;
  playing=next;last=null;
  toggle.title=playing?'暂停':'播放';
  toggle.setAttribute('aria-label',toggle.title);
  toggle.firstChild.firstChild.setAttribute('href',playing?'#pause':'#play');
}
function tick(now){
  if(playing&&(last===null||now-last>=40)){
    const vigil=mode==='pose'&&(people[first].id==='boy'||dual&&people[second].id==='boy');
    const breathing=dual?3600:({elder:4400,farmer:2800,pope:4200,debtor:3000})[people[first].id]||3600;
    const soloWatch=!dual&&people[first].id==='xix';
    const actionMs=vigil?5100:showingLesson()?lessonMs:soloWatch?watchPoseMs:poseMs;
    const duration=mode==='walk'?920:mode==='pose'?actionMs:breathing;
    progress+=last===null?0:Math.min(120,now-last)/duration;
    last=now;
    if(progress>=1){
      if(vigil){progress=1;play(false);}else progress%=1;
    }
    draw();
  }
  requestAnimationFrame(tick);
}
compare.onclick=()=>{
  dual=!dual;document.body.classList.toggle('dual',dual);
  compare.setAttribute('aria-pressed',String(dual));
  compare.lastChild.textContent=dual?'退出对照':'双人对照';
  select(first);
};
$('#gray').onclick=e=>e.currentTarget.setAttribute('aria-pressed',String(document.body.classList.toggle('gray')));
modes.forEach(b=>b.onclick=()=>{mode=b.dataset.mode;play(true);refresh();});
toggle.onclick=()=>play(!playing);
$('#again').onclick=()=>{progress=0;play(true);draw();};
track.oninput=()=>{play(false);progress=track.value/1000;draw();};
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('select')||e.repeat)return;
  if(e.code==='Space'){e.preventDefault();play(!playing);}
  else if(e.key==='Escape'&&dual)compare.click();
  else if(!e.target.matches('input')&&['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault();step(e.key==='ArrowLeft'?-1:1);
  }
});
select(0);
requestAnimationFrame(tick);
