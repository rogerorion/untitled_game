'use strict';
// CHR_XIX_WALK v02. Eight short pivot drawings, with the right or left
// foot bearing the weight. The local horizontal axis runs toward the turn.
const surface=require('../../../../../../tools/characters/raster.cjs');
const {pixels,ice,ink,ramp,gold,boots,flax}=
  require('../../../../scenes/common/scene_sample/source/paper.cjs');
const cloth=ramp('301925 49202b 682733 8b3740 ae5150');
const palette={'#':ink,...ice,
  A:cloth[0],B:cloth[1],C:cloth[2],D:cloth[3],E:cloth[4],
  a:'#482628',b:'#78382a',c:'#ab583b',d:'#cd7950',e:'#e89f69',f:'#f8c48a',
  p:boots[1],q:boots[2],r:boots[3],u:boots[4],s:'#50404a',t:'#705455',h:'#d6cebb',
  j:gold[4],k:gold[2],m:gold[3],n:gold[1],w:flax[3]};
const shaded={...palette,4:ice[3],3:ice[2],2:ice[1],1:ice[0],
  r:boots[2],q:boots[1],u:boots[3],m:gold[2],j:gold[3]};

// Foreshorten the far eye and turn the crown rib toward the brow.
// The two projecting visor bands stay above the open face.
const front=[
  '           ####',
  '       ####4521##',
  '     ##3422443122##',
  '    #35433224312221#',
  '   #3443322243122211#',
  '  #343332333543333321#',
  '  #322211000332001112#',
  ' #32212334434433332211#',
  ' #32113202202422022221#',
  '#321132020202422020221#',
  '#322233344444433333321#',
  '#233332111111111133321#',
  '#3221jk1pqqeeeeeeqqe21#',
  '#3211k11pppppeeeeppd1#',
  ' #33212#cdddddeeeddd1#',
  ' #33212#c####eee###c1#',
  ' #33223#ch##hcefeh#h1#',
  ' #32223#ccccccdfeecc1#',
  '  #3222#acdeecdfdeec#',
  '  #2111#scdddbbbddd#',
  '   #11#asbbdbbaaaac#',
  '    ###asttccddddc#',
  '       #asttccccct#',
  '        #ssqqssss#',
  '         ########'
];
const rear=[
  '         ####',
  '      ###4512###',
  '    ##3343112222##',
  '   #34424311222221#',
  '  #3442431222222211#',
  ' #344243122222222211#',
  ' #333243122222222111#',
  '#33324312222222211121#',
  '#33224312222221112221#',
  '#322233222222211333321#',
  '#210000111111122111121#',
  '#324444433333333322221#',
  '#333332222222221jk1121#',
  '#111111111111111k1112#',
  ' #3443333222222212221#',
  ' #3322222222211122321#',
  ' #2100000111111122321#',
  ' #334443333322112221#',
  '  #33222222211111211#',
  '  #3222222211110111#',
  '   #22111111110000#',
  '    ##0000000000##',
  '      ##########'
];
const pauldron=[
  '     ######',
  '   ##334332##',
  '  #3544332222#',
  ' #344332222211#',
  ' #433322221111#',
  '#33333######111#',
  '#44###333333###',
  '#3333222222211#',
  ' #32221111111#',
  '  ############'
];
const frontKnee=[
  '    ####',
  '  ##3343##',
  ' #34443322#',
  '#3433322221#',
  '#3333222211#',
  '#2333422211#',
  ' #33322211#',
  ' #23222111#',
  '  #222111#',
  '   #2111#',
  '    ####'
];
const backKnee=['  ######',' #322222##','#33322221#','#32211111#',
  '#321001111#','#321122221#',' #3222211#',' #222111#','  ######'];
const toe=[
 '########',
 '#rrrqqp#',
 '#rrqqqp#',
 '#qqqppp#',
 '#########',
 '#33333321#',
 '#344433221#',
 '#3333332221#',
 '##222222111#',
 ' #pppppppp#',
 '  ########'
];
const heel=[
 '########',
 '#rrrqqp#',
 '#qqqqpp#',
 '#qqpppp##',
 '########2##',
 '#322111132#',
 '#332221121#',
 '#22221111#',
 '#11111pp#',
 '#ppppp##',
 ' ######'
];
const glove=[
 '########',
 '#ruurrq#',
 '#pppppp#',
 '#rrrqqq#',
 '#rrqrqq#',
 '#rqrqrp#',
 ' #qrqrp#',
 ' #rpqq#',
 '  #qp#',
 '   ##'
];
const grasp=[
 '  ########',
 ' #rruurqq#',
 ' #ppppppq#',
 ' #rurrqrp#',
 '#rurqqrqp#',
 '#rrqrqrp#',
 ' #qrqrpp#',
 '  #qrpp#',
 '   ####'
];

function support(dx,dy,right,near){
  const planted=right===(near===(dx>0));
  const side=near?-dy:dy;
  const ankle=side*7+(planted?-1:0), floor=near?106:102;
  return {side,ankle,planted,floor};
}
function feet(dx,dy,right){
  return [false,true].map(near=>{
    const {ankle,floor,planted}=support(dx,dy,right,near);
    return [dx*(ankle+1),floor-105,5,planted];
  });
}
function turn(dx,dy,right){
  const s=surface(128,128),{box:B,line:L,path:T,poly:P,at}=pixels(s);
  const frontward=dy>0, swordNear=dx<0;
  const sway=right===(dx>0)?-dy:dy;
  const shift=right?1:-1, a=ice, c=cloth, b=boots;
  s.translate(dx>0?64:65,0);
  s.scale(dx);
  // Paint all plates with the light on scene left in both headings.
  function stamp(x,y,rows,colors=palette,lit=false){
    rows.forEach((row,v)=>{
      for(let i=0;i<row.length;i++) if(row[i]!==' '){
        B(colors[row[i]],x+(lit&&dx<0?14-i:i),y+v);
      }
    });
  }
  function head(){
    const face=frontward?front:rear;
    const dark=frontward?4:5;
    face.forEach((row,v)=>{
      for(let u=0;u<row.length;u++){
        let k=row[u];
        if(k===' ') continue;
        if(dx<0&&k>='1'&&k<='5'){
          // Shift the reflected sky from the trailing face of the iron
          // to its leading face, keeping the ridge and eye slots intact.
          if(u<dark) k=Math.max(1,Number(k)-1);
          else if(u>16&&u<21 && v<12) k=Math.min(4,Number(k)+1);
        }
        B(palette[k],u-11,13+v);
      }
    });
  }

  function leg(near){
    const {side,ankle,planted,floor}=support(dx,dy,right,near);
    const hip=side*5+sway, knee=side*7+(planted?0:2);
    const base=floor-(planted?0:3), y=base-23-(planted?0:1);
    const tone=near?palette:shaded;
    L(ink,hip,66,knee,y,11);
    L('#342a34',hip,67,knee,y-1,9);
    L('#50404a',hip-dx,67,knee-dx,y-2,4);
    L(ink,knee,y,ankle,base-9,10);
    L(tone[1],knee,y,ankle,base-9,8);
    L(tone[2],knee-dx,y,ankle-dx,base-9,5);
    L(tone[3],knee-2*dx,y+1,ankle-2*dx,base-10,2);
    T(tone[4],knee-3*dx,y+4,ankle-2*dx,base-14);
    T(tone[1],ankle-3,base-13,ankle,base-12,ankle+3,base-13);
    stamp(knee-5,y-5,frontward?frontKnee:backKnee,tone);
    stamp(ankle-4,base-11,frontward?toe:heel,tone);
  }
  function mantle(){
    const x=-26+shift*2, y=85-sway;
    P(ink,-7,36,-14,40,-18,48,x,76,x-3,y,x+3,y-1,x+2,y+3,x+9,y+1,
      -7,82,0,79,9,84,15,85,14,80,19,82,15,55,11,39,5,35);
    P(c[0],-7,37,-13,41,-17,49,x+1,76,x-1,y-1,x+4,y-3,x+3,y+2,x+9,y,
      -7,81,0,78,9,83,14,84,13,79,18,80,14,55,10,40,5,36);
    P(c[1],-8,38,-14,42,-16,49,x+1,76,x-1,y-1,x+4,y-3,x+3,y+1,x+8,y,-4,78,0,39);
    P(c[2],-13,42,-16,49,x+1,76,x,y-2,x+5,y-5,x+8,70,-9,55);
    T(c[3],-14,47,-16,56,x+4,74,x+3,y-6);
    T(c[2],x+6,y-2,x+10,73,-10,58);
    P(c[2],8,47,13,55,17,79,13,77,13,82,9,80);
  }
  function cuirass(){
    P(ink,-14,43,-6,37,11,38,16,46,12,62,12,70,7,76,-8,74,-13,69);
    P(a[1],-13,44,-5,38,10,39,15,46,11,61,-9,61,-12,50);
    P(a[2],-9,44,4,39,12,43,14,48,10,55,6,57,-4,55);
    P(a[3],-5,44,1,41,5,47,4,54,0,54,-4,50);
    P(a[2],-7,45,-2,43,1,45,-1,48,-3,48);
    T(a[3],8,51,10,50);T(a[1],8,52,10,51);
    T(a[2],3,53,7,50);B(a[4],0,52,2);
    T(a[4],-4,49,-2,52,0,53);
    T(ink,-11,53,-4,56,5,57,10,55,13,52);
    T(a[2],-10,55,-5,57,6,59,11,56);
    T(a[3],-6,56,-2,58,1,58);
    T(ink,-8,58,-3,60,4,61,11,58);
    P(a[1],-11,64,11,63,11,69,6,74,-6,73,-12,68);
    B('#353541',3,66,7,8);
    B('#505568',4,69,4,4);
    B(ink,-12,61,25,6); B(b[2],-11,62,22,4);B(b[3],-9,62,18);
    B(ink,4,61,7,7);B(gold[3],5,62,5,5);B(gold[4],5,62,4);B(b[0],6,63,3,3);
    if(dx>0)stamp(-5,63,['#######','#rrrrr#','#rrurr#','#qqwww#','#rrqrq#','#qqqqq#','#qpppp#',' #####']);
    stamp(dx>0?-1:7,44,[
      '  kmk',' mjmmk','mjmkmkn','mmnpmmn','mmkmkkn',' kmkkn','  knn'
    ]);
  }
  function cloak(){
    const x=-23+shift,h=86-sway;
    P(ink,-10,36,7,38,11,46,10,71,9,82,4,80,5,85,-3,84,-12,81,x+5,h+1,
      x+6,h-2,x,h,x+1,h-4,x-4,h-2,x,73,-17,47);
    P(c[1],-10,37,6,39,10,47,9,71,8,80,2,78,4,84,-3,83,-12,80,x+6,h,
      x+7,h-2,x+1,h,x+2,h-6,x-2,h-4,x+1,73,-16,47);
    P(c[2],-10,37,6,39,8,47,7,69,7,79,2,77,2,82,-4,81,-11,77,x+3,h-3,x+4,73,-15,48);
    P(c[3],-11,41,5,42,0,52,-3,62,-12,76,x+4,h-6,-15,56);
    P(c[1],-11,48,-13,63,x+4,h-3,-13,73,-11,58);
    T(c[4],-12,46,-9,49,-3,50,3,49);
    T(c[2],-8,49,-11,57,-13,66,-15,72);
    T(c[2],-4,52,-5,55,-6,61,-8,65);
    T(c[3],2,48,0,63,-4,72,-11,78);
    T(c[1],4,49,3,64,1,71,2,78);
    T(c[3],5,62,5,71,6,76);
    T(c[2],-4,80,-3,78,-1,76);
    T(c[1],x+3,h-4,x+4,h-5,x+8,78);
    T(c[3],x+5,h-5,x+7,h-7);
  }
  function scarf(){
    stamp(-11,33,[
      '   #################',
      '  #BBCCBBBAAABBBBCCC###',
      ' #BCCDDCCCCCCCCCCCDDDCB#',
      '#BCCDDDDDDDCCCDDDDDCCCB#',
      '#BCDEDDDDDDDDDDDDCCCCBB#',
      '#BCDDDDDCCCCCDDDCCCCBB#',
      ' #CDCCCCCCCCCCCCCCCBB#',
      ' #BCCCCCDDDDCCCCBBBB#',
      '  ##BBBCCCCCCCBBBB##',
      '    ###BBBBBBBB###',
      '       ########'
    ]);
    if(frontward){
      for(let x=3;x<=9;x+=2) T(flax[3],x,41,x+1,40);
      stamp(dx>0?-4:9,38,['  mkk',' jmkkn','mmnpkn',' kmkkn','  knn']);
    }
  }

  // Local x of the guard and glove. Hand and sheath share the rotated
  // axis. Weight shift only moves the very end of the leather case.
  const guard=frontward?(swordNear?-7:16):(swordNear?15:-9);
  const guardY=swordNear?66:63;
  const fall=!frontward&&swordNear ? 15+sway : (swordNear===frontward?21:12)+shift;
  const drop=!frontward&&swordNear?17:24;
  function sword(near){
    const tone=near?palette:shaded;
    const axis=t=>guard-Math.round(t*fall/drop);
    // The far-side leather case disappears behind the thigh on front-right.
    const end=!near&&frontward?9:drop;
    for(let t=-10;t<=end;t++){
      const x=axis(t), y=guardY+t;
      B(ink,x-2,y,5); B(t>0?tone.q:tone.C,x-1,y,3);
      B(t>0?tone.p:tone.B,x+dx,y);
      if(t%3===0||t>5) B(t>0?tone.r:tone.E,x-dx,y);
    }
    stamp(axis(-10)-2,guardY-12,[' ###','#jjk#','#mkp#',' #kk#'],tone);
    stamp(guard-4,guardY-4,['###','#jm##',' #jmk#','  #mmk#','   #mmk#','    #mmk#','     #mk#','      ##'],tone);
    if(end===drop) stamp(axis(drop)-2,guardY+drop-1,['#332#','#342#','#221#',' ###'],tone);
  }
  function arm(near){
    const carries=near===swordNear, side=near?-dy:dy;
    const sx=side*(near?10:12), sy=near?46:44;
    const ex=side*(near?14:15)+(carries?0:shift),ey=near?58:55;
    const wrist=carries?guard-Math.round(fall*5/drop):side*15+shift*2;
    const wy=carries?guardY+2:(near?68:65)+shift;
    const tone=near?palette:shaded;
    L(ink,sx,sy,ex,ey,10);L(tone[1],sx,sy,ex,ey,8);
    L(tone[2],sx-dx,sy,ex-dx,ey-1,5);
    L(tone[3],sx-2*dx,sy,ex-2*dx,ey-2,2);
    T(ink,ex-4,ey-5,ex,ey-4,ex+3,ey-5);
    T(tone[2],ex-3,ey-4,ex,ey-3,ex+3,ey-4);
    stamp(sx-7,sy-5,pauldron,tone,true);
    L(ink,ex,ey,wrist,wy-1,9);L(tone[1],ex,ey,wrist,wy-1,7);
    L(tone[2],ex-dx,ey,wrist-dx,wy-3,4);L(tone[3],ex-2*dx,ey,wrist-2*dx,wy-3,2);
    T(tone[4],ex-2*dx,ey+1,wrist-2*dx,wy-4);
    T(ink,ex-4,ey,ex-1,ey-1,ex+4,ey);
    T(tone[3],ex-2,ey+1,ex,ey,ex+3,ey+1);
    B(ink,wrist-3,wy-2,7);B(tone[2],wrist-2,wy-1,5);
    stamp(wrist-4,wy,carries?grasp:glove,tone);
  }
  if(frontward)mantle();
  at(sway,0,()=>arm(false));
  if(!swordNear)at(sway,0,()=>sword(false));
  leg(false);
  leg(true);
  at(sway,0,()=>{
    cuirass();
    if(!frontward) cloak();
    if(swordNear)sword(true);
    arm(true);
    scarf();
  });
  at(2+sway,0,head);
  // A one-pixel outside contour joins the overlapping plates.
  const {data,stride}=s, black=parseInt(ink.slice(1),16)*256+255;
  const edge=[];
  for(let y=33;y<110;y++)for(let x=25;x<=101;x++){
    const at=y*stride+4*x+1, rgba=data.readUInt32BE(at);
    const neighbors=[at-4,at+4,at-stride,at+stride];
    if(rgba===0)continue;
    if(!neighbors.some(i=>data[i+3])){data.writeUInt32BE(0,at);continue;}
    if(rgba===black||y>=94)continue;
    for(const i of neighbors) if(!data[i+3]) edge.push(i);
  }
  edge.forEach(i=>data.writeUInt32BE(black,i));
  return s;
}
module.exports={turn,feet};
