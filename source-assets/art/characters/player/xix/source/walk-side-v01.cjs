'use strict';
// CHR_XIX_WALK • side views. All x values below are in the direction of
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
  ]
];
const freeHand = [
  ' ########',
  ' #urrqqp#',
  ' #ppppqp#',
  ' #rrurqq#',
  '#rrurrrq#',
  '#rqrrqrp#',
  '#qurpqp#',
  ' #qqrp#',
  '  #pqp#',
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

// Phase zero is the wearer's right heel strike. Front six intervals
// of each leg give a fixed ground contact at four pixels of travel per cel.
const step = [
  // ankle x, toe lift, boot angle, knee x/y, hip x
  [ 12,0,0, 8,82, 2],
  [  8,0,1, 8,83, 2],
  [  4,0,1, 6,83, 1],
  [  0,0,1, 4,82, 0],
  [ -4,0,1, 1,81,-1],
  [ -8,0,2,-2,81,-2],
  [-12,0,3,-4,82,-2],
  [-13,2,4,-1,82,-2],
  [ -9,4,4, 4,81,-1],
  [ -3,5,3, 8,80, 0],
  [  5,4,1,10,79, 1],
  [ 11,2,0,10,80, 2]
];
const bob = [0, 1, 1, 0, -1, -1];

function side(i, dir, standing=false, mantle=null, armor=null) {
  const s = surface(128,128);
  const {box:B, line:L, path:T, poly:P, at} = pixels(s);
  const right = dir === 1, down = bob[i % 6], j = (i+6)%12;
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

  function cape() {
    const [,D,C,R] = cloth;
    const wind = [1,0,-1,-2,-1,0,1,2,1,0,-1,0][i];
    const wave = [0,-1,-1,0,1,1,-1,-2,-2,-1,0,1][i];
    const edge = standing?-23:-27+wind, h=84+wave, ridge=-18+Math.round(wind/2);
    P(ink,-2,35+down,-10,37+down,-14,44+down,ridge,57,edge+4,h-13,edge,h-4,
      edge-2,h,edge+4,h-2,edge+3,h+3,edge+8,h+1,edge+11,h+4,-9,85+down,-2,78,2,44);
    P(D,-3,37+down,-10,38+down,-13,44+down,ridge+1,57,edge+5,h-13,edge+1,h-4,
      edge,h-2,edge+6,h-4,edge+4,h+1,edge+8,h,edge+11,h+3,-10,84+down,-4,76);
    P(C,-7,39+down,-11,42+down,ridge+1,57,edge+5,h-13,edge+1,h-4,
      edge+6,h-5,edge+5,h+1,edge+8,h,edge+10,h-7,ridge+4,56);
    P(R,-11,44+down,ridge+3,58,edge+6,h-12,edge+1,h-4,edge+5,h-13,ridge+2,57);
    P(C,-8,51,-13,67,edge+11,h+3,-11,83+down,-8,76);
    T(cloth[0],-8,59,-10,74,-11,82);
    T(R,edge+5,h-1,edge+7,h-5,edge+7,h-9);
    T(right?R:C,-12,44+down,ridge+1,58,edge+5,h-13,edge+2,h-5);
    T(C,edge+9,h-2,edge+12,h-6,ridge+4,58);
    T(D,edge+3,h-4,edge+6,h-10);
  }

  // Lay spans along a segment, using the same left-hand key light at
  // both headings. Individual cross-sections taper toward the lower joint.
  function plate(x0,y0,x1,y1,rows,colors,kneeJoint=false) {
    // Project the bevel perpendicular to the shin or forearm, otherwise
    // the raised boot would thin the lower leg at the passing pose.
    const factor = Math.hypot(1,(x1-x0)/(y1-y0));
    for(let y=y0;y<=y1;y++) {
      const t=(y-y0)/(y1-y0);
      const section=rows[Math.min(rows.length-1, Math.floor(t*rows.length))];
      const row=kneeJoint && armor?.sideGreave
        ? armor.sideGreave(section,right,y-y0,y1-2-y) : section;
      const x=Math.round(x0+(x1-x0)*t);
      const projected = Math.round(row.length * Math.min(factor,1.65,1+(1-t)*2));
      // Tuck the top of an oblique shin inside the fitted knee instead
      // of letting its leading corner project through the articulated rim.
      const width = kneeJoint ? Math.min(projected,10+y-y0) : projected;
      for(let k=0;k<width;k++) {
        const v=Math.floor((k+.5)*row.length/width);
        B(colors[row[v]],x+dir*(k-Math.floor(width/2)),y);
      }
    }
  }
  function leg(frame, near) {
    const [ankle,lift,phase,knee,ky,hip]=standing ?
      (near?[4,0,1,3,82,1]:[-4,0,1,-1,82,-1]) : step[frame];
    const colors=near?palette:recessed;
    const Y=ky-(near?0:2), ground=(near?105:103)-lift;
    const shaft=armor?.sideBoot?.(phase,right)??boot[phase], ankleY=ground-shaft.length+2;
    // A square brush would leave the trouser corners below the flexed
    // knee. End the underlayer inside the new shell, retaining its slope.
    const thigh=armor?pixels({
      set fillStyle(color){s.fillStyle=color;},
      fillRect(x,y,w,h){if(y<Y+2)s.fillRect(x,y,w,Math.min(h,Y+2-y));}
    }).line:L;
    thigh(ink,hip,67+down,knee,Y,11);
    thigh('#342a34',hip,67+down,knee,Y,9);
    thigh(near?'#50404a':'#353541',hip-dir,68+down,knee-dir,Y,4);
    plate(knee,Y,ankle,ankleY,[
      '#32221111#','#23332211#','#34332211#','#34332211#','#3322211#','#3322211#','#222211#'
    ],colors,!!armor);
    const kneePlate=armor?armor.knee(right):(right?capRight:cap);
    mask(knee+5,Y-5,kneePlate,colors);
    mask(ankle+8,ground-shaft.length,shaft,colors);
  }

  function chest() {
    P(ink,-9,40,9,38,14,44,14,51,10,60,10,65,12,71,6,76,-9,74,-11,63);
    P(iron[1],-8,41,10,41,13,46,13,51,9,59,9,63,-9,63);
    P(iron[2],-4,43,10,41,13,46,13,51,10,56,1,55);
    P(iron[right?2:3],7,43,11,44,13,47,12,51,8,54,3,52);
    T(iron[3],12,51,9,54,6,54);
    T(ink,11,55,7,57,1,56,-6,54);
    T(iron[2],10,56,7,58,0,57);
    T(ink,10,58,6,60,-3,59);
    T(iron[2],9,59,6,61,-3,60);
    // Thigh plates, belt, buckle and the pouch on his right.
    P(iron[1],-9,64,8,64,10,70,6,74,-8,73);
    P('#353541',4,66,8,66,10,70,7,74,3,74);
    B(ink,-10,61,22,6);
    B(boots[2],-9,62,18,4);
    B(boots[3],-7,62,15);
    B('#b97840',9,62,2,4);B(gold[4],9,62,2);
    armor?.profile?.(B,right);
    if (right) mask(6,63,[
      '#######','#rrrrr#','#rrurr#','#rrrqr#','#qqwqq#','#qqqqq#','#qpppp#',' #####'
    ]);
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
  }

  const guard=7+Math.sign(step[j][5])+(right?2:0);
  function sword(near) {
    const colors = near?palette:recessed;
    at(guard,65,()=>{
      // The centre of the grip, guard and scabbard share one axis.
      const tail = [-24,-25,-25,-24,-23,-23,-24,-25,-25,-24,-23,-23][i];
      if(armor?.sideSword)return armor.sideSword(B,tail,near);
      for(let y=-9;y<=27;y++) {
        const x=Math.round(y*tail/27);
        if(y>0) {
          mask(x+2,y,[y>9?'#rqqpp#':'#qqppp#'],colors);
        } else {
          mask(x+2,y,[y%3===0?'#EDCB#':'#DCCB#'],colors);
        }
      }
      mask(tail+2,25,[' #qpp#','#5432##','#34432#',' #122#','  ###'],colors);
      mask(10,-11,[' ### ','#jjk#','#jkk#',' #k#']);
      mask(5,-4,['      ###','     #jk#','    #jkk#','   #jkk#','  #jkk#',' #jkk#','#jkk#','#kk#',' ##'],colors);
      if (near) {
        B(gold[3],0,1,3);
        B(gold[4],1,0,2);
      }
    });
  }

  function arm(free, near) {
    const colors=near?palette:recessed;
    const shift=step[free?j:i][5];
    const reach=free&&!near ? [0,0,1,3,5,5,4,4,4,4,1,0][i] : 0;
    const sx=shift, ex=free?[-7,-7,-6,-4,-1,2,4,4,2,-1,-4,-6][i]+Math.round(reach*.6):-3+shift;
    const wx=free?[-9,-10,-8,-4,1,7,12,13,10,5,0,-5][i]+reach:guard-5;
    const wy=free?[67,67,68,69,69,68,66,65,66,68,69,68][i]:66;
    const ey=free?56-Math.round(Math.abs(ex)/4):55;
    if(free&&armor?.swing) armor.swing({B,L,P,T},sx,44);
    else if(near&&armor?.sideArm) armor.sideArm(plate,colors,sx,ex,ey,wx,wy);
    else {
      plate(sx,44,ex,ey+2,['#33322211#','#22222111#','#2332211#','#1111111#','#3322211#','#3222111#'],colors);
      plate(ex,ey,wx,wy+1,['#2222111#','#34332211#','#43322211#','#33222211#','#3322211#','#3222111#'],colors);
    }
    if(armor) mask(sx-7*dir,39,armor.shoulder(right),colors,right);
    else mask(sx-7*dir,40,pauldron,colors,right);
    if (free&&armor?.swing) return;
    if (free) mask(wx+4,wy,freeHand,colors);
    else mask(wx+5,wy,swordHand,colors);
  }

  if (right) at(0,down,()=>sword(false));
  if(!mantle) cape();
  at(0,down,()=>arm(!right,false));
  if(mantle) mantle.profile({B,L,P,T},i,standing,right,down);
  leg(right?j:i,false);
  leg(right?i:j,true);
  at(0,down,()=>{
    chest();
    if (!right) sword(true);
    arm(right,true);
    mask(14,13,right?crownRight:crown);
    mask(14,25,cheek);
    armor?.visor?.(B,right);
  });
  s.restore();
  return s;
}

module.exports={side};

