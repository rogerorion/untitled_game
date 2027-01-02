'use strict';
// Sanctuary-only staging. Reuse XIX's open-visor plates at native resolution.
// The script still supplies the old absolute hand targets for the blanket,
// the register, the order and the veteran's grip. Origin is the ground pivot.
const {parts}=require('../../../source-assets/art/characters/player/xix/source/walk-front-v01.cjs');
const cloth=require('../../../source-assets/art/characters/player/xix/source/walk-cloth-v04.cjs');
const {plates}=require('../../../source-assets/art/characters/player/xix/source/armor-v11.cjs');
const {ice,ink,boots}=require('../../../source-assets/art/scenes/common/scene_sample/source/paper.cjs');
const round=Math.round;
const colors={'#':ink,...ice,p:boots[1],q:boots[2],r:boots[3],s:boots[4]};
function mark(B,x,y,rows){
  rows.forEach((line,j)=>{
    for(let i=0;i<line.length;i++)if(line[i]!==' ')B(colors[line[i]],round(x)+i,round(y)+j);
  });
}

// Sample the rigid W01 about its guard pin. Inverse lookup preserves
// the narrow outline when the chape swings away from the stone step.
const sword=new Map();
plates.frontSword((c,x,y)=>sword.set(x+y*64,c),9);
function tiltSword(B,k){
  const angle=.69*k,cos=Math.cos(angle),sin=Math.sin(angle);
  for(let v=-14;v<=30;v++)for(let u=-15;u<=27;u++){
    const tone=sword.get(round(u*cos-v*sin)+round(u*sin+v*cos)*64);
    if(tone)B(tone,u,v);
  }
}

function leg(r,right,bodyX,bodyY,k){
  const {at,B,L,soot,A}=r;
  const side=right?-1:1;
  const knee=side*round(7+3*k),ky=round((right?-23:-25)*(1-k)-6*k);
  const foot=side*round(7+6*k),ground=right?0:round(-2*(1-k));
  const hip=bodyX+side*6,hy=bodyY+48;
  L(ink,hip,hy,knee,ky,11);
  L(soot[1],hip,hy+1,knee,ky,9);
  L(soot[2],hip-2,hy+3,knee-2,ky-2,4);
  // As the shins fold back, the knees hide the straps and then the toes.
  const length=ground-ky;
  if(length>10){
    L(ink,knee,ky,foot,ground-10,9);
    L(A[1],knee,ky,foot,ground-10,7);
    L(A[2],knee-1,ky,foot-1,ground-10,5);
    plates.frontGreave(B,foot,ground-11,3,length-11);
  }
  at(foot,ground,()=>plates.frontBoot((c,x,y)=>{
    if(y>=-length)B(c,x,y);
  },3,right));
  at(knee,ky,()=>{
    plates.frontKnee((c,x,y)=>{if(y<length)B(c,x,y);},right,3);
    if(length<10)B(ink,-4,length-1,8);
  });
}

function arm(r,side,x,y,brace,grip){
  const {B,armPlate}=r;
  // In the kneel the recruit leans on this shoulder. Keep the rolled edge
  // below his jaw even when XIX is in front at the very end of the lean.
  const right=side<0,sx=12*side+brace,sy=right?28+brace:26;
  if(right && grip!=null){
    // The foreground pair already supplies the joined hands and forearms.
    // Only draw the upper sleeve behind them, down to the same elbow.
    armPlate(sx,sy,-16,grip+4,false);
    plates.frontShoulder(B,true,sx,sy);
    return;
  }
  const ex=side*Math.max(16,round((Math.abs(x)+12)/2)+3);
  const ey=round(39+(y-48)*.45);
  armPlate(sx,sy,ex,ey,false);
  plates.frontShoulder(B,right,sx,sy);
  armPlate(ex,ey,x,y,true);
  mark(B,ex-3,ey-2,[' 23321',' 32111','2s22210',' 23332','  011']);
  mark(B,x-4,y-4,[
    '  ######',' #rsssqp#','#rsrrrqq#','#srqrqpq#',
    '#rrprprp#',' #qpqprp#',' #qqpqp#','  #ppp#','   ###'
  ]);
}

function front(ctx,t,{kneel=0,turn=0,dip=0,lean=0,hands,grip}){
  const k=Math.min(1,Math.max(0,kneel)),breath=round(-Math.sin(Math.PI*2*t));
  const x=lean-1,y=-87+round(21*k)+breath;
  parts.paint(ctx,'xix','idle',t,{study(r){
    const {at,B,P,C,ink}=r;
    // Pinned shoulder, hem gathered clear of the step under the knees.
    at(x,y-18,()=>cloth.front({B:(c,u,v)=>B(c,u,v-round(Math.max(0,v-56)*.26*k))},0,true,0,0));
    for(const right of [false,true])leg(r,right,x,y,k);
    at(x,y,()=>{
      parts.cuirass(r,0,0,0,plates);
      // Pivot the sheathed sword out as he sits back. Keep the chape
      // above the floor and the guard underneath the near forearm.
      parts.sideSword(r,0,0,draw=>tiltSword(draw,k));
      for(const [i,[hx,hy]] of hands.entries()){
        arm(r,i?1:-1,round(hx)+1,round(hy)-78+round(13*k)+breath-y,
          i?0:round(4*k),grip==null?null:grip-y);
      }
      at(0,-4,()=>{
        P(ink,-9,18,9,18,11,22,-10,23);
        B(C[1],-8,20,16,3);
        r.scarf(C);
        r.watchBadge(-5,32,3);
      });
      plates.innerRims((c,u,v)=>{if(u>=0||k<.2)B(c,u,v);},0);
      at(turn,dip-4,()=>{
        parts.fittedHead(r);
        plates.frontHelm(B);
        if(t>.74&&t<.8)for(const u of [-6,2])B(r.F[2],u,15,4);
      });
    });
  }});
}

// In the clasp, only the upper sleeve and the cuff are visible between
// the veteran's hand and shoulder. Preserve the shared forearm trajectory.
function clasp(B,sx,sy,ex,ey,tx,ty){
  mark(B,sx-3,sy-3,[
    '  33421',' 343221','3332211','2322111','3211100','1012332','2333211','111110'
  ]);
  mark(B,ex-3,ey-4,[' 32211','2s2111','112321','  1231']);
  mark(B,tx-3,ty-3,['rrssqr','prqrrr','qrprrq','rprprq','qrqpqq','pqpppq']);
}

// In the paired close-up the novice and XIX have independent helmets.
// Keep XIX's lowered gaze, cheek, arm joints and fingertips in the original
// three-quarter view. Tilt the raised left profile about its own brass pin.
const vigil={
  visor(B,dip,tuck){
    plates.visor((c,u,v)=>B(c,2-u,v-14+round(dip*(u+3)/19)),false);
    mark(B,5,13+tuck,['#3211','#2321','#1321','#1221',' #21']);
    mark(B,7,8,['2111','23221','21111','13331','12121','1221','221','21']);
    if(tuck)mark(B,-5,-2,['334323','22211']);
  },
  shoulder(B,x,y){
    mark(B,x-7,y-6,plates.shoulder(false));
  },
  harness(B,x,y){
    mark(B,x+6,y+6,['  3211',' 32112','321123','112332','233101','110231']);
    mark(B,24,38,plates.knee(false));
    mark(B,39,53,plates.knee(false));
    mark(B,26,49,['32211121','34322111','34212121','34222121','23111221','12333211']);
    mark(B,21,54,plates.sideBoot(0,false));
    mark(B,51,56,['333233321','112212211','322321221','333232211','112112111']);
    mark(B,65,54,['   #21','  #321',' #2211',' 33211','  12321','  21121']);
  }
};
module.exports={front,vigil,clasp};
