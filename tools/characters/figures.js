// Ground poses in pixels. The feet stay fixed while the shoulders rise.
//            feet   drop  lean  head xy   shoulder span/tilt   step   lift   breath
const poses={
  xix:    [11, 9,    0,   0,  -2, 0,      11,-1,              3,    3,     1   ],
  pope:   [ 8, 8,   -2,   0,   0,-1,      16, 0,              2,    2,      .8 ],
  priest: [ 6, 7,    1,  -1,  -1, 1,      13, 1,              2,    3,     1   ],
  clerk:  [ 5, 7,   -1,   2,   2, 0,      12,-1,              3,    4,      .9 ],
  farmer: [ 8, 5,    6,   2,   2, 4,      12, 1,              2,    2,     1.6 ],
  debtor: [11, 9,    4,  -2,  -2, 2,      15,-2,              3,    3,     1.4 ],
  hoe:    [ 6, 9,    2,   2,   1,-1,      12, 2,              4,    4,     1.2 ],
  fork:   [11,12,    5,  -4,  -2, 2,      15,-2,              3,    3,     1.6 ],
  lid:    [13,11,    5,   3,   1, 1,      16,-2,              3,    3,     1.1 ],
  boy:    [ 7, 7,    2,   0,   0, 0,      12, 0,              2,    4,     1   ],
  chain:  [14,10,    4,  -3,  -3, 1,      15, 2,              4,    4,     1.1 ],
  elder:  [ 7, 9,    2,  -1,  -1, 1,      14, 1,              2,    2,     1   ],
  shell:  [10,10,   -2,   0,   0, 0,      14, 0,              4,    5,     0   ]
};
const watchCloak=ramp('301925 49202b 682733 8b3740 ae5150 ce7862');
const copper=ramp('392023 653524 91502e b97840 d9a260 eac585');
const homespun=ramp('302729 4c3d38 705b4d 917961 b09879 d1b995');
// Add a greeting to the elder's pose without stretching the shared sword drill.
const poseMs=3200, greetingMs=1600, lessonMs=greetingMs+poseMs;
const offerEnd=.26, drillStart=greetingMs/lessonMs;
const drillTime=t=>Math.max(0,(t*lessonMs-greetingMs)/poseMs);
const watchPoseMs=4400;
// Front-view performance rig. Coordinates are in pixels, the ground is y=78.
function paintActor(ctx,id,mode,progress,acting={}) {
  const shore=id==='shore', wounded=id==='wounded', towpath=id==='towpath';
  if(shore)id='elder';
  if(wounded||towpath)id='xix';
  const {box:B,poly:P,line:L,path:T,oval:O,at}=pixels(ctx);
  const round=Math.round, sin=Math.sin, tau=2*Math.PI;
  const wave=t=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(t,1)));
  const lesson=id==='elder'&&mode==='pose';
  const time=lesson?drillTime(progress):progress;
  const offer=lesson?wave(progress/.14)-wave((progress-offerEnd)/(drillStart-offerEnd)):0;
  const smile=lesson?wave((progress-.1)/.06)-wave((progress-.235)/.06):0;
  const cue=(start,end)=>wave((time-start)/(end-start));
  const beat=(a,b,c,d)=>cue(a,b)-cue(c,d);
  const is=(...ids)=>ids.includes(id);
  const hero=id==='xix', boy=id==='boy', hollow=id==='shell', elder=id==='elder';
  const paired=elder||hollow, knight=paired||hero||boy||id==='chain';
  const cleric=is('pope','priest','clerk'), plated=(knight&&!elder)||id==='lid';
  const special=mode==='pose', walk=mode==='walk', vigil=boy&&special;
  // The lead foot lands before the sword comes level. Unload it before stepping back.
  const onGuard=hero&&special;
  const advance=onGuard?beat(.43,.52,.85,.95):0;
  const brace=onGuard?beat(.46,.56,.76,.87):0;
  const raiseSword=onGuard?beat(.49,.59,.75,.93):0;
  const shift=onGuard?beat(.37,.43,.44,.5):0;
  
  const cloth=({xix:watchCloak,boy:blue,pope:bone,priest:bone,clerk:bone,farmer:flax,
    debtor:soot,hoe:blue,fork:flax,lid:wine,elder:moss,chain:blue,shell:bone})[id];
  const metal=hollow||boy||hero?ice:steel;
  const [leftFoot,rightFoot,low,lean,hx,hy,span,tilt,stepSize,kneeHeight,air]=poses[id];
  const swing=walk?sin(tau*time):0, stride=round((wounded?2:shore?1:stepSize)*swing);
  const kneel=vigil?1:(acting.kneel||0);
  const breath=hollow?0:(vigil?1-cue(.14,.36):1)*sin(tau*time);
  const lift=walk?round(-(hero?1.7:kneeHeight*.55)*Math.abs(swing)):round(-breath*air);
  const bow=!special?0:elder?beat(.13,.24,.36,.47):
    is('debtor','hoe','fork','lid')?beat(.02,.07,.12,.18):0;
  const move=special?beat(.06,.32,.63,.94):0;
  const ready=paired&&special?beat(.02,.16,.68,.89):0;
  const cut=paired&&special?(hollow?beat(.18,.3,.6,.83):beat(.34,.46,.6,.83)):0;
  const thrust=special&&id==='fork'?beat(.09,.2,.23,.38)+beat(.48,.59,.62,.86):0;
  const sweep=special&&id==='chain'?beat(.36,.54,.7,.91):0;
  const lunge=(acting.lean||0)+(hero?round(shift-4*brace+swing):round(lean*(1-ready)+4*cut-4*thrust-3*sweep-2*offer+(hollow?0:swing)));
  const body=low+lift+13*kneel+round(bow+2*cut+2*thrust+2*sweep+3*brace+(id==='lid'?move*2:0));
  const G=gold, A=metal, C=cloth, D=boots, F=flesh;
  const blink=vigil?false:onGuard?time>.28&&time<.31:
    !hollow&&((!walk&&time>.74&&time<.8)||bow>.45);
  function sun(x,y,r=3) {
    O(G[0],x,y,r,r);O(G[3],x,y,r-1,r-1);
    L(G[4],x-r-1,y,x+r+1,y);L(G[4],x,y-r-1,x,y+r+1);
    B(G[1],x-1,y-1,3,3);B(G[5],x,y);
  }
  function buckle(x,y) {
    B(ink,x-3,y-2,7,5);B(G[3],x-2,y-2,5,4);B(G[5],x-2,y-2,4);B(D[1],x-1,y-1,3,2);B(G[4],x,y-1,2);
  }
  // On the watch the clasp and the breast stamp are issued copper, not gilt.
  function watchBadge(x,y,r) {
    at(x,y,()=>{
      const c=copper;
      O(c[0],0,0,r,r);
      B(c[3],-r,0,2*r+1);B(c[3],0,-r,1,2*r+1);
      B(c[3],1-r,1-r,2*r-1,2*r-1);
      B(c[4],1-r,1-r,r);B(c[4],1-r,1-r,1,r);
      B(c[0],2-r,2-r,2*r-3,2*r-3);
      if(r>2){
        for(const s of [-1,1]) {
          B(c[3],s*r,-r);B(c[2],s*r,r);
        }
        B(c[4],0,0);B(c[5],-2,-1);
      }
    });
  }
  function watchCape(wind) {
    const c=watchCloak;
    // The torn corner trails the back shoulder, leaving the sword leg clear.
    const drift=onGuard?beat(.48,.56,.59,.7)-beat(.81,.91,.92,1):0;
    const x=round(26+wind+4*brace+3*drift),y=round(65-3*brace-2*drift);
    P(ink,-10,25,11,23,18,37,x-4,51,x+3,y-5,x-2,y-7,x+1,y+2,x-6,y-1,
      x-5,y+5,7,65,-5,64,-14,59,-10,44);
    P(c[0],-9,26,11,25,17,38,x-5,52,x,y-7,x-5,y-9,x-1,y,x-8,y-3,
      x-7,y+3,6,63,-5,63,-13,58);
    P(c[1],-7,38,12,31,x-8,y+2,9,62,2,56,-6,61);
    P(c[2],10,27,17,39,x-5,51,x,y-7,x-5,y-9,x-1,y,x-8,y-3,x-7,y+3,14,61);
    P(c[3],14,34,18,42,x-2,y-8,x-7,y-13,x-5,y-6,17,54);
    T(c[4],18,43,x-5,53,x-3,y-10);
    T(c[1],15,44,17,55,x-9,y-5);
    T(c[3],x-9,y-3,x-7,y+2,x-11,y);
  }
  function cape(c,wind) {
    P(ink,-13,25,13,24,22,38,26+wind,50,33+wind,58,24,57,28,63,22,61,20,67,13,65,10,70,4,65,-5,66,-12,69,-11,65,-23,66,-20,59,-26,62,-19,46);
    P(c[1],-12,27,12,25,24+wind,50,30+wind,57,21,55,25,61,20,59,19,65,9,62,10,67,2,63,-18,64,-14,53,-23,60);
    P(c[2],12,27,25+wind,50,29+wind,56,21,53,21,58,17,54,14,61,11,46);
    P(c[3],15,31,24+wind,49,30+wind,56,23,52,18,46);
    P(c[3],-14,33,-12,46,-20,56,-16,56,-20,63,-11,58,-8,38);
    T(c[4],19,43,24+wind,51,30+wind,56);
    T(c[3],17,59,18,62,19,59);B(c[4],-19,60,1,2);
  }
  function watchLeg(side){
    const front=side<0;
    const step=front?advance:0;
    const airborne=walk?Math.max(0,side*Math.cos(tau*time)):sin(Math.PI*step);
    const x=walk?side*8:front?-leftFoot-round(7*step):rightFoot;
    const y=78+(walk?side*stride:front?0:-3)-round(kneeHeight*airborne);
    const hip=lunge+side*7;
    const kneeX=round((hip+x)/2-(front?2:0)-(front?5:1)*brace-2*airborne);
    const kneeY=y-18+round(brace);
    // The greave joins the knee to the planted ankle, independent of breathing.
    L(ink,hip,46+body,kneeX,kneeY,11);
    L(soot[1],hip,46+body,kneeX,kneeY,8);
    L(soot[2],hip-2,47+body,kneeX-2,kneeY,3);
    T(steel[2],hip-3,50+body,kneeX-3,kneeY-2);
    P(ink,kneeX-5,kneeY,kneeX+5,kneeY,x+5,y-5,x-5,y-5);
    P(A[1],kneeX-4,kneeY,kneeX+4,kneeY,x+4,y-6,x-4,y-6);
    P(A[3],kneeX-4,kneeY+1,kneeX+1,kneeY+2,x,y-7,x-4,y-7);
    L(A[4],kneeX-3,kneeY+3,x-3,y-9);
    at(kneeX,kneeY,()=>{
      P(ink,-6,-3,-1,-6,6,-3,5,3,0,6,-5,3);
      P(A[2],-5,-2,-1,-5,5,-2,4,2,0,5,-4,2);
      P(A[3],-5,-2,-1,-5,0,4,-4,2);
      T(A[4],-4,-2,-1,-4,3,-3);B(A[5],-3,-3,2);B(A[4],-2,-1,1,3);
    });
    at(x,y,()=>{
      const toe=front?-9:-7;
      P(ink,-5,-9,5,-9,6,-4,6,0,toe,0,toe,-4,-5,-6);
      B(D[2],-4,-8,8,3);B(D[3],-4,-8,5);
      B(A[1],toe+1,-4,4-toe,3);B(A[2],-4,-5,8,3);
      B(A[3],toe+2,-4,3-toe,2);B(A[4],toe+2,-4,5);
      B(D[1],toe+1,-1,4-toe);
      if(wounded&&front){B(umber[2],-7,-4,4,3);B(umber[4],-6,-4,2)}
    });
  }
  function leg(side) {
    if(kneel && !vigil) {
      const x=side*10,y=round(59+14*kneel);
      L(ink,lunge+side*6,body+46,x,y,12); L(A[1],lunge+side*6,body+46,x,y,10);
      L(ink,x,y,x+side*3,76,10);L(A[2],x,y,x+side*3,76,7);
      O(ink,x,y,8,5);O(A[2],x,y,7,4);T(A[4],x-5,y,x-2,y-3,x+4,y-2);B(A[5],x-4,y-2,3);
      return;
    }
    if(hero)return watchLeg(side);
    const hip=side*(plated?8:6);
    const stance=side<0?-leftFoot:rightFoot;
    const x=(walk?round((stance+hip*2)/3):stance)+(side<0?-2*cut:4*cut);
    const step=side*stride, raised=walk?Math.max(0,round(kneeHeight*sin(tau*time+side*Math.PI/2))):0;
    const y=78+step-raised;
    at(x,y,()=>{
      const h=46+body-y;
      if(vigil) {
        O(ink,0,-4,8,4);O(A[2],0,-5,6,3);
        B(A[4],-4,-7,6);B(A[1],-4,-3,8);
        return;
      }
      const m=plated?A:D, w=plated?5:4;
      const offset=round(lunge+hip-x);
      L(ink,offset,h,0,-17,2*w+2);L(soot[1],offset,h,0,-17,2*w);
      L(soot[2],offset-2,h, -3,-17,3);
      T(soot[3],offset-3,h+3,-3,-21,-1,-20);
      if(shore){
        B(ink,-5,-19,11,7);B(homespun[2],-4,-18,9,5);B(homespun[4],-4,-17,8);
        L(ink,0,-12,side,-4,8);L(F[2],0,-12,side,-4,6);L(F[3],-1,-12,side-1,-4,3);
        O(ink,side,-3,6,3);O(F[3],side,-3,5,2);
        for(let i=-4;i<=4;i+=2){B(F[1],side+i,-3,1,3);B(F[4],side+i,-3,1,2)}
        return;
      }
      B(ink,-w,-17,2*w+1,17);
      P(ink,-w,-9,w-1,-8,w+1,-5,w+3,-4,w+3,0,-w-2,0,-w-2,-4);
      B(D[1],-w,-6,w*2,4);B(D[2],-w-1,-4,w*2+3,3);B(D[3],-w,-5,w,2);
      B(m[1],1-w,-17,2*w-1,11);B(m[3],1-w,-16,w,9);B(m[4],2-w,-14,1,6);
      L(m[2],1,-11,w-2,-13,2);B(ink,1-w,-8,w*2-1);B(D[3],1-w,-7,w+1);
      if(plated){
        P(ink,-6,-20,0,-23,6,-20,5,-15,0,-12,-5,-14);
        P(m[2],-5,-19,0,-22,5,-19,4,-16,0,-14,-4,-15);
        P(m[3],-5,-19,0,-22,0,-15,-4,-16);
        T(m[4],-4,-19,0,-21,4,-19);B(m[5],-3,-19,2);B(m[4],-1,-18,1,3);
        B(m[3],-w,-5,w*2,2);B(m[4],1-w,-5,w);B(m[2],-w-1,-3,w*2+3);B(ink,-w-2,-2,2,2);B(ink,w+2,-3,1,3);B(m[4],-w,-3,3);
      } else if(elder){
        B(homespun[1],-3,-17,7,10);
        for(let j=-17;j<-8;j+=3){
          L(homespun[2],-3,j+1,3,j,2);L(homespun[3],-3,j,0,j-1);
        }
        B(ink,-4,-8,9);B(D[2],-3,-7,7,2);B(homespun[3],-4,-4,3);
      } else {
        B(ink,-w-1,-18,2*w+2,4);B(D[3],-w,-17,2*w,2);B(D[4],-w,-17,3);
        L(D[2],-3,-10,2,-12);B(D[4],-3,-4,5);
      }
    });
  }
  function robe(c,bottom,w) {
    P(ink,-10,24,10,24,w,bottom-2,6,bottom,-6,bottom-1,-w,bottom-3);
    P(c[1],-9,26,9,26,w-1,bottom-3,6,bottom-1,-5,bottom-2,1-w,bottom-4);
    for(let i=-2;i<=2;i++){
      const x=round((w-1)*i/2.7), y=bottom-2-Math.abs(i)+round(i*swing);
      P(c[i>0?2:3],i*3,39,x+4,y-1,x-3,y-1);
      P(c[i>0?3:4],i*3,42,x,y-6,x-2,y-2);
    }
    if(cleric) {
      T(G[2],2-w,bottom-6,0,bottom-4,w-2,bottom-5);
      T(G[4],2-w,bottom-7,0,bottom-5,w-2,bottom-6);
    }
  }
  function elderCoat() {
    const m=homespun;
    P(ink,-16,28,-10,22,9,21,16,28,11,42,14,55,7,58,-5,57,-14,55,-12,45);
    P(m[1],-15,29,-7,23,8,22,15,29,10,42,13,54,7,57,-5,56,-13,54,-11,45);
    P(m[2],-13,29,10,26,7,40,11,54,6,56,-11,54,-9,45);
    P(m[3],-12,30,-5,28,4,34,1,41,-1,43,-8,42,-5,41,-10,39);
    P(m[3],-9,45,1,45,-2,55,-10,53);P(m[3],5,47,7,48,9,54,5,55);
    T(m[1],3,34,1,44,3,53,2,56);T(m[4],4,36,3,40,3,42);
    T(m[2],-10,36,-5,39,-4,39);T(m[4],-9,38,-7,39);
    // A darned hem and a small belt pouch.
    B(m[1],-9,48,6,5);B(m[2],-8,49,4,4);
    for(let x=-9;x<-3;x+=2){B(m[4],x,48);B(m[3],x,52);}
    P(ink,-12,41,0,43,12,41,12,45,1,47,-12,45);
    T(D[2],-11,43,0,45,11,43);T(D[3],-10,42,-2,43,2,43,11,42);
    B(m[1],-2,42,6,5);B(m[4],-2,42,5,4);B(D[1],-1,43,3,2);B(bone[3],1,44,2);
    P(ink,6,43,13,42,14,49,12,52,7,52,5,50);
    B(D[1],7,44,6,7);B(D[2],6,44,6,5);B(D[3],7,44,4,2);B(m[4],9,46,2);
  }
  function torso() {
    if(elder)return elderCoat();
    if(hero){
      // Dark wool between the tassets, with a narrow worn hem.
      P(ink,-12,39,12,39,13,52,6,53,5,58,-5,58,-6,53,-13,52);
      for(const s of [-1,1]){
        B(A[1],s*9-3,45,6,6);B(A[2],s*9-3,48,6,2);B(A[3],s*9-2,48,3);
      }
      B(steel[1],-4,46,8,11);B(steel[2],-4,48,3,7);
      T(soot[4],-4,53,-4,56,3,56,3,54);
    }else if(knight){
      robe(C,57,14);
      for(let y=46;y<53;y+=2) for(let x=-12;x<12;x+=3) B(A[x<0?3:2],x+(y%4?1:0),y,2);
      P(C[1],-7,45,6,45,9,58,1,61,-6,58);
      P(C[3],-6,45,1,46,-1,59,-5,57);
      T(G[3],-5,56,1,59,7,56);B(G[4],0,52,2,4);
    } else robe(C,cleric?73-low-lift:55,id==='pope'?21:id==='priest'?16:id==='clerk'?13:14);
    P(ink,-16,26,-8,21,9,21,16,26,11,43,14,48,2,50,-13,48,-11,39);
    if(hero) {
      P(A[1],-13,27,12,27,10,42,-9,42);
      const turn=round(3*brace);
      P(A[2],-11,28,11-turn,28,10-turn,36,6-turn,40,-5,40,-10,36);
      P(A[3],-10,32,-6,29,-2-turn,31,1-turn,31,-1-turn,35,-turn,38,-6,38,-9,36);
      T(A[4],-9,34,-8,36,-5,38,-2-turn,38);B(A[3],-1-turn,39,6);
      T(ink,-10,38,-5,41,5-turn,41,10,37-turn);
      B(A[3],-9,41,3);B(A[2],6,41,3);

    } else if(knight) {
      P(A[1],-15,26,14,26,10,40,3,44,-11,41);
      P(A[2],-14,29,0,26,13,29,11,34,3,41,-9,39);
      P(A[3],-13,29,-5,27,3,32,2,39,-9,37);
      P(A[4],-13,31,-9,29,-2,30,-7,31,-12,34);
      T(A[5],-11,31,-7,30,-5,30);T(A[1],-11,36,2,40,12,34);
      T(A[4],-9,36,1,39,2,32);T(A[3],5,36,10,32,12,32);
      for(let i=0;i<3;i++) {
        const y=39+i*3;
        T(ink,-11-i,y,1,y+3,11+i,y);
        T(A[3],-10-i,y+1,1,y+4,10+i,y+1);
        B(A[4],-9,y+1,3);B(G[3],9,y+1);
      }
      if(!hollow)sun(3,34,3);
    } else {
      P(C[2],-14,26,-4,22,13,26,9,43,12,47,-11,47,-9,40);
      P(C[3],-13,27,-3,24,4,28,0,38,-8,43,-10,34);
      T(C[4],-11,29,-4,26,0,28);P(C[1],11,32,8,43,-5,42,6,40);
      T(C[1],-8,34,0,37,7,35);T(C[3],-7,36,1,39,6,37);
      if(is('debtor','hoe','farmer','fork')){
        B(D[2],-11,48,6,5);B(D[3],-10,48,4,4);
        T(flax[3],-12,49,-10,50,-9,49);B(flax[3],-8,52,2);
        for(let n=0;n<4;n++)B(C[0],3+n*2,51-n%2,1,3);
      }
      if(id==='lid'){
        for(let i=0;i<4;i++) {
          B(D[1],-10,29+3*i,21,3);B(D[3],-10,29+3*i,16,2);
          for(let x=-8;x<=8;x+=4)B(G[4],x,29+3*i);
        }
      }
      if(is('debtor','hoe','farmer','lid','chain','clerk')){
        L(ink,-10,24,9,46,5);L(D[2],-10,24,9,46,3);L(D[4],-10,23,9,45);
        buckle(1,36);
      }
    }
    B(ink,-12,42,25,6);B(D[2],-11,43,23,3);B(D[3],-11,43,18);
    if(hero){
      B(ink,-3,42,7,6);B(copper[3],-2,43,5,4);B(copper[4],-2,43,4);B(D[0],-1,44,3,2);
      B(D[1],6,44,5);B(copper[2],8,44);
    }else{
      for(let x=-9;x<12;x+=4) B(G[3],x,44);
      buckle(2,45);
    }
    B(ink,-12,44,7,8);B(D[2],-11,45,5,6);B(D[3],-11,45,5,3);B(G[4],-9,48);
    if(id==='pope'){
      P(wine[1],-17,22,-10,20,0,28,10,20,17,23,13,32,0,37,-14,32);
      P(wine[3],-16,23,-10,21,0,29,10,21,16,23,12,29,0,34,-13,30);
      T(G[4],-15,26,-10,29,0,35,11,29,15,25);
      T(wine[4],-13,24,-7,27,-8,24);T(wine[2],9,24,7,28,12,25);
    }
    if(is('pope','priest')){
      const trim=id==='pope'?wine:flax;
      for(const x of [-7,6]){
        B(trim[1],x,25,6,40);B(trim[3],x+1,26,4,38);
        B(G[4],x,26,1,38);B(G[4],x+1,61,4,2);sun(x+2,56,2);
      }
      sun(2,32,4);
    }
  }
  function watchShoulder(x,y) {
    at(x,y-28,()=>{
      P(ink,-7,31,-6,27,-2,23,3,23,7,28,7,32,3,33,-5,33);
      P(A[1],-6,30,-5,27,-1,24,3,24,6,28,6,31,0,32,-5,32);
      P(A[2],-5,30,-4,27,0,24,3,25,6,30,2,29,-1,29);
      P(A[3],-5,29,-4,27,0,24,3,26,-1,27);
      T(A[4],-4,28,-2,26,1,25);B(A[5],-3,27,2);
      T(ink,-6,30,0,29,6,30);T(A[3],-5,31,0,30,5,31);
      B(A[4],-4,31,3);
    });
  }
  // The cast has the very same hollow as the old man's right pauldron.
  function shoulderDent(m) {
    P(ink,-6,25,1,23,4,26,0,30,-3,28);
    T(m[4],-6,26,-2,30,1,30,4,27);T(m[1],-4,26,-1,28,2,26);T(ink,1,26,4,25,6,23);L(ink,4,25,7,26);
    B(m[5],0,29,2);
  }
  function shoulder(sign,damaged) {
    at(sign*span,sign*tilt*(1-ready),()=>{
      P(ink,-8,30,-6,24,-1,21,5,22,8,26,9,32,3,34,-7,33);
      P(A[1],-7,30,-5,25,-1,22,5,23,7,27,8,31,2,33,-6,32);
      P(A[3],-6,29,-4,24,0,23,4,24,6,28,0,27);
      P(A[4],-6,28,-3,24,1,23,3,24,-1,25);
      T(A[5],-5,26,-2,24,1,24);T(A[2],-6,30,0,28,6,29);
      T(A[4],-6,31,0,30,7,31);B(G[4],-4,30);B(G[3],4,30);
      if(damaged)shoulderDent(A);
      if(vigil&&time>.24) {
        for(let i=-5;i<=4;i++) B(ice[5],i,23+Math.floor(i*i/9),1,1+((i+7)%3));
      }
    });
  }
  function elderShawl(raised) {
    // Screen left. Paint the entire dent, then drape the wool over it.
    const rise=round(10*raised),edge=30-rise;
    at(-span,1-round(raised),()=>{
      P(ink,-9,30,-7,25,-3,21,4,21,7,27,7,32,0,34,-8,33);
      P(steel[1],-8,30,-6,25,-3,22,3,22,6,27,6,31,0,33,-7,32);
      P(steel[2],-8,30,-6,25,-3,22,3,22,5,26,5,30,0,31);
      T(steel[3],-7,29,-6,26,-3,23,2,23,4,25);
      T(steel[2],-7,31,0,32,5,31);
      B(bone[3],-7,30);
      shoulderDent(steel);
    });
    P(ink,-9,19,8,19,15,22,20,27,22,37,15,35,11,33,4,40,-6,37,-12,33,-9,26);
    P(C[1],-9,21,8,20,15,23,19,28,21,35,13,32,10,32,4,38,-7,35,-11,31);
    P(C[2],-9,21,8,20,14,23,18,28,20,35,13,31,13,27,9,32,4,36,-6,32);
    P(C[3],8,22,13,24,17,28,13,26,7,31,2,32);
    T(C[1],-6,27,2,31,8,28);T(C[3],-6,28,1,32,5,31);
    T(C[3],-6,35,4,38,11,31);
    T(C[3],13,31,18,34);
    B(homespun[4],0,36,2);B(homespun[4],4,37);B(homespun[4],16,33,2);
    // Pull up the outside corner. The inside fold stays tucked under the chin.
    const tip=-23+round(4*raised),under=-8+round(2*raised);
    P(ink,tip,edge+2,tip+2,26-rise*.6,-14,22-rise*.45,-7,19,-3,24,under,edge+2,-14,edge+1);
    P(C[1],tip+1,edge+1,tip+3,26-rise*.6,-14,23-rise*.45,-7,20,-4,24,under,edge+1,-14,edge);
    P(C[2],tip+2,edge,tip+4,26-rise*.6,-13,23-rise*.45,-8,21,-5,25,under,edge,-13,edge-1);
    T(C[3],tip+3,edge-3+round(raised*2),-14,24-rise*.45,-10,23-rise*.35);
    T(C[3],tip+2,edge,-14,edge-1,under-1,edge);
  }
  function scarf(c) {
    if(c===watchCloak){
      P(ink,-13,24,-10,20,10,20,14,23,12,27,5,30,-4,30,-11,28);
      P(c[1],-12,24,-9,21,10,21,13,24,10,27,4,29,-4,29,-10,27);
      P(c[2],-11,23,-7,21,7,21,11,22,6,27,0,28,-6,27);
      T(c[3],-10,23,-5,25,3,25,9,22,10,22);
      T(c[4],4,26,8,24,9,24);B(c[3],-3,27,4);
      for(let x=-5;x<=1;x+=2) {
        const y=x<-2?25:26;
        L(flax[3],x,y,x+1,y-1);
      }
      watchBadge(-8,25,2);
      return;
    }
    P(ink,-14,22,-4,19,12,20,15,24,10,29,-1,32,-11,28);
    P(c[2],-14,23,-5,20,12,21,14,24,8,28,-1,31,-10,27);
    P(c[3],-13,23,0,24,11,21,6,26,-2,28,-7,26);
    T(c[4],-12,23,-2,26,6,24);T(c[1],-9,26,-1,29,11,24);
  }
  function watchHead(eyesClosed) {
    const [shade,shadow,rust,skin,light,glint]=F;
    P(ink,-11,16,-11,8,-8,4,-3,1,0,1,1,-1,3,-1,4,2,9,5,12,9,11,18,8,21,
      5,24,-4,24,-8,21,-10,19);
    B(A[1],-10,10,20,8);B(A[2],7,12,3,6);
    // Sunburnt planes, dark sideburns and a short, broken line of stubble.
    P(shade,-8,11,8,10,8,19,5,23,-4,23,-8,19);
    P(shadow,-7,11,7,11,7,19,4,22,-4,22,-7,19);
    P(skin,-6,11,7,11,6,18,4,20,-3,20,-6,18);
    P(light,-4,11,5,11,4,15,0,17,-4,16);
    B(rust,-6,15,2,4);B(rust,6,14,1,5);
    B(light,-4,17,3);B(light,4,17,2);
    T(soot[2],-6,18,-5,20,-3,22,4,22,6,20);
    B(soot[3],-4,20,2,2);B(soot[3],3,21,2);B(boots[2],1,22,2);
    B(rust,-2,20,5,2);B(skin,-1,20,3);
    B(shade,-2,19,6);B(shadow,3,19);
    B(rust,2,15,1,3);B(glint,0,15,1,3);B(shadow,0,18,3);
    // Low-contrast whites under a flat lid. No bright catchlights or eye bags.
    const look=onGuard?round(beat(.355,.405,.89,.965)):0;
    for(const x of [-5,3]) {
      B(D[1],x,12,4);B(skin,x,13,4);B(ink,x,14,4);
      if(!eyesClosed){
        B(bone[4-look],x,15,4);B(ink,x+1+look,15,2);B(rust,x+1,16,2);
      }
    }
    B(D[1],-8,10,2,7);B(D[1],7,10,2,6);
    B(D[1],-7,9,14,2);B(D[2],-6,10,2,2);B(D[2],-3,10,2,2);B(D[2],5,10,2,2);
    // Raised visor, cut-outs and cheek hinges echo the young watchman's kit.
    P(A[2],-10,10,-8,5,-3,2,1,2,2,0,3,3,8,5,11,10,2,7);
    P(A[3],-10,10,-7,5,-3,3,2,2,1,4,-5,7);
    T(A[4],-8,7,-6,5,-2,3,0,3);B(A[5],-5,5,2);
    P(ink,-13,12,-10,8,-4,5,3,4,10,7,12,10,12,13,6,10,-4,10,-10,14,-13,14);
    P(A[2],-12,12,-9,9,-3,6,3,5,9,7,11,11,5,9,-4,9,-11,13);
    T(A[3],-11,11,-7,8,-2,6,3,5,9,8);
    T(A[4],-10,10,-5,7,0,5,3,5,7,7);
    for(let x=-6;x<=6;x+=3)B(A[0],x,6+Math.floor(Math.abs(x)/4),1,2);
    T(A[3],-11,12,-5,9,5,9,10,11);B(A[4],-6,9,5);
    B(ink,-11,13,5,6);B(A[2],-10,13,3,5);B(A[3],-10,13,3,2);B(A[4],-9,15);
  }
  // Rotate the plate and the fingertips around the same pair of ear rivets.
  const closing=acting.closed?1:vigil?cue(.7,.82):0;
  const pitch=(1-closing)*1.31;
  function visorPoint(x,down,depth) {
    const c=Math.cos(pitch), s=sin(pitch);
    return [x+.3*(depth*c+down*s),15-.06*x+down*c-depth*s];
  }
  function movingVisor() {
    const v=visorPoint, pivot=[-9,15];
    const brow=v(0,-.6,12.5), chin=v(0,9,10);
    P(ink,...pivot,...v(-8,-.5,5),...v(-6,-.5,9),...brow,...v(8,-.4,9),
      ...v(8.5,5,8),...v(5,8,9),...chin,...v(-6,7,8),...v(-8,4,4));
    P(A[2],...pivot,...v(-6,.5,9),...v(0,.3,12),...v(7,.6,9),
      ...v(7,5,8),...v(4,7,9),...v(0,8,10),...v(-6,6,8));
    P(A[3],...pivot,...v(-6,1,9),...v(0,.5,12),...v(0,8,10),...v(-6,6,8));
    T(A[4],...pivot,...v(-6,.5,9),...brow,...v(7,.5,9));
    L(A[5],...v(0,1,12),...v(0,6,11));
    for(const x of [-5,-2,2,5]) {
      const z=11-.3*Math.abs(x);
      L(A[0],...v(x,2,z),...v(x,5,z-1));
    }
  }
  function helm() {
    P(ink,-11,18,-11,7,-8,3,-3,1,5,1,10,5,12,10,11,18,6,24,-6,24);
    P(A[1],-10,16,-10,7,-6,3,4,2,9,5,11,11,9,19,6,22,-5,22);
    P(A[2],-10,9,-7,4,-3,2,5,2,9,5,10,9,2,7);
    P(A[3],-10,8,-6,4,0,2,5,3,0,4,-4,8);
    T(A[4],-9,7,-6,4,-2,3,2,3);B(A[5],-7,5,3);
    P(ink,-12,11,-7,8,5,6,12,9,13,13,4,11,-8,15,-13,15);
    P(A[3],-12,12,-7,9,5,7,11,9,12,12,4,10,-11,14);
    T(A[5],-11,12,-6,9,3,8);T(A[2],-6,12,4,9,11,11);
    P(ink,0,2,3,-1,5,1,6,10,4,13,2,11);
    P(A[3],1,2,3,0,4,1,5,10,3,11);
    L(A[5],2,2,3,9);B(A[5],-9,14,2);
    B('#100f17',-6,14,16,6);
    if(boy){
      if(vigil&&closing>0){
        ctx.save();
        ctx.beginPath();ctx.rect(-14,Math.floor(visorPoint(0,5,11)[1]),29,26);ctx.clip();
      }
      P(F[1],-7,12,0,9,10,11,9,19,5,23,-2,23,-7,19);
      P(F[3],-6,13,8,11,8,18,4,22,-2,21,-5,19);
      B(F[4],-4,13,11,4);B(F[5],-3,17,3);B(F[4],5,17,3);
      for(const x of [-4,4]){
        T(D[2],x-1,14,x+1,13,x+3,14);
        B(F[2],x,15,4,2);B(ink,x,16,4);
        if(!blink){B(ink,x+1,15,2,3);B(flax[5],x+2,15);B(flax[5],x,16);}
        B(F[2],x,18);B(F[2],x+2,18);
      }
      B(F[5],1,16,2,2);B(F[1],1,18,3);B(F[0],0,20,4);B(F[4],1,21,2);
      P(flax[2],-7,17,-8,11,4,9,9,11,9,15,6,12,1,14,2,11,-4,14,-4,12);
      T(flax[4],-6,14,-4,11,2,10);
      if(vigil&&closing>0){
        ctx.restore();
        movingVisor();
      }else{
        P(A[2],-10,12,-8,5,3,2,11,5,12,9,2,8);
        T(A[4],-9,9,2,3,10,5);for(let i=-6;i<9;i+=3)B(A[0],i,6+(i<1?1:0),1,2);
      }
    }else{
      P(A[2],-10,15,-7,14,-4,19,4,18,10,16,8,22,3,25,-6,22);
      P(A[3],-9,16,-7,16,-5,20,4,19,3,24,-6,21);
      T(A[4],-8,16,-6,20,3,19,9,17);B(A[4],-7,21,3);B(A[5],3,20,1,3);
      for(let i=-3;i<9;i+=3) B(ink,i,20+(i<2?1:0),1,2);
      P(A[2],-7,16,4,14,11,14,9,20,4,24,-4,21);
      P(A[3],-6,16,4,15,4,23,-4,20);
      T(A[4],-6,16,4,15,9,15);B(A[5],4,16,1,5);
      for(let i=-4;i<10;i+=3) B(ink,i,17,1,3);
      if(hollow){
        // A lifeless, deep slit with no visible face.
        P(ink,-9,11,0,9,10,11,9,15,1,17,-8,15);
        T(A[4],-9,11,1,9,10,11);T(A[2],-7,15,1,17,8,15);

      }
    }
    B(ink,-11,13,5,5);B(A[3],-10,14,3,3);B(G[4],-9,15);
  }
  // Local pixel clusters, lit from the upper left. Jaw, brow, gaze and mouth
  // are composed per portrait so expression survives the 42px roster crop.
  function face() {
    const [shade,shadow,rust,skin,light,glint]=F;
    function eye(x,y,w,look=1) {
      B(ink,x,y,w);
      if(!blink){
        B(ink,x+1,y+1,w-2);
        B(flax[5],x+(look>0?0:w-1),y);
      }
    }
    function whiskers(h,x,y) {
      T(h[1],x-6,y+2,x-3,y,x+3,y,x+6,y+2);
      T(h[3],x-6,y+3,x-3,y+1,x+3,y+1,x+5,y+3);
      B(h[4],x-4,y+1,3);B(h[2],x+1,y+1,3);
    }
    if(id==='pope'){
      // Wide jowls, level lids, white curls and a clipped, forked beard.
      O(ink,0,14,12,11);O(bone[2],0,14,11,10);
      P(shadow,-9,8,9,7,10,19,6,23,-5,24,-10,18);
      P(skin,-9,8,7,8,8,17,3,21,-6,20,-9,16);
      B(light,-7,9,11,2);B(glint,-6,9,4);
      for(const s of [-1,1]){
        const x=s*5;
        B(rust,x-3,11,6,4);B(shade,x-2,11,5,2);
        B(bone[4],x-3,11,5);B(bone[5],x-2,10,4);
        eye(x-2,13,4);B(light,x-2,15,5,2);B(glint,x-2,15,3);
        T(shadow,s*3,16,s*5,18,s*5,20);
        O(bone[3],s*10,12,2,4);B(bone[5],s*10-1,10,2,3);
      }
      B(shadow,-2,16,5,2);B(light,-1,12,3,5);B(glint,-1,13,1,3);
      P(bone[1],-10,15,-6,19,0,18,6,19,10,15,9,22,5,27,0,28,-7,25);
      P(bone[3],-9,17,-5,21,4,21,8,18,6,24,1,27,-5,25);
      whiskers(bone,0,17);B(shade,-3,20,7);B(glint,-1,21,3);
      T(bone[5],-7,20,-5,23,-3,24);B(bone[4],-2,23,4,3);B(bone[2],4,22,1,3);
    } else if(id==='priest'){
      // Long nose and worried, inward-raised brows beneath the cowl.
      P(ink,-9,6,7,4,10,15,5,25,-2,28,-8,21);
      P(shadow,-8,7,7,6,8,14,4,24,-2,26,-7,20);
      P(skin,-6,11,1,6,6,10,5,19,2,24,-3,21);
      B(light,-3,10,7,3);B(glint,-2,10,4);
      T(shade,-7,14,-3,12,-2,12);T(shade,2,12,4,12,7,14);
      B(rust,-5,14,4,3);B(rust,3,14,4,3);
      eye(-5,15,4,-1);eye(3,15,3,-1);
      T(light,-5,17,-3,18,-3,20);T(glint,0,14,0,19,2,19);
      B(shadow,0,20,4);T(shade,-2,23,0,22,3,22,4,23);
      B(light,0,23,2);B(D[1],-2,25,5,2);B(D[3],-1,25,2,3);
    } else if(id==='clerk'){
      // Small pointed chin, high temples, a single raised eyebrow.
      P(ink,-10,5,6,3,10,9,8,18,4,25,0,24,-8,17);
      P(shadow,-8,7,6,6,9,12,6,20,3,24,-4,19);
      P(skin,-5,8,6,8,8,14,4,22,0,21,-5,16);
      P(light,-4,7,5,7,5,12,-4,13);B(glint,-3,10,6);
      T(D[0],-5,12,-2,11,0,12);B(ink,5,13,4);
      B(rust,-4,14,5,3);B(shadow,5,14,3,2);
      eye(-4,14,5,-1);eye(5,14,3,-1);
      B(light,-3,16,4);T(glint,3,13,3,16,6,18);B(shade,3,19,4);
      T(shade,0,20,3,21,5,20);B(light,2,22,2);
      B(D[1],-9,9,4,9);B(rust,-10,14,3,4);B(light,-9,14,2);
      B(D[3],-7,10,1,6);B(D[2],-5,9,2,3);
      P(ink,-12,5,-6,0,7,1,10,7,9,10,-10,10);
      P(plum[2],-11,5,-6,1,6,2,9,7,-10,8);
      T(plum[4],-9,5,-5,2,2,3);B(plum[1],-10,8,19);B(G[4],6,6,2,3);
    } else if(id==='farmer'){
      // Hollow cheeks, spare sideburns and a drooping grey moustache.
      P(ink,-10,8,8,6,10,16,6,23,0,27,-7,22);
      P(shadow,-9,9,7,9,9,16,5,22,0,25,-6,21);
      P(rust,-6,11,5,11,7,17,3,24,-3,22,-3,19,-7,17);
      B(skin,-5,11,10,3);B(shadow,-5,12,9);B(skin,-3,13,7);
      for(const s of [-1,1]){
        B(bone[2],s*9-1,12,3,8);B(bone[4],s*9-1,12,1,6);
        const x=s*5;
        B(shade,x-2,14,5,3);B(s>0?bone[5]:ink,x-2,13,5,2);
        eye(x-1,15,3);B(light,x-2,17,4);B(shadow,x-1,18,3);
      }
      B(light,-1,15,2,4);B(glint,0,17,2);B(shade,-1,19,5);
      whiskers(bone,1,19);B(bone[3],-5,22,1,3);B(bone[2],6,21,1,3);
      B(ink,-1,22,4);B(skin,0,23,3);B(bone[3],-2,24,4,2);
    } else if(id==='debtor'){
      // Broad cheekbones, rough stubble and a broken line to the left brow.
      P(ink,-11,8,4,4,10,9,10,20,4,26,-5,24,-10,18);
      P(D[1],-10,11,3,6,9,10,9,20,3,25,-5,23,-9,18);
      P(shadow,-9,10,2,6,8,10,8,17,4,21,-4,20,-9,16);
      P(rust,-7,11,1,7,6,11,4,18,0,20,-6,17);
      T(skin,-6,11,1,9,5,11);B(light,-2,10,5);
      L(ink,-7,11,-2,14,2);L(ink,2,14,8,11,2);B(rust,-5,11,1,3);
      eye(-7,15,5);eye(3,15,4);
      T(light,-7,17,-4,17,-3,18);B(skin,4,17,3);B(skin,-1,14,2,4);
      B(shade,-2,18,5,2);B(light,0,17,3);B(ink,-3,21,6);B(rust,-2,22,3);
      for(let x=-6;x<=6;x+=2) B(D[2],x,23-Math.abs(x)/2);
    } else if(id==='hoe'){
      // Freckles, wide eyes, light curls sticking out in uneven tufts.
      P(ink,-11,6,-5,1,7,0,12,8,9,18,4,24,-4,23,-10,16);
      O(shadow,0,13,9,10);O(skin,1,14,8,8);
      P(light,-6,10,7,7,7,14,0,16,-6,15);B(glint,-2,10,6);
      T(D[2],-6,12,-4,11,-2,11);T(D[2],3,11,6,11,8,12);
      for(const x of [-4,5]){
        B(rust,x-2,13,5,4);eye(x-1,14,4,-1);
        if(!blink){B(ink,x,13,2,3);B(flax[5],x,14);}
        B(rust,x-2,17);B(shadow,x,18);B(shadow,x+2,17);
      }
      B(glint,1,15,2,2);B(shadow,1,17,3);B(shade,0,20,4);B(light,1,21,2);
      P(flax[1],-12,15,-10,8,-13,6,-6,4,-5,0,-1,2,4,-2,5,1,11,1,9,5,13,7,8,11,6,7,3,11,2,7,-4,13,-4,9,-8,17);
      P(flax[3],-11,12,-9,7,-11,6,-4,5,-4,2,0,3,3,0,4,3,9,2,7,5,11,7,8,9,6,5,4,8,2,5,-3,11,-3,7);
      T(flax[5],-9,7,-3,5,0,5,-3,8);T(flax[4],0,4,3,2,3,4,7,4);
      B(rust,-10,15,3,4);B(light,-10,15,2,2);
    } else if(id==='fork'){
      // A high bare forehead and a lean, dark, almost triangular beard.
      P(ink,-11,9,-8,3,-3,0,5,1,10,7,9,18,4,27,-2,29,-9,21);
      P(D[1],-10,8,-6,2,5,2,9,8,7,20,3,26,-2,28,-8,20);
      O(shadow,0,11,8,10);O(rust,-1,10,7,9);O(skin,-2,7,6,5);
      T(light,-7,7,-4,3,1,3,4,5);B(glint,-5,5,4);B(rust,-4,8,8);B(rust,-2,10,6);
      L(D[0],-9,12,-3,13,2);L(D[0],1,13,6,11,2);
      B(shade,-8,14,6,3);B(shade,1,14,6,3);
      eye(-7,14,4,-1);eye(2,14,4,-1);
      T(light,-7,17,-5,17,-4,19);B(skin,2,17,4);
      B(skin,-2,13,2,6);B(light,-3,16,2,3);B(shade,-4,19,5);
      T(D[3],-8,18,-5,23,-2,26);T(D[2],5,20,3,24,1,26);
      B(ink,-5,21,6,2);B(flax[3],-4,21,4);B(D[3],-3,24,2);
    } else if(id==='lid'){
      // Square jaw, cropped salt-and-pepper hair and a thick cavalry moustache.
      P(ink,-12,6,-7,0,6,0,12,6,11,21,6,25,-6,25,-11,21);
      P(shadow,-10,7,8,5,10,17,7,23,-5,24,-10,19);
      P(skin,-9,7,6,6,8,17,4,22,-4,22,-9,16);
      B(light,-6,7,11,4);B(rust,-5,9,9);B(glint,-3,8,6);
      P(soot[1],-12,16,-11,4,-6,0,7,0,12,5,10,17,7,14,7,6,2,8,-4,5,-9,9,-8,16);
      T(bone[3],-10,9,-10,5,-6,2,3,1);T(bone[2],-6,4,0,5,6,3);
      B(bone[4],-11,11,2,6);B(bone[3],9,9,2,7);
      L(ink,-9,11,-3,13,3);L(ink,3,13,9,11,3);
      eye(-7,14,5);eye(4,14,4);B(light,-7,16,5);B(light,5,16,3);
      B(rust,-2,13,5,5);B(glint,-1,14,2,4);B(shadow,-2,18,6);
      P(soot[0],-10,22,-6,18,0,18,5,18,10,22,5,21,0,20,-7,22);
      T(bone[2],-9,21,-5,19,-2,19);B(bone[2],3,19,4);
      B(shade,-3,21,6);B(light,-2,22,4);B(soot[2],-4,24,9);
    } else if(elder){
      // Wispy grey hair follows the ear. Keep the cheek clear of the old plate.
      P(ink,-11,22,-11,9,-9,4,-5,1,3,0,8,2,11,7,11,17,13,24,8,23,5,27,-1,30,-7,26,-9,22);
      P(bone[2],-10,21,-10,9,-8,4,-4,2,4,1,8,4,10,8,10,18,11,22,6,20,-6,20);
      P(bone[4],-10,15,-9,7,-6,3,1,1,6,3,9,7,9,15,6,11,-7,14);
      T(bone[5],-9,10,-7,5,-4,3,2,2);T(bone[3],7,6,9,10,10,21);
      T(bone[4],-10,14,-10,18,-9,19);T(bone[3],-9,14,-9,17,-8,19);
      P(shadow,-9,10,-6,8,-4,4,3,3,7,6,8,16,5,21,-5,22,-8,17);
      P(skin,-8,10,-5,8,-4,5,3,4,6,6,7,15,4,20,-5,20,-8,16);
      P(light,-7,10,-4,7,-3,5,2,5,5,8,4,12,-3,14,-7,14);
      T(skin,-5,9,-2,8,3,8);B(glint,-3,9,5);B(skin,-3,6,5);
      B(rust,8,13,2,5);B(light,8,13,2,2);
      for(const s of [-1,1]){
        const x=s*5;
        B(rust,x-2,12,5,3);B(light,x-2,15,4,2);
        T(bone[3],s*7,12,s*5,11,s*2,11);
        T(bone[5],s*7,11,s*5,10,s*3,10);
        if(smile>.5)T(shade,x-2,14,x-1,13,x+1,13,x+2,14);
        else {
          B(shade,x-2,13,4);if(!blink)B(ink,x-1,14,2);
          B(skin,x-1,15,3);
        }
        B(rust,x-1,17,2);B(shadow,s*7,15);
      }
      B(rust,-2,13,3,5);B(light,-1,12,2,5);B(glint,-2,16,2);
      B(shadow,-2,18,4);B(skin,1,16,2,2);
      P(bone[2],-8,16,-5,20,4,20,8,16,7,22,4,26,-1,29,-6,25);
      P(bone[4],-7,18,-3,21,4,21,7,19,4,25,-1,28,-5,24);
      T(bone[5],-6,20,-5,23,-2,26);T(bone[3],0,24,2,25,5,22);
      B(bone[3],-2,26,2);B(bone[5],-3,23,2,2);
      T(bone[1],-7,21,-3,18,2,18,6,21);
      T(bone[5],-7,21,-4,19,2,19,5,21);
      B(bone[3],-4,20,8);B(shade,-3,21,6);B(rust,-2,22,3);
      if(smile>.35){B(shade,-4,20,2);B(shade,2,20,2);B(shadow,-2,22,4);}
    }
    if(id==='pope'){
      O(G[1],0,0,13,12);O(G[4],0,0,12,11);O(G[2],0,0,11,10);
      for(let x=-12;x<=12;x+=4) {
        const y=-13+Math.abs(x)*.65;
        L(G[4],x*.6,4,x,y,2);B(G[5],x-1,y,2,2);
      }
      P(ink,-10,10,-10,-6,-6,-1,1,-13,7,-1,11,-6,10,10);
      P(bone[4],-9,8,-9,-4,-5,2,1,-11,6,1,10,-3,9,8);
      P(bone[5],-5,5,1,-9,1,7);B(G[3],-9,6,19,3);B(G[5],-8,6,17);sun(1,3,4);
    }
    if(id==='farmer'){
      O(ink,-1,9,17,4);O(flax[1],-1,8,16,4);
      P(ink,-16,9,-9,4,-6,0,5,0,9,5,15,9);
      P(flax[3],-15,8,-8,4,-5,1,4,1,8,5,14,8);
      B(boots[2],-8,5,16,2);B(flax[4],-6,3,9);
      for(let i=-15;i<=13;i+=3)L(flax[4],i,9,i+1,8);
      B(flax[4],-13,10,1,3);B(flax[3],9,10,1,2);
    }
    if(id==='chain'){
      // A broad folded hood with an asymmetric slit, no visible mouth.
      P(ink,-15,24,-12,7,-4,-3,6,0,13,9,15,25,4,29);
      P(C[1],-14,23,-11,7,-4,-2,5,1,12,9,13,23,5,28);
      P(C[2],-13,21,-10,7,-4,0,5,2,10,8,0,5,-8,13);
      T(C[4],-12,16,-8,6,-4,1,3,3);T(C[3],-7,9,0,5,6,6);
      P(ink,-10,17,-4,9,5,7,9,11,12,20,3,26,-10,22);
      P(shadow,-9,16,-4,11,6,9,8,15,-2,18);
      T(skin,-7,14,-4,15,-2,15);T(skin,1,14,3,13,6,12);
      L(ink,-7,12,-3,14,2);L(ink,1,13,6,10,2);
      if(!blink){B(ice[5],-5,15,2);B(ice[5],3,13,2);}
      B(light,-1,14,1,3);
      P(C[1],-11,16,-2,18,10,14,7,22,2,26,-9,21);
      T(C[3],-10,16,-2,18,9,14);T(C[2],-8,20,0,22,7,18);B(C[4],-2,18,3);
    }
    if(id==='priest'){
      P(ink,-14,24,-11,4,-2,-3,8,1,12,8,13,25,7,19,5,10,1,7,-6,12,-8,22);
      P(C[2],-13,23,-10,5,-2,-2,7,2,11,8,12,23,8,18,6,9,1,5,-7,11,-10,20);
      T(C[4],-11,15,-8,5,-2,0,6,3);T(C[3],-10,15,-7,9,1,4,7,9);
    }
    if(id==='debtor'){
      P(ink,-14,22,-12,6,-6,1,7,1,13,8,11,21,8,16,7,9,-6,9,-9,17);
      P(C[2],-13,21,-11,6,-6,2,6,2,12,8,11,17,8,9,0,7,-7,9);
      T(C[4],-12,13,-9,6,-5,3,4,3);T(C[3],-9,9,-3,6,6,7);
      P(D[1],-8,9,-2,7,5,8,1,11,1,9,-3,11,-2,9,-7,12);
    }
  }
  // Blade and guard share a pivot with the sword hand.
  function blade(x,y,a,len,broken=false) {
    const dx=Math.sin(a),dy=Math.cos(a), X=x+dx*len,Y=y+dy*len;
    const fittings=hero?A:G;
    const q=(d,w)=>[x+dx*d+dy*w,y+dy*d-dx*w];
    if(elder){
      // Worn leather grip, short iron crosspiece and a round, unsharpened end.
      L(ink,...q(-8,0),...q(6,0),4);L(D[3],...q(-7,0),...q(5,0),2);
      for(let d=-6;d<4;d+=3)L(D[1],...q(d,-1),...q(d+1,0));
      L(ink,...q(-8,-1),...q(-8,1),3);L(bone[2],...q(-8,-1),...q(-8,1));
      const tip=q(len-2,0);
      O(ink,...tip,3,3);O(bone[3],...tip,2,2);
      P(ink,...q(5,-3),...q(len-2,-3),...q(len-2,3),...q(5,3));
      P(bone[3],...q(6,-2),...q(len-2,-2),...q(len-2,2),...q(6,2));
      L(bone[2],...q(7,1),...q(len-3,1));
      L(bone[4],...q(7,-1),...q(len-4,-1));B(bone[2],...q(25,-1));
      L(ink,...q(5,-5),...q(5,5),3);L(bone[2],...q(5,-5),...q(5,5));
      L(bone[3],...q(5,-5),...q(5,-2));
      return;
    }
    L(ink,...q(-7,0),...q(6,0),4);L(D[3],...q(-6,0),...q(6,0),2);
    O(fittings[3],...q(-7,0),2,2);B(fittings[5],...q(-7,0));
    if(hero){
      // Bevel and point turn together, even when the blade is nearly horizontal.
      P(ink,...q(5,-3),...q(len-5,-3),...q(len+1,0),...q(len-5,3),...q(5,3));
      P(A[3],...q(5,-2),...q(len-5,-2),...q(len-1,0),...q(len-5,2),...q(5,2));
      P(A[5],...q(6,-2),...q(len-5,-2),...q(len-2,0),...q(6,-.5));
      L(A[1],...q(8,0),...q(len-5,0));L(A[4],...q(7,1),...q(len-6,1));
      L(ink,...q(5,-6),...q(5,6),3);L(A[3],...q(5,-5),...q(5,5),2);
      L(A[4],...q(4,-5),...q(4,1));B(A[5],...q(4,-5));
      return;
    }
    const point=broken?[...q(len-1,-3),...q(len-4,0),...q(len-2,3)]:q(len+1,0);
    P(ink,...q(5,-3),...q(len-4,-3),...point,...q(len-4,3),...q(5,3));
    P(A[3],...q(6,-2),...q(len-4,-2),...(broken?q(len-4,0):[X,Y]),...q(len-4,2),...q(6,2));
    L(A[1],...q(7,0),...q(len-4,0));L(A[5],...q(6,-2),...q(len-4,-2));
    L(A[4],...q(6,1),...q(len-4,1));
    if(broken){L(ink,...q(len-4,-2),...q(len-2,2),2);L(A[4],...q(len-5,-2),...q(len-3,2));}
    L(ink,...q(5,-7),...q(5,7),4);L(fittings[3],...q(5,-6),...q(5,6),2);
    L(fittings[5],...q(4,-6),...q(4,4));O(fittings[1],...q(5,0),2,2);B(fittings[4],...q(5,0));
  }
  function arm(sign,x,y,hand=true) {
    const m=knight?A:C, sx=sign*span, sy=27+sign*tilt*(1-ready);
    const reach=is('lid','pope')?5:is('clerk','farmer','hoe')?1:3;
    const ex=round((x+sx)/2+sign*reach),ey=Math.max(34,(y+sy+3)/2+2);
    const width=is('clerk','hoe')?8:is('pope','lid','debtor')?12:10;
    for(const [a,b,i,j,w,t] of [[sx,sy,ex,ey,width,m],[ex,ey,x,y,width-2,plated?A:C]]){
      L(ink,a,b,i,j,w+2);L(t[1],a,b,i,j,w);
      L(t[2],a-1,b-1,i-1,j-1,w-3);L(t[3],a-2,b-2,i-2,j-2,3);
      L(t[4],a-3,b-2,i-3,j-2);
    }
    if(id==='chain'){
      at(sign*15,0,()=>{
        P(ink,-7,24,0,21,6,24,9,38,-7,34);
        P(C[1],-6,25,0,22,5,25,8,36,-6,33);
        P(C[2],-6,25,0,22,4,25,6,32,-2,29,-6,31);
        T(C[3],-5,26,0,23,4,26);T(C[3],-6,32,1,33,6,35);
      });
    }
    if(id==='pope'||id==='priest'){
      const trim=id==='pope'?wine:flax;
      P(ink,sx-7,sy+3,sx-5,sy-5,sx+3,sy-6,sx+8,sy+3,sx+2,sy+7);
      P(trim[2],sx-6,sy+3,sx-4,sy-4,sx+3,sy-5,sx+7,sy+3,sx+2,sy+6);
      T(trim[4],sx-5,sy,sx-3,sy-3,sx+2,sy-4);
      T(G[3],sx-5,sy+3,sx+2,sy+5,sx+6,sy+3);
      B(G[4],sx-3,sy+3,3);
    }
    if(hero)watchShoulder(sign*span,28+tilt);
    else if(knight&&id!=='chain') shoulder(sign,paired&&sign<0);
    if(hand) fist(x,y,knight?A:plated?D:F);
  }
  function fist(x,y,m){
    at(x,y,()=>{
      O(ink,0,0,4,4);B(m[1],-3,-3,6,6);B(m[3],-3,-2,6,4);B(m[4],-2,-3,4);
      B(m[2],-1,-1,1,3);B(m[2],1,-1,1,3);B(m[4],-3,-2,1,3);B(m[4],2,-2,2,2);
    });
  }
  function elderSleeve(s,x,y,ex,ey) {
    const m=homespun;
    for(const [u,v,U,V,w] of [[s*span,28,ex,ey,9],[ex,ey,x,y,7]]){
      L(ink,u,v,U,V,w+2);L(m[1],u,v,U,V,w);
      L(m[2],u-1,v-1,U-1,V-1,w-2);L(m[3],u-2,v-2,U-2,V-2,w-5);
    }
    const a=Math.atan2(y-ey,x-ex),dx=Math.cos(a),dy=Math.sin(a);
    for(const [d,c,w] of [[0,ink,4],[0,m[3],2],[-1,m[4],1]]){
      L(c,x+d*dx-3*dy,y+d*dy+3*dx,x+d*dx+3*dy,y+d*dy-3*dx,w);
    }
  }
  function elderArms(x,y,a){
    const up=Math.max(offer,ready);
    const freeX=17-4*ready,freeY=48-stride-8*ready;
    elderSleeve(1,freeX,freeY-4,17,37);
    at(freeX,freeY,()=>{
      P(ink,-3,-2,3,-3,4,3,1,6,-3,5,-4,2);
      P(F[2],-2,-2,2,-2,3,3,0,5,-2,4,-3,2);
      B(F[3],-2,-1,3,4);B(F[4],-2,-1,2,2);B(F[1],0,2,1,3);
    });
    const giving=lesson&&progress<offerEnd;
    const slide=lesson?wave((progress-.2)/(offerEnd-.2)):0;
    const px=x-(11-7*slide)*offer,py=y-6*offer;
    const elbowX=-15-2*up-2*cut,elbowY=38+cut+2*offer;
    elderSleeve(-1,px+2+2*up,py-3+4*up+2*offer,elbowX,elbowY);
    elderShawl(up);
    // Match cut on the flat: the offered sword slides out to screen left.
    // His own blade starts on the same line, with the grip now in his hand.
    const targetAngle=giving?1.48+.23*slide:1.71-Math.PI;
    const angle=a+(targetAngle-a)*offer;
    const grip=giving?12*offer+11*slide:0;
    blade(px-grip*sin(angle),py-grip*Math.cos(angle),angle,32);
    if(giving&&offer>.52){
      at(px,py,()=>{
        P(ink,-5,-1,-2,-1,0,0,2,-2,5,1,5,6,1,6,-3,4,-5,2);
        P(F[2],-4,0,1,1,2,-1,4,1,4,5,1,5,-2,3);
        T(F[4],-4,0,-1,1,1,1,2,-1,3,0);T(F[3],-3,1,0,3,3,3);
      });
    }else {
      at(px,py,()=>{
        O(ink,0,0,4,4);B(F[2],-3,-2,6,5);B(F[3],-3,-2,5,3);
        B(F[4],-2,-3,4);B(F[1],-1,0,1,2);B(F[1],1,1,1,2);
        T(F[4],3,0,1,-1,-1,-1);B(F[3],3,1);
      });
    }
  }
  function sheathed(){
    // Near hand crosses to the hilt at the wearer's left hip. The scabbard
    // follows that anchor, rather than the swing of the legs.
    const u=hero?7:9,v=41+round(swing),tip=u+17+round(2*swing);
    L(ink,u,v,tip,69,6);L(boots[1],u,v,tip,69,4);L(boots[3],u+1,v,tip+1,68);
    L(A[3],tip-2,70,tip+2,68,3);
    if(wounded){
      armPlate(span,31,16,40,false);armPlate(16,40,12,49,true);
      watchShoulder(span+1,31);fist(12,49,boots);
      T(ink,9,27,13,30,12,32,17,36);T(ice[5],10,27,14,30,13,32,18,35);
      L(ink,9,34,17,38,2);L(ice[3],9,33,17,37);
    }else{
      arm(1,15,45-stride*.65,false);
      fist(15,45-stride*.65,hero?boots:A);
    }
    L(ink,u-6,v-9,u+3,v+5,5);L(boots[3],u-6,v-9,u+3,v+5,3);
    L(A[4],u-7,v-9,u-4,v-11,2);
    L(ink,u-4,v+9,u+9,v+1,4);L(A[3],u-4,v+9,u+9,v+1,2);
    armPlate(-span,27,-9,41,false);
    if(hero)watchShoulder(-span,28);else shoulder(-1,true);
    if(towpath){
      L(boots[1],-13,28,8,44,4);L(boots[4],-13,27,8,43);
      T(boots[3],-12,30,-16,34,-10,32,-12,36);
    }
    armPlate(-9,41,u-2,v-2,true);fist(u-1,v-1,towpath?F:A);
    if(towpath)at(u-1,v-1,()=>{
      L(bone[2],-3,-2,2,2,3);L(bone[5],-3,-3,2,1,2);
      B(F[4],1,-3,3,2);B(F[5],2,-3);
    });
    if(hero){L(flax[2],14,39,10,46,2);T(flax[4],15,39,12,44,11,51)}
  }
  function watchArms(){
    // The sword follows the fist. Rotate two fixed lengths about the shoulder
    // and elbow so the tip accelerates last, without extending the forearm.
    const sx=-span, sy=28-tilt-brace;
    const upper=-.12-.1*brace+.19*swing;
    const fore=-.53-1.38*raiseSword+.14*swing;
    const ex=sx+10*sin(upper),ey=sy+10*Math.cos(upper);
    const x=ex+10*sin(fore),y=ey+10*Math.cos(fore);
    const angle=-.6-.82*(onGuard?beat(.505,.6,.75,.925):0)-.08*swing;
    armPlate(sx,sy,ex,ey,false);
    watchShoulder(sx,sy);
    armPlate(ex,ey,x,y,true);
    blade(x,y,angle,32);
    at(x,y,()=>{
      O(ink,0,0,4,4);B(A[1],-3,-3,7,7);
      const dx=sin(angle),dy=Math.cos(angle);
      for(let j=-2;j<=2;j+=2){
        L(A[2],j*dx-2*dy,j*dy+2*dx,j*dx+dy,j*dy-dx,2);
        L(A[3],j*dx-2*dy,j*dy+2*dx,j*dx,j*dy);
        B(A[4],j*dx-2*dy,j*dy+2*dx);
      }
      L(A[3],-dx+2*dy,-dy-2*dx,2*dx+2*dy,2*dy-2*dx,2);
    });

    // The free hand catches the strip, pulls it taut and tucks it away.
    const reach=onGuard?beat(.045,.14,.29,.36):0;
    const pull=onGuard?beat(.14,.21,.225,.29):0;
    const handX=round(15-6*reach+6*pull-4*brace-2*swing);
    const handY=round(45-3*reach+5*pull-4*brace-2*swing);
    const elbowX=16+reach-brace,elbowY=36+pull-2*brace;
    armPlate(span-2*brace,28+tilt,elbowX,elbowY,false);
    watchShoulder(span-2*brace,28+tilt-2*brace);
    armPlate(elbowX,elbowY,handX,handY,true);
    const loose=onGuard?1-beat(.22,.29,.94,1):1;
    const pinch=onGuard&&time>=.14&&time<=.29;
    const endX=pinch?handX-2:7,endY=pinch?handY:42;
    L(D[1],10,39,endX,endY,4);
    L(flax[3],10,39,endX,endY,2);
    at(handX,handY,()=>{
      P(ink,-4,-2,1,-4,4,-2,4,3,1,5,-3,4,-4,2);
      B(D[2],-3,-2,6,5);B(D[3],-2,-2,4,4);
      B(D[1],0,1,1,3);B(D[1],2,0,1,3);B(D[4],-1,-2,3);
    });
    const tail=round((7-3*pull)*loose);
    if(tail>0){
      L(flax[2],endX,endY,endX-pull,endY+tail,2);
      L(flax[4],endX-1,endY,endX-1-pull,endY+tail-1);
      B(flax[3],endX-1-pull,endY+tail,2);
    }
    L(D[2],handX-3,handY-1,handX-1,handY+1,2);
    L(D[4],handX-3,handY-2,handX-1,handY);
  }
  function armed() {
    if(acting.hands) {
      for(const [i,[x,y]] of acting.hands.entries()){
        const q=i?1:-1;
        arm(q,x,y,false);if(hero)watchShoulder(q*span,27);
        fist(x,y,hero?boots:A);
      }
      return;
    }
    if(!special&&(hollow||hero))return sheathed();
    if(hero)return watchArms();
    if(vigil){
      // Lifeless arms follow the supported torso. The sword has slipped away.
      arm(-1,-14,47,false);arm(1,14,46,false);
      for(const q of [-1,1]){
        fist(q*14,47,A);
        for(let i=-2;i<=2;i+=2)L(A[2],q*14+i,49,q*14+i+1,53-Math.abs(i),1);
      }
      return;
    }
    if(boy){
      // Both gauntlets share the hilt. Raise the point just clear of the
      // ground on the march, but leave the tip planted on watch.
      const x=walk?stride:0, y=vigil?33:walk?36:40-lift;
      arm(-1,x-2,y,false);arm(1,x+2,y-5,false);
      // Two seals on the register held in the breast strap.
      at(10,38,()=>{
        B(ink,-4,-4,10,14);B(D[2],-3,-3,8,12);B(flax[4],-2,-3,6,11);
        B(ash[2],-2,-3,7,11);B(ash[4],-1,-1,4);B(ash[1],-1,1,3);
        B(ash[1],0,3,4);B(ash[3],0,6,3);
        B(D[3],-4,-3,2,12);B(G[4],-4,-1,2);B(G[4],-4,5,2);
        B(D[1],-4,-4,10,2);
      });
      blade(x,y,walk?swing*.12:0,vigil?30:35);
      fist(x+2,y-5,A);fist(x-2,y,A);
      return;
    }
    if(id==='chain'){
      const x=-17-6*move+9*sweep, y=38+stride-8*move+9*sweep;
      const angle=-1.53-.13*swing-1.05*move+3.96*sweep;
      const u=16+4*move,v=45-stride-6*move;
      arm(1,u,v,false);
      for(let i=-2;i<=7;i++){
        const a=u+i*1.6,b=v+3*i+sin(i*.7)*2;
        const w=i%2?1:3;
        O(ink,a,b,w+1,4);O(A[3],a,b,w,3);O(A[0],a,b,Math.max(0,w-1),2);
        B(A[5],a-w,b-1,1,2);
      }
      fist(u,v,A);arm(-1,x,y,false);
      blade(x,y,angle,33);fist(x,y,A);
      return;
    }
    if(shore){
      const x=-23+stride,y=34+round(breath);
      elderSleeve(-1,x,y,-17,39);elderSleeve(1,17,47-stride,18,38);
      elderShawl(1);
      const hem=66+round(2*swing);
      P(ink,x-3,y-3,x+5,y+4,x+6,hem-2,x-11,hem+1,x-16,hem-4);
      P(ash[1],x-2,y-2,x+4,y+5,x+4,hem-3,x-11,hem,x-14,hem-4);
      P(ash[3],x-3,y+1,x-5,hem-4,x-13,hem-5);
      T(ash[4],x-3,y+4,x-10,hem-8,x-12,hem-5);
      T(ash[2],x,y+5,x+1,hem-6,x-8,hem-3);
      fist(x,y,F);fist(17,49-stride,F);return;
    }
    if(paired){
      // Only their approach differs. Both reach exactly the same guard
      // and cut, separated by the old man's moment of hesitation.
      const restX=elder?-20:-15, restY=elder?41:39;
      const restAngle=elder?-.39+.1*swing:-2.84;
      const x=restX+(-20-restX)*ready-4*cut;
      const y=restY+stride+(34-restY)*ready+6*cut;
      const a=restAngle+(-2.54-restAngle)*ready+2.18*cut;
      if(elder)return elderArms(x,y,a);
      arm(-1,x,y,false);blade(x,y,a,34);fist(x,y,A);
      arm(1,18-5*ready,47-stride-7*ready);
      return;
    }
  }
  function civilian() {
    const m=move;
    if(id==='pope') {
      const X=-21-6*m,Y=36-23*m;
      arm(-1,X,Y,false);
      for(let i=-2;i<=2;i++){
        const u=X+i*4,v=Y-15-Math.abs(i%2)*2;
        L(G[1],X+i,Y+6,u,v,2);L(G[4],X+i,Y+6,u,v);
        for(let j=0;j<4;j++){
          L(G[2],u,v-j*2,u-2,v-j*2-2,2);L(G[4],u,v-j*2,u+1,v-j*2-2,2);
          B(G[5],u,v-j*2-1);
        }
        L(G[4],u,v-6,u+i,v-11);
      }
      B(wine[3],X-4,Y-5,8,3);fist(X,Y,F);
      const open=special?beat(.23,.41,.56,.78):0;
      arm(1,13+11*open,38-stride-10*open,false);
      if(open>.6){B(F[3],21,27,7,5);for(let i=0;i<4;i++) L(F[4],22+i*2,28,22+i*2,22+Math.abs(i-2));B(G[5],24,29,2);}
      else {
        fist(13+11*open,38-stride-10*open,F);
        B(G[4],13+11*open,37-stride-10*open,2,2);
      }
    } else if(is('priest','clerk')){
      const pen=id==='clerk', open=round(m*4), X=(pen?-11:-6)+stride;
      const u=pen?12-6*m:11-7*m,v=(pen?38:40)-stride-(pen?8:5)*m;
      arm(-1,X-4,42+stride,false);
      arm(1,u,v,false);
      at(X,36+stride,()=>{
        if(pen) {
          for(let i=0;i<2;i++){
            const a=-6+i*5;
            L(ink,a,-6,a+2,17,6);L(flax[3],a,-6,a+2,17,4);L(flax[5],a-1,-6,a+1,16);
            B(wine[3],a-2,11,6,3);O(flax[1],a,-6,2,1);
          }
        }else{
          B(ink,-10,-4,19+open,17);B(D[2],-9,-3,17+open,15);B(G[4],-8,-2,15+open,12);
          B(wine[1],-7,-1,13+open,10);sun(-1,4,3);
          if(open){B(flax[4],2-open,-2,open*3,13);for(let j=0;j<4;j++)B(D[3],3-open,1+j*2,2*open);}
        }
        fist(-4,8,F);
      });
      if(pen){
        const turn=special?beat(.6,.71,.8,.95):0;
        L(ink,u-4,v+6,u+7,v-14,2);
        P(bone[4],u+2,v-5,u+4,v-14,u+12,v-22,u+10,v-12);
        L(bone[2],u+3,v-6,u+11,v-20);B(bone[5],u+7,v-16,2);
        if(turn) P(flax[5],-9,37,-6,31-6*turn,7,32,5,40);
      } else L(F[4],u,v,u-6,v-1,2);
      fist(u,v,F);
    } else if(id==='farmer') {
      const shake=special?0:round(sin(time*6*tau));
      const X=7-3*m,Y=40+shake-6*m;
      arm(-1,-X,Y,false);arm(1,X,Y,false);
      O(ink,0,Y+3,9,7);O(D[3],0,Y+3,8,6);B(D[4],-5,Y+1,3,6);
      B(D[1],-6,Y-3,13,2);
      for(let sign of [-1,1]){
        fist(sign*X,Y,F);B(F[4],sign*X-3,Y-3,7,2);
        T(F[1],sign*X-1,Y-2,sign*X,Y,sign*X+2,Y+1);
      }
      for(let i=-3;i<=3;i++)B(i%2?G[5]:G[3],1.5*i,Y-4-(i*i%3),2,1);
    } else if(id==='lid'){
      const salute=special?beat(.2,.36,.5,.66):0,light=special?beat(.03,.12,.17,.26):0;
      if(special){
        const slide=cue(.11,.27)-cue(.87,1);
        at(-28-8*slide,76-body,()=>{
          B(ink,-5,-15,11,15);B(D[3],-4,-14,9,13);B(G[3],-3,-12,7,9);
          O(G[4],0,-7,2,4);L(G[5],0,-4,0,-9,2);B(G[5],1,-9-Math.floor(2*sin(33*time)));
          B(D[1],-4,-4,9);T(D[1],-3,-15,-2,-19,2,-19,3,-15);
          B(G[4],-3,-15,7);B(G[3],-4,-2,9);
        });
      }
      const X=-21+14*salute-3*light,Y=42+stride-4*salute+8*light;
      arm(-1,X,Y,false);blade(X,Y,-2.22-.47*salute+2.05*light+.1*swing,22,true);fist(X,Y,D);
      const shieldX=11+6*salute-4*m,shieldY=36+6*salute-stride;
      arm(1,shieldX,shieldY);
      at(shieldX,shieldY,()=>{
        O(ink,0,0,13,14);O(steel[3],0,0,12,13);O(steel[1],0,0,11,12);
        O(steel[2],0,-1,10,10);O(steel[3],-1,-2,8,8);
        T(A[5],-11,-5,-7,-10,-3,-12,2,-12);T(A[4],-9,-3,-6,-7,-2,-9);
        O(A[1],0,0,4,4);B(ink,-1,-3,3,7);B(D[3],-1,-2,2,4);B(D[4],-1,-2,1,3);
        T(A[1],5,6,8,4,7,7);B(A[5],-5,-6,2);
      });
    } else {
      const hoe=id==='hoe', short=id==='debtor';
      const tap=special&&short?beat(.04,.15,.16,.23):0;
      const fork=id==='fork', release=hoe&&special&&time>.25&&time<.77;
      const prop=hoe&&special?beat(.13,.25,.77,.94):0;
      // Rest the hoe on the ground before letting go. The long fork is
      // braced across the body, both hands tracking points on one shaft.
      const X=short?-22:hoe?-15-7*prop:-10-5*thrust;
      const Y=short?39+stride-9*tap:hoe?39+stride+(3-lift)*prop:37+stride*.5+thrust;
      const angle=short?-.09+.06*swing:hoe?.53-.6*prop+.09*swing:.8+.64*thrust+.06*swing;
      const dx=Math.sin(angle),dy=Math.cos(angle);
      const length=short?16:hoe?24:22,endX=X-length*dx,endY=Y-length*dy;
      const gripX=X+24*dx,gripY=Y+24*dy;
      if(!release)arm(-1,X,Y,false);
      if(fork)arm(1,gripX,gripY,false);
      const handle=fork?35:hoe?32:walk?27:(76-body-Y-9*tap)/dy;
      const baseX=X+handle*dx,baseY=Y+handle*dy;
      L(ink,baseX,baseY,endX,endY,5);
      L(D[3],baseX,baseY,endX,endY,3);
      L(D[4],baseX-1,baseY,endX-1,endY);
      at(endX,endY,()=>{
        if(hoe){
          B(ink,-3,-6,6,10);B(A[2],-2,-5,4,8);
          P(ink,-2,-6,12,-3,11,6,0,0);P(steel[3],-2,-5,11,-2,10,4,0,0);
          L(A[5],10,-2,9,3);B(flax[2],-2,3,5,7);
          for(let j=0;j<3;j++)L(flax[4],-2,3+j*2,2,4+j*2);
        } else {
          for(let i=-1;i<=1;i++){
            const len=short&&i===1?5:14;
            const a=i*5*dy,b=-i*5*dx,u=a-len*dx,v=b-len*dy;
            L(ink,0,0,a,b,4);L(ink,a,b,u,v,3);
            L(A[3],0,-1,a,b,2);L(A[4],a,b,u,v);
            B(A[5],u,v);
          }
          B(D[1],-2,0,5,5);B(G[3],-2,1,5);B(G[3],-2,3,5);
        }
      });
      if(!release)fist(X,Y,D);
      if(fork)fist(gripX,gripY,D);
      else if(release){
        const hang=beat(.25,.41,.61,.77), h=round(13*hang);
        arm(1,12,42-h);arm(-1,X+17*hang,42-h);
        if(hang>.5){
          P(wine[2],-4,40-h,11,39-h,9,56-h,2,51-h,-3,56-h);
          T(G[4],-3,42-h,9,41-h);sun(4,47-h,2);
        }
      } else if(hoe) arm(1,11,42-stride-3*m);
      else {
        arm(1,12-6*m,43-stride-6*m);
        sun(-4,34,3);
      }
    }
  }
  // Shape the sleeves along the bones. The vambrace overlaps a soft, bent
  // elbow and tapers down to a narrow leather cuff at the wrist.
  function armPlate(x,y,X,Y,bracer) {
    const dx=X-x, dy=Y-y, len=Math.hypot(dx,dy);
    const p=(t,w)=>[x+t*dx-w*dy/len,y+t*dy+w*dx/len];
    if(!bracer){
      P(ink,...p(0,-5),...p(.86,-5),...p(1.25,-3),...p(1.25,2),...p(.92,4),...p(0,5));
      P(A[1],...p(0,-4),...p(.91,-4),...p(1.14,-2),...p(1,3),...p(.1,4));
      P(A[2],...p(.1,-2),...p(.66,-2),...p(.83,1),...p(.68,3),...p(.1,4));
      L(A[3],...p(.25,2),...p(.64,2),2);
      T(ink,...p(.58,4),...p(.73,-1),...p(.64,-4));
      T(A[2],...p(.81,-4),...p(.9,-1),...p(.8,2));
      T(A[0],...p(.96,-4),...p(1.07,-1),...p(.94,2));
      return;
    }
    P(ink,...p(-.24,-2),...p(.02,-4.5),...p(.42,-4),...p(1,-3),...p(1,3),...p(.2,4),...p(.04,3));
    P(A[1],...p(-.14,-2),...p(.1,-3.5),...p(.87,-2),...p(.87,2),...p(.23,3));
    P(A[2],...p(.04,-2),...p(.32,-2.5),...p(.76,-1.5),...p(.73,2),...p(.25,3));
    P(A[3],...p(.07,-1),...p(.74,0),...p(.76,2),...p(.22,3));
    T(A[4],...p(.26,2),...p(.56,1),...p(.72,1));
    B(A[5],...p(.29,2));
    T(A[0],...p(.27,3),...p(.17,0),...p(.13,-3));
    L(D[1],...p(.88,-2),...p(.88,2),2);
    L(D[3],...p(.85,0),...p(.85,2));
  }
  function visorGlove(wx,wy,angle,curl) {
    const c=Math.cos(angle), s=sin(angle);
    const q=(a,b)=>[wx-a*c+b*s,wy-a*s-b*c];
    if(acting.probe){
      O(ink,round(wx-2*c),round(wy-2*s),4,4);
      O(F[2],round(wx-2*c),round(wy-2*s),3,3);
      for(const d of [-2,0]){
        L(ink,...q(3,d),...q(9,d+1),3);
        L(F[4],...q(3,d),...q(9,d+1),1);
      }
      return;
    }
    // The curled thumb and the fingertip separate as the grip opens.
    const thumb=4+2*curl;
    P(ink,...q(-1,3),...q(3,4),...q(7,3),...q(9,1),...q(9,-1.5),
      ...q(6,-1.5),...q(thumb,-4),...q(2,-3.5),...q(-1,-2));
    P(D[2],...q(0,2),...q(3,3),...q(7,2),...q(8,0),...q(5,-1),...q(1,-2));
    T(D[3],...q(1,1),...q(5,2),...q(7,1),...q(8,0));
    T(D[1],...q(1,-1),...q(4,-1),...q(6,0));
    T(D[3],...q(2,-2),...q(thumb,-2),...q(thumb+.5,-1));
    T(D[4],...q(3,2),...q(6,2),...q(8,0));B(D[3],...q(7,-1));
    L(A[2],...q(.4,2),...q(2,1));B(A[4],...q(1,2));
  }
  function visorArm(sx,sy,gx,gy,reach) {
    const grip=.61-.43*closing, hand=8, upper=13, fore=12;
    const arc=sin(Math.PI*reach), release=cue(.845,.965);
    // Start above the raised knee. Return lower, by the edge of the register.
    const dx=(28-7*release-sx)*(1-reach)+(gx+hand*Math.cos(grip)-sx)*reach+.65*arc;
    const dy=(31+2*release-sy)*(1-reach)+(gy+hand*sin(grip)-sy)*reach-3*arc;
    const d=Math.max(Math.abs(upper-fore),Math.min(upper+fore,Math.hypot(dx,dy)));
    const dir=Math.atan2(dy,dx), ux=Math.cos(dir), uy=sin(dir);
    const wx=sx+d*ux, wy=sy+d*uy;
    // Lower intersection of the two joint circles keeps the elbow below the hand.
    const along=(upper*upper-fore*fore+d*d)/(2*d);
    const bend=Math.sqrt(Math.max(0,upper*upper-along*along));
    const ex=sx+along*ux+bend*uy, ey=sy+along*uy-bend*ux;
    armPlate(sx,sy,ex,ey,false);
    if(acting.helper)acting.helper.shoulder(B,sx+2*reach,sy-1);
    else watchShoulder(sx+2*reach,sy-1);
    armPlate(ex,ey,wx,wy,true);
    const turn=beat(.565,.673,.859,.96);
    const loose=Math.atan2(ey-wy,ex-wx)-.8+.22*release;
    visorGlove(wx,wy,loose*(1-turn)+grip*turn,beat(.655,.7,.82,.854));
  }
  // Local ground is y=64. Both points of contact stay put through the lean.
  function vigilLegs() {
    // Trailing thigh, grounded knee, greave and folded boot.
    P(ink,40,39,55,39,52,54,63,53,68,48,71,49,71,56,75,61,75,64,41,64,38,59);
    P(D[1],63,54,68,50,70,50,70,57,73,62,64,62);
    P(D[2],64,55,68,51,69,55,67,60,64,60);
    T(D[3],65,54,68,51,69,54);T(A[2],70,58,72,61,69,61);
    P(A[1],47,55,62,54,64,62,47,62);
    P(A[2],49,56,61,55,62,59,50,60);
    T(A[3],51,56,59,55);B(A[4],53,56,4);
    L(D[1],59,54,60,61,2);B(D[3],58,55,2);
    P(A[1],42,40,53,42,51,52,46,58,40,54);
    P(A[2],42,44,49,43,46,54,40,56);
    T(A[3],43,46,41,53);T(ink,40,50,47,51,51,49);
    P(ink,38,56,42,52,48,53,51,57,50,63,41,64,38,61);
    P(A[2],39,57,43,53,47,54,50,57,48,62,42,62,39,60);
    P(A[3],39,57,43,54,45,54,44,60,40,60);
    T(A[4],40,57,43,54,47,55);B(A[5],41,56,2);B(A[1],45,60,4);
    // Raised thigh runs across the hip, with a gap between shin and rear knee.
    P(ink,25,42,30,37,47,37,53,43,49,49,35,48,34,56,36,60,36,64,19,64,19,60,25,56);
    P(A[1],30,39,46,38,51,43,47,47,31,46);
    P(A[2],33,39,45,39,43,44,34,45);
    T(A[3],35,40,42,40,46,42);T(ink,41,38,44,44,48,46);
    P(A[2],31,45,34,48,33,56,26,56,26,46);
    B(A[1],31,48,2,8);B(A[3],27,48,3,7);B(A[4],27,49,1,5);
    P(ink,23,42,29,38,34,39,37,43,34,49,28,50,23,47);
    P(A[2],24,43,29,39,33,40,35,43,33,48,28,48,24,46);
    P(A[3],24,43,29,40,31,41,29,47,24,46);
    T(A[4],25,43,28,41,33,41);B(A[5],26,42,2);B(A[4],29,44,1,3);
    T(A[1],25,46,29,48,33,47);
    B(ink,25,55,10,5);B(D[2],26,56,8,2);B(D[3],26,56,4);
    P(D[1],20,61,26,58,33,58,35,62,20,62);
    P(A[2],20,61,24,58,29,58,31,62,20,62);
    T(A[4],21,60,25,58,28,59);B(A[5],23,59,2);B(D[3],22,62,12);
  }
  function vigilTorso(x,y) {
    const c=watchCloak;
    // The hem sweeps behind the hip but clears the trailing boot.
    P(ink,x-1,y-3,x+13,y-4,x+20,y+2,65,31,72,44,68,43,69,49,59,48,56,52,43,46);
    P(c[1],x+1,y-2,x+12,y-3,x+18,y+2,69,42,65,40,67,47,58,46,55,50,47,43);
    P(c[3],x+7,y,x+14,y,63,33,66,40,57,35,59,42,52,37);
    P(c[2],x+8,y+2,57,39,55,45,49,38);
    T(c[4],x+11,y+1,x+16,y+5,60,32);
    T(c[2],58,41,61,44,64,44);
    P(ink,x-7,y-1,x+8,y-3,52,34,53,43,39,41,x-6,y+10);
    P(A[1],x-6,y+1,x+6,y,50,35,40,38,x-5,y+9);
    P(A[2],x-4,y+1,x+1,y,44,34,40,35,x-3,y+9);
    T(A[3],x-3,y+6,39,33,42,34);
    P(D[1],37,36,51,33,52,38,39,41);T(D[3],39,36,50,34);
    B(copper[3],46,36,3,2);B(copper[4],46,36,2);
  }
  function bracedHand(x,y) {
    // Sleeve on the far side. Fingers rest over the rim of the forward poleyn.
    P(ink,x,y, x+9,y,50,31,49,36,34,41,30,35,40,28);
    P(A[1],x+2,y+2,x+7,y+1,48,32,46,35,36,39,33,35,43,30);
    P(A[2],35,34,43,30,47,32,45,35,36,38);
    T(A[3],36,34,43,31,46,32);T(A[1],41,32,43,35,46,34);
    L(ink,35,33,38,38,2);L(D[3],35,34,37,37);
    P(ink,23,39,28,35,34,34,37,39,32,41,30,40,26,43,23,42);
    P(D[2],24,40,29,36,34,35,35,38,31,40,29,39,26,42,24,41);
    T(D[3],24,40,28,37,32,36);T(D[1],26,41,28,39,30,39);
    T(D[4],25,39,28,37,31,36,33,36);B(D[3],30,39,3);
    T(D[3],27,41,29,40,31,40);B(D[4],27,40);
  }
  // Three-quarter view for the vigil only. The visor slopes over his lowered brow.
  function vigilHead(bow) {
    const dip=round(2*bow), tuck=round(bow);
    P(ink,-12,14+dip,-11,8+dip,-6,3+tuck,-2,2,-dip,-1,3,1,9,3,13,9-tuck,12,17,8,21,
      2,24,-4,26+tuck,-8+tuck,25+tuck,-10+tuck,23+tuck,-10+tuck,21+tuck,-12+tuck,20+tuck,
      -12+tuck,19+tuck,-10,17+tuck);
    P(A[1],-11,12,-7,5,3,2,9,5,12,10,11,17,7,20,-7,15);
    P(A[2],-10,10,-7,5,0,2,6,3,10,7,11,12,6,9,-2,8);
    P(A[3],-9,9,-5,4,0,2,6,4,0,4,-5,8);
    T(A[4],-9,8,-6,5,-1,3,3,3);B(A[5],-5,4,3);
    // Broken stubble under the chin. Keep the mouth separate from the beard.
    at(tuck,tuck,()=>{
      P(F[0],-10,11,5,9,5,19,-3,24,-7,25,-9,22,-9,19);
      P(F[2],-10,13,2,10,2,18,-5,23,-9,21);
      P(F[3],-9,12,0,11,0,18,-4,21,-9,21);
      P(F[4],-9,13,-4,12,-6,18,-9,19);
      P(soot[2],-8,23,-4,23,2,17,3,20,-2,24,-7,25);
      B(soot[3],-3,22,2);B(soot[3],0,19,1,2);B(D[2],-5,23);
      B(F[4],-10,17,2,2);B(F[5],-11,19,2);B(F[1],-10,20,3);
      B(F[3],-8,20,4);B(ink,-8,21,4);B(ink,-4,22);B(F[2],-7,22,2);
      // He briefly closes his eye, then looks down at the register.
      T(D[1],-8,12,-7,12,-5,14,-2,14);
      B(F[2],-7,15,6,3);B(F[3],-3,17,2);
      if(bow<.35){
        B(ink,-8,15,4);B(ink,-4,16,2);B(ink,-8,16,2);B(flax[3],-6,16,2);
      }else{
        T(ink,-8,16,-6,17,-4,17,-3,16);
        if(bow>.91){B(ink,-7,16,3);B(flax[2],-5,17);}
      }
    });
    P(D[1],-1,10,6,10,6,17,3,20,0,18,-1,16,1,14);
    T(D[2],0,13,1,14,0,16,1,17);B(D[2],3,18);
    P(ink,2,10,12,9,11,17,7,21,4,19);
    P(A[2],4,11,11,10,10,16,7,19,5,18);
    T(A[3],10,12,9,16,7,18);B(A[1],5,16,2,2);
    // Same vented steel, ear rivet and low crest as his full-face portrait.
    if(acting.helper)return acting.helper.visor(B,dip,tuck);
    P(ink,-14,12+dip,-9,7+dip,0,4,7,5,13,9,11,12,5,11,-4,11+tuck,-14,15+dip);
    P(A[2],-13,12+dip,-9,8+dip,0,5,6,6,11,9,5,9,-4,10+tuck,-13,14+dip);
    P(A[3],-12,12+dip,-7,8+tuck,0,5,5,6,-4,9+tuck);
    T(A[4],-12,11+dip,-7,8+tuck,-1,6,4,6);B(A[5],-10,9+dip,2);
    for(let i=0;i<4;i++)B(A[0],-10+3*i,11-i+dip*(1-i/3),1,2);
    T(A[3],-13,13+dip,-6,10+tuck,2,10,10,10);
    B(ink,3,10,5,6);B(A[2],4,11,3,4);B(A[4],4,11,3);B(copper[4],5,13);
  }
  function closeVisor(headX,headY) {
    const settle=cue(.36,.46), lean=cue(.49,.675)-.36*cue(.855,.99);
    const reach=beat(.515,.675,.85,.975), bow=cue(.81,.963);
    const sx=38-7*lean, sy=21+2*lean-4*(1-settle)+bow;
    ctx.globalAlpha=cue(.36,.44);
    vigilTorso(sx,sy);
    vigilLegs();
    acting.helper?.harness(B,sx,sy);
    if(acting.second){
      // On the second check the far hand searches the neck, the near one rests.
      const x=headX+1,y=headY+27;
      armPlate(sx+6,sy+4,24,34,false);armPlate(24,34,x+7,y+3,true);
      L(F[2],x+8,y+2,x,y,4);L(F[4],x+7,y,x-1,y-2);L(F[4],x+7,y+2,x-1,y);
    }else if(acting.support){
      // His left hand remains under the jaw while the right follows the hinge.
      const x=headX-2,y=headY+25;
      armPlate(sx+8,sy+5,24,36,false);armPlate(24,36,x+5,y+4,true);
      L(ink,x+7,y+3,x-2,y,6);L(F[2],x+7,y+3,x-2,y,4);
      T(F[4],x-4,y-2,x-1,y,x+4,y+1,x+6,y-1);
    }else bracedHand(sx,sy);
    at(sx+4,sy-28,()=>{ctx.scale(-1,1);scarf(watchCloak);});
    at(sx-1-lean,sy-29+1.5*bow,()=>vigilHead(bow));
    const [gx,gy]=acting.probe?[3,25]:visorPoint(4,4.5,9);
    visorArm(sx,sy,headX+gx,headY+gy,acting.second?0:acting.probe||reach);
  }
  // Layering is deliberate: legs stay planted while the torso breathes.
  at(lunge,body,()=>{
    if(elder&&!special&&!shore){
      L(ink,19,5,17,60,10);L(homespun[1],19,5,17,60,8);
      L(homespun[3],17,5,15,60,4);B(boots[3],14,10,10,3);B(flax[3],14,11,10);
      B(boots[3],13,55,10,3);B(flax[2],13,56,10);
    }
    if(hero)watchCape(round(swing*2+breath));
    else if(knight&&!paired||id==='pope'||id==='lid') cape(id==='pope'?wine:C,round(swing*2+breath));
    if(towpath){
      // The new plate rides behind his right shoulder, opposite the axe wound.
      at(-19+round(swing),-5+round(2*swing),()=>{
        P(ink,-11,34,-10,24,-4,18,5,18,13,26,10,38,-7,39);
        P(ice[1],-10,33,-9,24,-3,19,4,19,11,26,9,36,-6,37);
        P(ice[3],-9,31,-8,24,-3,20,4,20,9,25,7,31);
        T(ice[5],-8,27,-5,22,-1,20,4,21);
        shoulderDent(ice);T(ice[4],-9,33,-3,35,8,33);
        L(boots[1],-9,31,5,36,3);L(boots[4],-8,30,5,35);
      });
    }
    if(vigil){O(ink,0,64,17,2);B(A[1],-15,58,29,6);}
  });
  if(!walk&&id==='fork'){
    // Place the leaking mouth under the boot, independent of the lunge.
    O(ink,24,70,11,8);O(flax[2],24,70,10,7);
    P(flax[3],13,67,20,64,25,64,31,69,26,73,18,73);
    T(flax[4],19,66,24,65,28,67);T(flax[1],24,74,29,73,32,70);
    B(D[1],13,68,7,6);B(flax[3],11,69,7,4);B(flax[4],12,70,7);
    T(D[1],19,68,22,73,19,71,20,74);
  }
  leg(-1);leg(1);
  if(id==='fork'&&special)for(let i=0;i<16;i++){
    B(bone[3],16+i%6,76+((i+time*12)%4));
  }
  at(lunge,body,()=>{
    torso();
    if(knight&&id!=='chain') armed();
    if(id==='chain'){
      P(C[0],-22,39,-17,23,9,18,19,25,23,42,6,36,-6,30);
      P(C[2],-21,37,-16,24,7,19,18,25,21,39,8,35,-6,29);
      T(C[3],-19,33,-14,25,2,23,16,27);
    }
    if(!elder&&id!=='pope'&&id!=='clerk')scarf(hollow?A:C);
    if(hero)watchBadge(-5,32,3);
    if(id==='chain')armed();
    if(id==='clerk'||id==='priest'){ctx.save();ctx.scale(-1,1);civilian();ctx.restore()}
    else if(!knight)civilian();
    const glance=round(hx+(wounded?-2:0)+2*bow-2*brace+(id==='farmer'?move*2:0));
    const nod=round(hy+3*bow+brace+(vigil?4*cue(.16,.38):0)+(id==='priest'?2*move:0));
    at(glance+(acting.turn||0),nod+(acting.dip||0),()=>{
      if(hero){
        // Face the sword side. The eyes turn just before the lead foot moves.
        if(acting.facing!=='left')ctx.scale(-1,1);
        watchHead(blink);
      }
      else if(hollow||boy)helm();
      else face();
    });
    if(vigil&&time>.36)closeVisor(glance,nod);
  });
}
