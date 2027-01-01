'use strict';
// The uninjured watchman's front walk. Share v14's actual helmet, badge,
// plates and gloves. Every limb is drawn on the native grid about its joints.
const surface=require('../../../../../../tools/characters/raster.cjs');
const {paint,drawLeg,mantle,cuirass,sideSword,looseGlove,palm,fittedHead} =
  require('./walk-front-v01.cjs').parts;

// R heel strike in column 0. Keep the contact fixed over six intervals of
// forward motion. The swing leg trails, brushes through, then shows the sole.
const floor  = [110,108,106,104,102,100, 98, 98,100,103,106,109];
const air    = [  0,  0,  0,  0,  0,  0,  0,  1,  3,  4,  3,  2];
const kneeY  = [ 83, 85, 84, 82, 81, 80, 80, 80, 79, 79, 80, 81];
const hipY   = [  0,  2,  1,  0, -1, -1];
const ribY   = [  0,  1,  2,  1,  0, -1];
const gazeY  = [  0,  0,  1,  1,  0,  0];
const hipX   = [  0, -1, -2, -2, -2, -1,  0,  1,  2,  2,  2,  1];
const ribX   = [  0, -1, -1, -1, -1,  0,  0,  1,  1,  1,  1,  0];
const roll   = [ -1, -1,  0,  0,  1,  1,  1,  1,  0,  0, -1, -1];
const signRound=n=>Math.sign(n)*Math.round(Math.abs(n));
const half=n=>signRound(n*.5);

// The instep is short when the toe curls under. Metal glints shorten
// independently of the leather strap when the heel leaves the ground.
const cuff=[' ######## ',' #ddddcc# ',' #cccccb# ',' #ccbbbb# ',' ######## '];
const levels=[
  [' #333221# ',' #3443321#','#443332221#','#233322211#','#12222111#',' #bbbbbbb#'],
  [' #333221# ',' #3443321#','#44333221#','#23332211#','#11222111#',' #bbccbb# ','  ######  '],
  [' #333221# ',' #3443321#','#44333221#','#23332211#','#11222111#','#bbbbbbbb#',' #bbccbb# ','  ######  '],
  [' #333221# ',' #3433221#','#33332221#','#23332211#',' #1222111#','  ####### '],
  [' #332221# ',' #3333221#',' #3332221#',' #2322211#',' #2222111#','  #11111# ','   #####  ']
];
function boot(r,leg){
  const {B,A,D,ink}=r;
  const colors={'#':ink,b:D[1],c:D[2],d:D[3],1:A[1],2:A[2],3:A[3],4:A[4]};
  const rows=cuff.concat(levels[leg.angle]);
  rows.forEach((line,y)=>{
    const dx=y<cuff.length?0:leg.tip;
    for(let x=0;x<line.length;x++){
      const c=line[x];
      if(c!==' ') B(colors[c],x-5+dx,y-rows.length);
    }
  });
}
function foot(i,right,gather){
  const phase=(i+(right?0:6))%12, s=right?-1:1;
  const neutral=right?105:103;
  const amount=gather?half:n=>n;
  const knee=64+s*7+amount(ribX[i]);
  const ky=82+amount(kneeY[phase]-82);
  const ankle=64+s*(gather?7:phase>=8&&phase<=10?5:6);
  const ground=neutral+amount(floor[phase]-air[phase]-neutral);
  const angle=gather?0:[1,0,0,0,0,3,4,4,3,0,1,2][phase];
  const tip=phase>=6&&phase<=9&&!gather?0:s;
  return {knee,ky,ankle,ground,phase,angle,tip,strap:levels[angle].length+3,
    contact:[ankle-64+tip,ground+amount(air[phase])-105,angle===4?3:5,phase<=6]};
}
function feet(i,state){
  if(state===true)return [[-9,0,5,true],[8,-2,5,true]];
  return [true,false].map(right=>foot(i,right,state==='gather').contact);
}

function motion(i,state){
  const gather=state==='gather', q=gather?half:n=>n, t=i%6;
  const hip=q(hipY[t]), chest=q(ribY[t]), head=gather?0:gazeY[t];
  const sway=gather?0:ribX[i], lean=q(hipX[i]), turn=gather?0:roll[i];
  const chin=gather?0:[0,0,-1,-1,-1,0,0,0,1,1,1,0][i];
  // The swing narrows at the wrist. Change the elbow bend instead of
  // allowing the glove to sweep across the ascending knee.
  const stride=q([-4,-4,-3,-2,-1,0,1,1,0,-1,-2,-3][i]);
  const reach=-16+q([-2,-2,-1,0,1,2,2,0,-1,-1,-2,-2][i]);
  const angle=q([1,1,2,2,2,2,1,0,0,0,0,1][i]);
  // The long torn return reaches the low point after the shoulder. The
  // shorter fold on the free side swings through a beat before it.
  const wave=q([1,0,-1,-2,-2,-2,-1,0,1,2,2,2][i]);
  const edge=q([0,-1,-2,-2,-2,-1,0,1,2,2,2,1][i]);
  const hem=q([-3,-3,-2,-1,0,-1][t])-chest;
  const wrist=50+stride-(gather?0:[0,0,0,0,0,1,2,3,3,1,0,0][i]);
  return {hip,chest,head,sway,lean,turn,chin,stride,reach,angle,wave,edge,hem,wrist,
    swivel:turn,ring:hip-chest+turn};
}

function front(i,state=false,pose=motion(i,state)){
  const cell=surface(128,128), gather=state==='gather';
  const {hip,chest,head,sway,lean,turn,chin,stride,reach,angle,wave,edge,hem,
    wrist,swivel,ring,rightShoulder=turn,leftShoulder=-turn}=pose;
  paint(cell,'xix','idle',0,{study(r){
    const {at,A,scarf,watchBadge,watchShoulder,armPlate,C,B,P,ink}=r;
    at(63+sway,18+chest,()=>mantle(r,wave,hem,edge));
    for(const right of [false,true]){
      const leg=foot(i,right,gather);
      leg.hip=63+lean+(right?-6:6);
      leg.hy=66+hip;
      drawLeg(r,right,leg.phase,leg,()=>boot(r,leg));
    }
    at(63+lean,18+hip,()=>cuirass(r,sway-lean,turn,chest-hip));
    at(63+sway,18+chest,()=>{
      const ex=-16+(gather?1:0), ey=39+rightShoulder;
      const wy=wrist;
      P(ink,-16,35,-9,38,-9,49,-13,54,-16,50);
      P(C[0],-13,42,-11,40,-11,48,-13,51);
      armPlate(-12,27+rightShoulder,ex,ey,false);
      armPlate(ex,ey,reach,wy+1,true);
      at(-1,-3+rightShoulder,()=>{
        watchShoulder(-11,31);
        B(ink,-18,34); B(A[2],-14,34); B(A[3],-13,33);
        B(A[3],-11,31); B(A[4],-12,31);
      });
      at(reach,wy,()=>looseGlove(r,stride<0?1:0));
      const grip=lean-sway;
      const elbow=18+grip, level=38+leftShoulder+half(hip-chest);
      armPlate(12,26+leftShoulder,elbow,level,false);
      watchShoulder(12,26+leftShoulder);
      at(grip,ring,()=>sideSword(r,angle,gather?1:3));
      armPlate(elbow,level,grip+19,50+ring,true);
      at(grip+2,1+ring,()=>palm(r));
      at(swivel,-4,()=>{
        P(ink,-9,18,9,18,11,22,-10,23);
        B(C[1],-8,20,16,3);
        scarf(C);watchBadge(-5,32,3);
      });
    });
    at(63+chin,14+head,()=>fittedHead(r));
  }});
  return cell;
}
module.exports={front,feet};
