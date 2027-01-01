'use strict';
const {layer,opacity,blend,png,cut,original,figure,reload}=require('./paper.cjs');
const {flags,cask,caskShade}=require('./yard.cjs');
const barrel=[869,399],near=[806,406],trial=[732,304,240,142];
function study(){
  const base=layer('work/paving',flags);
  const shadow=layer('work/shade',p=>caskShade(p,...barrel),opacity);
  const object=layer('work/barrel',p=>cask(p,...barrel));
  const bg=blend(blend(base,shadow),object),view=figure(bg,near);
  png('checks/idle',original().cell);
  png('checks/v01_trial_env',cut(bg,trial));
  png('checks/v01_trial',cut(view,trial));
  png('checks/v01_trial_4x',cut(view,trial,4));
}
const {wall,coping,steps,facade}=require('./masonry.cjs');
const {door,windowBay,roof,lamp,wick}=require('./granary.cjs');
const {shade}=require('./paper.cjs');
const {goods,storeShadows}=require('./stores.cjs');
const {beyond,oakTree,crown}=require('./orchard.cjs');
const {lowGrowth,foliage,front}=require('./verge.cjs');
const {treeShadow,northShade,fringe,debris,fallen}=require('./sun.cjs');
const {gable,bench,joineryShade}=require('./joinery.cjs');
const cast={...opacity,65793:0};
function paint(){
  const bg=layer('layers/01_ground',p=>{flags(p);lowGrowth(p);debris(p);});
  const plain=cut(bg,[0,0,1280,720]);
  const add=(name,draw,alpha)=>{
    const part=layer('layers/'+name,draw,alpha);
    if(!alpha&&name!=='09_wick')blend(plain,part);
    blend(bg,part);
  };
  add('02_wall',p=>{
    beyond(p);
    wall(p,0,198,1280,5,19,5,863);coping(p,0,170,1280,22,12,6);
  });
  add('03_shadow',({B,P,O})=>{
    B(shade[1],0,293,1280,16);B(shade[2],0,293,1280,5);
    P(shade[1],320,313,975,245,1064,320,1066,354,393,354);
    B(shade[2],325,310,665,14);B(shade[3],326,313,651,6);
    P(shade[1],495,365,782,330,810,353,811,388,532,388);
    B(shade[2],491,373,295,9);B(shade[3],496,373,289,6);
  },opacity);
  add('04_front',p=>{facade(p);windowBay(p,420,false);windowBay(p,868,true);door(p);});
  add('05_roof',roof);
  add('06_eaves',({P,B})=>{
    B(shade[1],327,117,648,33);B(shade[2],326,115,648,15);
    for(const x of [344,497,775,956])P(shade[1],x+15,147,x+32,161,x+32,292,x+16,296);
    for(const x of [420,868])P(shade[1],x-30,256,x+31,256,x+41,265,x-17,265);
  },opacity);
  add('07_steps',steps);
  add('07_joinery_shade',joineryShade,opacity);
  add('07_joinery',p=>{gable(p);bench(p);});
  add('07_leaves',fallen);
  add('07_north_shade',northShade,cast);
  add('08_light_fixture',p=>lamp(p,742,213));
  add('09_wick',p=>wick(p,742,213));
  add('10_goods_shade',p=>storeShadows(p,barrel),opacity);
  add('11_goods',p=>goods(p,barrel));
  add('11_tree_shade',treeShadow,cast);
  add('11_ivy',foliage);
  add('12_oak',oakTree);
  add('13_crown',crown);
  add('14_front',front);
  add('15_fringe',fringe,cast);
  png('checks/v01_plain_env',plain);
  png('SC_SCENE_SAMPLE_ENV_v01',bg);
  const restored=reload('SC_SCENE_SAMPLE_ENV_v01');
  for(const [area,feet,box] of [
    ['open',[631,477],[485,330,312,208]],
    ['steps',[650,363],[480,214,312,208]],
    ['wood',near,[704,230,312,208]]
  ]){
    const key=area==='open'?'SC_SCENE_SAMPLE_v01':'checks/v01_'+area;
    png('checks/v01_plain_'+area,figure(plain,feet,area==='steps',false));
    png(key,figure(restored,feet,area==='steps'));
    const proof=area==='open'?'checks/v01_open':('SC_SCENE_SAMPLE_v01_'+area);
    png(proof+'_4x',cut(reload(key),box,4));
  }
}
if(process.argv.includes('--study'))study();else paint();
