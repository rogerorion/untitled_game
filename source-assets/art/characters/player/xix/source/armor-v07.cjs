'use strict';
// CHR_XIX_ARMOR · H01. Only the lowered visor changes. The closed plates
// use the existing pin positions and head motion, including idle breathing.
// There are no eye or skin pixels in the slit, even on the blink frame.
const {paper,cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {exportStudy}=require('./armor-v01.cjs');
const {withVisor}=require('./armor-helm-v06.cjs');
const v06=require('./armor-v06.cjs');

// The rolled lower lip dips at the centre. The flutes end successively
// higher towards the hinges so there is steel between each cut and the rim.
const front=[
  '         ###',
  '      ###451###',
  '    ##343431122##',
  '   #3543243112221#',
  '  #344322431222221#',
  '  #4322224312222211#',
  '  #33222143122222111#',
  ' #322211343121111211#',
  ' #3213333431333321111#',
  '#334432234311222333221#',
  '#332211124311111112221#',
  '#2ju333445433332221uk1#',
  '#3k1222334312222222jqk#',
  ' #33322224312222221rk1#',
  ' #3211111321111112221#',
  ' #31##############121#',
  ' #234443######3333211#',
  ' #2333344543332222111#',
  ' #2303030431202020121#',
  ' #2303030431202020211#',
  '  #30303043120202021#',
  '  #2330304312020231##',
  '   ##3340431202331##',
  '     ##334312331##',
  '       ##34121##',
  '         ####',
];

// In profile the lip projects ahead of the brow. Both views use the same
// three raked slots but the lit edges stay on the screen-left light plane.
const profileR=[
  '        #######',
  '     ###4443321###',
  '   ##3432211333212#',
  '  #3422112222332212#',
  ' #332234333222332112#',
  ' #2234433222111222111#',
  '#234322122222222211211#',
  '#332211222222221112211#',
  '#321122233333333111211#',
  '#212333322222222333221#',
  '#344321111111111112221#',
  '#32#1ju1333332222111121#',
  '#21#jqu12223333333322221#',
  '#22#ukr12222222233333321#',
  '#233101233322222211111121#',
  '#122343212210#############',
  '#1122332133333333444444432#',
  ' #11223312233222222222221#',
  '  #112231222220320320321#',
  '   #11122312210310310321#',
  '    #111223120320320321#',
  '     ####12333220320321#',
  '         ##13322222031#',
  '           ##12333431#',
  '             ##11231#',
  '               #####',
];
const profileL=[
  '        #######',
  '     ###2334443###',
  '   ##2223322343443#',
  '  #1222223332112343#',
  ' #212223333332221143#',
  ' #2211112223334433222#',
  '#211112222223333444332#',
  '#222112222333333332222#',
  '#211112222111112222222#',
  '#211222333333333333332#',
  '#222111111112222333443#',
  '#12#1uj2333333322111122#',
  '#11#uqj12222333333444332#',
  '#22#rku12222222223333432#',
  '#222101222222222211111132#',
  '#122232122210#############',
  '#1112222133333333444445443#',
  ' #11122212222333333333332#',
  '  #111221222230330430432#',
  '   #11121222210310410432#',
  '    #111212220330430432#',
  '     ####12223330330432#',
  '         ##12333333032#',
  '           ##12334432#',
  '             ##12232#',
  '               #####',
];

function detail(oldFront,front,oldRight,right,oldLeft,left){
  const board=paper(122,73);
  board.B('#f4ecde',0,0,122,73);
  board.B('#cdbdab',0,36,122,1);
  [oldFront,oldRight,oldLeft,front,right,left].forEach((v,i)=>{
    board.s.paste(v,i%3*41,i<3?0:37,1,44,6,40,36);
  });
  return cut(board.s,[0,0,122,73],9);
}
const rows={front,profileR,profileL};
const v07={
  version:'v07',baseline:v06,plates:v06.plates,bounds:[[],[],[],[]],
  closed:{
    version:'v07-closed',rows,plates:withVisor(rows),
    bounds:[[[52,12,76,39]],[[46,12,72,39]],[[56,12,82,39]],[]]
  },
  detail,extra:v06.extra
};
module.exports=v07;
if(require.main===module)exportStudy(v07,v06);
