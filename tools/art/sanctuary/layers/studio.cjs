// Offline pixel studio. Reuse the very same integer spans and material ramps as Nineteen.
const fs = require('node:fs'), path = require('node:path');
const {createCanvas} = require('@napi-rs/canvas');
const read = file => fs.readFileSync(path.resolve(__dirname,'../../../characters',file),'utf8');
const character = new Function(read('pixels.js')+'\n'+read('figures.js')+
  '\nreturn {pixels,ramp,ice,watchCloak,copper,boots,gold,flax,steel,moss,soot};')();
const {ramp,ice,watchCloak,copper,boots,gold,flax,steel,moss,soot} = character;
const ink = '#10111e';
const stone = ramp('21202e 323041 464353 5c5761 736b6c 908782 ada38f ccbfa5 e5d8b7 fbe6bb');
const slate = ramp('161a2a 232939 2f3b4d 3d5060 526878 6e8990 95a6a2 b9c4ae');
const sage = ramp('222730 353b38 4b5140 61603f 797340 949049 b6a658 dbba69');
const rust = ramp('311c29 512934 783336 9f4332 c85d31 de8b38 f2b84f ffda81');
const colors = {ink,stone,slate,sage,rust,ice,red:watchCloak,copper,wood:boots,gold,flax,steel,moss,soot};
const W=1536,H=1024;
function studio() {
  let seed=934, pen, surface;
  const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const range=(lo,hi)=>Math.floor(rng()*(hi-lo+1))+lo;
  const pick=a=>a[range(0,a.length-1)];
  const begin=(name,w=W,h=H)=>{
    seed=43;
    for(const c of name)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
    surface=createCanvas(w,h);
    const ctx=surface.getContext('2d');
    ctx.imageSmoothingEnabled=false;
    pen=character.pixels(ctx);
    return surface;
  };
  const B=(...a)=>pen.box(...a),O=(...a)=>pen.oval(...a),L=(...a)=>pen.line(...a);
  const P=(...a)=>pen.poly(...a),T=(...a)=>pen.path(...a),A=(...a)=>pen.at(...a);
  const context=()=>surface.getContext('2d');
  const sprites=[];
  // Bounds are determined from the actual alpha. The map origin is never trimmed.
  function layer(id,label,group,anchor,draw,opts={}) {
    const bitmap=begin(id);
    draw();
    const bytes=context().getImageData(0,0,W,H).data;
    let x=W,y=H,r=-1,b=-1;
    for(let i=3;i<bytes.length;i+=4) if(bytes[i]){
      const j=i>>2,u=j%W,v=(j/W)|0;
      if(u<x)x=u;if(v<y)y=v;if(u>r)r=u;if(v>b)b=v;
    }
    if(r<x||b<y) throw Error(id+' has no pixels');
    const w=r-x+1,h=b-y+1,tile=createCanvas(w,h);
    tile.getContext('2d').drawImage(bitmap,x,y,w,h,0,0,w,h);
    const [px,py]=anchor;
    const info={id,label,group,at:[x,y],anchor, pivot:[px-x,py-y],sortY:py,
      node:[px-W/2,H/2-py],alpha:[1,1,1],...opts};
    sprites.push({info,tile,w,h});
  }
  const build=(id,label,at,f,opt)=>layer(id,label,'buildings',at,f,opt);
  const prop=(id,label,at,f,opt)=>layer(id,label,'props',at,f,opt);
  const effect=(id,label,at,alpha,f)=>layer(id,label,'effects',at,f,{alpha});
  return {...colors,W,H,ramp,B,O,L,P,T,A,context,begin,build,prop,effect,sprites,range,pick,rng};
}
module.exports=studio;
