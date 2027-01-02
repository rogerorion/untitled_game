'use strict';
// Offline, from the project root: node tools/art/journey-xix.cjs.
// The old Journey camera uses logical units. Keep the unscaled 128px master
// here and change the display size only on the player, never on other knights.
const fs=require('node:fs'), path=require('node:path');
const surface=require('../characters/raster.cjs');
const base=path.resolve(__dirname,'../../source-assets/art/characters/player/xix');
const gait=require(path.join(base,'source/walk-v05.cjs'));
const {plates}=require(path.join(base,'source/armor-v11.cjs'));
const {paper,ink,boots,ice,gold}=require('../../source-assets/art/scenes/common/scene_sample/source/paper.cjs');
const size=128, columns=12;

// W01 hangs empty at the left hip when the right hand is swinging.
// Retain the original chape and wrapping below the throat.
function scabbard(draw,name){
  return (B,fall,near)=>{
    draw((color,x,y)=>{
      // The chape only flares past the mouth width near the tip.
      const axis=name==='rear'?-Math.round(y*fall/27):
        name==='side'?-Math.round(-y*fall/27):Math.round(y*fall/27);
      if(y>6||(y>0&&Math.abs(x-axis)<=(name==='side'?3:2)))B(color,x,y);
    },fall,near);
    B(ink,-2,0,5);
    B(boots[3],-1,1,3);
  };
}

// Elbow, knuckles and blade angle in the rig's own plane. Profiles have
// positive x toward the nose. The left view puts the sword behind the body.
const down=[
  [-24,30,-30,19,-116],[-23,35,-26,47,131],[-13,38,-2,45,43],[-19,39,-15,48,116]
];
const profile=[
  [8,54,18,44,-74],[12,53,25,53,-17],[11,55,21,65,32],[2,56,14,64,52]
];
const up=[
  [25,48,32,38,-79],[26,52,36,45,-50],[28,50,28,36,-108],[22,54,26,44,-82]
];
function cut({B,L,P,T},sx,sy,[ex,ey,x,y,angle],far){
  // Joint caps and the cuff follow the same elbow in all four poses.
  const a=far?[ice[0],ice[0],ice[1],ice[2],ice[3],ice[4]]:ice;
  for(const [ax,ay,bx,by] of [[sx,sy,ex,ey],[ex,ey,x,y]]){
    L(ink,ax,ay,bx,by,10);L(a[1],ax,ay,bx,by,8);
    L(a[2],ax-1,ay-1,bx-1,by-1,5);
    L(a[3],ax-2,ay-2,bx-2,by-2,2);
  }
  T(a[0],ex-4,ey-1,ex-1,ey-4,ex+3,ey-3,ex+4,ey+1,ex+1,ey+4,ex-3,ey+3,ex-4,ey-1);
  T(a[4],ex-3,ey,ex-2,ey-2,ex+1,ey-3);
  B(boots[4],ex-2,ey,2);
  B(a[1],ex-2,ey+2,5);
  const u=Math.cos(angle*Math.PI/180),v=Math.sin(angle*Math.PI/180);
  const point=(t,w=0)=>[x+t*u-w*v,y+t*v+w*u];
  P(ink,...point(5,-3),...point(30,-3),...point(37),...point(30,3),...point(5,3));
  P(a[3],...point(5,-2),...point(30,-2),...point(35),...point(30,2),...point(5,2));
  L(a[5],...point(7,-1),...point(30,-1));
  L(a[1],...point(8),...point(32));
  L(a[4],...point(9,1),...point(29,1));
  L(ink,...point(-8),...point(6),5);
  L('#78232f',...point(-7),...point(5),3);
  L(ink,...point(5,-7),...point(5,7),4);
  L(gold[2],...point(5,-7),...point(5,7),2);
  L(gold[4],...point(5,-5),...point(5,4));
  B(gold[5],...point(5,-4));
  B(gold[3],...point(-8,-1),3,3);
  B(gold[4],...point(-8,-1));
  // Fingers over the dark grip.
  B(ink,x-4,y-3,9,7);B(ink,x-3,y-4,7,9);B(boots[1],x-3,y-3,7,7);
  B(boots[3],x-2,y-3,5,2);B(boots[4],x-2,y-3,3);
  T(boots[3],x-3,y-1,x-2,y+1,x+1,y);B(boots[2],x-1,y+2,4);
}
function strikes(){
  const out=surface(4*size,4*size);
  for(let d=0;d<4;d++)for(let i=0;i<4;i++){
    const pose=[down,profile,profile,up][d][i],phase=[3,1,0,2][i];
    const kit={
      ...plates,
      frontSword:scabbard(plates.frontSword,'front'),
      sideSword:scabbard(plates.sideSword,'side'),
      rearSword:scabbard(plates.rearSword,'rear'),
      swing:(brush,x,y)=>cut(brush,x,y,pose,d===1)
    };
    const cell=d===0?gait.front(phase,false,kit):d===3?gait.back(phase,false,kit):
      gait.side(phase,d===1?-1:1,false,kit);
    out.paste(cell,i*size,d*size);
  }
  return out;
}

// The former defeated-player strip was only read at its final cel.
// He rests on his side. The skull, shoulder, knee and boot share the floor.
// No breathing or looping in this pose.
function fallen(stops){
  const p=paper(size,size),{B,L,P,T,s}=p;
  // Legs in perspective and staggered boots.
  for(const [x,y] of [[105,98],[112,105]]){
    L(ink,67,92,86,y-8,13);L('#342a34',67,92,86,y-8,11);
    L(ink,84,y-8,x,y-5,10);L(ice[1],84,y-8,x,y-5,8);
    L(ice[2],84,y-10,x-4,y-7,5);L(ice[3],84,y-11,x-4,y-8,2);
    L(ice[4],87,y-11,x-9,y-9);
    B(ink,x-6,y-11,6,11);B(boots[2],x-5,y-10,4,9);
    B(boots[3],x-4,y-9,1,4);
    P(ink,x-1,y-12,x+4,y-12,x+6,y-6,x+6,y,x-1,y);
    B(ice[2],x,y-10,4,8);B(ice[3],x+1,y-10,2,4);B(ice[1],x,y-4,5,3);
    T(ice[4],x,y-9,x+2,y-10,x+3,y-9);B(ice[0],x+1,y-5,4);
    B(boots[1],x+4,y-9,1,7);B(ice[3],x+1,y-4,3);
    T(ice[0],x-10,y-10,x-11,y-5,x-12,y-3);
    T(ice[3],x-9,y-10,x-10,y-5,x-11,y-3);
    plates.frontKnee((c,u,v)=>B(c,84+u,y-8+v),true,3);
  }
  P(ink,35,81,61,79,76,84,82,96,72,105,32,102);
  P(ice[1],35,83,61,80,73,84,80,96,71,103,33,101);
  B(boots[2],66,85,5,17);B(boots[3],66,86,2,12);
  B(gold[3],66,96,5,3);B(gold[4],66,96,4);
  T(ice[2],61,85,63,92,62,98);T(ice[2],58,85,60,93,59,99);
  T(ice[3],61,89,62,93,61,96);B(ice[1],72,92,4,6);
  // The hem lies across his back and the far thigh.
  P(ink,26,81,43,74,56,74,79,79,96,77,89,82,99,84,75,92,52,89);
  P('#49202b',29,81,43,75,56,75,78,80,91,78,86,82,95,84,75,91,52,88);
  P('#682733',36,79,47,75,65,78,81,82,65,81,77,86,55,85);
  T('#8b3740',40,78,49,76,68,79,79,82);
  L(ink,49,92,57,104,11);L(ice[2],49,92,57,104,9);
  L(ink,57,104,39,108,10);L(ice[2],57,104,39,108,8);
  L(ice[3],57,102,39,106,4);L(ice[4],52,102,42,105);
  T(ice[1],54,99,56,102,57,107);T(ice[3],55,99,57,102,58,106);
  T(ice[1],45,102,46,105,46,110);T(ice[4],46,102,47,104,47,105);
  B(ink,31,104,11,9);B(boots[2],32,105,9,7);
  T(boots[4],32,107,36,105,39,105);B(boots[1],32,109,6);
  B(boots[3],32,110,6);B(boots[1],38,108,1,4);B(boots[3],39,106,1,6);
  plates.frontShoulder((c,u,v)=>B(c,49+u,92+v),true,0,0);
  P(ink,25,86,38,80,46,89,40,104,29,104);
  P('#49202b',29,87,38,81,44,89,39,102,32,102);
  // Turn just the profile onto the ground, eyes closed under the cheek guard.
  for(let y=10;y<39;y++)for(let x=52;x<83;x++){
    const pixel=stops.data.readUInt32BE(y*stops.stride+1+(2*size+x)*4);
    if(pixel&255)s.data.writeUInt32BE(pixel,(160-x)*s.stride+1+(3+y)*4);
  }
  B('#ab583b',32,89,2,4);B(ink,31,89,1,4);
  return s;
}
function publish(){
  const read=action=>surface.fromPng(fs.readFileSync(path.join(base,'final','CHR_XIX_'+action+'.png')));
  const idle=read('IDLE'),walk=read('WALK'),stops=read('STOPS');
  if(idle.width!==38*size||idle.height!==size||walk.width!==columns*size||
     walk.height!==4*size||stops.width!==4*size||stops.height!==size)throw Error('Check XIX frame layout');
  const page=surface(columns*size,8*size);
  for(let i=0;i<38;i++)page.paste(idle,i%columns*size,Math.floor(i/columns)*size,1,i*size,0,size,size);
  page.paste(stops,2*size,3*size);
  page.paste(walk,0,4*size);
  const assets={walk:page,strike:strikes(),fallen:fallen(stops)};
  for(const [name,image] of Object.entries(assets)){
    fs.writeFileSync(path.resolve(__dirname,'../../assets/resources/vigil/'+name+'.png'),image.png());
  }
}
module.exports=publish;
if(require.main===module)publish();
