'use strict';
// H01 · Two independent sights. The nose guard follows the centre rib.
// Keep the raised state, rear, pin centres, lower flutes and motion from v07.
const {exportStudy}=require('./armor-v01.cjs');
const {withVisor}=require('./armor-helm-v06.cjs');
const v07=require('./armor-v07.cjs');
const old=v07.closed.rows;

// Row zero is y=13 before the gait offset. At y=28 the three pixels
// between the two slots carry the lit edge, middle plane and shaded edge.
const front=[
  ...old.front.slice(0,14),
  ' #3211111431111112221#',
  ' #30#####431#####0121#',
  ' #2344331431123333211#',
  ' #2333343431222222111#',
  ...old.front.slice(18)
];

// A single plane replaces the lines crossing the dome. In each profile
// the rib turns down at the brow, closing the forward end of the sight.
// Preserve the key light on screen left when the knight turns.
const profileR=[
  '        #######',
  '     ###3344432###',
  '   ##3443332144322#',
  '  #3454333222143221#',
  ' #344433222222143211#',
  ' #4333322222222133211#',
  '#33333222222222113321#',
  '#332222222222211113321#',
  '#322222111111111113321#',
  '#322113333333322211321#',
  '#334443222222222333321#',
  '#32#1ju1111111111221321#',
  '#21#jqu12223333322221332#',
  '#22#ukr12222222233333132#',
  '#233101233322222211111232#',
  '#122343212210#########232#',
  '#1122332133333333444443432#',
  ...old.profileR.slice(17)
];
const profileL=[
  '        #######',
  '     ###2223344###',
  '   ##2222333144432#',
  '  #2222233333145432#',
  ' #112222333333144332#',
  ' #1122222333332144332#',
  '#11222222233333214432#',
  '#112222222223322214432#',
  '#112222111111112214432#',
  '#122112222333333331432#',
  '#122233222222223334432#',
  '#12#1uj1111111122221432#',
  '#11#uqj12222333333321443#',
  '#22#rku12222222233332143#',
  '#222101222222222211111243#',
  '#122232122210#########243#',
  '#1112222133333333444444543#',
  ...old.profileL.slice(17)
];

const rows={front,profileR,profileL};
const v08={
  ...v07,version:'v08',baseline:v07,
  closed:{
    version:'v08-closed',rows,plates:withVisor(rows),
    bounds:[[[55,26,72,31]],[[47,13,72,30]],[[56,13,81,30]],[]]
  }
};
module.exports=v08;
if(require.main===module)exportStudy(v08,v07);
