'use strict';
// B01 · Uninjured watchman. All plates are drawn on the 128 px character grid.
const {ice,ink,pixels}=require('../../../../scenes/common/scene_sample/source/paper.cjs');

// Front view. Positions are measured from the centre of the old caps.
// The edge nearest the collar rises first, then falls to a clipped outer
// corner. One lower lame slides behind the cap as the arm comes up.
const rightShoulder=[
  '        ##',
  '       #42#',
  '     ##342#',
  '   ##43313#',
  '  #45432133#',
  '  #433221232#',
  ' #3332221122#',
  ' #2322111232#',
  ' #2211234431#',
  '#32344421100#',
  '#44211000321#',
  ' #100233321#',
  ' #234432211##',
  ' #43211000##',
  '  #1100####',
  '   ####',
];
const leftShoulder=[
  '',
  '',
  '       ##',
  '      #43##',
  '     #34334##',
  '    #34233443##',
  '   #44222333432#',
  '  #432222112222#',
  ' #4322344322111#',
  ' #33431112233321#',
  ' #21000221001233#',
  '2#2344333321100#',
  '22#311122333322#',
  '222####11112223#',
  '  22221####111#',
  '           ###',
];

// The ridge follows each boot. Short facets turn into the darker joint
// under the cap. The folded lower rim points down the front of the shin.
const rightKnee=[
  '    ###',
  '  ##453##',
  ' #44343233#',
  '#4333422221#',
  '#3333422211#',
  '#2323322111#',
  '#1322322113#',
  ' #44232233#',
  ' #03442310#',
  ' #20144301#',
  ' #33001023#',
  '  14410331',
  '   234321',
  '    1121',
];
const leftKnee=[
  '     ###',
  '   ##443##',
  ' #44434332#',
  '#4333342221#',
  '#3322342211#',
  '#2322232211#',
  '#1322232113#',
  ' #34223233#',
  ' #02443210#',
  ' #21034301#',
  ' #33101022#',
  '  13421331',
  '   223321',
  '     111',
];

// The front-view artwork is shared by the idle and the stride. The collar,
// insignia and glove occupy the foreground. Keep all their colours intact.
const iron={'#':ink,...ice};
const metal=new Set(Object.values(iron).map(s=>parseInt(s.slice(1),16)*256+255));
const get=(cell,x,y)=>cell.data.readUInt32BE(y*cell.stride+1+4*x);
function stamp(box,x,y,rows,dim=false){
  rows.forEach((row,v)=>{
    for(let u=0;u<row.length;u++){
      const c=row[u];
      if(c===' ')continue;
      const tone=dim?(c==='5'?'4':c==='4'&&u>4?'3':c):c;
      box(iron[tone],x+u,y+v);
    }
  });
}
function frontKnee(box,right,phase){
  stamp(box,-6,-6,right?rightKnee:leftKnee,phase>=5&&phase<=8);
}
function frontShoulder(box,right,x,y){
  stamp(box,x-(right?9:7),y-10,right?rightShoulder:leftShoulder);
}
function idle(cell,i,shoulder=frontShoulder){
  // Unlike the articulated walk the approved idle is a single flat strip.
  // Its shoulders rise one pixel on the inhale. The knees stay planted.
  const rise=(i>=2&&i<=7)||(i>=23&&i<=27)?-1:(i>=14&&i<=19?1:0);
  const {box}=pixels(cell);
  const steelOnly=(c,x,y)=>{
    const under=get(cell,x,y);
    if(!under||metal.has(under))box(c,x,y);
  };
  shoulder(steelOnly,true,51,46+rise);
  shoulder(steelOnly,false,75,44+rise);
  stamp(steelOnly,50,76,rightKnee);
  stamp(steelOnly,64,74,leftKnee);
  return cell;
}

// Side view. The pauldron is drawn from screen left, the knee from the
// direction of travel. Light still comes from screen left in both views.
const facingLeft=[
  '       ###',
  '     ##443##',
  '   ##4533322##',
  '  #44333221222#',
  ' #432222211121#',
  ' #321112233321#',
  '#22234443111332#',
  '#34421000111022#',
  '#2100012333331#',
  ' #213343222112#',
  ' #44322111111#',
  '  #11100#####',
  '   #####',
];
const facingRight=[
  '      ###',
  '   ###343##',
  ' ##34433322##',
  ' #44333221112#',
  ' #332222211121#',
  ' #334332211122#',
  '#34311123433211#',
  '#31011100112332#',
  ' #133333211001#',
  ' #321112233321#',
  '  #11111122233#',
  '   #####00111#',
  '        #####',
];
const kneeLeft=[
  '   ####',
  ' ##4432###',
  '#443332221#',
  '#334222121#',
  '#233221131#',
  '#123221221#',
  ' #4322331#',
  ' #044311#',
  '  #00123#',
  '  #3432#',
  '   ####',
];
const kneeRight=[
  '   ####',
  ' ##2343###',
  '#233344332#',
  '#223333232#',
  '#122322142#',
  '#112222231#',
  ' #3222332#',
  ' #033411#',
  '  #00123#',
  '  #2332#',
  '   ####',
];

// Back view. Only the shoulder shells are seen over the arms. Both
// still pass behind the collar and cape. Keep the straps behind the knees.
const rearLeft=[
  '       ####',
  '     ##4433#',
  '   ##4543322#',
  '  #4433322221#',
  ' #33322211121#',
  ' #32221112211#',
  ' #21123344321#',
  '#324441110011#',
  '#443100123321#',
  ' #1001233221#',
  ' #2334322111#',
  '  #321110###',
  '   ######',
];
const rearRight=[
  '     ####',
  '    #4333##',
  '   #3344343##',
  '  #3332233443##',
  '  #32222112332#',
  '  #32211112221#',
  '  #23344332211#',
  '  #321011233321#',
  '  #112221000133#',
  '   #3323322110#',
  '   #1111122333#',
  '    #####1111#',
  '         ####',
];
module.exports={
  idle,frontShoulder,frontKnee,
  shoulder:right=>right?facingRight:facingLeft,
  knee:right=>right?kneeRight:kneeLeft,
  rear:sign=>sign<0?rearLeft:rearRight
};
