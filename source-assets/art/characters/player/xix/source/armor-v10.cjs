'use strict';
// CHR_XIX_ARMOR v10 · H01 raised. Match the perforations of the actual
// lowered plate. The hinge, cheek plates, back and entire lower pose stay put.
const fs=require('node:fs');
const {paper,cut}=require('../../../../scenes/common/scene_sample/source/paper.cjs');
const {exportStudy}=require('./armor-v01.cjs');
const {raised,withRaised}=require('./armor-helm-v06.cjs');
const v08=require('./armor-v08.cjs');
const v09=require('./armor-v09.cjs');
const equipped=require('./armor-sword-v09.cjs');
const gif=require('./gif-v03.cjs');

// The chin rim becomes the crown. Roll the slots up over the brow,
// from closed y=31..35 to raised y=19..15. Only the holes turn over,
// not the metal shading or the light on the three-pixel centre rib.
const vents=v09.closed.rows.front.slice(18,23);
const front=[
  '         ###',
  '       ##451##',
  '     ##3443123##',
  '   ##45424312233##',
  '  #354322431222232#',
  '  #4433334312222231#',
  '  #3433334312222221#',
  '  #33333343122222211#',
  ' #343333343122222211#',
  ' #3333333431222222121#',
  ' #2333344543333223121#',
  ' #3200000431000001121#',
  '#334443343332222332221#',
  '#332113344433311112321#',
  ...raised.front.slice(14)
];
vents.forEach((row,i)=>{
  const y=9-i;
  front[y]=Array.from(front[y],(c,x)=>row[x]==='0'?'0':c).join('');
});

// Head-local x runs towards the nose. Start the long cut nearest the
// leading edge and step back to the hinge. Taper each diagonal at its tip.
function profile(base,panels,glint){
  const sheet=panels.map(row=>[...row]);
  for(const [column,x,y] of [[8,14,0],[6,11,2],[4,8,4]]){
    const length=vents.filter(row=>row[column]==='0').length;
    for(let j=0;j<length;j++){
      const width=j===length-1?1:2;
      sheet[y+j].fill('0',x+j,x+j+width);
      sheet[y+j][x+j+width]=glint;
    }
  }
  return [...base.slice(0,3),...sheet.map(row=>row.join('')),...base.slice(10)];
}
const profileR=profile(raised.profileR,[
  '  ###4543222222222#',
  '  #4432113332222221#',
  '  #34313332222222221#',
  '  #243133222222222221#',
  '  #1331222222222222211#',
  '  #23211222222222222121#',
  '  #32#312222122222332231#',
],'3');
const profileL=profile(raised.profileL,[
  '  ###3432222323333#',
  '  #3322112222333332#',
  '  #23212232333333332#',
  '  #132122333333333332#',
  '  #1221233333333333332#',
  '  #12211233333333333332#',
  '  #21#212233333333444332#',
],'4');

function variants(input){
  v08.extra({...input,headWidth:40});
  const {out,walk,closed,frame,gifDurations}=input;
  const down=require('../../../../../../tools/characters/raster.cjs').fromPng(closed.walk);
  const heads=gifDurations.map((_,i)=>{
    const b=paper(161,46);
    b.B('#f4ecde',0,0,161,46);
    b.B('#cdbdab',80,0,1,46);
    [0,2].forEach((d,k)=>[walk,down].forEach((sheet,j)=>{
      b.s.paste(frame(sheet,i,d),k*81+j*40,0,1,44,5,40,46);
    }));
    return cut(b.s,[0,0,161,46],7);
  });
  fs.writeFileSync(out('visor.gif'),gif(heads,gifDurations));
}

const rows={front,profileR,profileL};
const v10={
  version:'v10',baseline:v09,rows,plates:equipped(withRaised(rows)),
  bounds:[[[52,9,76,24]],[[51,12,65,20]],[[63,12,77,20]],[]],
  closed:{...v09.closed,version:'v10-closed',bounds:[[],[],[],[]]},
  compareOpen:true,detailViews:[[2,3],[1,3]],detail:v08.detail,extra:variants
};
module.exports=v10;
if(require.main===module)exportStudy(v10,v09);
