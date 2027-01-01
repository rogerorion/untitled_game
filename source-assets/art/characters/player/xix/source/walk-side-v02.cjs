'use strict';
// CHR_XIX_WALK • side walk v02. All x values below are in the direction of
// travel, about the pelvis. The near arm, hip and lighting change on turns.
const surface = require('../../../../../../tools/characters/raster.cjs');
const {pixels, ramp, ink, ice:iron, boots, gold} =
  require('../../../../scenes/common/scene_sample/source/paper.cjs');

const cloth = ramp('301925 49202b 682733 8b3740 ae5150');
const palette = {
  '#':ink, ...iron,
  a:'#482628', b:'#78382a', c:'#ab583b', d:'#cd7950', e:'#e89f69', f:'#f8c48a',
  p:boots[1], q:boots[2], r:boots[3], u:boots[4], j:gold[4], k:gold[2],
  s:'#50404a', t:'#705455', h:'#d6cebb', z:'#342a34', w:'#c9a678',
  A:cloth[0], B:cloth[1], C:cloth[2], D:cloth[3], E:cloth[4]
};
const recessed = {...palette, 4:iron[2], 3:iron[2], 2:iron[1], 1:iron[0],
  r:boots[2], q:boots[1], u:boots[3], j:gold[2], D:cloth[2]};

// A short central ridge, two bands across the raised visor and the hinge.
// The brow, eye and jaw line up with rows 28, 29 and 37 of the approved idle.
const crown = [
  '        #######',
  '      ##4543332###',
  '    ##443321122222##',
  '   #4533322222222121#',
  '  #443344332222221121#',
  ' #4343211112333222112#',
  ' #32100444432113332211#',
  '#343344322233320012212#',
  '#433202022022222211211#',
  '#342202022020223222111#',
  '#333444443333222222211#',
  '#233111111111332221111#'
];
const crownRight = [
  '        #######',
  '      ##2334443###',
  '    ##122233344333##',
  '   #1222333444322223#',
  '  #212223333222222223#',
  ' #2222211112333443322#',
  ' #21100333332112344432#',
  '#222333222333320012233#',
  '#232202022022223311233#',
  '#322202022020233332122#',
  '#233333334444333222332#',
  '#122111111111332222223#'
];
const cheek = [
  ' ##pqqeeeeeqqp#1jk1111#',
  '  #ppeeepppppp#1k11222#',
  '  #ceeedddddda#2223332#',
  '  #de####dccca#3443221#',
  '  #efh##hdccca#3332211#',
  '  #efeeccddcba#322211#',
  ' #defeeedddcba#32211#',
  ' #ccddddcccssa#2111#',
  '  #aabbbccssba#11##',
  '  #dcccbcttsa####',
  '   #dcccstta#',
  '   #ssqqssa#',
  '    #######'
];
const pauldron = [
  '     ######',
  '   ##344332##',
  '  #3444322222#',
  ' #344322222212#',
  ' #433222222211#',
  '#33333322222111#',
  '#44443333333222#',
  ' #111111111111#',
  ' #233322222211#',
  '  #4333332222#',
  '   ##########'
];
const cap = [
  '   #####',
  ' ##34432##',
  '#344333222#',
  '#433332221#',
  '#333222111#',
  '#233222321#',
  ' #2322211#',
  ' #332111#',
  '  #2211#',
  '   ####'
];
const capRight = [
  '   #####',
  ' ##23343##',
  '#233334432#',
  '#222333332#',
  '#122233332#',
  '#122222431#',
  ' #1222321#',
  ' #112222#',
  '  #1121#',
  '   ####'
];
// Profiles of the iron toe cap and leather ankle, from heel strike to lift.
// The last row is relative to each sole, never to the moving torso.
const boot = [
  [
    '     ########',
    '     #rrrqqp#',
    '     #qqqqpp#',
    '   ####qqppp#',
    ' ##3443#####',
    '#4433333221#',
    '#3322222111#',
    ' ##11111221#',
    '   ###ppppp#',
    '      ######'
  ],[
    '     ########',
    '     #rrrqqp#',
    '     #qqqqpp#',
    '     #qppppp#',
    '    #########',
    '  ##34433221#',
    ' #4433332211#',
    '#33322221111#',
    '#11111111ppp#',
    ' #ppppp# ###'
  ],[
    '     #######',
    '     #rrqqqp#',
    '     #qqqppp#',
    '     #qqpppp#',
    '    #########',
    '   #34332221#',
    ' ##443332211#',
    '#33322211ppp#',
    '#122211pp###',
    ' #pppp##'
  ],[
    '    ####',
    '    #rqq####',
    '    #rrqqppp#',
    '    ##qqqppp#',
    '   #33###qpp#',
    '   #43332####',
    '  #44332211#',
    ' #3332211pp#',
    ' #32211pp##',
    '#32211###',
    '#211##',
    ' ###'
  ],[
    '       ###',
    '      #rrq##',
    '     #rrqqpp#',
    '    ##rqqppp#',
    '    #3##qppp#',
    '   #3432####',
    '   #4433211#',
    '  #333221p#',
    ' #332211p#',
    ' #32211##',
    '#32211#',
    '#211##',
    ' ###'
  ],[
    // Heel comes forward before the toes. Hold the bend through the passing pose.
    '     #######',
    '    #rrrqqpp#',
    '    #rrqqppp#',
    '    #qqqqppp#',
    '   ##########',
    '  #344332211#',
    ' #4333322111#',
    '#33333211pp#',
    '#122211####',
    '#pppp##',
    ' ####'
  ]
];
const freeHand = [
  ' ########',
  ' #urrqqp#',
  ' #ppppqp#',
  ' #rurrrq#',
  ' #urrrrp#',
  ' #rqrrqp#',
  ' #uqrpp# ',
  '  #qrqp# ',
  '  #pqp#  ',
  '   ###'
];
const swordHand = [
  '     #####',
  '   ##urrqq#',
  '  #rrqqppp#',
  ' #rqppqqpp#',
  ' #rurrurqp#',
  '#rurqurrp#',
  '#rrqrrqrp#',
  ' #prrqrp#',
  '  #pqrp#',
  '    ##'
];

// The R heel lands on frame 0 and the L heel on 6. Relative to a stride
// advancing four pixels per cel, the stance foot stays on one paving stone.
// Its ball remains planted through ankle extension, then clears behind the shin.
const step = [
  // ankle x, sole lift, boot angle, knee x/y, hip x
  [ 12,0,0, 8,82, 2],
  [  8,0,1, 9,84, 2],
  [  4,0,1, 7,83, 1],
  [  0,0,1, 4,82, 0],
  [ -4,0,1, 0,81,-1],
  [ -8,0,2,-3,81,-2],
  [-12,0,3,-4,82,-2],
  [-13,2,4,-2,82,-2],
  [-10,4,4, 1,82,-1],
  [ -6,7,5, 4,80, 0],
  [  3,5,1, 9,81, 1],
  [ 10,2,0,10,81, 2]
];

// The half-step for taking or shedding weight uses the current support leg.
// Only the free foot clears the ground. Offsets below also drive the shadow.
function legPose(f, near, mode){
  const walk=step[f], still=near?[4,0,1,3,82,1]:[-4,0,1,-1,82,-1];
  if(mode===true) return still;
  if(mode!=='gather') return walk;
  const [x,h,p,k,y,hip]=walk;
  return [Math.round((x+still[0])/2), Math.round(h/2), p>1?2:1,
    Math.round((k+still[3])/2), Math.round((y+83)/2), Math.sign(hip)];
}
function feet(i,dir,standing=false) {
  return [true,false].map(near=>{
    const f=near===(dir===1)?i:(i+6)%12;
    const [x,lift,p]=legPose(f,near,standing);
    const mid=[0,2,4,6,6,5][p], radius=[3,6,4,2,2,4][p];
    return [dir*(x+mid),near?0:-2,radius,!lift];
  });
}

function side(i, dir, standing=false, pose=null) {
  const s = surface(128,128);
  const {box:B, line:L, path:T, poly:P, at} = pixels(s);
  const right=dir===1, j=(i+6)%12, f=i%6;
  const half=standing==='gather', still=standing===true;
  const shift=(v,idle=0)=>still?idle:half?Math.round((idle+v)*.5):v;
  // The belt first yields under the weight, chest follows, head stays steady.
  const {down,breast,gaze,lean,neck}=pose||{
    down:shift([0,2,1,0,-1,-1][f]),breast:shift([0,1,2,1,0,-1][f]),
    gaze:shift([0,0,1,1,0,0][f]),lean:shift([1,2,2,2,1,1][f]),
    neck:shift([2,2,3,3,2,2][f])};
  // Local positive x points ahead. Text masks start at the leading edge.
  s.save();
  s.translate(right ? 64 : 65,0);
  s.scale(dir);
  function mask(x, y, rows, colors=palette, reverse=false) {
    rows.forEach((row,v)=>{
      for (let k=0;k<row.length;k++) {
        if (row[k]!==' ') B(colors[row[k]], x + (reverse?k:-k), y+v);
      }
    });
  }

  function cape(){
    const [A,D,C,R]=cloth;
    const root=lean-12, collar=39+breast;
    const {fold,ripple,edge,low,mid}=pose||{
      fold:shift([0,-1,-1,-1,0,1,1,0,-1,-1,0,1][i]),
      ripple:shift([-1,0,1,1,0,-1][f]),
      edge:shift([-27,-28,-29,-29,-28,-26,-25,-26,-28,-29,-28,-27][i],-23),
      low:shift([82,81,82,83,84,84,83,82,82,83,84,84][i],85),
      mid:shift([85,84,83,84,85,86,86,84,83,84,85,86][i],86)};
    const ridge=-17+fold;
    // Crest rolls down the back fold. The split ends return after the shoulders.
    P(ink,-1,35+breast,root,collar,root-3,49+breast,ridge,58+ripple,
      edge+4,low-13,edge,low-4,edge-2,low,edge+4,low-2,edge+3,low+3,
      edge+8,low+1,edge+11,mid+1,-9,mid-1,-2,78,2,44);
    P(D,-3,37+breast,root+1,collar+1,root-2,49+breast,ridge+1,58+ripple,
      edge+5,low-13,edge+1,low-4,edge,low-2,edge+6,low-4,edge+4,low+1,
      edge+8,low,edge+11,mid,-10,mid-2,-4,76);
    P(C,root+3,collar+1,root-2,49+breast,ridge+1,58+ripple,edge+5,low-13,
      edge+1,low-4,edge,low-2,edge+6,low-5,edge+5,low+1,edge+8,low,edge+10,low-7,ridge+4,56);
    T(right?R:C,root-1,48+breast,ridge+2,58+ripple,edge+6,low-13,edge+2,low-5);
    P(R,ridge+3,56+ripple,edge+8,low-13,edge+3,low-5,edge+5,low-13,ridge+1,58+ripple);
    P(C,-9,52,-13+fold,67,edge+11,mid,-10,mid-2,-8,76);
    T(A,-9,58,-11,72,-10,mid-4);
    T(C,edge+9,low-2,edge+12,low-6,ridge+4,58);
    T(D,edge+2,low-4,edge+6,low-9);
    T(R,edge+5,low-1,edge+7,low-4,edge+7,low-7);
    T(D,edge+8,low-2,edge+10,low-4,edge+11,low-8);
    T(R,edge+11,mid-2,edge+12,mid-6);
  }

  // Lay spans along a segment, using the same left-hand key light at
  // both headings. Individual cross-sections taper toward the lower joint.
  function plate(x0,y0,x1,y1,rows,colors) {
    // Project the bevel perpendicular to the shin or forearm, otherwise
    // the raised boot would thin the lower leg at the passing pose.
    const factor = Math.hypot(1,(x1-x0)/(y1-y0));
    for(let y=y0;y<=y1;y++) {
      const t=(y-y0)/(y1-y0);
      const row=rows[Math.min(rows.length-1, Math.floor(t*rows.length))];
      const x=Math.round(x0+(x1-x0)*t);
      // At the knee the articulated plate covers the joint. Keep both
      // corners tucked under its rim even on a deeply bent leg.
      const width = Math.round(row.length * Math.min(factor,1.55,1+(1-t)*2,1+t*1.8));
      for(let k=0;k<width;k++) {
        const v=Math.floor((k+.5)*row.length/width);
        B(colors[row[v]],x+dir*(k-Math.floor(width/2)),y);
      }
    }
  }
  function leg(frame, near) {
    const [ankle,lift,phase,knee,ky,hip]=legPose(frame,near,standing);
    const colors=near?palette:recessed;
    const Y=ky-(near?0:2), ground=(near?105:103)-lift;
    const shaft=boot[phase], ankleY=ground-shaft.length+2;
    L(ink,hip,67+down,knee,Y,11);
    L('#342a34',hip,67+down,knee,Y,9);
    L(near?'#50404a':'#353541',hip-dir,68+down,knee-dir,Y,4);
    plate(knee,Y,ankle,ankleY,[
      '#32221111#','#23332211#','#34332211#','#34332211#','#3322211#','#3322211#','#222211#'
    ],colors);
    mask(knee+5,Y-5,right?capRight:cap,colors);
    mask(ankle+8,ground-shaft.length,shaft,colors);
  }

  function chest(){
    // Keep the lower articulated waist under the breastplate through transfer.
    P(ink,-9+lean,40+breast,9+lean,38+breast,14+lean,44+breast,14+lean,51+breast,
      10,61+down,10,65+down,12,71+down,6,76+down,-9,74+down,-11,63+down);
    at(0,down,()=>{
      P(iron[1],-8,52,10,51,9,60,9,63,-9,63);
      T(ink,10,58,6,60,-3,59,-7,57);
      T(iron[2],9,59,6,61,-3,60);
      // Thigh plates, belt, buckle and the pouch on his right.
      P(iron[1],-9,64,8,64,10,70,6,74,-8,73);
      P('#353541',4,66,8,66,10,70,7,74,3,74);
      B(ink,-10,61,22,6);
      B(boots[2],-9,62,18,4);
      B(boots[3],-7,62,15);
      B('#b97840',9,62,2,4);B(gold[4],9,62,2);
      if (right) mask(6,63,[
        '#######','#rrrrr#','#rrurr#','#rrrqr#','#qqwqq#','#qqqqq#','#qpppp#',' #####'
      ]);
    });
    at(lean,breast,()=>{
      P(ink,-9,40,9,38,14,44,14,51,10,57,6,59,-5,58,-10,54);
      P(iron[1],-8,41,10,41,13,46,13,51,9,56,6,58,-4,57,-9,53);
      P(iron[2],-4,43,10,41,13,46,13,51,10,56,1,55);
      P(iron[right?2:3],7,43,11,44,13,47,12,51,8,54,3,52);
      T(iron[3],12,51,9,54,6,54);
      T(ink,11,55,7,57,1,56,-6,54);
      T(iron[2],10,56,7,58,0,57);
      mask(12,33,[
        '  ##################',
        ' #BCCCBBAAABBCCCCCCB##',
        '#BCDCCCCBBBBCCCDDDDCBB#',
        '#BCEEDDDDCCCCCDDDDCCCB#',
        '#BCCCDEEEEDDDDCCCCCBBA#',
        '#BCwCCDDCCCCCCBBBBBAA#',
        '#CCDwCCCCCCBBBBBAA###',
        ' #BCwDCCBBBBBAA###',
        '  #BBCCCCB#####',
        '   #######'
      ]);
      if (right) {
        // The near collar clasp and stamped copper emblem face right.
        mask(11,37,['  k  ',' krrk','jrprk',' krrk','  k  ']);
        mask(13,43,['  k  ',' kkrk ','#jrrqk','#urpqk','#krrrk',' kkqk ','  k  ']);
      }
    });
  }

  const guard=pose?.guard??(7+shift(Math.sign(step[j][5])));
  function sword(near) {
    const colors=near?palette:recessed;
    at(guard,65+down,()=>{
      // Pivot the 36px scabbard at the harness. The hilt follows the same
      // line, and the ferrule rides clear of the heel at push-off.
      const drop=pose?.drop??shift([23,21,21,22,23,24][f],24);
      const tail=-Math.round(Math.sqrt(36*36-drop*drop));
      const axis=y=>Math.round(y*tail/drop);
      for(let y=-7;y<drop;y++){
        if(y>0) mask(axis(y)+3,y,[y>9?'#rrqqpp#':'#qqqppp#'],colors);
        else mask(axis(y)+3,y,[y%3===0?'#EDCCB#':'#DDCCB#'],colors);
      }
      mask(tail+3,drop-2,[' #qqpp#',' #4321#',' #3431#','  #122#','   ###'],{...colors,4:iron[4]});
      mask(axis(-8)+2,-10,[' ### ','#jjk#','#jkk#',' #k#']);
      mask(4,-4,['      ###','     #jk#','     #jk#','    #jk#','   #jkk#','  #jk#',' #jk#',' #k#',' ##'],colors);
      if(near) { B(gold[3],0,1,3); B(gold[4],1,0,2); }
    });
  }

  function arm(free, near) {
    const colors=near?palette:recessed;
    const turn=pose ? (free?-1:1)*pose.turn : shift(step[free?j:i][5]);
    const sx=lean+turn;
    // Elbow swings from the shoulder. Let the glove lag, fingers slightly bent.
    const reach=free&&!near ? shift([0,0,0,1,2,2,3,3,2,1,0,0][i]) : 0;
    const ex=free?(pose?.elbow??shift([-6,-6,-5,-3,-1,1,3,4,3,1,-2,-5][i],-2))+Math.round(reach*.5):-3+turn+lean;
    const wx=free?(pose?.wrist??shift([-7,-7,-5,-2,2,6,10,11,9,5,0,-4][i]))+reach:guard-5;
    const wy=free?(pose?.wristY??shift([67,67,67,66,66,66,65,64,64,65,66,67][i],68))+breast+(near?0:2):66+down;
    const ey=free?56+breast-Math.round(Math.abs(ex)/5):55+breast;
    plate(sx,44+breast,ex,ey+2,['#33322211#','#22222111#','#2332211#','#1111111#','#3322211#','#3222111#'],colors);
    plate(ex,ey,wx,wy+1,['#2222111#','#34332211#','#43322211#','#33222211#','#3322211#','#3222111#'],colors);
    mask(sx-7*dir,40+breast,pauldron,colors,right);
    if(free) mask(wx+4,wy,freeHand,colors);
    else mask(wx+5,wy,swordHand,colors);
  }

  if(right) sword(false);
  if(!pose?.coverFarArm) cape();
  arm(!right,false);
  if(pose?.coverFarArm) cape();
  leg(right?j:i,false);
  leg(right?i:j,true);
  chest();
  if(!right) sword(true);
  arm(right,true);
  mask(14+neck,13+gaze,right?crownRight:crown);
  mask(14+neck,25+gaze,cheek);
  s.restore();
  return s;
}

module.exports={side,feet};
