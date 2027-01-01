// v01 / 手绘用的整格笔及离线拼版。原图、纸张和近邻裁片使用同一套无损栅格。
'use strict';
const fs=require('node:fs'), path=require('node:path'), zlib=require('node:zlib');
const root=path.resolve(__dirname,'../../../../../..');
const surface=require(path.join(root,'tools/characters/raster.cjs'));
const kit=new Function(fs.readFileSync(path.join(root,'tools/characters/pixels.js'),'utf8')+
  '\nreturn {pixels,ramp,ink,ice,gold,boots,flax,steel,moss,bone}')();
const {pixels,ramp}=kit, W=1280,H=720;
const dir=path.join(__dirname,'../drafts');
const png=(file,s)=>{const f=path.join(dir,file+'.png');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s.png());};
// Only the project's own RGBA8, non-interlaced PNGs with filter 0. Fail rather than altering a frame.
function read(file){
  const b=fs.readFileSync(file), w=b.readUInt32BE(16), h=b.readUInt32BE(20), blocks=[];
  if(b[24]!==8||b[25]!==6||b[28])throw Error('Expected native RGBA sheet');
  for(let i=8;i<b.length;){const n=b.readUInt32BE(i);
    if(b.toString('ascii',i+4,i+8)==='IDAT')blocks.push(b.subarray(i+8,i+8+n));
    i+=12+n;
  }
  const s=surface(w,h),d=zlib.inflateSync(Buffer.concat(blocks));
  if(d.length!==s.data.length)throw Error('Wrong dimensions');
  for(let y=0;y<h;y++)if(d[y*s.stride]!==0)throw Error('Expected project pixel PNG');
  d.copy(s.data);return s;
}
function original(){
  const sprites=path.join(root,'requirements/08_characters/sprites');
  const {size,rows,anchor,characters}=require(path.join(sprites,'index.json'));
  const ref=characters.find(c=>c.id==='xix');
  if(size!==128||rows[0]!=='idle'||String(anchor)!=='64,105')throw Error('Review grid');
  const sheet=read(path.join(sprites,ref.file)),cell=surface(size,size);
  cell.paste(sheet,0,0,1,0,0,size,size);
  return {cell,anchor};
}
function cut(s,[x,y,w,h],scale=1){
  const part=surface(w*scale,h*scale);
  part.paste(s,0,0,scale,x,y,w,h);return part;
}
// Keep separate seeds per stone course and per branch so a local repair never moves its neighbours.
function dice(seed){
  const roll=(a,b)=>a+Math.floor(((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)*(b-a+1));
  roll.one=xs=>xs[roll(0,xs.length-1)];return roll;
}
function paper(w=W,h=H){
  const s=surface(w,h);let x=0,y=0;const stack=[];
  const p=pixels({
    save(){stack.push([x,y]);},restore(){[x,y]=stack.pop();},translate(i,j){x+=i;y+=j;},
    set fillStyle(c){s.fillStyle=c;},
    fillRect(i,j,a,b){
      i+=x;j+=y;const u=Math.max(0,i),v=Math.max(0,j);
      const width=Math.min(i+a,w)-u,height=Math.min(j+b,h)-v;
      if(width>0&&height>0)s.fillRect(u,v,width,height);
    }
  });
  return {s,B:p.box,O:p.oval,L:p.line,P:p.poly,T:p.path,A:p.at};
}
function blend(dst,src){
  if(src.width!==dst.width||src.height!==dst.height)throw Error('Check grid');
  const d=dst.data,b=src.data;
  for(let y=0;y<dst.height;y++)for(let i=y*dst.stride+1,end=i+dst.width*4;i<end;i+=4){
    const a=b[i+3];if(!a)continue;
    if(a===255){d.writeUInt32BE(b.readUInt32BE(i),i);continue;}
    if(!d[i+3])throw Error('Composite effects on ground');
    for(let k=i;k<i+3;k++)d[k]=Math.round((b[k]*a+d[k]*(255-a))/255);
  }return dst;
}
const reload=id=>read(path.join(dir,id+'.png'));
function layer(id,draw,opacities){
  const p=paper();draw(p);
  if(opacities){
    const d=p.s.data;
    for(let y=0;y<H;y++)for(let i=y*p.s.stride+1,end=i+W*4;i<end;i+=4)
      if(d[i+3])d[i+3]=opacities[d.readUInt32BE(i)>>>8]??255;
  }
  png(id,p.s);return reload(id);
}
// Discrete shadow shapes. These are separate from the outline and the original sprite.
const shade=ramp('32344c 24243a 1f1a2a 171321 11101c');
const opacity=Object.fromEntries(shade.map((c,i)=>[parseInt(c.slice(1),16),[42,80,121,158,191][i]]));
function figure(bg,foot,onStep=false,lit=true){
  const {cell,anchor}=original(), [x,y]=foot;
  const p=paper(),{A,O,P}=p;
  A(x,y,()=>{
    if(!onStep)P(shade[1],-16,-4,3,-8,17,-7,28,-2,31,2,39,5,39,8,45,11,45,15,40,17,35,17,34,20,27,20,22,18,18,17,14,14,8,14,-5,6,-16,3);
    else P(shade[1],-16,-4,8,-9,26,-6,36,0,37,5,31,7,7,6,-15,4);
    O(shade[2],-1,-2,21,6);O(shade[3],-10,-1,11,2);O(shade[3],9,-4,9,2);
    O(shade[4],-12,-1,8,1);O(shade[4],9,-4,7,1);
  });
  const d=p.s.data;
  for(let y=0;y<H;y++)for(let i=y*p.s.stride+1,end=i+W*4;i<end;i+=4)if(d[i+3])d[i+3]=opacity[d.readUInt32BE(i)>>>8];
  const view=cut(bg,[0,0,W,H]);
  if(lit)blend(view,p.s);
  view.paste(cell,x-anchor[0],y-anchor[1]);
  return view;
}
module.exports={...kit,W,H,dir,png,reload,blend,original,cut,dice,paper,layer,shade,opacity,figure};
