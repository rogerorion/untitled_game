'use strict';
// H01, B01 and F02. All profile coordinates use positive x towards the nose.
const {ice,ink,gold,pixels}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const prior=require('./armor-v04.cjs').plates;
const colors={'#':ink,...ice,q:gold[0],r:gold[1],k:gold[2],u:gold[3],j:gold[4],a:'#301925'};
function stamp(B,x,y,rows){
  rows.forEach((row,j)=>{
    for(let i=0;i<row.length;i++)if(row[i]!==' ')B(colors[row[i]],x+i,y+j);
  });
}

// A brass pivot carries a tapered bar up to the vented faceplate. Its rolled
// edge clears the brow band. Relight the plate on turning, not the face.
const raisedRight=[
  '                #####',
  '             ###33332##',
  '          ###3320202022#',
  '        ##43222202020221#',
  '      ##4322222222333321#',
  '     #4321022333331#####',
  '    #342103443####1111#',
  '   #1ju22#####12222221#',
  '   #jqu1#',
  '   #ukr0#',
  '    1012#',
];
const raisedLeft=[
  '                #####',
  '             ###44333##',
  '          ###3320303033#',
  '        ##33222203030332#',
  '      ##3322223333444432#',
  '     #4321023444431#####',
  '    #332102332####1111#',
  '   #1uj31#####12233331#',
  '   #uqj1#',
  '   #rku0#',
  '    1012#',
];
function visor(B,right){
  stamp(B,-8,17,right?raisedRight:raisedLeft);
}

function profile(B,right){
  prior.profile(B,right);
  // Tuck the last lame behind the belt. Leave the lining in its place.
  stamp(B,-11,69,[
    ' aa#3223',
    ' a#32123',
    'aa#13211',
    'aa#32112',
    ' aa#1112',
    '  aa####'
  ]);
}

// Match the existing cross-section at each depth. Keep the seam readable
// through the far leg's reduced palette, even when its knee is bent.
const shinRight=['32211121','32100121','34332111','23113211','34223211','23211121','12332111'];
const shinLeft= ['32211121','32211121','34322111','34212121','34222121','23111221','12333211'];
function sideGreave(section,right,belowKnee,aboveCuff){
  if(belowKnee<3 || aboveCuff<1 || section.length<9)return section;
  // As the leg folds under the cloak the knee overlaps the upper joint.
  // Keep the long ridge, omitting the crosswise folds on a foreshortened shin.
  const short=belowKnee+aboveCuff<=10;
  const index=short ? 4 : aboveCuff<=2 ? 7-aboveCuff : Math.min(4,belowKnee-3);
  const strip=(right?shinRight:shinLeft)[index];
  return '#'+strip.slice(0,section.length-2)+'#';
}

// The lowest fold is cut short where the knee covers it in projection.
// The leather strap below is part of the boot and keeps its own motion.
function frontGreave(B,x,ankle,phase,height=ankle){
  const crest=phase>=5&&phase<=8?'33211':'34211';
  const rows=[crest,crest,'23112','12321'];
  const n=Math.max(0,Math.min(rows.length,height-8));
  stamp(B,x-3,ankle-n,rows.slice(rows.length-n));
}
function idle(cell,i){
  prior.idle(cell,i);
  const {box:B}=pixels(cell);
  frontGreave(B,56,94,0,12);
  frontGreave(B,71,92,0,12);
  return cell;
}
function rearGreave(B,x,ankle,height){
  const rows=['32212','32212','23111','12321'];
  const n=Math.max(0,Math.min(rows.length,height-5));
  stamp(B,x-3,ankle-n,rows.slice(rows.length-n));
}
module.exports={...prior,visor,profile,sideGreave,frontGreave,rearGreave,idle};
