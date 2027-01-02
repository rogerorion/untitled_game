// node tools/characters/build.cjs (Node 22.2+). The HTML embeds its own PNG sheets.
const fs=require('node:fs'),path=require('node:path');
const surface=require('./raster.cjs');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const art=new Function(['pixels.js','figures.js','faces.js','ensemble.js','plates.js'].map(read).join('\n')+
  '\nreturn {paintActor,ensemble,dyes,study};')();
const size=128,frames=12,ground=105;
const master=path.resolve(__dirname,'../../source-assets/art/characters/player/xix/final');
const idleSource=path.join(master,'CHR_XIX_IDLE');
const timing=JSON.parse(fs.readFileSync(idleSource+'.json','utf8'));
if(timing.size!==size||timing.anchor.join()!==[size/2,ground].join()||
   !timing.durations.every(ms=>Number.isInteger(ms)&&ms>0)||
   timing.durations.reduce((sum,ms)=>sum+ms,0)!==timing.milliseconds)
  throw Error('Check CHR_XIX_IDLE frame grid, anchor and timing');
const walkSource=path.join(master,'CHR_XIX_WALK');
const stride=JSON.parse(fs.readFileSync(walkSource+'.json','utf8'));
if(stride.size!==size||stride.anchor.join()!==timing.anchor.join()||stride.columns!==frames||
   stride.rows.join()!=='down,left,right,up'||
   !Number.isInteger(stride.milliseconds)||stride.milliseconds<=0)
  throw Error('Check CHR_XIX_WALK frame grid, directions, anchor and timing');
// The visor changes the artwork only. Load both masters before writing anything.
function masters(suffix){
  const standing=surface.fromPng(fs.readFileSync(idleSource+suffix+'.png'));
  const walking=surface.fromPng(fs.readFileSync(walkSource+suffix+'.png'));
  if(standing.width!==size*timing.durations.length||standing.height!==size||
     walking.width!==size*frames||walking.height!==size*stride.rows.length)
    throw Error('Check XIX frame grid for '+(suffix||'open visor'));
  return {standing,walking};
}
const open=masters(''),closed=masters('_CLOSED');
const chapterLook=require('../../source-assets/art/characters/player/xix/source/chapters-v11.cjs');
const chapters=new Set(['recruit','wounded','towpath']);
const classic=new Set(['xix','boy','pope','priest','farmer','clerk','elder','shell','shore']);
const base={width:size,height:size,anchor:timing.anchor};
const portraitSize=42;

function checkPoint(id,key,point,width,height,extent=1){
  if(!Array.isArray(point)||point.length!==2||!point.every(Number.isSafeInteger)||
     point[0]<0||point[1]<0||point[0]+extent>width||point[1]+extent>height)
    throw Error(id+': invalid '+key+' in '+width+' x '+height+' frame');
}

function prepare(person){
  const p={...person};
  if(p.frame){
    const {width=size,height=size,anchor=[Math.floor(width/2),ground+height-size]}=p.frame;
    if(![width,height].every(n=>Number.isSafeInteger(n)&&n>=size))
      throw Error(p.id+': expected integer frame dimensions of at least '+size);
    checkPoint(p.id,'anchor',anchor,width,height);
    p.frame={width,height,anchor};
  }
  const {width,height,anchor:[ax,ay]}=p.frame||base;
  const offset=classic.has(p.id)||chapters.has(p.id)?0:p.lean+Math.round(p.lean*.52);
  const padding={xix:5,recruit:5,wounded:5,towpath:5,portrait:6,king:13,bride:10,pope:7,wave:11,sister:12,elder:5,farmer:5,roll:10,flute2:10}[p.id]
    ??(p.height<65?11:classic.has(p.id)?8:9);
  if(p.crop===undefined){
    // An inferred portrait near an edge may use less padding. Explicit
    // coordinates must fit as authored, never read into the next cell.
    const [x,y]=p.id==='infant'?[ax-30,ay-63]:[ax-portraitSize/2+offset,ay-p.height-padding];
    p.crop=[Math.max(0,Math.min(x,width-portraitSize)),Math.max(0,Math.min(y,height-portraitSize))];
  }
  checkPoint(p.id,'crop',p.crop,width,height,portraitSize);
  if(p.walkCrop!==undefined)checkPoint(p.id,'walkCrop',p.walkCrop,width,height,portraitSize);
  if(p.id==='xix'||chapters.has(p.id)){
    p.idle=timing.milliseconds;
    p.idleDurations=timing.durations;
    p.idleRows=Array.from({length:Math.ceil(p.idleDurations.length/frames)},(_,i)=>i?i+1:0);
    p.walkCrop??=p.crop;
  }
  if(p.id==='xix'){
    p.walk=stride.milliseconds;
    p.walkRows=Object.fromEntries(stride.rows.map((dir,i)=>[dir,i?p.idleRows.length+i:1]));
  }
  return p;
}

// Draw in a separate cell so a large weapon cannot spill into the next frame.
// The XIX sources retain their own original grid even when the atlas adds space.
function renderPage(p,masters=open){
  const {width,height,anchor:[ax,ay]}=p.frame||base;
  const rows=(p.idleRows?.length??1)+(p.walkRows?stride.rows.length:1);
  const page=surface(frames*width,rows*height);
  function render(walk,i,dir=0){
    const row=walk?(p.walkRows?.[stride.rows[dir]]??1):(p.idleRows?.[Math.floor(i/frames)]??0);
    const cell=surface(width,height);
    try{
      if(p.id==='xix'){
        cell.paste(walk?masters.walking:masters.standing,ax-base.anchor[0],ay-ground,1,i*size,dir*size,size,size);
      }else if(chapters.has(p.id)){
        cell.paste(chapterLook(p.id,open,i,walk),ax-base.anchor[0],ay-ground);
      }else{
        cell.translate(ax,ay);
        if(classic.has(p.id)){
          cell.translate(0,-78);art.paintActor(cell,p.id,walk?'walk':'idle',i/frames);
        }else art.ensemble(cell,p,walk,i/frames);
      }
    }catch(error){
      throw Error(p.id+' row '+row+' frame '+i+': '+error.message,{cause:error});
    }
    page.paste(cell,i%frames*width,row*height);
  }
  for(let i=0;i<(p.idleDurations?.length??frames);i++)render(0,i);
  for(let d=0;d<(p.walkRows?stride.rows.length:1);d++)for(let i=0;i<frames;i++)render(1,i,d);
  return page;
}

function overview(people){
  // Union relative to the feet, including asymmetric left and right margins.
  const grids=people.map(p=>p.frame||base);
  const ax=Math.max(...grids.map(g=>g.anchor[0])),ay=Math.max(...grids.map(g=>g.anchor[1]));
  const w=ax+Math.max(...grids.map(g=>g.width-g.anchor[0]));
  const h=ay+Math.max(...grids.map(g=>g.height-g.anchor[1]));
  const board=surface(10*w,Math.ceil(people.length/10)*h);
  board.fillStyle='#47444a';board.fillRect(0,0,board.width,board.height);
  const columns=11,scale=4,tile=portraitSize*scale,margin=16,rowGap=12;
  const counts=[0,1,2].map(ch=>people.filter(p=>p.chapter===ch).length);
  const rows=counts.map(n=>Math.ceil(n/columns));
  const faces=surface(columns*tile+2*margin,rows.reduce((a,b)=>a+b)*tile+2*margin+rowGap*2);
  faces.fillStyle='#1c1c20';faces.fillRect(0,0,faces.width,faces.height);
  function addAppearance(cell,p,index){
    const ch=p.chapter,local=index-counts.slice(0,ch).reduce((a,b)=>a+b,0);
    const row=Math.floor(local/columns),col=local%columns;
    const total=Math.min(columns,counts[ch]-row*columns);
    const x=margin+(col+(columns-total)/2)*tile;
    const y=margin+(rows.slice(0,ch).reduce((a,b)=>a+b,0)+row)*tile+ch*rowGap;
    const {width,height,anchor}=p.frame||base;
    board.paste(cell,index%10*w+ax-anchor[0],Math.floor(index/10)*h+ay-anchor[1],1,0,0,width,height);
    faces.fillStyle=(row+col)%2?'#353439':'#39383c';
    faces.fillRect(x+2,y+2,tile-4,tile-4);
    faces.paste(cell,x,y,scale,...p.crop,portraitSize,portraitSize);
    // Three-by-five numerals match the folio numbers in the viewer.
    const digits=[0x7b6f,0x2c97,0x73e7,0x73cf,0x5bc9,0x79cf,0x79ef,0x7249,0x7bef,0x7bcf];
    faces.fillStyle=['#dbbc81','#ce9383','#9ab4b1'][ch];
    for(const [i,d] of [...String(index+1).padStart(2,'0')].entries())
      for(let j=0;j<15;j++)if(digits[d]&(1<<(14-j)))
        faces.fillRect(x+9+8*i+j%3*2,y+9+Math.floor(j/3)*2,2,2);
  }
  return {board,faces,addAppearance};
}

// Finish all artwork and validate the embedded script before publishing files.
function build(roster,{sheetsOnly=false}={}){
  const sheets=roster.map(prepare);
  const {board,faces,addAppearance}=overview(sheets);
  const files=new Map();
  const write=(file,bytes)=>files.set('sprites/'+file,bytes);
  for(const [index,p] of sheets.entries()){
    const page=renderPage(p);
    if(p.id==='xix'){
      const png=renderPage(p,closed).png();
      p.closed={file:'xix-closed.png',image:'data:image/png;base64,'+png.toString('base64')};
      write(p.closed.file,png);
    }
    addAppearance(page,p,index);
    const png=page.png(),file=p.id+'.png';
    write(file,png);
    p.colors=[...art.dyes[p.coat].slice(1,4),...art.dyes[p.trim].slice(2,5)];
    const title={boy:'报晓 · 合盔前',back:'待核册 · 铁手套与末页',shell:'船棚 · 未干的石膏像',shore:'右肩 · 旧铁、湿像、新铁'}[p.id];
    if(title){
      const plate=surface(size,size);
      art.study(plate,p.id);
      const still=plate.png();
      write(p.id+'-study.png',still);
      p.study={title,image:'data:image/png;base64,'+still.toString('base64')};
    }
    Object.assign(p,{file,image:'data:image/png;base64,'+png.toString('base64')});
  }
  write('roster.png',board.png());
  write('faces.png',faces.png());
  write('index.json',JSON.stringify({size,frames,anchor:base.anchor,rows:['idle','walk'],milliseconds:'per loop',
    characters:sheets.map(({id,name,chapter,kind,model,file,closed,frame,idle,walk,idleRows,idleDurations,walkRows,crop,walkCrop})=>
      ({id,name,chapter,kind,model,file,closedFile:closed?.file,frame,idle,walk,idleRows,idleDurations,walkRows,crop:frame||idleRows?crop:undefined,walkCrop}))},null,2)+'\n');
  if(!sheetsOnly){
    const xix=sheets.find(p=>p.id==='xix');
    const yard=require('./yard.cjs')(xix,open,closed,stride);
    xix.yard=yard.open;
    Object.assign(xix.closed,yard.closed);
    const slots={FRAME:JSON.stringify(base),DATA:JSON.stringify(sheets).replace(/</g,'\\u003c'),PIXELS:read('pixels.js'),LANDSCAPE:read('landscape.js'),VIEWER:read('viewer.js')};
    const html=read('atlas.html').replace(/\/\* ([A-Z]+) \*\//g,(_,slot)=>slots[slot]);
    new Function(html.split('<script>')[1].split('</script>')[0]);
    files.set('nywm_characters.html',html);
  }
  return files;
}

module.exports=build;
if(require.main===module){
  const docs=path.resolve(__dirname,'../../requirements/08_characters');
  const people=require('./roster.cjs');
  const files=build(people,{sheetsOnly:process.argv.includes('--sheets')});
  fs.mkdirSync(path.join(docs,'sprites'),{recursive:true});
  for(const [file,bytes] of files)fs.writeFileSync(path.join(docs,file),bytes);
  console.log('Rendered',people.length,'appearances', [0,1,2].map(ch=>people.filter(p=>p.chapter===ch).length));
}
