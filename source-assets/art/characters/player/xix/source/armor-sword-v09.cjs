'use strict';
// W01 at the left hip. Local (0,0) is the old guard pivot in every view.
// Only the sword is painted here. The wrist, near arm and cloak keep their layers.
const surface=require('../../../../../../tools/characters/raster.cjs');
const {pixels,ink,ice,boots,gold,ramp}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {paint,palm}=require('./walk-front-v01.cjs').parts;
const red=ramp('311823 521c29 78232f a63732 d25637');
const metal={
  '#':ink,...ice,
  q:boots[1],r:boots[2],s:boots[3],t:boots[4],
  g:gold[1],k:gold[2],u:gold[3],j:gold[4],w:gold[5],
  a:red[0],b:red[1],c:red[2],d:red[3],e:red[4]
};
function stamp(B,x,y,rows,colors=metal){
  rows.forEach((line,j)=>{
    for(let i=0;i<line.length;i++)if(line[i]!==' ')B(colors[line[i]],x+i,y+j);
  });
}

// In the idle master the gauntlet is already in the image. Reuse its actual
// silhouette as a stencil for both elbow heights, including all the fingers.
function glove(elbow){
  const mask=surface(128,128);
  paint(mask,'xix','idle',0,{study(r){
    r.at(63,18,()=>{
      r.armPlate(18,38+elbow,19,50,true);
      r.at(2,1,()=>palm(r));
    });
  }});
  return mask;
}
const masks=[glove(0),glove(-1)];
function idleSword(cell,i){
  const m=masks[Number((i>=4&&i<=9)||(i>=24&&i<=28))];
  const B=pixels(cell).box;
  frontSword((c,x,y)=>{
    if(!m.data[(y+64)*m.stride+4*(x+77)+4])B(c,x+77,y+64);
  },9);
  return cell;
}

// The bent lip of the guard is seen almost end on. The little dark step
// cuts into the near quillon. A few turns of thread show under the guard.
function frontSword(B,fall){
  const axis=y=>Math.round(y*fall/27);
  for(let t=1;t<27;t++)stamp(B,axis(t)-2,t,[section(t)]);
  stamp(B,axis(27)-2,27,['#132#','##21#',' ###']);
  for(let t=-9;t<0;t++){
    const band=['#cdb#','#edb#','#dbc#'][(-t)%3];
    stamp(B,axis(t)-2,t,[band]);
  }
  stamp(B,axis(-10)-3,-13,[
    '  ###',
    ' #juk#',
    '#jwjuk#',
    '#uugkg#',
    ' #kkg#',
    '  gk'
  ]);
  stamp(B,axis(-7)-5,-8,[
    '  ##',
    ' #cdc',
    ' #dc#',
    ' #cb#',
    ' #b#',
    '  #'
  ]);
  stamp(B,-6,-3,[
    '       ####',
    '      #juk#',
    '    #cujkg#',
    '  ##ujwug#',
    ' #jukgkg#',
    '#uk#g#ukg#',
    '#kg##',
    ' ##'
  ]);
}
// Winding, throat ferrule, worn hide and a narrow brass rim above the steel.
const trim=[
  '#cba#','#ccb#','#dbb#','#cbc#','#jkg#','#rqq#','#tsq#',
  '#srq#','#srq#','#srq#','#srq#','#sqq#','#jkg#','#2ug#',
  '#431#','#321#','#241#'
];
function section(t){
  if(t===3)return '#jkg#';
  return t<10?['#dcb#','#bcd#','#cba#'][t%3]:trim[t-10];
}

// In the left view the belt sword faces the light. On the far hip both
// the winding and the chape turn into shade behind the legs and cape.
const shade={...metal,4:ice[3],3:ice[2],2:ice[1],1:ice[0],
  j:gold[3],u:gold[2],k:gold[1],d:red[2],e:red[3],t:boots[3],s:boots[2]};
function diagonal(y){
  if(y<5)return '23111';
  if(y<=6)return y===5?'jjukg':'ukkkg';
  if(y<27)return ['cccbb','cdccb','bbcba'][y%3];
  if(y<30)return ['jjuuk','ukkkg','rqqqq'][y-27];
  if(y<43)return y<34?'tsrrq':'srrqq';
  return ['jjukk','uukgg','2k210'][y-43]||'33211';
}
function sideSword(B,tail,near){
  const axis=t=>-Math.round(t*tail/27);
  const draw=(x,y,rows)=>stamp((c,u,v)=>B(c,-u,v),x,y,rows,near?metal:shade);
  for(let t=1;t<24;t++){
    let row='#';
    for(let u=-2;u<=2;u++){
      // Follow the oblique winding across each section as the sword swings.
      row+=diagonal(2*t+u)[u+2];
    }
    draw(axis(t)-2,t,[row+'#']);
  }
  draw(axis(27)-5,24,[
    '#34321#',
    ' #24321#',
    '  #23421#',
    '   #2331#',
    '    #121#',
    '     ###'
  ]);
  const wraps=['#ecca#','#bccd#','#cdeb#','#cbba#'];
  for(let t=-9;t<=0;t++)draw(axis(t)-2,t,[wraps[-t%4]]);
  draw(axis(-10)-3,-12,near?[
    '  ####',
    ' #ujuk#',
    '#jwjkg#',
    '#ukgug#',
    ' #kkgc',
    '  ##'
  ]:[
    '  ####',
    ' #ukwj#',
    '#ukujj#',
    '#gkkuk#',
    ' #kkgc',
    '  ##'
  ]);
  draw(axis(-7)-5,-7,[
    ' #cdc',
    ' #dc##',
    '#cb#',
    '#b#',
    ' #'
  ]);
  draw(-6,-5,[
    '        ###',
    '       #kuk#',
    '      #ukgg#',
    '     #juk#',
    '    #ujuk#',
    '   #uwjkg#',
    '  #jukg##',
    ' #jukg#',
    '#uk#k#',
    '#ukg#',
    ' ###'
  ]);
}

// From behind only the outer quillon and lower scabbard peek out.
function rearSword(B,fall){
  const axis=y=>-Math.round(y*fall/27);
  for(let t=0;t<27;t++)stamp(B,axis(t)-2,t,[section(t)]);
  stamp(B,axis(27)-2,27,['#321#','#12##',' ###']);
  stamp(B,-5,-2,[' ###','#ujuk#',' #kguk##','  ##gkkg#','   ##cb##']);
}
function equipped(previous){
  return {...previous,frontSword,sideSword,rearSword,
    idle(cell,i){
      return idleSword(previous.idle(cell,i),i);
    }
  };
}
module.exports=equipped;
