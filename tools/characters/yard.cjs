// Offline only. Reuse the approved frames in the atlas and the v05 GIF's
// choreography. The weight transfer and ground shadows stay out of the PNGs.
const fs=require('node:fs'),path=require('node:path');
const surface=require('./raster.cjs');
const {composition,promenade}=require('../../source-assets/art/characters/player/xix/source/walk-v01.cjs');
const {front}=require('../../source-assets/art/characters/player/xix/source/walk-v05.cjs');
const armor=require('../../source-assets/art/characters/player/xix/source/armor-v11.cjs');
const {cut}=require('../../source-assets/art/scenes/common/scene_sample/source/paper.cjs');
const png=s=>'data:image/png;base64,'+s.png().toString('base64');

module.exports=function yard(p,open,closed,stride){
  const {size,columns,anchor,rows,gifDurations}=stride;
  if(gifDurations.length!==columns||gifDurations.some(ms=>!Number.isInteger(ms)||ms<=0)||
     gifDurations.reduce((sum,ms)=>sum+ms,0)!==stride.milliseconds)
    throw Error('Check CHR_XIX_WALK preview timing');
  const file=path.resolve(__dirname,'../../source-assets/art/scenes/common/scene_sample/final/SC_SCENE_SAMPLE_ENV.png');
  // Centre on the GIF's 344 x 256 view, with extra scenery for tall or wide panes.
  const left=296,top=174;
  const ground=cut(surface.fromPng(fs.readFileSync(file)),[left,top,688,512]);
  const {projection}=composition(...anchor);
  const route=promenade(gifDurations);
  const frames=route.map(({x,y,dir,frame,ms})=>{
    const row=dir===-2?null:dir===-1?p.idleRows[Math.floor(frame/columns)]:p.walkRows[rows[dir]];
    return {x:x-left,y:y-top,row,col:dir===-2?0:frame%columns,ms};
  });
  // Each silhouette casts its own shadow, including the in-between step.
  function layers({standing,walking},plates){
    const transfer=front(3,true,plates);
    const shadows=surface(144*columns,52*Math.ceil(route.length/columns));
    route.forEach(({dir,frame},index)=>{
      const cell=dir===-2?transfer:cut(dir===-1?standing:walking,[frame*size,Math.max(0,dir)*size,size,size]);
      shadows.paste(projection(cell,dir,frame),index%columns*144,Math.floor(index/columns)*52);
    });
    // The transfer is a single, separately drawn cell. Keep its shadow on
    // the original grid, but align the embedded cell with both atlas sheets.
    let single=transfer;
    if(p.frame){
      const {width,height,anchor:[x,y]}=p.frame;
      single=surface(width,height);
      single.paste(transfer,x-anchor[0],y-anchor[1]);
    }
    return {shadows:png(shadows),transfer:png(single)};
  }
  return {
    open:{frames,ground:png(ground),...layers(open,armor.plates)},
    closed:layers(closed,armor.closed.plates)
  };
};
