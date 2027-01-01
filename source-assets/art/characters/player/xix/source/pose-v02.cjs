'use strict';
// CHR_XIX_IDLE v02. Offline studies only. No game export.
const fs = require('node:fs'), path = require('node:path');
const dir = path.resolve(__dirname, '../../../../../../tools/characters');
const surface = require(path.join(dir, 'raster.cjs'));
const sample = require('../../../../scenes/common/scene_sample/source/paper.cjs');
const out = name => path.resolve(__dirname, '../drafts/CHR_XIX_IDLE_v02_' + name + '.png');
const read = name => fs.readFileSync(path.join(dir, name + '.js'), 'utf8');
// Work on an in-memory copy of the character drawing functions.
const src=read('figures').replace('function sheathed(){',`function sheathed(){
    const pose=acting.rest;
    if (pose){
      function glove(x,y,side){
        at(x,y,()=>{
          if(side===1)ctx.scale(-1,1);
          P(ink,-3,-2,3,-2,5,2,3,6,0,7,-3,5,-4,2);
          B(D[1],-2,-1,5,6); B(D[2],-3,0,5,4);B(D[3],-3,0,4,2);
          B(D[4],-2,0,2);B(D[3],-2,2,1,3);B(D[3],0,2,1,4);
          B(D[3],2,0,2,3);B(D[4],2,0,1,2);B(D[1],2,3);
        });
      }
      function down(s,x,ex,y){
        armPlate(s*12,30,ex,40,false);
        armPlate(ex,40,x,y,true);
        watchShoulder(s*12,s<0?30:29);
        glove(x,y+1,s);
      }
      if(pose!==4) down(-1,-17,-16,50);
      if(pose===4){watchShoulder(-11,28);watchShoulder(11,28)}
      const a=pose===2?13:9,b=pose===2?45:42,tip=pose===3?30:pose===1?21:26;
      L(ink,a,b,tip,69,6);L(D[1],a,b,tip,69,4);L(D[3],a+1,b,tip+1,68);
      L(A[3],tip-2,70,tip+2,68,3);
      const tx = pose===2 ? a : a-4;
      L(ink,tx,b-7,a+3,b+5,5); L(D[2],tx,b-7,a+3,b+5,3);
      L(D[3],tx-1,b-6,a+2,b+4);
      L(ink,tx-1,b-7,tx+1,b-8,4); L(A[4],tx-1,b-7,tx+1,b-8,2);
      L(ink,a-3,b+8,a+9,b+2,4); L(A[3],a-3,b+8,a+9,b+2,2);
      L(A[4],a-2,b+7,a+2,b+5);
      if(pose===1)down(1,20,18,49);
      if(pose===2){
        armPlate(12,29,21,35,false);
        watchShoulder(12,28);
        armPlate(21,35,8,43,true);
        glove(7,44,1);B(D[3],3,42,3,2);B(D[4],3,42,2);
        L(ink,13,43,16,49,4);L(D[2],13,43,16,49,2);
        L(D[3],13,44,15,48);
        L(ink,12,44,15,42,3);L(A[4],12,44,15,42);
      }
      if(pose===3){
        armPlate(12,29,21,39,false);
        watchShoulder(12,29);
        armPlate(21,39,17,49,true);
        P(ink,14,48,21,49,21,53,16,57,11,54,11,52);
        P(D[2],15,49,20,50,20,53,16,56,12,53);
        T(D[3],12,53,15,50,18,50);T(D[4],13,52,15,50);
        T(D[3],14,54,16,52,18,52);T(D[3],16,55,18,53,19,53);
      }
      return;
    }
  `).replace('    torso();',`    if(acting.rest===4){
       for(const s of [-1,1]){
         armPlate(s*11,29,s*17,38,false);
         armPlate(s*17,38,s*7,46,true);
       }
    }
    torso();`).replace('const x=walk?side*8:front?', 'const x=acting.rest===4?side*7:walk?side*8:front?').replace('const y=78+(walk?', 'const y=78+(acting.rest===4?0:walk?');
const art=new Function([read('pixels'),src,read('faces')].join('\n')+'\nreturn paintActor')();

const board = surface(1600,480);
const {cell:ref,anchor:[ax,ay]} = require('./pre-v14.cjs').original();
const lean = [0,-2,1,-1,0];
const cast = [ref];
for(let rest=1;rest<5;rest++){
  const cell=surface(128,128);
  cell.translate(ax, ay-78);
  art(cell, 'xix', 'idle', 0, {rest,lean:lean[rest]});
  // Head is translated with the torso. Leave the helmet and face unchanged.
  for(let y=26;y<50;y++){
    const i=y*cell.stride+1+4*49;
    const j=i+4*lean[rest];
    if(!cell.data.subarray(j,j+4*26).equals(ref.data.subarray(i,i+4*26))) {
      throw Error('Check head row '+y+' for '+rest);
    }
  }
  cast.push(cell);
}
cast.forEach((cell,rest)=>{
 const ox=rest*320;
 board.fillStyle=rest===0?'#cbc2b4':rest%2?'#f6eddf':'#f0e6d6';board.fillRect(ox,0,320,480);
 board.fillStyle=rest===0?'#bdb3a2':'#ddd1bf';board.fillRect(ox,419,320,61);
 board.fillStyle=rest===0?'#a39885':'#c3b59f';
 for(let j=-3;j<=3;j++){let w=[117,110,94,61][Math.abs(j)];board.fillRect(ox+146-w,427+j*5,2*w,5)}
 board.paste(cell,ox,0,5,35,18,64,96);
});
fs.writeFileSync(out('board'),board.png());

// Direct 1:1 comparison on the same patch of stone in the existing courtyard study.
const scene=sample.reload('v02/SC_SCENE_SAMPLE_ENV_v02');
const {pools,castMask}=require('../../../../scenes/common/scene_sample/source/v02/light.cjs');
const contact=sample.paper();
const plain=sample.reload('v02/checks/plain_env');
cast.forEach((cell,i)=>{
  const x=560+i*80,y=490;
  for(let v=0;v<ay;v++)for(let u=0;u<cell.width;u++){
    if(cell.data[v*cell.stride+4*u+4]){
      contact.B(pools[2],x+u-ax+Math.round((ay-v)*.76),y+Math.round((ay-v)*.34),2,1);
    }
  }
  contact.O(pools[2],x,y-2,21,5);
  contact.O(pools[0],x-(i===4?8:11),y-1,9,2);
  contact.O(pools[0],x+(i===4?8:10),y-(i===4?1:4),8,2);
  plain.paste(cell,x-ax,y-ay);
});
sample.blend(scene,castMask(contact.s));
cast.forEach((cell,i)=>scene.paste(cell,560+i*80-ax,490-ay));
fs.writeFileSync(out('plain'),sample.cut(plain,[513,387,425,124],3).png());
fs.writeFileSync(out('scene'),scene.png());
fs.writeFileSync(out('scene_3x'),sample.cut(scene,[513,387,425,124],3).png());
