// node tools/characters/build.cjs (Node 22.2+). The HTML embeds its own PNG sheets.
const fs=require('node:fs'),path=require('node:path');
const surface=require('./raster.cjs'),people=require('./roster.cjs');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const docs=path.resolve(__dirname,'../../requirements/08_characters'),out=path.join(docs,'sprites');
const write=(file,bytes)=>fs.writeFileSync(path.join(out,file),bytes);
fs.mkdirSync(out,{recursive:true});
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
function heroPage(p,{standing,walking}){
  const width=frames*size;
  const page=surface(width,size*(p.idleRows.length+stride.rows.length));
  p.idleRows.forEach((row,i)=>page.paste(standing,0,row*size,1,i*width,0,Math.min(width,standing.width-i*width),size));
  stride.rows.forEach((dir,i)=>page.paste(walking,0,p.walkRows[dir]*size,1,0,i*size,width,size));
  return page;
}
const classic=['xix','boy','pope','priest','farmer','clerk','elder','shell','shore','wounded','towpath'];
const board=surface(10*size,Math.ceil(people.length/10)*size);
board.fillStyle='#47444a';board.fillRect(0,0,board.width,board.height);
// The contact sheet and the offline viewer both sample the actual idle frame.
const columns=11,scale=4,tile=42*scale,margin=16,rowGap=12;
const counts=[0,1,2].map(ch=>people.filter(p=>p.chapter===ch).length);
const rows=counts.map(n=>Math.ceil(n/columns));
const faces=surface(columns*tile+2*margin,rows.reduce((a,b)=>a+b)*tile+2*margin+rowGap*2);
faces.fillStyle='#1c1c20';faces.fillRect(0,0,faces.width,faces.height);
function headshot(cell,p,index){
  const ch=p.chapter,local=index-counts.slice(0,ch).reduce((a,b)=>a+b,0);
  const row=Math.floor(local/columns),col=local%columns;
  const total=Math.min(columns,counts[ch]-row*columns);
  const x=margin+(col+(columns-total)/2)*tile;
  const y=margin+(rows.slice(0,ch).reduce((a,b)=>a+b,0)+row)*tile+ch*rowGap;
  const offset=classic.includes(p.id)?0:p.lean+Math.round(p.lean*.52);
  const padding={xix:5,portrait:6,king:13,bride:10,pope:7,wave:11,sister:12,elder:5,farmer:5,roll:10,flute2:10}[p.id]
    ??(p.height<65?11:classic.includes(p.id)?8:9);
  p.crop=p.id==='infant'?[34,42]:[43+offset,ground-p.height-padding];
  faces.fillStyle=(row+col)%2?'#353439':'#39383c';
  faces.fillRect(x+2,y+2,tile-4,tile-4);
  faces.paste(cell,x,y,scale,...p.crop,42,42);
  // Three-by-five numerals match the folio numbers in the viewer.
  const digits=[0x7b6f,0x2c97,0x73e7,0x73cf,0x5bc9,0x79cf,0x79ef,0x7249,0x7bef,0x7bcf];
  faces.fillStyle=['#dbbc81','#ce9383','#9ab4b1'][ch];
  for(const [i,d] of [...String(index+1).padStart(2,'0')].entries())
    for(let j=0;j<15;j++)if(digits[d]&(1<<(14-j)))
      faces.fillRect(x+9+8*i+j%3*2,y+9+Math.floor(j/3)*2,2,2);
}
const sheets=[];
for(const [index,p] of people.entries()){
  const approved=p.id==='xix';
  if(approved){
    // Keep the front walk in row 1 and append the other views after the idle.
    p.idle=timing.milliseconds;
    p.idleDurations=timing.durations;
    p.idleRows=Array.from({length:Math.ceil(p.idleDurations.length/frames)},(_,i)=>i?i+1:0);
    p.walk=stride.milliseconds;
    p.walkRows=Object.fromEntries(stride.rows.map((dir,i)=>[dir,i?p.idleRows.length+i:1]));
  }
  const page=approved?heroPage(p,open):surface(size*frames,size*2);
  if(approved){
    const png=heroPage(p,closed).png();
    p.closed={file:'xix-closed.png',image:'data:image/png;base64,'+png.toString('base64')};
    write(p.closed.file,png);
  }else for(const walk of [0,1])for(let i=0;i<frames;i++){
    const cell=surface(size,size);
    cell.save();cell.translate(size/2,ground);
    if(classic.includes(p.id)){
      cell.translate(0,-78);art.paintActor(cell,p.id,walk?'walk':'idle',i/frames);
    }else art.ensemble(cell,p,walk,i/frames);
    cell.restore();
    page.paste(cell,i*size,walk*size);
  }
  board.paste(page,index%10*size,Math.floor(index/10)*size,1,0,0,size,size);
  headshot(page,p,index);
  if(approved)p.walkCrop=p.crop;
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
  sheets.push({...p,file,image:'data:image/png;base64,'+png.toString('base64')});
}
write('roster.png',board.png());
write('faces.png',faces.png());
write('index.json',JSON.stringify({size,frames,anchor:[64,ground],rows:['idle','walk'],milliseconds:'per loop',
  characters:sheets.map(({id,name,chapter,kind,model,file,closed,idle,walk,idleRows,idleDurations,walkRows,crop,walkCrop})=>
    ({id,name,chapter,kind,model,file,closedFile:closed?.file,idle,walk,idleRows,idleDurations,walkRows,crop:idleRows?crop:undefined,walkCrop}))},null,2)+'\n');
console.log('Rendered',people.length,'sheets',counts);
if(!process.argv.includes('--sheets')){
  const xix=sheets.find(p=>p.id==='xix');
  const yard=require('./yard.cjs')(xix,open,closed,stride);
  xix.yard=yard.open;
  Object.assign(xix.closed,yard.closed);
  const slots={DATA:JSON.stringify(sheets).replace(/</g,'\\u003c'),PIXELS:read('pixels.js'),LANDSCAPE:read('landscape.js'),VIEWER:read('viewer.js')};
  const html=read('atlas.html').replace(/\/\* ([A-Z]+) \*\//g,(_,slot)=>slots[slot]);
  new Function(html.split('<script>')[1].split('</script>')[0]);
  fs.writeFileSync(path.join(docs,'nywm_characters.html'),html);
}
