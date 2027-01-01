'use strict';
// B01 · The uninjured watchman's articulated harness, on the native grid.
// Right/left refer to the wearer. Screen light stays high on the left.
const {ink,ice,boots,pixels}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const previous=require('./armor-plates-v01.cjs');
const metal={'#':ink,...ice};
const colors={...metal,p:boots[1],q:boots[2],r:boots[3],s:boots[4],z:'#342a34'};
function paint(box,x,y,rows){
  rows.forEach((row,j)=>{
    for(let i=0;i<row.length;i++){
      if(row[i]!==' ')box(colors[row[i]],x+i,y+j);
    }
  });
}

// The roof, chamfer and sliding lower lame share a 14 px span. Keep the
// offset at the elbow end, rather than stretching the sword-side plate.
const rightShoulder=[
  '        ###',
  '      ##432#',
  '    ##34312#',
  '   #45432223#',
  '  #443322112#',
  ' #33222211232#',
  ' #23211123331#',
  ' #21123344310#',
  '#234443211002#',
  '#432100012331#',
  ' #1012333221#',
  ' #3443322110#',
  ' #3211100###',
  '  #100###',
  '   ###',
];
const leftShoulder=[
  '   ###',
  '  #343##',
  '  #33343##',
  ' #23223344#',
  ' #432223332#',
  '#43221112221#',
  '#33333211121#',
  '#21334433211#',
  '#101112233332#',
  '#233221001222#',
  ' #1223332210#',
  ' #0111223332#',
  '  ###001112#',
  '     ###001#',
  '        ###',
];
function frontShoulder(B,right,x,y){
  // Close the sliver of the old round cap where the new inner edge
  // clears the chest as the sword arm moves back.
  if(!right)paint(B,x-6,y-3,[' 1','11','11','21','21','21','22','22']);
  paint(B,right?x-9:x-4,right?y-10:y-8,right?rightShoulder:leftShoulder);
}

// A single folded breastplate under the scarf. The left cheek of the
// ridge catches light. The right plane stays dark under the raised arm.
// Give the lower edge a shallow point over two overlapping waist lames.
const breastRows=[
  '        1211111121',
  '        2332222211',
  '        2333221121',
  '        2332222s11',
  '       233422222111',
  '  2  23333422221121',
  '  12333333422211321',
  '  1123443342212310',
  '  2312333432122101',
  '  1321123332221012',
  '  1013311122101231',
  '  1111233211233210',
  '  1231101343211012',
  '  1123210010012321',
  '   01123322222211',
  '   1110111111011',
  '   1111000000111',
];
function breast(B,x,y){
  paint(B,x-10,y,breastRows);
}

// The tasset hangs from the buckle, above the old split lining. Two
// short side tabs and a rolled edge keep the bottom off the advancing knee.
const skirt=[
  '0q111111q0',
  '1r222221r1',
  '2s223221s1',
  '#32132112#',
  ' 11333221',
  ' 12011021',
  ' #133321#',
  ' zz#12#zz',
];
function apron(B,x,y){
  paint(B,x-5,y,skirt);
  paint(B,x+5,y,['22332','11122','23211']);
}

// A short plate covers the elbow joint. A bright bevel runs down the
// forearm and ends in a dark cuff above the original leather glove.
function frontArm(B,x,y,wx,wy,right){
  const c=right?1:-1;
  paint(B,x-3+2*c,y-7,[
    '2222111','1111221','1233210','3211100'
  ]);
  paint(B,x-3,y-3,[
    '  1110',' 232211','1343211','2s22210','1211122','0233321',' 10110'
  ]);
  for(let j=y+4;j<wy;j++){
    const u=x+Math.round((wx-x)*(j-y)/(wy-y));
    const row=j===wy-1?' 1110':j===wy-2?' 3432':j===wy-3?' 0111':j===y+4?'343211':'243221';
    paint(B,u-3,j,[row]);
  }
}
function rearArm(B,x,y,wx,wy){
  paint(B,x-4,y-2,[
    ' 2333211','23432211','3s221121',' 2112210','  12210','   01',
  ]);
  paint(B,wx-3,wy-4,['232211','101100','344322']);
}

// In v14 the ribs, shoulder cap, elbow and glove follow four offset
// breathing tracks. Work inside the precomposited metal and apron only.
const steel=new Set(Object.values(metal).map(c=>parseInt(c.slice(1),16)));
const rivet=parseInt(boots[4].slice(1),16);
const isPlate=color=>steel.has(color)||color===rivet;
function inset(cell,cx,cy){
  const at=(x,y)=>cell.data.readUInt32BE((cy+y)*cell.stride+1+4*(cx+x))>>>8;
  const B=pixels(cell).box;
  return (c,x,y)=>{
    const under=at(x,y);
    if(!steel.has(under))return;
    // Keep the ink separating the near arm from the cloak and sword.
    if(under===0x16131c&&(!isPlate(at(x-1,y))||!isPlate(at(x+1,y))))return;
    B(c,x,y);
  };
}
function idle(cell,i,shoulder=frontShoulder){
  const chest=(i>=1&&i<=6)||(i>=21&&i<=26)?-1:i>=13&&i<=18?1:0;
  const elbow=(i>=4&&i<=9)||(i>=24&&i<=28)?-1:0;
  const wrist=i>=5&&i<=10?-1:0;
  const B=pixels(cell).box;
  breast((c,x,y)=>{
    if(y<=60&&steel.has(cell.data.readUInt32BE(y*cell.stride+1+4*x)>>>8))B(c,x,y);
  },63,44+chest);
  apron(B,63,67);
  const brush=inset(cell,0,0);
  frontArm(brush,48,58+elbow,48,68+wrist,true);
  frontArm(brush,81,56+elbow,82,68,false);
  return previous.idle(cell,i,shoulder);
}

// A profile is drawn from back to front in local space. The steel next
// to the cloak is in shade, held by two leather tabs. At the front the
// last glint on the rib is directly above the hem of the breastplate.
const flank=[
  '111110111222222211',
  '1232101222222222331',
  '12211012222222221121',
  '121100112222222222221',
  '10rrsq0011222222222221',
  '10qqqp1101232222222221',
  '1321101220123222222221',
  '1322101221012322222221',
  '1222101222101222222221',
  '1221101222210122222221',
  '121100112222102222222',
  '10rrsq012322211122223',
  '10qqqp11122332212223',
  '1211112211112333331',
  '0112222332111111112',
  '132111112233322222',
  '121122211111122111',
  '011112233322211122',
  '122111111112222211',
];
// The shadowed tasset continues below the belt and turns under the pouch.
const hip=[
  '11r12221r111112r21',
  '12s12221s122121s11',
  '123222221221012221',
  '112333221111012321',
  '120111123321211121',
  '11223321111102211',
  '        12210211',
];
function profile(B,right){
  const highlight=right?[
    '221','3223','22221','22232','22232','22223','22223','22223',
    '22223','22223','2123','1233','233'
  ]:[
    '231','3322','11223','22234','22334','s2334','22334','22334',
    '12334','31243','3123','3233','432'
  ];
  const rim=[11,12,13,13,13,13,13,13,13,13,12,12,11,10,10,10,10,10,9];
  const inside=(c,x,y)=>{if(x<rim[y-42])B(c,x,y);};
  paint(inside,-8,42,flank);
  paint(inside,8,42,highlight);
  paint(B,-8,62,['rrr1srqrrrr1srq','qqq1rrqqqpp1rrq','qqq1rq1rqrr1rq','ppp1pq1qqqq1pq']);
  paint(B,-8,67,hip);
}
const upper=[
  '#33322211#','#22222111#','#2332211#','#2111121#','#1233321#','#2100011#'
];
const lower=[
  '#1222221#','#2333211#','#34322211#','#3u211122#',
  '#12233321#','#30111121#','#34322211#','#34222211#',
  '#3311101#','#1233332#','#1111111#','#2110011#'
];
function sideArm(plate,colors,sx,ex,ey,wx,wy){
  plate(sx,44,ex,ey+2,upper,colors);
  plate(ex,ey,wx,wy+1,lower,colors);
}
module.exports={...previous,idle,frontShoulder,breast,apron,inset,frontArm,profile,sideArm,rearArm};
