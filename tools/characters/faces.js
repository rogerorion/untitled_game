// Landmark measurements in native sprite pixels. The cheekbone radius and
// resting brow incline live with stature in roster.cjs. Each head is laid out
// once, independent of stride, so the jaw and pupils never swim between frames.
// temple, jaw, chin, length, turn, eye line, eye spacing (half), lids, nose,
// lips, complexion, facial hair. Negative turn looks to screen left.
const portraits={
  caller:  [ 8, 6,3,21, 2,11,4,'wide','button','open','honey'],
  runner:  [ 9, 8,4,22,-2,12,5,'bright','stub','grin','rose'],
  groom:   [ 9, 8,4,25, 2,13,5,'wide','block','part','honey','trim'],
  bride:   [ 8, 7,3,24,-3,12,4,'soft','straight','smile','rose'],
  cooper:  [10,10,6,24,-1,12,5,'almond','round','grin','sun','walrus'],
  mender:  [10,10,6,24,-1,12,5,'down','round','press','worn','walrus'],
  neighbor:[ 9, 7,3,25, 3,14,4,'soft','hook','part','worn'],
  slicer:  [ 7, 6,3,26, 3,13,4,'up','blade','thin','pale'],
  sower:   [10, 8,4,24,-3,13,5,'down','flat','press','sun','patch'],
  hauler:  [10, 9,4,24,-3,13,5,'deep','block','clamp','sun','short'],
  envoy:   [ 8, 6,3,26, 2,14,4,'down','blade','press','pale'],
  king:    [ 9, 8,4,26,-2,13,5,'heavy','hook','thin','cold','point'],
  baker:   [11,10,5,24, 1,13,5,'soft','round','smile','rose','white'],
  porter:  [ 9, 9,5,25, 3,13,4,'slit','block','clamp','ochre'],
  weigher: [ 8, 6,2,24, 1,12,4,'sharp','hook','press','ochre','trim'],
  debtor:  [ 9, 7,4,26,-1,14,4,'heavy','straight','thin','sun'],
  boatman: [ 8, 7,4,26,-3,13,4,'deep','blade','part','worn','salt'],
  loaf:    [ 9, 9,5,24, 1,13,5,'almond','round','press','rose'],
  share:   [ 7, 7,3,24,-2,13,4,'side','stub','part','ochre'],
  last:    [ 8, 6,3,26, 3,14,4,'heavy','hook','thin','worn','horseshoe'],
  young:   [ 9, 8,4,22,-1,13,4,'bright','straight','grin','honey'],
  mother:  [ 8, 7,3,25, 1,13,4,'soft','straight','smile','honey'],
  glean:   [ 8, 6,3,25, 2,14,4,'slit','blade','press','worn'],
  boat:    [10, 9,5,24, 3,13,5,'side','flat','full','sun','trim'],
  sort:    [ 9, 5,2,25,-2,14,4,'down','hook','thin','pale'],
  tie:     [10,10,6,25, 0,13,5,'heavy','block','press','ochre'],
  market:  [ 9, 8,4,23,-3,12,5,'up','stub','part','rose'],
  listener:[ 8, 7,3,25, 4,13,4,'up','round','open','worn','white'],
  bell:    [ 8, 6,4,25,-5,12,4,'up','blade','thin','sun'],
  grain:   [ 8, 7,3,24, 1,13,5,'slit','block','thin','ochre'],
  lamp:    [ 9, 7,3,22, 2,12,5,'up','button','pout','rose'],
  chant:   [10,10,6,25, 0,13,5,'shut','round','full','honey','fan'],
  front:   [11,10,6,25, 0,14,5,'slit','block','press','ochre','walrus'],
  rear:    [ 9, 6,3,27, 2,14,4,'soft','blade','thin','pale'],
  pray:    [ 8, 6,2,25,-1,14,4,'shut','hook','part','worn'],

  helper:  [ 8, 7,4,25, 4,14,4,'slit','blade','part','ochre'],
  monk:    [10,11,6,24,-1,13,5,'soft','stub','full','rose'],
  novice:  [ 9, 6,2,26, 1,14,4,'wide','straight','pout','pale'],
  pull:    [10, 9,5,25,-2,14,5,'side','round','thin','sun','trim'],
  wave:    [ 8, 6,3,24,-3,12,4,'almond','blade','open','pale'],
  turn:    [11,10,6,24, 6,13,5,'side','block','press','ochre'],
  wash:    [ 9, 9,5,23,-1,13,5,'soft','round','smile','rose'],
  wheel:   [ 9, 6,2,23, 2,14,4,'down','stub','thin','ochre'],
  roll:    [10, 8,5,25,-3,13,4,'heavy','block','part','sun','wild'],
  bowls:   [ 8, 7,4,22, 0,14,5,'down','button','press','pale'],
  shoe:    [ 8, 6,3,26, 3,14,4,'heavy','round','part','worn','short'],
  nurse:   [ 8, 6,3,24,-3,13,5,'down','straight','part','honey'],
  empty:   [ 9, 7,3,23, 1,14,4,'wide','button','open','pale'],
  lookout: [ 9, 5,3,26, 2,13,4,'fever','blade','crack','sick'],
  fork:    [ 8, 6,3,26,-1,12,4,'sharp','hook','crook','ochre'],
  axe:     [10,10,6,23, 1,12,5,'slit','flat','clamp','sun'],
  lid:     [11,10,6,26, 0,13,5,'heavy','block','press','worn','salt'],
  veteran: [ 9, 7,4,26, 2,13,4,'deep','hook','thin','worn','split'],
  recruit: [ 9, 8,4,24,-1,13,4,'almond','straight','press','honey'],
  partner: [10, 8,4,26, 3,14,4,'heavy','hook','thin','worn'],
  borrow:  [ 8, 6,3,26,-3,15,4,'soft','blade','part','sick'],
  farewell:[10,10,5,25, 4,13,5,'wide','straight','open','honey'],
  widower: [ 9, 7,4,26,-1,14,4,'deep','round','part','ochre','patch'],
  older:   [ 8, 6,3,23,-2,13,4,'almond','straight','thin','honey'],
  younger: [ 9, 6,2,21, 1,12,4,'bright','button','pout','rose'],
  manager: [ 8, 6,3,25,-2,13,3,'slit','hook','press','pale'],

  ferry:   [ 8, 6,2,24,-2,13,4,'sharp','blade','thin','sun'],
  portrait:[ 7, 7,4,26, 1,12,4,'up','hook','thin','honey','point'],
  broad:   [10,11,6,24,-2,12,5,'side','round','clamp','rose'],
  river:   [11,10,5,25,-2,13,5,'deep','flat','part','cold','wild'],
  spar:    [ 9, 7,4,24, 2,12,4,'bright','straight','smile','pale'],
  coach:   [11, 9,5,25,-1,14,5,'down','block','thin','ochre'],
  cadet:   [ 9, 6,2,25, 1,15,4,'down','stub','pout','rose'],
  rescue:  [10, 9,5,23,-4,12,5,'slit','flat','open','sun','trim'],
  brother: [ 9, 8,5,25,-1,13,5,'soft','block','smile','honey','short'],
  father:  [ 9, 9,5,25, 3,13,4,'heavy','block','full','worn'],
  smith:   [11,10,5,25, 1,13,5,'deep','round','press','sun','short'],
  fish:    [ 8, 7,3,26,-4,14,4,'soft','hook','part','worn'],
  flute1:  [ 8, 6,3,25, 0,13,4,'almond','blade','thin','ochre'],
  flute2:  [ 9, 9,5,23, 2,13,5,'soft','stub','full','honey'],
  flute3:  [ 9, 7,3,23,-2,13,4,'up','straight','part','ochre'],
  carver:  [ 9, 7,4,25, 4,15,4,'down','straight','thin','ochre'],
  cobbler: [10, 9,5,24,-1,13,5,'wide','stub','press','rose','short'],
  sister:  [10, 8,4,22, 1,13,5,'bright','button','smile','rose'],
  forge:   [ 9, 8,4,26, 2,13,4,'deep','block','thin','worn','fan']
};
const skinTones={
  honey:flesh,
  ochre:ramp('45252a 763628 9f4f35 bf6a43 de905b f8b979'),
  sun:ramp('371f25 61292a 883e2d af5837 d57b49 f4a866'),
  rose:ramp('51232a 8b3931 b35342 da7958 f2a878 ffd09b'),
  pale:ramp('532934 854338 b26248 d7875e f2af80 ffd9a3'),
  worn:ramp('44222b 6f392f 98523e bb7153 d9966a f3be8b'),
  sick:ramp('40232d 733639 9f5345 ba765b dc9e77 f2c896'),
  cold:ramp('421f2b 743039 a0403a c55d49 e88c67 fbc191')
};

function portraitFace(ctx,p,walk,t,sway){
  const {box:B,poly:P,line:L,path:T,oval:O,at}=pixels(ctx);
  const id=p.id==='infant'?'nurse':p.id==='parent'?'groom':p.id, is=(...ids)=>ids.includes(id);
  const helmet=is('porter','front','rear','pull','partner','cadet','back');
  if(id==='back')return helm(true);
  const [temple,jaw,chin,h,turn,y,gap,lid,nose,lips,skin,beard]=portraits[id];
  const w=p.jaw, H=dyes[p.hair], D=dyes[p.trim], F=skinTones[skin];
  const r=Math.round, a=Math.abs(turn), axis=r(a*.65), mid=r(a*.85);
  const older=skin==='worn'||is('widower','cobbler','brother','grain','tie','coach');
  const dark=H===bone||H===ash?ash: H, I=ink;
  const flush='#bb5541',blink=!walk&&t===.75;
  ctx.save();
  if(turn<0){ctx.translate(1,0);ctx.scale(-1,1)}
  // Rear hair and the ear on the viewer's side of a three-quarter view.
  if(is('flute1','older','younger','nurse','wave','borrow','sister','fish','wash','market')){
    O(I,0,13,w+2,11);O(H[1],0,13,w+1,10);
  }
  if(is('loaf','wave','wash','nurse','fish')){
    const x=id==='fish'?-10:-7, b=id==='wave'?-1:id==='fish'?12:3;
    O(I,x,b,6,6);O(H[1],x,b,5,5);O(H[2],x-1,b-1,4,4);
    T(H[4],x-4,b,x-3,b-3,x,b-4,x+2,b-3);L(H[3],x,b+2,x+3,b-2,2);
    if(id==='wave'){L(boots[1],-11,2,-3,-2,2);L(flax[5],-10,1,-4,-2)}
  }
  for(const q of [-1,1]){
    if(q===1&&a>=3)continue;
    const big=is('listener','novice','lamp','cadet'), x=q*(w+(big?1:0))-(a>=4?1:0);
    const e=y+(lid==='down'?0:2);
    O(I,x,e,big?3:2,big?4:3);O(F[2],x,e,big?2:1,big?3:2);
    B(F[4],x-1,e-2,2);B(F[1],x,e-1,1,2);B(F[3],x,e+1);
  }
  // Scanlines through the temple, zygoma, angle of jaw and point of chin.
  // Vary the lit planes with the bones, leaving a single dark contour.
  const levels=[[1,4,0],[4,temple-1,0],[8,temple,0],[y+2,w,0],
    [h-4,jaw,Math.floor(a*.4)],[h-1,chin+2,axis],[h,chin,axis]];
  for(let k=0;k<levels.length-1;k++){
    const [v,b,c]=levels[k],[end,d,u]=levels[k+1];
    for(let row=v;row<end;row++){
      const f=(row-v)/(end-v),center=r(c+(u-c)*f),side=r(b+(d-b)*f);
      const profile=a>=4, inset=profile&&row>=y+3?Math.min(3,Math.max(1,side-4)):0;
      const left=center-side,right=center+side-inset,span=right-left;
      // In profile the mouth and chin recede behind the tip of the nose.
      B(I,left,row,span+1);B(F[1],left+1,row,span-1);
      if(row===h-1)continue;
      const shadow=2+(row>=y+4&&row<h-2?1:0)+Math.floor(a/3);
      const start=left+shadow,stop=right-(a>=2?1:2);
      B(F[2],left+2,row,span-3);
      if(stop>=start)B(F[3],start,row,stop-start+1);
      const hit=Math.min(stop,mid+2+Math.max(0,10-row));
      const edge=start+Math.max(0,row-y-1)+Math.max(0,8-row);
      if(row<y+5&&hit>edge)B(F[4],edge,row,hit-edge);
      if(row===y+2)B(F[4],right-3,row,2);
      if(row===h-3)B(F[4],axis-1,row,3);
      if(row===h-2)B(F[3],axis-2,row,4);
    }
  }
  B(I,axis-chin,h,chin*2+1-(a>=4?2:0));
  if(older||is('fork','ferry','lookout','wave','nurse')){
    T(F[2],2-w,y+2,5-w,y+4,6-w,y+6);
    L(F[4],3-w,y+2,6-w,y+3);
    if(a<3)L(F[2],w-2,y+2,w-4,y+5);
  }
  if(skin==='rose'||is('lookout','river','market','young','bowls','flute3')){
    B(flush,2-w,y+3,4);B(flush,w-4,y+3,3);
  }
  if(is('runner','bride','sister','wheel','share','spar','older','flute3','wash')){
    for(const [x,b] of [[3-w,2],[5-w,3],[4-w,4],[w-3,3],[w-2,2]])B(F[2],x,y+b);
  }
  if(older||is('monk','sort','broad')){
    L(F[2],-4,7,2,7);B(F[5],-3,6,3);
    if(older)B(F[2],-2,9,6);
  }
  if(is('loaf','cobbler','lid','axe','coach','widower')){
    B(F[2],a-1,y-5,1,3);B(F[2],a+1,y-4,1,2);B(F[5],a,y-4,1,2);
  }
  eyes(-1);
  if(a<4)eyes(1);
  else if(id==='turn')B(H[0],a,y-2,5,2);
  const tip=y+({button:2,stub:3,straight:4,flat:3,block:4,round:4,blade:5,hook:5})[nose];
  const nx=a>=4?w-2:a+(a===3?1:0);
  const mouthY=Math.min(h-3,tip+(h-tip>6?3:2));
  if(beard)whiskers();
  mouth();
  bridge();
  hair();
  if(id==='king'){
    // Low, open circlet with alternating sapphires and studs.
    P(I,-11,6,-12,-5,-6,0,0,-9,6,0,12,-5,11,6,0,8);
    P(gold[2],-10,5,-11,-3,-6,2,0,-7,6,2,11,-3,10,5,0,7);
    T(gold[5],-10,-2,-6,2,0,-6,6,2,10,-2);
    T(gold[4],-10,4,0,6,10,4);L(gold[3],0,-5,0,5,3);
    for(const k of [-10,-6,0,6,10]){
      const v=k===0?-6:Math.abs(k)===6?3:-3;
      O(gold[1],k,v,2,2);O(gold[4],k,v,1,1);B(gold[5],k-1,v-1);
    }
    O(gold[1],0,3,3,3);O(blue[1],0,3,2,2);B(blue[4],-1,2,2,2);B(ice[5],-1,2);
    for(const q of [-1,1])lock(q*9,6,q*10,15,2,ash);
  }
  if(id==='bride'){
    braid(-w-1,12,6,-1);
    T(moss[2],-11,4,-6,0,3,-1,10,3);
    for(let i=-10;i<=10;i+=4){
      const v=r(i*i/22)-1;
      O(i%3?bone[4]:plum[3],i,v,2,2);B(gold[3],i,v);B(bone[5],i-1,v-1);
      B(moss[4],i+1,v-3,2);
    }
  }
  if(id==='mender')for(const q of [-1,1]){
    lock(q*8,5,q*10,12,3,bone);B(ash[4],q*8,19,2);B(bone[4],q*9,10);
  }
  if(id==='envoy'){B(gold[1],-8,1,6,5);B(gold[4],-7,2,4,2);B(gold[5],-7,2)}
  if(id==='baker'){B(bone[4],-6,16,2);B(flax[5],-4,17)}
  ctx.restore();
  if(helmet)helm(false);

  function eyes(q){
    const x=q<0?a-gap:Math.min(w-2,a+gap-(a>=2&&gap>4?1:0));
    const far=q>0&&a>=2, half=far?1:2;
    const style=(id==='roll'&&q<0||is('smith','forge')&&q>0)?'slit':lid;
    const b=y-(p.brow===2&&q<0&&!helmet?1:0);
    const deep=style==='deep'||style==='fever'||id==='pray';
    const raised=is('novice','wave','lamp','flute3','empty','market')||p.brow===2&&q<0;
    const strong=is('boat','tie','chant','front','turn','fork','axe','lid','veteran','broad','coach','brother','smith','forge');
    const browColor=id==='chant'||id==='lid'||id==='tie'?soot[1]:
      id==='veteran'?bone[3]:is('manager','novice','spar')?flax[2]:dark[1];
    const browY=b-(raised?4:is('axe','sort','ferry','coach')?1:2);
    const incline=is('fork','ferry')?2:Math.sign(p.brow);
    const tail=x+q*half,root=x-q*half;
    B(deep?F[1]:F[2],x-half,b-1,2*half+1,deep?4:3);
    if(deep){B(F[2],x-half,b+3,half*2);B(F[1],tail,b+1,1,2)}
    if(older){
      L(F[2],x-q,b+3,tail,b+2);B(F[1],tail,b+2);
      if(is('widower','pray','fish','veteran','father'))L(F[2],x-q,b+4,tail,b+3);
    }
    L(browColor,root,browY,x+q,browY-incline,strong?2:1);
    if(!(id==='boat'&&q<0))B(browColor,tail,browY-incline);
    if(id==='broad'&&q<0)L(F[4],x,browY-3,x-1,browY,1);
    if(id==='turn')B(browColor,x+1,browY-1,5,2);
    if(id==='veteran')L(bone[4],root,browY-1,tail,browY-1-incline);
    if(blink||style==='shut'){
      L(F[0],root,b+1,x,b+2);L(F[0],x,b+2,tail,b+1);return;
    }
    const sclera=is('lookout','river')?'#eda189':bone[4];
    const gaze=style==='side'?1:style==='sharp'?-1:0;
    const pupil=x+(far?1:gaze);
    if(style==='slit'){
      L(I,root,b+1,tail,b);B(F[5],x-1,b+1,2);B(I,x,b+1,far?1:2);
      if(id==='front'||id==='axe')B(F[5],x-1,b+1);
      return;
    }
    if(style==='down'){
      L(F[0],tail,b,x,b+1);L(I,x,b+1,root,b+1);
      B(I,far?x:x-1,b+2,2);B(F[5],far?x-1:x+1,b+2);return;
    }
    if(style==='heavy'||style==='soft'){
      L(style==='heavy'?F[0]:F[1],root,b,tail,b);
      B(sclera,x-half,b+1,2*half+1);
      B(I,far?x:x-1,b+1,2,style==='soft'?2:1);
      if(!far)B(F[1],tail,b+1);B(F[1],x-1,b+3,2);
      if(style==='soft')B(F[5],far?x:x-1,b);
      if(id==='partner')B(F[2],x-1,b-1,3);
      return;
    }
    const round=['wide','up','bright','fever'].includes(style), sharp=style==='sharp';
    B(sclera,x-half,b+1,half*2+1,round?2:1);
    if(round)B(sclera,x-1,b,3);
    if(sharp){L(I,tail,b-1,root,b+1);B(I,tail,b)}
    else if(round)T(F[0],tail,b+1,x+q,b-1,x-q,b-1,root,b);
    else {B(I,x-half,b,2*half+1);B(F[0],tail,b+1)}
    const up=style==='up'||sharp;
    B(I,pupil-1,b+(up?-1:0),2,up?3:round?3:2);
    if(style==='bright'||style==='wide')B(dark[2],pupil-1,b+2,2);
    if(style!=='deep')B(bone[5],pupil-1,b,1);
    if(style==='fever'){B(wine[3],x-half,b+2,2);B(F[5],x+1,b+3,2)}
  }

  function bridge(){
    const x=nx,b=tip;
    const broad=['round','flat','block'].includes(nose);
    if(a>=4){
      L(I,w-1,y,x+2,b-1,2);B(I,x-1,b+1,3);
      L(F[3],w-2,y,x+1,b-1,2);
    }
    if(nose!=='button'){
      L(F[2],a+1,y-1,x+1,b-1,2);
      L(F[4],a,y,x,b-1,2);
      if(!['stub','flat'].includes(nose))L(F[5],a-1,y,x-1,b-2);
    }
    if(broad){
      B(F[2],x-3,b-1,6,2);B(F[1],x-2,b,5);
      B(nose==='round'?flush:F[3],x-2,b-2,5,2);
      B(F[4],x-1,b-2,3,2);B(F[5],x-1,b-2,2);
      if(nose==='flat'){B(F[0],x-3,b,2);B(F[0],x+1,b,2);B(F[4],x-1,b,2)}
      if(nose==='round'){B(F[3],x-1,b,2);B(F[2],x-1,b+1,2)}
    }else{
      B(F[1],x-1,b,nose==='button'?2:3);B(F[5],x-1,b-1,2);
      if(nose==='hook'){B(F[3],x,b-1,2,2);B(F[1],x,b+1,2);B(F[2],x+2,b-1,1,2)}
      if(nose==='blade')B(F[2],x-2,b-1,1,2);
    }
  }

  function mouth(){
    const x=a>=4?Math.min(w-4,axis+2):mid,b=mouthY,left=x-(a>=4?2:3),right=x+(a>=3?1:2);
    if(is('mother','brother','wash','monk','grain','listener','fork','pray','father','broad')){
      L(F[2],x-4,tip,x-5,b+1);B(F[4],x-4,b,1,2);
      if(a<2)L(F[2],x+3,tip,x+4,b);
    }
    const color=beard?I:F[0];
    if(lips==='smile'||lips==='grin'||lips==='crook'){
      B(color,x-2,b,5);B(color,left,b-1,2);B(F[5],x-1,b+1,3);
      if(lips==='crook'){B(F[1],x-5,b-2,1,2);B(F[1],x-4,b-1);B(F[2],x-4,b+1)}
      else B(color,x+3,b-1);
      if(lips==='grin'){B(bone[5],x-1,b-1,4);B(F[0],x-3,b-2)}
    }else if(lips==='pout'||lips==='open'||lips==='part'||lips==='crack'){
      const width=lips==='open'?4:lips==='pout'?2:3;
      B(color,x-1,b,width,lips==='part'?1:2);
      if(lips==='crack'){B(F[0],x-3,b,4);B(F[1],x+1,b-1);B(F[5],x-1,b+2)}
      else if(lips!=='pout')B(flush,x,b+1,2);
    }else{
      L(color,left,b,right,b);
      if(lips==='clamp'){B(F[1],left-1,b+1,2);B(F[1],right,b+1);B(F[2],left-2,b+2,1,2)}
      if(lips==='full'){B(flush,x-2,b+1,4);B(F[5],x-1,b+1,2)}
      if(lips==='press'){B(F[2],x-1,b+1,3);B(F[3],x-1,b+1)}
    }
  }

  function whiskers(){
    const M=H,b=tip+1;
    const long=['wild','point','fan'].includes(beard);
    if(long||beard==='short'){
      const end=h+({wild:6,point:9,fan:6,short:2})[beard];
      const width=beard==='point'?2:beard==='fan'?6:4;
      for(const [tone,pad] of [[I,1],[M[1],0],[M[2],-1]]){
        const j=w+pad;
        P(tone,-j,y+2,-j+3,y+5,mid-3,b+2,mid+3,b+2,j-2,y+4,j,y+2,
          j,h-3,axis+width+pad,end-1+pad,axis,end+pad,axis-width-pad,end-1+pad,-j,h-3);
      }
      for(let i=-width;i<=width;i+=2){
        const x=axis+i,d=end-r(Math.abs(i)*.5);
        L(M[1],x,h,x,d);L(M[3],x-1,h+1,x,d-1);
      }
      for(const q of [-1,1]){
        L(M[3],q*(w-2),y+5,axis+q*4,h,2);
        B(M[4],q*(w-2),y+5,1,2);
        if(beard==='wild')for(let i=0;i<3;i++){
          const x=q*(w-i*2);O(M[1],x,h-4+i*3,3,3);O(M[2],x-1,h-5+i*3,2,2);
        }
      }
      B(M[4],axis-2,h,2,long?4:1);
    }
    if(['white','patch','salt'].includes(beard)){
      for(let i=-jaw+1;i<jaw;i++){
        const d=h-2-r(Math.abs(i)*.32);
        if(beard==='patch'&&i%3===1)continue;
        B(i%2?M[2]:M[3],i+axis,d,1,beard==='white'?1:2);
        if(!(i%3))B(M[1],i+axis,d-2);
      }
      if(beard==='white'||beard==='salt')return;
    }
    for(const q of [-1,1]){
      const end=mid+q*(q>0&&a>=3?3:beard==='trim'?4:6);
      const drop=beard==='horseshoe'?4:beard==='walrus'?3:beard==='trim'?1:2;
      const thick=beard==='walrus'?4:beard==='trim'||beard==='patch'?2:3;
      L(M[0],mid,b,end,b+drop,thick);
      L(M[2],mid+q,b,end,b+drop-1,thick-1);
      L(M[3],mid+q,b-1,end-q,b+drop-2);
      if(beard==='horseshoe'||beard==='split'){B(M[2],end-1,b+drop-1,3,3);B(M[4],end-1,b+drop-1,1,2)}
    }
  }

  function lock(x,b,u,v,n=3,M=H){
    L(M[0],x,b,u,v,n);L(M[2],x,b,u,v-1,n-1);
    L(M[3],x-1,b,u-1,v-2);B(M[4],x-1,b);
  }
  function curl(x,b,n,M=H){
    O(M[0],x,b,n,n);O(M[2],x-1,b-1,n-1,n-1);
    T(M[3],x-n,b-1,x-2,b-n,x+1,b-n,x+2,b-1);
    B(M[4],x-2,b-n,2);B(M[1],x,b,2);
  }
  function braid(x,start,n,dir=1){
    for(let i=0;i<n;i++){
      const v=start+i*3,u=x+dir*(i%2)+r(sway*i/n);
      O(H[0],u,v,3,3);O(H[2],u,v,2,2);
      L(H[4],u-1,v-1,u+1,v);B(H[1],u+1,v+1);
    }
    B(boots[1],x-2+sway,start+n*3-1,5,2);
    B(flax[3],x-2+sway,start+n*3-1,3);
  }
  function hair(){
    const style=p.style;
    if(helmet){
      for(const q of [-1,1])lock(q*(w-1),8,q*w,id==='rear'?18:12,3);
      if(id==='cadet')for(let i=-6;i<=6;i+=3)lock(i,8,i+1,10+(i%2?1:0),3);
      if(id==='rear'){
        lock(-7,8,-7,17,3);B(H[4],-7,12,1,4);B(H[4],7,10,1,3);
        B(F[2],-3,11,3);B(F[4],-1,12,2);
      }
      return;
    }
    if(style==='bald'||id==='chant'){
      O(I,0,5,temple,6);O(F[2],0,5,temple-1,5);
      O(F[3],0,5,temple-2,5);O(F[4],1,4,temple-4,4);
      B(F[5],-3,2,4);B(F[2],a-5,7,8);B(F[4],a-4,8,5);
      if(id==='monk'){
        for(const q of [-1,1]){O(H[0],q*9,7,3,5);O(H[2],q*9,7,2,4);B(H[3],q*9-1,4,2)}
        L(H[1],-9,4,-6,1,3);L(H[1],6,1,9,4,3);
      }else{
        for(const q of [-1,1])lock(q*(temple-1),id==='sort'?8:6,q*w,q>0&&a>=2?10:13,3);
        if(id==='broad'){lock(-5,2,5,1,4);lock(-3,2,2,4,3)}
        if(id==='father'){T(H[3],-8,6,-6,2,-3,1,1,1);B(H[3],-2,3,4)}
        if(id==='listener'){lock(-6,5,-9,8,3);B(bone[4],-8,5,2)}
      }
      return;
    }
    // Keep the silhouettes of the older men distinct even when their hair
    // and the highlights in their beards are all rendered in the same grey.
    if(id==='veteran'){
      O(I,0,4,10,6);O(ash[1],0,4,9,5);
      O(F[2],1,6,7,5);O(F[3],1,7,6,5);O(F[4],1,5,5,3);
      L(F[2],-3,6,5,6);B(F[5],-2,4,5);B(F[2],0,8,4);
      lock(-6,0,5,1,3,ash);lock(-6,1,-9,7,4);
      lock(-8,6,-9,16,4);lock(7,2,9,10,3);
      T(H[4],-9,7,-6,2,-3,1,4,1);B(H[5],-9,9,1,4);
      L(H[3],-5,10,-1,11,2);B(H[4],-6,9,4);B(H[3],5,10,3,2);
      return;
    }
    if(id==='brother'){
      O(I,0,3,11,5);O(H[1],0,3,10,4);O(H[2],0,2,9,3);
      for(const [x,v,n] of [[-9,6,3],[-7,2,4],[-2,1,4],[3,1,4],[8,3,4],[10,7,3],[-10,11,2]])curl(x,v,n);
      curl(-8,4,3,bone);curl(-2,4,3);curl(8,6,2,bone);
      B(H[3],-10,12,2,4);B(H[3],9,10,1,4);
      L(F[1],-5,17,-6,20);B(F[5],-5,19);B(F[2],6,18,1,2);
      return;
    }
    if(id==='forge'){
      O(I,0,4,10,6);O(ash[1],0,4,9,5);
      lock(6,2,-7,7,6);lock(3,0,-4,2,4);
      lock(7,1,9,6,4);lock(-8,4,-11,12,5);
      lock(-9,8,-10,20,4);lock(9,6,10,15,3);
      T(H[4],-9,5,-5,1,1,0,5,0);B(H[3],-11,14,1,5);
      L(H[2],-7,10,-3,11,2);B(H[3],-6,9,3);
      B(H[4],-3,25,1,4);B(H[1],1,27,1,4);
      return;
    }
    if(id==='smith'){
      O(I,0,3,12,5);O(H[1],0,3,11,4);O(H[2],-1,2,9,3);
      B(H[1],-10,4,21,2);
      for(let i=-9;i<=9;i+=3)lock(i,2,i+1,5+Math.abs(i%2),3);
      lock(-10,4,-11,16,3);lock(10,4,10,14,3);
      B(H[3],-8,1,4);B(H[3],-2,2,3);B(H[2],-8,6,1,2);
      return;
    }
    if(id==='river'){
      O(I,0,4,12,7);O(H[1],0,4,11,6);O(H[2],-2,3,8,5);
      for(const [x,v,n] of [[-10,12,4],[-10,6,4],[-6,2,5],[0,2,4],[5,1,4],[9,5,4],[10,10,3]])curl(x,v,n);
      lock(-7,4,-4,9,4);lock(3,4,1,8,3);
      B(H[3],-8,22,2);B(H[3],-6,25,2);B(H[3],2,27,1,2);
      return;
    }
    const buzz=is('axe','coach','turn','fork'),high=is('spar','wash','roll','flute2');
    const rad=temple+(high?2:buzz?0:1),cy=high?2:3;
    const ry=buzz?4:high?6:5;
    O(I,0,cy,rad+1,ry+1);O(H[1],0,cy,rad,ry);O(H[2],-1,cy-1,rad-2,ry-1);
    T(H[3],-rad+1,cy,-5,cy-ry+1,0,cy-ry+1,3,cy-ry+2);
    B(H[4],-5,cy-ry+1,3);
    if(buzz){
      for(const q of [-1,1]){
        B(H[1],q*(temple-1)-1,5,3,id==='axe'?3:6);
        B(H[2],q*(temple-1),6,1,4);
      }
      if(id==='fork'){
        for(const [x,v] of [[-7,1],[-5,-2],[-3,0],[-1,-3],[2,-2],[5,-1],[7,1]]){
          L(H[0],x,5,x+1,v,3);L(H[3],x-1,3,x,v);B(H[4],x,v);
        }
      }else if(id==='coach'){
        B(H[1],-9,2,19,5);B(H[2],-9,1,17,4);
        for(let i=-9;i<9;i+=3)B(H[3],i,2+i%2,2,2);
        B(H[4],-8,1,5);
      }else if(id==='axe'){
        B(H[1],-8,3,16,3);B(H[2],-6,1,10,3);B(H[3],-4,1,5);
        for(const q of [-1,1])for(let i=0;i<4;i++)B(F[1],q*(8+i%2),7+i);
      }else {B(H[1],-w,4,6,9);B(H[2],-w,7,4,5);B(H[0],-7,5,12,2)}
      return;
    }
    for(const q of [-1,1]){
      if(q>0&&a>=2){lock(temple-1,4,w,10,3);continue}
      const n=q<0&&a>2?5:3;
      lock(q*(temple-1),4,q*(w-1),is('farewell','helper','flute1','lid')?17:12,n);
    }
    if(style==='curls'||is('bell','market','roll','wash')){
      const pattern={
        share:[[-8,6,3],[-6,3,4],[-1,1,4],[5,3,4],[7,7,3],[2,6,3],[-7,10,2]],
        flute2:[[-9,9,3],[-9,3,4],[-3,0,4],[3,1,5],[9,5,4],[-3,6,4],[5,6,3]],
        sister:[[-10,8,3],[-7,3,4],[-1,1,4],[5,3,4],[9,6,4],[10,18,3],[-10,18,3]],
        roll:[[-10,9,4],[-8,2,5],[-2,0,4],[6,3,5],[9,9,3],[-5,6,4],[1,6,3]],
        wash:[[-9,4,4],[-5,0,4],[2,0,4],[8,3,4],[9,9,3]]
      }[id]||[[-9,10,3],[-7,6,4],[1,5,4],[9,7,3],[-9,16,3]];
      for(const c of pattern)curl(...c);
      if(id==='sister'){
        lock(1,3,-3,8,4);lock(2,2,5,7,3);
        for(const q of [-1,1]){lock(q*9,8,q*10,16,3);curl(q*10,15,2)}
      }
      if(id==='wash'){lock(4,1,-3,6,5,bone);lock(-3,6,-6,9,3,bone)}
    }else if(style==='bowl'){
      const bottom=id==='empty'?10:id==='lamp'?8:6;
      B(H[1],-w,4,2*w+1,bottom-3);
      for(let i=-w;i<=w;i+=3){
        const end=bottom+(id==='younger'?Math.abs(i%3):0);
        B(H[2],i,4,2,end-4);B(H[3],i,4,1,2);
        B(H[0],i,end,2);
      }
      if(id==='younger')for(const q of [-1,1])lock(q*w,6,q*(w+1),19,4);
      if(id==='empty'){
        B(H[0],-7,10,16);
        for(const q of [-1,1]){
          B(H[1],q*8-1,6,3,10);B(H[2],q*8,8,1,5);B(H[0],q*8-1,16,3);
        }
        B(H[3],-6,3,6);B(H[3],1,4,3);
      }
      if(id==='lamp'){
        B(H[3],-6,2,3);B(H[2],-6,6,2,2);
        B(H[3],-1,3,5);B(H[2],3,6,1,2);
      }
    }else if(style==='wet'){
      const strands={
        debtor:[[-8,4,-10,13,3],[-5,0,2,8,4],[-1,1,6,10,3],[4,1,9,6,4],[7,5,8,11,2]],
        lookout:[[-6,1,-8,15,3],[-4,0,-4,9,3],[-2,2,1,8,2],[2,1,5,9,3],[6,2,8,10,2]],
        ferry:[[5,0,-5,4,5],[4,2,-9,10,4],[6,3,-3,9,3],[-3,1,-11,5,3],[5,3,8,10,3]],
        borrow:[[-6,2,-7,14,4],[-4,2,0,14,3],[0,1,3,11,4],[4,2,6,11,3],[6,4,9,12,3]],
        flute3:[[-5,1,-7,9,3],[-3,0,1,10,4],[2,1,4,7,4],[5,1,8,10,3]]
      };
      for(const c of strands[id])lock(...c);
      if(id==='lookout'){
        B(F[5],-6,10,1,3);B(F[5],-6,16);B(F[1],-5,17);B(flush,3,16,2);
        B(F[2],-2,18,2);B(F[1],-3,19,1,2);B(F[2],5,19);
      }
      if(id==='ferry'){T(ice[3],-8,5,-4,2,2,0);B(ice[4],-5,3,2)}
    }else{
      const strands={
        young:[[-7,4,-10,6,3],[-3,0,-6,7,4],[-1,2,0,9,3],[2,1,6,6,4],[1,2,5,-1,3]],
        recruit:[[-5,1,-8,7,3],[3,0,-3,6,5],[5,2,1,7,3],[6,2,8,9,3]],
        wheel:[[-1,2,4,-4,3],[3,-3,7,-2,2],[2,4,-5,10,4],[-2,3,-8,8,3],[5,2,7,8,3]],
        novice:[[-5,0,-7,8,4],[-2,1,-1,8,4],[2,1,5,8,4],[6,3,8,10,3]],
        spar:[[-4,0,-10,2,4],[1,-1,-5,5,5],[5,0,-1,7,4],[6,1,9,7,3]],
        nurse:[[-3,1,5,6,4],[-3,1,-7,7,3],[-4,6,-3,11,2],[3,5,5,10,2],[-8,8,-10,16,2]],
        flute1:[[0,0,-6,7,4],[2,1,6,7,4],[-7,5,-9,22,4],[7,4,9,22,4]],
        older:[[-3,1,5,6,4],[-4,2,-7,8,4],[4,5,7,9,3]],
        lid:[[-4,1,2,5,5],[1,0,6,4,4],[-8,3,-4,1,4]],
        widower:[[-5,1,-8,8,3],[0,2,-2,10,3],[3,1,6,6,4],[6,3,7,11,3]],
        cobbler:[[3,0,-6,6,5],[7,1,0,4,4],[-8,3,-10,9,3]]
      };
      for(const c of strands[id]||[[1,0,-6,5,4],[2,1,7,5,4]])lock(...c);
      if(is('lid','helper','tie')){
        for(const q of [-1,1])lock(q*(w-2),4,q*(w-1),q>0&&a>=2?10:14,4,bone);
        if(id==='lid'){lock(-8,4,-2,0,4,bone);lock(-4,1,1,5,3,bone)}
        if(id==='helper'){lock(-7,1,5,3,5,ash);lock(-8,3,-7,9,4,ash)}
      }
      if(id==='farewell'){B(H[0],-w,8,4,10);B(H[2],-w,10,2,6)}
      if(id==='glean'||id==='older')braid(-w-1,14,5,-1);
      if(id==='bowls')for(const q of [-1,1])braid(q*(w+1),14,3,q);
      if(id==='wave')for(let i=0;i<5;i++)curl(-8+3*i,5-r(3*Math.sin(i*.8)),2,H);
    }
    if(style==='band'){
      L(D[0],-w,8,w,6,5);L(D[3],-w,8,w,6,3);T(D[4],-w,7,-3,6,3,6);
      L(D[1],-w,7,-w-4,17,5);L(D[2],-w,7,-w-4,17,3);B(D[4],-w-1,9,2);
    }
    if(style==='cap'||id==='shoe'){
      const M=id==='shoe'?umber:D,flat=id==='last';
      O(I,-2,3,w+4,flat?5:7);O(M[2],-2,3,w+3,flat?4:6);
      O(M[3],-4,2,w,flat?2:4);B(M[4],-8,0,5);
      const v=id==='manager'?5:id==='shoe'?9:8;
      L(I,-w-4,8,w+4,v,4);L(M[2],-w-4,7,w+4,v-1,3);L(M[4],-w-3,6,w+2,v-2);
      if(id==='manager')B(boots[2],-6,4,2,5);
    }
    if(['wrap','kerchief','bonnet'].includes(style)){
      const M=is('grain','pray')?umber:D,lower=id==='pray', narrow=id==='market';
      const n=temple+(narrow?1:4);
      O(I,-1,2,n,7);O(M[2],-1,2,n-1,6);O(M[3],-3,1,n-4,4);
      T(M[4],-n+1,3,-6,-2,0,-3,4,-2);
      const edge=lower?4:narrow?3:5;
      for(const q of [-1,1]){
        L(M[1],0,edge,q*(n-2),edge+q+2,4);
        L(M[3],0,edge-1,q*(n-2),edge+q+1,3);
        if(!narrow){
          const end=lower?26:id==='loaf'?14:19;
          L(M[1],q*(n-3),6,q*(w+2),end,5);L(M[3],q*(n-3),6,q*(w+2),end,3);
          L(M[4],q*(n-3),7,q*(w+2),end-3);
        }
      }
      if(is('mother','grain')){
        L(M[1],w+2,14,w+6+sway,26,6);L(M[3],w+2,14,w+6+sway,25,4);
        L(M[4],w+2,14,w+5+sway,24);
      }
      if(id==='grain')lock(-7,7,-6,13,2);
      if(id==='loaf')B(bone[4],-9,4,8);
      if(narrow){B(H[1],-7,8,3);B(H[2],-9,8,2);curl(-9,13,3);curl(10,11,2)}
    }
  }

  function helm(back){
    const A=ice;
    for(let i=-5;i<=6;i++){
      const k=Math.round(13*Math.sqrt(1-((i-4)/9.25)**2));
      B(ink,-k,i,2*k+1);
      if(i>-5)B(A[2],1-k,i,2*k-1);
      if(i>-4)B(A[3],2-k,i,2*k-6);
    }
    O(A[4],-5,2,5,3);B(A[5],-8,1,5);
    B(A[1],-13,6,27,4);B(A[3],-13,7,26,2);B(A[5],-11,7,10);
    const ridge=back?0:Math.sign(turn)*axis;
    B(A[1],ridge-1,-4,4,14);B(A[4],ridge-1,-3,2,12);
    for(const q of [-1,1]){
      const end=q*(id==='front'||id==='pull'||id==='partner'?11:10);
      L(A[0],q*11,10,end,21,5);L(A[2],q*11,10,end,20,3);
      B(A[3],q*11-1,13,1,5);B(gold[3],q*11-1,10,2,2);
    }
    if(back){
      B(A[1],-11,8,23,14);B(A[2],-9,10,16,10);B(A[3],-7,10,5,8);
      B(A[0],-11,20,23,4);B(A[4],-10,20,19);B(ink,-7,24,14,2);
    }
  }
}
