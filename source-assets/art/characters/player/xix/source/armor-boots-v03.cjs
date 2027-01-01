'use strict';
// F02 · pins sit on the outer sides of the ankles. The strap stays under
// the greave, the upper lame overlaps the toe, and the sole rolls with it.
const {pixels,ink,ice,boots}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const colors={'#':ink,...ice,a:boots[0],b:boots[1],c:boots[2],d:boots[3],e:boots[4]};
const strapR=['########','#edddcb#','#dccbbb#','#232211#','#100122#'];
const strapL=['########','#ddcced#','#cbbbdb#','#332211#','#210011#'];

function mark(B,x,y,rows,inks=colors){
  rows.forEach((row,j)=>{
    for(let i=0;i<row.length;i++)if(row[i]!==' ')B(inks[row[i]],x+i,y+j);
  });
}

function idleBoots(cell){
  const {box:B}=pixels(cell);
  mark(B,52,94,strapR);
  mark(B,67,92,strapL);
  mark(B,50,99,[
    '  #343221#',
    ' ##2333210#',
    ' #23100221#',
    '#344321011#',
    '#23322110##',
    ' #bbbbb###'
  ]);
  mark(B,67,97,[
    '#343221#',
    '#2333321#',
    '#21001221#',
    '#213443321#',
    '##12233221#',
    ' ##bbbbbb#'
  ]);
  return cell;
}

// The support foot flattens at frame 1. The sole shows again only at the
// next heel strike. Keep the same outline and pivot as the unadorned walk.
const frontRight=[
  [' #343221#',' #2333221#','#22100221#','#34432111#','#23322211#','#11111100#',' #bbccbb#','  ######'],
  [' #343221#',' #2333221#','#221002211#','#344332211#','#12222111#',' #bbbbb###'],
  [' #343221#',' #2333221#','#22100221#','#34332111#','#1222211#',' #######']
];
const frontLeft=[
  [' #343221#',' #2333221#','#21001221#','#21344321#','#12233221#','#00111110#',' #bbccbb#','  ######'],
  [' #343221#',' #2333221#','#210012211#','#213443221#','#12233221#',' ##bbbbbb#'],
  [' #343221#',' #2333221#','#21001221#','#21343221#','#1223211#',' #######']
];
const shadow={...colors,4:ice[3],e:boots[3],d:boots[2]};
function frontBoot(B,phase,right){
  const toe=(right?frontRight:frontLeft)[phase===0||phase===11?0:phase>=6&&phase<=9?2:1];
  const shade=phase>=5&&phase<=8?shadow:colors;
  mark(B,-4,-toe.length-5,right?strapR:strapL,shade);
  mark(B,right?-6:-4,-toe.length,toe,shade);
}

// From behind, the ankle's steel heel-cup frames the dark, inset leather.
// As it lifts, expose the two bearing surfaces and the narrower arch.
// Two dull hobnails at the heel. The second pair only shows when
// the toe is far enough off the ground to expose the forefoot.
const rearBoots=[
  ['########','#ddcccb#','#ccbbbb#','#123221#','#210012#',
    '#3432221#','#1321112#','#2110011#','#cbbbbba#',' #######'],
  ['########','#ddcccb#','#ccbbbb#','#210012#',
    '#3432221#','#1311121#','#1100001#','#b2ccc2b#','#ccbbcbb#',' #######'],
  ['########','#ddcccb#','#ccbbbb#','#210012#',
    '#3432221#','#1110011#','#b2cdc2b#','#bcbabcb#','#1abbba1#','#bcdcccb#',' #2ccc2#','  #####'],
  ['########','#ddcccb#','#210012#',
    '#3432221#','#b2cdc2b#','#bcbabcb#','#1cccbb1#','#1abbba1#','#bccdccb#','#b2cbb2b#','#bccdccb#',' #bbbb##','  #####']
];
const rearPairs=[strapL,strapR].map(s=>rearBoots.map(heel=>[heel[0],s[1],...heel.slice(2)]));
function rearBoot(index,side){
  return rearPairs[side>0?0:1][index];
}

// Side masks run toe to heel. Recut the lower seams as the boot flexes.
// Two lighting passes keep the brightest glint on screen left.
const profiles=[
  [
    '     ########',
    '     #rruqqp#',
    '     #qqrppp#',
    '   ###322211#',
    ' ##34310221#',
    '#4432131011#',
    '#3321122111#',
    ' ##11000111#',
    '   ###ppppp#',
    '      ######'
  ],[
    '     ########',
    '     #rruqqp#',
    '     #qqrppp#',
    '     #332211#',
    '    #2100111#',
    '  ##34321021#',
    ' #4421032121#',
    '#33321011221#',
    '#1221100#ppp#',
    ' #ppppp# ###'
  ],[
    '     #######',
    '     #rruqqp#',
    '     #qqrppp#',
    '     #332211#',
    '    #2100111#',
    '   #34321021#',
    ' ##421032121#',
    '#34321011ppp#',
    '#232110pp###',
    ' #pppp##'
  ],[
    '    ####',
    '    #rrq####',
    '    #rruqqpp#',
    '    ##qrpppp#',
    '   #33222111#',
    '   #21001211#',
    '  #34321011#',
    ' #3210331pp#',
    ' #42111pp##',
    '#34321###',
    '#221##',
    ' ###'
  ],[
    '       ###',
    '      #rrq##',
    '     #rruqqp#',
    '    ##qqrppp#',
    '    #3322211#',
    '   #2100121#',
    '   #3432101#',
    '  #321032p#',
    ' #421112p#',
    ' #43211##',
    '#34211#',
    '#221##',
    ' ###'
  ]
];
const facingRight=[
  [
    '     ########',
    '     #qquqrr#',
    '     #pprqqq#',
    '   ###222331#',
    ' ##23310321#',
    '#2343131021#',
    '#2232122121#',
    ' ##11000111#',
    '   ###ppppp#',
    '      ######'
  ],[
    '     ########',
    '     #qquqrr#',
    '     #pprqqq#',
    '     #222331#',
    '    #1100121#',
    '  ##23331032#',
    ' #2321033122#',
    '#23431011221#',
    '#1222100#ppp#',
    ' #ppppp# ###'
  ],[
    '     #######',
    '     #qquqrr#',
    '     #pprqqq#',
    '     #222331#',
    '    #1100121#',
    '   #23331032#',
    ' ##221033122#',
    '#23431011ppp#',
    '#122210pp###',
    ' #pppp##'
  ],[
    '    ####',
    '    #qqr####',
    '    #qquqrrr#',
    '    ##prpqqq#',
    '   #22223321#',
    '   #11001221#',
    '  #23331022#',
    ' #2110332pp#',
    ' #32112pp##',
    '#23432###',
    '#121##',
    ' ###'
  ],[
    '       ###',
    '      #qqr##',
    '     #qquqrr#',
    '    ##pprqqq#',
    '    #2223321#',
    '   #1100122#',
    '   #2333102#',
    '  #211033p#',
    ' #211122p#',
    ' #33221##',
    '#23421#',
    '#121##',
    ' ###'
  ]
];
function sideBoot(phase,right){
  return (right?facingRight:profiles)[phase];
}
module.exports={idleBoots,frontBoot,sideBoot,rearBoot};
