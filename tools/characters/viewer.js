const $=s=>document.querySelector(s);
const chapters=['序章 · 丰收祭','第一章 · 十九','第二章 · 磨剑声'];
const list=$('#roster'),seek=$('#track'),compare=$('#compare'),toggle=$('#toggle'),search=$('#search');
const modes=[...document.querySelectorAll('[data-mode]')],tabs=[...document.querySelectorAll('.tabs button')];
const yardButton=$('[data-mode="yard"]');
const visor=$('#visor'),visorButtons=[...visor.querySelectorAll('button')];
const facings={down:'正面',left:'向左',right:'向右',up:'背面'};
const facing=document.createElement('select');
facing.id='facing';facing.hidden=true;
for(const [value,label] of Object.entries(facings))facing.add(new Option(label,value));
facing.onchange=()=>refresh();
$('.modes').append(facing);
const kind=$('#kind');
const heads=[],scenes=[],columns=12;
let first=people.findIndex(p=>p.id==='xix'),second=people.findIndex(p=>p.id==='boy'),dual=false,mode='idle',chapter=-1;
let closeup=false,playing=true,position=0,last=null,driver,visible=[];
let visorState='open';
function appearance(p){return visorState==='closed'&&p.closed?p.closed:p}
function portrait(p,ctx){
  const {sheet}=appearance(p);
  ctx.clearRect(0,0,42,42);
  if(sheet.naturalWidth)ctx.drawImage(sheet,...p.crop,42,42,0,0,42,42);
}
function setDownload(p){
  const {image,file}=appearance(p);
  $('#save').href=image;$('#save').download=file;
}
const number=i=>String(i).padStart(2,'0');
function frameStarts(durations,period){
  let time=0;
  return durations.map(ms=>{
    const start=time/period;
    time+=ms;
    return start;
  });
}
const entries=people.map((p,i)=>{
  if(p.idleDurations)p.idleStarts=frameStarts(p.idleDurations,p.idle);
  if(p.yard){
    const yard=p.yard,times=yard.frames.map(f=>f.ms);
    yard.duration=times.reduce((sum,ms)=>sum+ms,0);
    yard.starts=frameStarts(times,yard.duration);
    function layer(src){
      const img=new Image();
      img.onload=()=>{if(i===first&&mode==='yard')draw(true)};
      img.src=src;return img;
    }
    for(const key of ['ground','shadows','transfer'])yard[key]=layer(yard[key]);
    // The two versions share the same route, timing and background.
    if(p.closed)p.closed.yard={ground:yard.ground,shadows:layer(p.closed.shadows),transfer:layer(p.closed.transfer)};
  }
  if(!heads[p.chapter]){
    const h=document.createElement('div');h.className='chapter';h.textContent=chapters[p.chapter];
    list.append(h);heads[p.chapter]=h;
  }
  const b=document.createElement('button');
  b.className='entry';b.innerHTML='<canvas width="42" height="42" aria-hidden="true"></canvas><span></span><i class="mark"></i>';
  const title=b.querySelector('span');
  title.className='entryname';title.textContent=p.name;
  if(p.kind!=='正篇'){
    const label=document.createElement('small');label.textContent=p.kind;title.append(label);
  }
  b.title=[p.name,p.kind,p.role].join(' · ');
  for(const look of p.closed?[p,p.closed]:[p]){
    const img=look.sheet=new Image();
    img.onload=()=>{
      if(appearance(p)!==look)return;
      portrait(p,b.firstChild.getContext('2d'));
      if(i===first||dual&&i===second)draw(true);
    };
    img.src=look.image;
  }
  b.onclick=()=>select(i); list.append(b);return b;
});
function makeScene(index){
  const fig=document.createElement('figure');fig.className='scene';
  fig.innerHTML='<canvas class="world" width="320" height="240" aria-hidden="true"></canvas>'+
    '<div class="shadow"></div><canvas class="sprite"></canvas>'+
    '<div class="frame"><i></i><i></i><i></i><i></i></div><div class="place"></div>'+
    '<select class="pick"></select><figcaption class="caption"></figcaption>';
  const pick=fig.querySelector('select');
  pick.setAttribute('aria-label',index?'右侧角色':'左侧角色');
  for(let ch=0;ch<3;ch++){
    const g=document.createElement('optgroup');g.label=chapters[ch];
    people.filter(p=>p.chapter===ch).forEach(p=>g.append(new Option(p.kind==='正篇'?p.name:p.name+' · '+p.kind)));pick.append(g);
  }
  pick.onchange=()=>select(pick.selectedIndex,index);
  if(!index)for(const dir of [-1,1]){
    const b=document.createElement('button');b.id=dir===-1?'prev':'next';b.className='arrow';
    b.setAttribute('aria-label',dir===-1?'上一位':'下一位');
    b.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 4 7 12 15 20"/></svg>';
    if(dir===1)b.firstChild.style.transform='scaleX(-1)';
    b.onclick=()=>step(dir);fig.append(b);
  }
  $('#scenes').append(fig);
  const sprite=fig.querySelector('.sprite');
  scenes.push({fig,pick,sprite,ctx:sprite.getContext('2d'),chapter:-1});
  new ResizeObserver(layoutScenes).observe(fig);
}
function layoutScenes(){
  const panes=scenes.slice(0,dual?2:1);
  const w=Math.min(...panes.map(s=>s.fig.clientWidth)),h=panes[0].fig.clientHeight;
  if(!w||!h)return;
  const grids=panes.map((_,i)=>people[i?second:first].frame||defaultFrame);
  // Compare at one zoom and ground line, even with asymmetric padding.
  // Keep the original framing when neither figure needs extra room.
  const extended=grids.some(g=>g!==defaultFrame);
  const above=Math.max(...grids.map(g=>g.anchor[1]));
  const below=Math.max(...grids.map(g=>g.height-g.anchor[1]));
  const side=Math.max(...grids.map(g=>Math.max(g.anchor[0],g.width-g.anchor[0])));
  const top=dual?64:48,bottom=46;
  const fit=extended?Math.min((w-(dual?16:76))/(2*side),(h-top-bottom)/(above+below)):Math.min(w/112,h/133);
  const scale=fit>=3?Math.floor(fit):Math.max(0.01,fit);
  const feet=extended?Math.max(top+above*scale,Math.min(h*.83,h-bottom-below*scale)):h*.83;
  const zoom=Math.max(1,Math.floor(Math.min(w-32,h-128)/42));
  for(const [k,{fig}] of panes.entries()){
    const {width,height,anchor:[ax,ay]}=grids[k];
    const css=(name,value)=>fig.style.setProperty('--'+name,value+'px');
    css('feet',feet);
    css('frame-w',width*scale);css('frame-h',height*scale);
    css('offset-x',-ax*scale);css('offset-y',-ay*scale);
    css('shadow-w',defaultFrame.width*.47*scale);
    css('portrait',42*zoom);
    css('yard-width',688*Math.min(w/344,h/256));
  }
}
makeScene(0);makeScene(1);
function filter(){
  const q=search.value.trim().toLowerCase();visible=[];
  entries.forEach((b,i)=>{
    const p=people[i];
    b.hidden=(chapter>=0&&chapter!==p.chapter)||(kind.value!==''&&kind.value!==p.kind)||
      ![p.kind,p.name,p.role,p.gear,p.model,p.id,p.story,p.note,chapters[p.chapter]].join(' ').toLowerCase().includes(q);
    if(!b.hidden)visible.push(i);
  });
  heads.forEach((h,ch)=>h.hidden=!visible.some(i=>people[i].chapter===ch));
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(chapter===i-1)));
  $('#total').textContent=visible.length===people.length?people.length:visible.length+' / '+people.length;
  $('#empty').hidden=visible.length>0;
  list.scrollTop=0; list.scrollLeft=0;
  if(visible.length)select(visible.includes(first)?first:visible[0]);
}
tabs.forEach((b,i)=>b.onclick=()=>{chapter=i-1;filter()});search.oninput=filter;kind.onchange=filter;
function info(p){
  const {width,height}=p.frame||defaultFrame;
  $('#dimensions').textContent=width+' × '+height+' 像素';
  const mini=$('#actual');
  mini.width=width;mini.height=height;
  $('#folio').textContent='Nº  '+number(first+1)+'   /   '+people.length+'　·　'+p.model;
  for(const key of ['name','story','role','note'])$('#'+key).textContent=p[key];
  $('#name').classList.toggle('long',p.name.length>5);
  $('#cue').textContent='姿态与步幅';
  $('#gear').replaceChildren(...p.gear.split('　').map(x=>{const n=document.createElement('span');n.textContent=x;return n}));
  $('#colors').replaceChildren(...p.colors.map(c=>{const n=document.createElement('span');n.title=n.style.background=c;return n}));
  $('#kindLabel').textContent=p.kind;
  const later=$('#later');
  later.open=false;later.hidden=!p.later;
  later.querySelector('summary').textContent=p.later?.[0]||'';
  later.querySelector('p').textContent=p.later?.[1]||'';
  const extra=$('#study');
  extra.hidden=!p.study;extra.open=false;
  if(p.study){
    extra.querySelector('summary').textContent=(p.id==='shore'?'右肩细节对照':p.study.title)+' · 静态附图';
    const img=extra.querySelector('img');img.alt=p.study.title;img.src=p.study.image;
    extra.querySelector('figcaption').textContent=p.id==='shore'?'从左至右　旧铁、湿石膏、新铁':'';
  }
  setDownload(p);
  $('.paper').scrollTop=0;
}
function select(i,slot=0){
  if(slot===0){
    if(i===second)second=first;
    first=i;
  }else{
    if(i===first)first=second;
    second=i;
  }
  if(!dual){
    const pair={towpath:'wounded',king:'envoy',envoy:'king',cooper:'mender',mender:'cooper',groom:'parent',parent:'groom',bride:'groom',caller:'runner',runner:'caller',weigher:'grain',porter:'weigher',debtor:'hauler',hauler:'debtor',baker:'market',market:'baker',sower:'farmer',neighbor:'parent',slicer:'loaf',wounded:'xix',shore:'shell',boatman:'ferry',ferry:'boatman',xix:'boy',boy:'xix',elder:'shell',shell:'elder',axe:'fork',fork:'axe',young:'xix',mother:'young',grain:'lamp',lamp:'grain',lid:'pull',pull:'lid',monk:'novice',novice:'monk',front:'rear',rear:'front',cadet:'partner',partner:'cadet',older:'younger',younger:'older',recruit:'xix',lookout:'fork',flute1:'flute2',flute2:'flute3',flute3:'flute1',sister:'boy',cobbler:'boy'};
    const j=people.findIndex(p=>p.id===pair[people[first].id]);second=j<0?people.findIndex(p=>p.id==='xix'):j;
  }
  entries.forEach((b,j)=>{
    b.setAttribute('aria-current',String(j===first));b.classList.toggle('other',dual&&j===second);
  });
  const current=entries[slot?second:first],a=list.getBoundingClientRect(),b=current.getBoundingClientRect();
  if(!current.hidden){
    if(b.bottom>a.bottom)list.scrollTop+=b.bottom-a.bottom+7;
    if(b.top<a.top)list.scrollTop+=b.top-a.top-7;
    if(b.left<a.left||b.right>a.right)list.scrollLeft+=b.left-a.left-7;
  }
  info(people[first]);refresh();
}
function step(dir){
  if(!visible.length)return;
  const i=visible.indexOf(first);select(visible[i<0?0:(i+dir+visible.length)%visible.length]);
}
function refresh(){
  scenes[1].fig.hidden=!dual;
  visor.hidden=!(people[first].closed||dual&&people[second].closed);
  for(const b of visorButtons)b.setAttribute('aria-pressed',String(visorState===b.dataset.visor));
  yardButton.hidden=dual||!people[first].yard;
  if(mode==='yard'&&yardButton.hidden){mode='walk';position=0;}
  const walker=mode==='walk'&&[people[first],dual&&people[second]].find(p=>p.walkRows);
  facing.hidden=!walker;
  if(walker){
    facing.title=walker.name+'的行走方向';
    facing.setAttribute('aria-label',facing.title);
  }
  for(let k=0;k<(dual?2:1);k++){
    const s=scenes[k],i=k?second:first,p=people[i];
    s.pick.hidden=!dual;s.pick.selectedIndex=i;
    s.fig.classList.toggle('yard',mode==='yard');
    s.fig.querySelector('.place').textContent=mode==='yard'?'仓前小院':chapters[p.chapter];
    if(s.chapter!==p.chapter){landscape(s.fig.querySelector('.world'),p.chapter);s.chapter=p.chapter;}
    let label=(p.kind==='册页'||p.kind==='备选'?'造型参考 · ':'')+(mode==='walk'?(p.id==='infant'?'行走 · 随行':'行走'):p.id==='shell'?'静立 · 无息':'静立');
    if(mode==='yard')label='场景行走';
    if(p===walker)label+=' · '+facings[facing.value];
    if(p.closed)label+=visorState==='closed'?' · 合盔':' · 开盔';
    s.fig.querySelector('.caption').textContent=(dual?'':p.name+'　·　')+label;
    s.sprite.setAttribute('aria-label',p.name+' · '+label);
  }
  modes.forEach(b=>b.setAttribute('aria-pressed',String(mode===b.dataset.mode)));
  // Keep both poses at the same cycle phase. A timed idle controls the
  // scrubber even on the right so that all of its frames are reachable.
  driver=dual&&mode==='idle'&&people[second].idleStarts?people[second]:people[first];
  seek.max=(startsFor(driver)?.length??columns)-1;
  seek.setAttribute('aria-label',driver.name+'动作进度');
  layoutScenes();
  last=null;draw(true);
}
function startsFor(p){
  if(mode==='yard')return p.yard.starts;
  if(mode==='idle')return p.idleStarts;
}
function frameAt(p){
  const starts=startsFor(p);
  if(!starts)return Math.min(columns-1,Math.floor(position*columns));
  let frame=0;
  while(frame+1<starts.length&&position>=starts[frame+1])frame++;
  return frame;
}
function draw(force=false){
  for(let k=0;k<(dual?2:1);k++){
    const scene=scenes[k],{ctx}=scene,p=people[k?second:first],frame=frameAt(p);
    if(!force&&scene.painted===frame)continue;
    scene.painted=frame;
    const step=mode==='yard'?p.yard.frames[frame]:null;
    const look=appearance(p);
    const sheet=step?.row===null?look.yard.transfer:look.sheet;
    const row=step?(step.row??0):mode==='walk'?(p.walkRows?.[facing.value]??1):(p.idleRows?.[Math.floor(frame/columns)]??0);
    const {width,height,anchor:[ax,ay]}=p.frame||defaultFrame;
    const x=(step?step.col:frame%columns)*width,y=row*height;
    const [w,h]=closeup?[42,42]:step?[688,512]:[width,height];
    if(ctx.canvas.width!==w||ctx.canvas.height!==h){ctx.canvas.width=w;ctx.canvas.height=h;}
    ctx.clearRect(0,0,w,h);
    if(step&&!closeup){
      const {ground,shadows}=look.yard;
      if(ground.naturalWidth)ctx.drawImage(ground,0,0);
      if(shadows.naturalWidth)ctx.drawImage(shadows,frame%columns*144,Math.floor(frame/columns)*52,144,52,step.x-44,step.y-13,144,52);
      if(sheet.naturalWidth)ctx.drawImage(sheet,x,y,width,height,step.x-ax,step.y-ay,width,height);
    }else{
      const idle=step?p.idleRows.includes(step.row):mode==='idle';
      const [sx,sy]=closeup?(!idle&&p.walkCrop?p.walkCrop:p.crop):[0,0];
      if(sheet.naturalWidth)ctx.drawImage(sheet,x+sx,y+sy,w,h,0,0,w,h);
    }
    if(!k){
      const mini=$('#actual').getContext('2d');mini.clearRect(0,0,width,height);
      if(sheet.naturalWidth)mini.drawImage(sheet,x,y,width,height,0,0,width,height);
    }
    if(p===driver){
      const count=Number(seek.max)+1;
      $('#counter').textContent=number(frame+1)+' / '+count;
      seek.value=frame;seek.style.setProperty('--t',100*frame/(count-1)+'%');
      seek.setAttribute('aria-valuetext','第 '+(frame+1)+' 帧，共 '+count+' 帧');
    }
  }
}
function play(next){
  playing=next;last=null;
  toggle.title=playing?'暂停':'播放';toggle.setAttribute('aria-label',toggle.title);
  toggle.querySelector('use').setAttribute('href',playing?'#pause':'#play');
}
function tick(now){
  if(playing){
    const duration=mode==='yard'?driver.yard.duration:driver[mode];
    const delta=last===null?0:now-last;
    if(startsFor(driver))position=((position*duration+delta)%duration)/duration;
    else position=(position+Math.min(120,delta)/duration)%1;
    last=now;draw();
  }
  requestAnimationFrame(tick);
}
compare.onclick=()=>{
  dual=!dual;document.body.classList.toggle('dual',dual);
  compare.setAttribute('aria-pressed',String(dual));
  compare.lastChild.textContent=dual?'退出对照':'双人对照';select(first);
};
$('#closeup').onclick=e=>{
  closeup=document.body.classList.toggle('closeup');
  e.currentTarget.setAttribute('aria-pressed',String(closeup));
  draw(true);
};
$('#gray').onclick=e=>e.currentTarget.setAttribute('aria-pressed',String(document.body.classList.toggle('gray')));
for(const b of visorButtons)b.onclick=()=>{
  if(visorState===b.dataset.visor)return;
  visorState=b.dataset.visor;
  const i=people[first].closed?first:second;
  portrait(people[i],entries[i].firstChild.getContext('2d'));
  if(i===first)setDownload(people[i]);
  refresh();
};
modes.forEach(b=>b.onclick=()=>{
  if(b===yardButton&&closeup)$('#closeup').click();
  mode=b.dataset.mode;position=0;play(true);refresh();
});
toggle.onclick=()=>play(!playing);
$('#again').onclick=()=>{position=0;play(true);draw()};
seek.onpointerdown=()=>play(false);
seek.oninput=()=>{
  play(false);
  const frame=Number(seek.value);
  position=startsFor(driver)?.[frame]??frame/columns;
  draw();
};
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('select,#search,summary')||e.repeat)return;
  if(e.code==='Space'&&!e.target.matches('button')){e.preventDefault();play(!playing)}
  else if(e.key==='Escape'&&dual)compare.click();
  else if(!e.target.matches('input')&&['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault();step(e.key==='ArrowLeft'?-1:1);
  }
});
filter();play(true);requestAnimationFrame(tick);
