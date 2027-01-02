'use strict';
// Local title composite. The three mattes are in the original 480 x 720
// proof coordinates, relative to (748,192) in the 1672 x 941 illustration.
const fs=require('node:fs'),path=require('node:path');
const tools=require('node:module').createRequire(path.resolve(__dirname,'../../../../../../tools/package.json'));
const {createCanvas,loadImage}=tools('@napi-rs/canvas');
const {join}=path;
const original=join(__dirname,'original.png'),source=join(__dirname,'armor.png');
const folder=join(__dirname,'../drafts'),output=join(__dirname,'../final/UI_TITLE_DAWN.png');
const mattes=[
  // Keep the brow, eyes, nose and jaw of the original. Include the space
  // vacated by the old cheekpiece and the full raised tip of the new visor.
  [[176,189],[170,136],[185,125],[187,95],[211,69],[246,51],[290,47],
    [312,59],[328,58],[364,105],[353,126],[350,185],[322,184],[321,170],
    [307,166],[304,183],[297,197],[278,185],[255,186],[233,185],[196,187]],
  // Load-bearing shoulder point, lames and the narrow visible leather tab.
  [[244,278],[285,244],[322,242],[359,257],[365,287],[389,329],[379,379],
    [386,439],[361,446],[353,421],[322,419],[288,436],[267,462],[260,450],
    [273,416],[296,408],[282,374],[266,362],[257,348],[239,346]],
  // Neutral continuation into the original sheath and sleeve.
  [[237,619],[244,588],[275,585],[303,548],[303,512],[338,513],[339,545],
    [321,561],[307,608],[341,622],[334,646],[309,640],[292,678],[255,664],[264,625]]
];
async function main(){
  const [bg,armor]=await Promise.all([loadImage(original),loadImage(source)]);
  if(bg.width!==1672||bg.height!==941||armor.width!==1024||armor.height!==1536)
    throw Error('Review the crop and the alignment of the three title mattes');
  fs.mkdirSync(folder,{recursive:true});
  const full=createCanvas(1672,941),ctx=full.getContext('2d');
  ctx.drawImage(bg,0,0);
  const prev=ctx.getImageData(0,0,1672,941).data;
  const patch=createCanvas(480,720),c=patch.getContext('2d');
  c.imageSmoothingQuality='high';
  c.drawImage(armor,0,0,480,720);
  c.globalCompositeOperation='destination-in';
  c.beginPath();
  for(const poly of mattes){
    c.moveTo(...poly[0]);for(const p of poly.slice(1))c.lineTo(...p);
    c.closePath();
  }
  c.fill();
  ctx.drawImage(patch,748,192);
  const after=ctx.getImageData(0,0,1672,941).data,alpha=c.getImageData(0,0,480,720).data;
  let changed=0;
  for(let i=0;i<after.length;i+=4){
    if(prev[i]===after[i]&&prev[i+1]===after[i+1]&&prev[i+2]===after[i+2]&&prev[i+3]===after[i+3])continue;
    const x=i/4%1672-748,y=Math.floor(i/4/1672)-192;
    if(x<0||y<0||x>=480||y>=720||!alpha[4*(x+480*y)+3])throw Error('Change outside title matte');
    changed++;
  }
  const proof=createCanvas(960,720),q=proof.getContext('2d');
  q.drawImage(bg,-748,-192);q.drawImage(full,748,192,480,720,480,0,480,720);
  fs.writeFileSync(join(folder,'compare.png'),proof.toBuffer('image/png'));
  fs.writeFileSync(join(folder,'crop.png'),createCrop(bg));
  fs.writeFileSync(join(folder,'overlay.png'),patch.toBuffer('image/png'));
  const publish=process.argv.includes('--publish');
  fs.writeFileSync(publish?output:join(folder,'candidate.png'),opaquePng(after,full.width,full.height));
  console.log(changed,'pixels inside the three mattes. No changes elsewhere.');
}
// Preserve the RGB8 format of the title. Canvas defaults to RGBA and
// would make Creator import an unused alpha channel on the background.
function opaquePng(data,w,h){
  const {deflateSync,crc32}=require('node:zlib');
  const word=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n);return b};
  const chunk=(type,b)=>{
    const payload=Buffer.concat([Buffer.from(type),b]);
    return Buffer.concat([word(b.length),payload,word(crc32(payload))]);
  };
  const rgb=Buffer.alloc(h*(w*3+1));
  for(let y=0,i=0,n=0;y<h;y++){
    rgb[n++]=1; // Sub filter
    for(let x=0;x<w;x++,i+=4){
      if(data[i+3]!==255)throw Error('Title image must be opaque');
      for(let c=0;c<3;c++)rgb[n++]=data[i+c]-(x?data[i+c-4]:0);
    }
  }
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
    chunk('IHDR',Buffer.concat([word(w),word(h),Buffer.from([8,2,0,0,0])])),
    chunk('IDAT',deflateSync(rgb,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}
function createCrop(bg){
  const board=createCanvas(480,720);board.getContext('2d').drawImage(bg,-748,-192);
  return board.toBuffer('image/png');
}
main().catch(error=>{console.error(error);process.exitCode=1});
