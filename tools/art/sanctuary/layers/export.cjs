// Offline candidate export only. Never writes to assets/ or to the current court.png input.
const fs=require('node:fs');
const path=require('node:path');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const compose=require('./compose.cjs');
const studio=require('./studio.cjs');
const root=path.resolve(__dirname,'../../../..');
const dir=path.join(root,'source-assets/art/sanctuary/layers');
const dest=path.join(dir,'drafts/v02');
const bundle=path.join(dest,'runtime');
const save=(where,name,c)=>fs.writeFileSync(path.join(where,name),c.toBuffer('image/png'));
const json=value=>JSON.stringify(value,null,2)+'\n';

function pack(sprites) {
  // Height-sorted rows, 2px transparent gutters. Drawing order is independent of packing.
  const width=2048,pad=2;
  let left=pad,top=pad,row=0;
  for(const {info,w,h} of [...sprites].sort((a,b)=>b.h-a.h)){
    if(left+w+pad>width){left=pad;top+=row+2*pad;row=0;}
    if(left+w+pad>width || top+h+pad>2048)throw Error('Atlas overflow at '+info.id);
    info.rect=[left,top,w,h];
    info.cocosAnchor=[info.pivot[0]/w,1-info.pivot[1]/h];
    left+=w+2*pad;row=Math.max(row,h);
  }
  const atlas=createCanvas(width,Math.ceil((top+row+pad)/32)*32),ctx=atlas.getContext('2d');
  for(const {tile,info} of sprites)ctx.drawImage(tile,info.rect[0],info.rect[1]);
  return atlas;
}

// Supply native SpriteAtlas frame names as well as the project's direct rect coordinates.
function plist(data) {
  const frames=data.sprites.map(({id,rect:[x,y,w,h]})=>
    '<key>'+id+'</key><dict><key>frame</key><string>{{'+x+','+y+'},{'+w+','+h+'}}</string>'+
    '<key>offset</key><string>{0,0}</string><key>rotated</key><false/>'+
    '<key>sourceColorRect</key><string>{{0,0},{'+w+','+h+'}}</string>'+
    '<key>sourceSize</key><string>{'+w+','+h+'}</string></dict>').join('\n');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<plist version="1.0"><dict><key>frames</key><dict>\n'+frames+
   '\n</dict><key>metadata</key><dict><key>format</key><integer>2</integer>'+
   '<key>realTextureFileName</key><string>'+data.atlas+'</string>'+
   '<key>size</key><string>{'+data.atlasSize+'}</string><key>textureFileName</key><string>'+
   data.atlas+'</string></dict></dict></plist>\n';
}

function layout(art,atlas) {
  // Read the current chapter bands as data. Do not execute chapter code or load the engine.
  const text=fs.readFileSync(path.join(root,'assets/script/chapter/sanctuary/SanctuaryStory.ts'),'utf8');
  const rows=(name,n)=>{
    const seg=text.match(new RegExp('const '+name+'[^=]*=([^;]+)'));
    if(!seg)throw Error('Check route source: '+name);
    const result=Array.from(seg[1].matchAll(/\[([\d, ]+)\]/g),a=>a[1].split(',').map(Number)).filter(a=>a.length===n);
    if(!result.length)throw Error('No route data: '+name);
    return result;
  };
  const nodes=JSON.parse(fs.readFileSync(path.join(root,'assets/Prefabs/map/sanctuary/Sanctuary.prefab'),'utf8'));
  const target=(id,label,radius)=>{
    const node=nodes.find(n=>n.__type__==='cc.Node'&&n._name===id);
    if(!node)throw Error('Missing Route/'+id);
    return {id,label,at:[node._lpos.x+768,512-node._lpos.y],radius};
  };
  return {
    version:'v02',width:1536,height:1024,origin:'top-left',axis:['right','down'],unit:'sanctuary-pixel',
    ground:'ground.png',atlas:'objects.png',atlasSize:[atlas.width,atlas.height],filter:'nearest',
    presets:['watch','bell','morning'],tints:[[102,117,165],[221,222,233],[245,242,244]],
    walkable:rows('areas',4),corners:rows('corners',2),
    targets:[target('Steps','守夜石阶',0),target('Porch','廊下领令',42),target('Gate','院门',37)],
    playerStart:[821,552],exitCueEnd:[125,837],snapTarget:90,nearestLimit:98,
    references:{desk:{sheet:'sanctuary/cast',row:27,column:0,at:[1320,409]},
      edict:{sheet:'sanctuary/cast',row:28,column:0,at:[1156,402]},
      roll:{sheet:'sanctuary/cast',row:26,column:0,from:[760,536],to:[760,565]},
      coach:{sheet:'sanctuary/cart',at:[1240,770]},lightOwner:'SanctuaryStage.fire'},
    sprites:art.sprites.map(x=>x.info)
  };
}
async function exportSet(){
  fs.mkdirSync(bundle,{recursive:true});
  const s=studio(),floor=await compose(s,dir),atlas=pack(s.sprites),data=layout(s,atlas);
  save(bundle,data.ground,floor);save(bundle,data.atlas,atlas);
  fs.writeFileSync(path.join(bundle,'map.json'),json(data));
  fs.writeFileSync(path.join(bundle,'objects.plist'),plist(data));
  fs.writeFileSync(path.join(dest,'preview-data.js'),'window.courtData='+JSON.stringify(data)+';\n');
  const cast=await loadImage(path.join(root,'assets/resources/sanctuary/cast.png'));
  const sample=createCanvas(256,128),sc=sample.getContext('2d');
  for(const [i,row] of [0,27].entries())sc.drawImage(cast,0,128*row,128,128,128*i,0,128,128);
  save(dest,'scale.png',sample);
  const packed=await loadImage(path.join(bundle,data.atlas)),ground=await loadImage(path.join(bundle,data.ground));
  const map=JSON.parse(fs.readFileSync(path.join(bundle,'map.json'),'utf8'));
  const build=(time,compat=false)=>{
    const result=createCanvas(map.width,map.height),p=result.getContext('2d');
    p.imageSmoothingEnabled=false;
    p.drawImage(ground,0,0);
    function place(item){
      const [x,y,w,h]=item.rect;
      p.globalAlpha=compat?1:item.alpha[time];
      p.drawImage(packed,x,y,w,h,...item.at,w,h);p.globalAlpha=1;
    }
    for(const item of map.sprites)if(item.group!=='effects'&&(!compat||item.compat!==false))place(item);
    if(compat)return result;
    p.globalCompositeOperation='multiply';p.fillStyle='rgb('+map.tints[time].join(',')+')';
    p.fillRect(0,0,map.width,map.height);p.globalCompositeOperation='source-over';
    // Hero and stationery are already in cast.png. Both are proof only.
    const actors=createCanvas(256,128),q=actors.getContext('2d');
    const dusk=[1,.17,0][time];
    q.fillStyle='rgb('+[46,71,40].map(x=>Math.round(255-x*dusk)).join(',')+')';
    q.fillRect(0,0,256,128);q.globalCompositeOperation='multiply';q.drawImage(sample,0,0);
    q.globalCompositeOperation='destination-in';q.drawImage(sample,0,0);
    p.fillStyle='#1a101c70';p.beginPath();p.ellipse(822,552,24,6,0,0,Math.PI*2);p.fill();
    p.drawImage(actors,0,0,128,128,822-64,552-105,128,128);
    p.drawImage(actors,128,0,128,128,1320-64,409-105,128,128);
    for(const item of map.sprites)if(item.group==='effects')place(item);
    return result;
  };
  const flat=build(2,true);
  save(dest,'court.png',flat);
  for(const [time,name] of data.presets.entries()){
    const full=build(time);
    save(dest,name+'.png',full);
    if(time===1){
      const view=createCanvas(1280,720);
      view.getContext('2d').drawImage(full,182,192,1280,720,0,0,1280,720);
      save(dest,'walk.png',view);
    }
  }
  console.log('Sanctuary',data.version, map.sprites.length,'frames',map.atlasSize, map.walkable.length,'bands',map.corners.length,'corners',map.targets);
}
exportSet().catch(e=>{console.error(e);process.exitCode=1;});
