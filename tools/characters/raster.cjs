// Small integer surface for the atlas. All drawing is opaque pixel spans.
const {deflateSync,inflateSync,crc32}=require('node:zlib');
function word(n){const b=Buffer.alloc(4);b.writeUInt32BE(n);return b}
function chunk(name,data){
  const block=Buffer.concat([Buffer.from(name),data]);
  return Buffer.concat([word(data.length),block,word(crc32(block))]);
}
function surface(width,height){
  const stride=4*width+1, data=Buffer.alloc(stride*height), colors=new Map();
  let x=0,y=0,dir=1,stack=[],pixel;
  return {
    data,width,height,stride,
    save(){stack.push([x,y,dir,pixel])},restore(){[x,y,dir,pixel]=stack.pop()},
    translate(dx,dy){x+=dx*dir;y+=dy},
    scale(s){dir*=s},
    set fillStyle(color){
      if(!colors.has(color)){
        if(!/^#[a-f\d]{6}$/i.test(color))throw Error('Unknown pixel '+color);
        colors.set(color,parseInt(color.slice(1),16)*256+255);
      }
      pixel=colors.get(color);
    },
    fillRect(dx,dy,w,h){
      const left=x+dir*dx-(dir<0?w:0),top=y+dy;
      if(left<0||left+w>width||top<0||top+h>height) throw Error('Outside cell '+[left,top,w,h]);
      for(let j=top;j<top+h;j++)for(let i=left;i<left+w;i++)data.writeUInt32BE(pixel,j*stride+i*4+1);
    },
    paste(src,left,top,scale=1,sx=0,sy=0,w=src.width,h=src.height){
      for(let j=0;j<h;j++) for(let i=0;i<w;i++){
        const offset=1+(j+sy)*src.stride+(i+sx)*4;
        if(src.data[offset+3]){pixel=src.data.readUInt32BE(offset);this.fillRect(left+i*scale,top+j*scale,scale,scale)}
      }
    },
    png(){
      return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
        chunk('IHDR',Buffer.concat([word(width),word(height),Buffer.from([8,6,0,0,0])])),
        chunk('IDAT',deflateSync(data,{level:9})),chunk('IEND',Buffer.alloc(0))]);
    }
  };
}
// Read the native, unfiltered RGBA8 strips written by surface.png().
// No canvas scaling or colour conversion between approved art and atlas.
surface.fromPng=function(bytes){
  if(bytes.toString('hex',0,8)!=='89504e470d0a1a0a'||bytes[24]!==8||bytes[25]!==6||bytes[28])
    throw Error('Expected a non-interlaced RGBA8 strip');
  const result=surface(bytes.readUInt32BE(16),bytes.readUInt32BE(20)),blocks=[];
  for(let pos=8;pos<bytes.length;){
    const length=bytes.readUInt32BE(pos);
    if(bytes.toString('ascii',pos+4,pos+8)==='IDAT')blocks.push(bytes.subarray(pos+8,pos+8+length));
    pos+=length+12;
  }
  const data=inflateSync(Buffer.concat(blocks));
  if(data.length!==result.data.length)throw Error('Wrong strip dimensions');
  for(let y=0;y<result.height;y++)if(data[y*result.stride]!==0)throw Error('Expected native PNG filter 0');
  data.copy(result.data);
  return result;
};
module.exports=surface;
