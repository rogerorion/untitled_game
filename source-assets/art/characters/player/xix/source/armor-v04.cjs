'use strict';
// CHR_XIX_ARMOR · side seam between B01 and the lining of C01.
// Local y=41..74 follows the chest, underneath the sleeve. The reference
// shows the right-facing stride at index 7, with the torso one pixel lower.
const fs=require('node:fs');
const {paper,cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {exportStudy}=require('./armor-v01.cjs');
const v03=require('./armor-v03.cjs');
const gif=require('./gif-v03.cjs');

// One ink pixel tracks the guide from shoulder blade to cinched waist.
// Turn out again below the belt, joining the old tasset at row 71.
const edge=[
  '  a#11111',
  '  a#1221',
  ' a#12321',
  '  #23221',
  '  #32111',
  '  #21rrsq0',
  '  #21qqqp1',
  '  #132211',
  '  #32322',
  '  #12222',
  '  #22221',
  '  a#22100',
  '  a#1rrsq',
  '  a#1qqqp',
  '  a#12111',
  ' AAa#1322',
  ' AAa#1132',
  ' AAa#2112',
  ' AAa#2212',
  ' AAa#1111',
  ' AAa####',
  ' AAaa#rr',
  ' AAaa#qq',
  ' AAaa#pq',
  ' AAaa#pq',
  ' AAa#####',
  ' AAa#221r',
  '  Aa#232s',
  '  a#13223',
  ' a#132123',
  ' #2113211',
  ' #1322112',
  '  #211112',
  '   ######',
];
const plates={
  ...v03.plates,
  profile(B,right){v03.plates.profile(B,right,edge);}
};
const v04={
  version:'v04',baseline:v03,plates,profileOnly:true,
  // Keep the entire front and rear, including breathing and stops, locked.
  bounds:[[],[[69,41,76,71]],[[52,41,59,71]],[]],
  detail(_a,_b,before,after){
    const board=paper(89,50);
    board.B('#f4ecde',0,0,89,50);
    board.B('#cdbdab',44,0,1,50);
    [before,after].forEach((v,i)=>board.s.paste(v,i*45,0,1,41,30,44,50));
    return cut(board.s,[0,0,89,50],11);
  },
  extra({out,walk,prior,lineup,gifDurations,frame}){
    const left=gifDurations.map((_,i)=>lineup([prior,walk].map(s=>[frame(s,i,1),1]),i,5));
    fs.writeFileSync(out('left.gif'),gif(left,gifDurations));
  }
};
module.exports=v04;
if(require.main===module)exportStudy(v04,v03);
