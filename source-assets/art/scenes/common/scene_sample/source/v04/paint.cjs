'use strict';
const {cut,png,reload,blend,paper,original,W,H}=require('../paper.cjs');
const {castMask,key}=require('../v02/light.cjs');
const {hero,stores,goodsCast}=require('../v03/yard.cjs');
const {floor,stoneLight}=require('./paving.cjs');
const studyBox=[732,304,240,142],near=[806,406];
const save=(file,img)=>{png('v04/'+file,img);return reload('v04/'+file);};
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
function assemble(){
const {wallCast}=require('./cast.cjs');
const {sunlight}=require('../v02/afternoon.cjs');
const {boundaries}=require('./masonry.cjs');
const {shingles}=require('../v03/timber.cjs');
const {bench,benchCast}=require('./bench.cjs');
const {timber}=require('../v02/stonework.cjs');
const {flight,contact,leavesOnStone}=require('./stairs.cjs');
const {house}=require('./portal.cjs');
const {valley}=require('../v03/distance.cjs');
const {litter}=require('../v02/oak.cjs');
const {trunk,crown}=require('../v03/boughs.cjs');
const {cart,cartShade}=require('./handcart.cjs');
const {carving,glow,eaveShade}=require('../v03/trim.cjs');
const {cover,garden,foreground,fronts}=require('../v03/wild.cjs');
const {washes,leaves,breeze}=require('../v02/rain.cjs');
const {gateGlow,shadeBanks}=require('../v02/finish.cjs');
const {gate,lastLight}=require('../v03/finish.cjs');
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
  add('flags',p=>{
    const m=paper();floor(p);sunlight(m);stoneLight(p.s,m.s);
  });
  add('bank',cover);
  add('bank_shadows',shadeBanks,'cast');
  add('wet',washes,'light');
  add('valley',valley);
  add('wall',boundaries);
  add('yard_shadow',p=>{wallCast(p);contact(p);},'cast');
  add('house',house);
  add('roof',shingles);
  add('stairs',flight);
  add('eaves',eaveShade,'cast');
  add('gable',p=>timber({...p,A:(x,y,f)=>{if(y===0)p.A(x,y,f);}}));
  add('carving',carving);
  add('leaves',leavesOnStone);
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
  add('gate',p=>{gate(p);fronts(p);});
  add('gate_light',gateGlow,'light');
  add('breeze',breeze,'light');
  add('chaff',lastLight,'light');
  add('bench_cast',benchCast,'cast');
  add('bench',bench);
  save('checks/plain_env',flat);
  const back=save('SC_SCENE_SAMPLE_ENV_v04',bg);
  for(const [name,box] of [['cart',[978,219,282,184]],['bench',[299,248,196,147]],['paving',[617,465,388,201]],['masonry',[820,132,350,146]],['portal',[472,81,342,219]],['tree',[62,154,313,294]],['shutter',[793,116,172,161]]]){
    save('checks/'+name+'_3x',cut(back,box,3));
  }
  for(const [id,foot,box] of [['open',[631,477],[485,330,312,208]],['steps',[650,363],[480,214,312,208]],['wood',near,[704,230,312,208]],['bench',[312,394],[201,226,312,208]],['cart',[1050,461],[968,229,312,264]]]){
    const main='SC_SCENE_SAMPLE_v04',step=id==='steps';
    const view=save(id==='open'?main:'checks/'+id,hero(back,foot,step));
    save('checks/plain_'+id,hero(flat,foot,step,false));
    const file=['steps','wood'].includes(id)?main+'_'+id:'checks/'+id;
    save(file+'_4x',cut(view,box,4));
  }
}
scene();
}
if(process.argv.includes('--study'))study();else assemble();
