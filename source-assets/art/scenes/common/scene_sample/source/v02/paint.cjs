'use strict';
const {cut,png,reload,blend,paper,original,W,H}=require('../paper.cjs');
const {castMask,key,hero,stores,goodsCast}=require('./light.cjs');
const {floor,stoneLight}=require('./stones.cjs');
const studyBox=[732,304,240,142],near=[806,406];
const save=(file,img)=>{png('v02/'+file,img);return reload('v02/'+file);};
function rightLight({P,B}){
  P(key[0],711,300,1060,300,1060,462,711,462);
  P(key[1],711,326,824,345,884,369,917,376,946,375,991,392,1024,421,1030,462,711,462);
  P(key[2],711,330,755,348,816,365,840,374,874,381,917,399,953,400,985,414,1008,420,1030,462,711,462);
  P(key[3],711,342,750,363,794,379,846,391,877,413,912,418,954,444,981,462,711,462);
  P(key[4],711,367,746,389,737,391,785,407,764,409,813,424,787,423,856,459,711,462);
  B(key[2],896,374,14,3);B(key[1],918,369,24,2);
}
function study(){
  const light=paper(),base=paper(),shade=paper(),stuff=paper();
  floor(base,studyBox);rightLight(light);stoneLight(base.s,light.s,studyBox);
  stores(stuff,true);goodsCast(shade,true);
  const env=blend(blend(base.s,castMask(shade.s)),stuff.s);
  const view=hero(env,near);
  save('checks/idle',original().cell);
  save('checks/trial_env',cut(env,studyBox));
  save('checks/trial',cut(view,studyBox));
  save('checks/trial_4x',cut(view,studyBox,4));
}
const {sunlight,wallCast}=require('./afternoon.cjs');
const {house,boundaries,flight,shingles,timber}=require('./stonework.cjs');
const {valley}=require('./distance.cjs');
const {litter,trunk,crown}=require('./oak.cjs');
const {cart,cartShade}=require('./cart.cjs');
const {carving,glow,eaveShade}=require('./trim.cjs');
const {cover,garden,foreground}=require('./wild.cjs');
const {fallen}=require('../sun.cjs');
const {washes,leaves,breeze}=require('./rain.cjs');
const {gate,gateGlow,shadeBanks,lastLight}=require('./finish.cjs');
const {lamp,wick}=require('../granary.cjs');
function scene(){
  let bg,flat,counter=0;
  function add(name,f,kind='solid'){
    const p=paper();f(p);
    if(kind==='cast')castMask(p.s);
    const bitmap=save('layers/'+String(++counter).padStart(2,'0')+'_'+name,p.s);
    if(counter===1){bg=bitmap;flat=cut(bg,[0,0,W,H]);}
    else{blend(bg,bitmap);if(kind==='solid')blend(flat,bitmap);}
  }
  add('flags',p=>{const m=paper();floor(p);sunlight(m);stoneLight(p.s,m.s);});
  add('bank',cover);
  add('bank_shadows',shadeBanks,'cast');
  add('wet',washes,'light');
  add('valley',valley);
  add('wall',boundaries);
  add('yard_shadow',wallCast,'cast');
  add('house',house);
  add('roof',shingles);
  add('stairs',flight);
  add('eaves',eaveShade,'cast');
  add('gable',timber);
  add('carving',carving);
  add('leaves',fallen);
  add('lamp',p=>lamp(p,742,213));
  add('flame',p=>{
    wick(p,742,213);glow(p);const b=p.s.data,m={0xec6621:12,0xf47924:25,0xff9125:38};
    for(let y=0;y<H;y++)for(let i=y*p.s.stride+1;i<(y+1)*p.s.stride;i+=4)if(b[i+3])b[i+3]=m[b.readUInt32BE(i)>>>8]??255;
  },'light');
  add('stores_cast',p=>goodsCast(p,false),'cast');
  add('stores',p=>stores(p,false));
  add('ivy',garden);
  add('cart_cast',cartShade,'cast');
  add('cart',cart);
  add('litter',litter);
  add('drifts',leaves);
  add('oak',trunk);
  add('crown',crown);
  add('front',foreground);
  add('gate',gate);
  add('gate_light',gateGlow,'light');
  add('breeze',breeze,'light');
  add('chaff',lastLight,'light');
  save('checks/plain_env',flat);
  const back=save('SC_SCENE_SAMPLE_ENV_v02',bg);
  for(const [name,box] of [['cart',[992,219,238,176]],['portal',[472,81,342,219]],['tree',[62,154,313,294]]]){
    save('checks/'+name+'_3x',cut(back,box,3));
  }
  for(const [id,foot,box] of [['open',[631,477],[485,330,312,208]],['steps',[650,363],[480,214,312,208]],['wood',near,[704,230,312,208]]]){
    const main='SC_SCENE_SAMPLE_v02',step=id==='steps';
    const view=save(id==='open'?main:'checks/'+id,hero(back,foot,step));
    save('checks/plain_'+id,hero(flat,foot,step,false));
    save((id==='open'?'checks/open':main+'_'+id)+'_4x',cut(view,box,4));
  }
}
if(process.argv.includes('--study'))study();else scene();
