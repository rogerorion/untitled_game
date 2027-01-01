'use strict';
// CHR_XIX_ARMOR · Native 128 px, x points along the stride in profile.
// Keep the v02 shoulder footprint and articulated lower lame. Fold the
// inner edge back up towards the gorget on both sides.
const {ice,ink,boots}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const prior=require('./armor-plates-v02.cjs');
const shoes=require('./armor-boots-v03.cjs');
const color={'#':ink,...ice,p:boots[1],q:boots[2],r:boots[3],s:boots[4],
  a:'#301925',A:'#49202b'};
function draw(B,x,y,rows){
  rows.forEach((row,j)=>{
    for(let i=0;i<row.length;i++) if(row[i]!==' ')B(color[row[i]],x+i,y+j);
  });
}

const rightFold=[
  '       ##',
  '      #44#',
  '     ##431#',
  '    #34131#',
  '  ##4431421#',
  '  #45321431#',
  ' #4332213421#',
  ' #33222113431#',
  ' #23211122131#',
  ' #21123444310#',
  '#234443211002#',
];
const leftFold=[
  '     ##',
  '    #43#',
  '   #342##',
  '  #134123#',
  '  #2412334##',
  ' #143123344#',
  ' #3412223332#',
  '#34121112221#',
  '#31333211121#',
  '#21334433211#',
  '#101112233332#',
];
function frontShoulder(B,right,x,y){
  prior.frontShoulder(B,right,x,y);
  draw(B,right?x-9:x-4,right?y-12:y-10,right?rightFold:leftFold);
}
function idle(cell,i){
  return shoes.idleBoots(prior.idle(cell,i,frontShoulder));
}

// As the collar turns it masks the inside of the raised shoulder. Keep
// a thin lip on the visible part of the plate, clear of the brass clasp.
function innerRims(B,turn){
  const r=turn<0?[7,7,7,8,9,10]:[8,8,8,9,10,11];
  const l=turn>0?[5,6,6,5,4,3]:[5,turn===0?5:4,4,3,2,1];
  for(let i=0;i<r.length;i++){
    B(ice[1],r[i]-22,19+turn+i);
    B(ice[i===1||i===3?4:3],r[i]-21,19+turn+i);
    B(ice[1],l[i]+9,19-turn+i);
    B(ice[i===0||i===4?3:4],l[i]+8,19-turn+i);
  }
}

// The lip is behind the collar in the rear view. Only its sloping outer
// facet and the short highlight at the turn show above the cape.
function rear(side){
  const upper=side<0?[
    '       ###',
    '      #441#',
    '     ##3411#',
    '   ##431341##',
    '  #453321341#',
    ' #34332211321#',
    ' #32222111221#',
  ]:[
    '      ###',
    '     #343#',
    '    #14323##',
    '   #34313332##',
    '  #3431223443##',
    '  #33222112332#',
    '  #32211112221#',
  ];
  return upper.concat(prior.rear(side).slice(upper.length-1));
}
function shoulder(right){
  const upper=right?[
    '      ###',
    '    ##443##',
    ' ##34343122##',
    ' #44332121112#',
    ' #332222211121#',
  ]:[
    '       ###',
    '     ##443##',
    '   ##4543322##',
    '  #44331321222#',
    ' #432222111121#',
  ];
  return upper.concat(prior.shoulder(right).slice(upper.length));
}

// Under the narrow band and its original hinges the two neck lames meet
// in a shallow V. The underside is cut away at the corners of the collar.
const nape=[
  '#m11111111000111111111#',
  ' #3443333243122222112#',
  ' #3211333343122221121#',
  ' #3442111222111112321#',
  ' #2323443211122332211#',
  '  #32223344332221110#',
  '   #322211331111110#',
  '    ##21112111000##',
  '      ###01000###',
  '         #####',
];

// Trace from the underside of the collar down to the skirt. The blade of
// the shoulder pushes the backplate out. The belt sits inside its widest
// point and the bottom lame opens out again over the hip. Dark red is the
// newly visible lining at the waist, drawn before the near sleeve.
const edge=[
  '  a#11111',
  '  #12321',
  ' #123321',
  ' #232211',
  ' #321111',
  '#1321rrsq0',
  '#1211qqqp1',
  '#21123211',
  ' #332322',
  ' #112222',
  ' a#32221',
  ' a#121100',
  ' Aa#1rrsq',
  ' Aa#1qqqp',
  ' Aa#12111',
  ' Aaa#3222',
  ' AAa#1132',
  ' AAa#2112',
  ' AAaa#122',
  ' AAaa#111',
  ' AAa####',
  ' AAa#rsr',
  ' AAa#rqq',
  ' AAa#qqq',
  ' AAa#pqq',
  '  Aa#####',
  '  a#1221r',
  '  #12332s',
  '  #231223',
  ' #1321123',
  ' #2113211',
  ' #1322112',
  '  #211112',
  '   ######',
];
function profile(B,right,rows=edge){
  prior.profile(B,right);
  draw(B,-12,41,rows);
}
module.exports={...prior,...shoes,idle,frontShoulder,innerRims,rear,rearLift:1,shoulder,nape,profile};
