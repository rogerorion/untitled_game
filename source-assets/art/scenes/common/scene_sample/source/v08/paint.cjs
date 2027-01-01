'use strict';
// Native art passes. The source layers are the lossless outputs of v07.
// Study crops and full-size proofs use the same origins, frames and compositing.
const fs=require('node:fs'),path=require('node:path');
const {dir,cut,png,reload,paper,blend,original}=require('../paper.cjs');
const {hero}=require('../v03/yard.cjs');
const {flags}=require('./paving.cjs');
const {water}=require('./water.cjs');
const {house}=require('./house.cjs');
const {goods}=require('./goods.cjs');
const {tree}=require('./tree.cjs');
const {valley}=require('./distance.cjs');
const {near}=require('./near.cjs');
const prefix='v08/',old='v07/';
const names=fs.readdirSync(path.join(dir,old,'layers')).filter(n=>n.endsWith('.png')).sort().map(n=>n.slice(0,-4));
if(names.length!==32||names[30]!=='31_bench_cast'||names[31]!=='32_bench')throw Error('Re-export v07 first');
const save=(k,s)=>{png(prefix+k,s);return reload(prefix+k);};
const main='SC_SCENE_SAMPLE_v08';
const fields=[
  ['open',[631,477],[485,330,312,208]],['steps',[650,363],[480,214,312,208]],
  ['wood',[806,406],[700,230,312,208]],['bench',[312,394],[201,226,312,208]],
  ['cart',[1073,466],[968,229,312,264]],['rain',[371,527],[220,413,312,208]],
  ['oak',[312,394],[49,211,312,228]],['door',[650,303],[480,130,312,208]]
];
const effects=[3,4,7,11,16,17,20,28,29,30,31];
const study=process.argv.includes('--study');
const bg=paper().s,plain=paper().s;
for (const name of names){
  const k=parseInt(name),file='layers/'+name;
  const p=paper();
  if(k===1)flags(p);
  else if(k===4)water(p);
  else if(k===5)valley(p);
  else {
    reload(old+file).data.copy(p.s.data);
    if([6,8,9,10,12,13,14].includes(k))house(p,name);
    if(k===17||k===18)goods(p,name);
    if(k>=23&&k<=25)tree(p,name);
    if(k===27)near(p);
  }
  const stage=study?p.s:save(file,p.s);
  blend(bg,stage);
  if(!effects.includes(k))blend(plain,stage);
}
if(study){
  save('checks/idle',original().cell);
  for(const [id,foot,box] of fields){
    if(!['wood','steps','oak','rain'].includes(id))continue;
    const view=hero(bg,foot,id==='steps'),clear=hero(plain,foot,id==='steps',false);
    const trial='checks/trial_'+id;
    save(trial+'_env',cut(bg,box));save(trial+'_plain',cut(clear,box));
    save(trial,cut(view,box));save(trial+'_4x',cut(view,box,4));
  }
}else{
  const back=save('SC_SCENE_SAMPLE_ENV_v08',bg);
  const unlit=save('checks/plain_env',plain);
  for(const [id,foot,region] of fields){
    const step=id==='steps'||id==='door';
    const view=save(id==='open'?main:'checks/'+id,hero(back,foot,step));
    save('checks/plain_'+id,hero(unlit,foot,step,false));
    const file=['steps','wood'].includes(id)?main+'_'+id:'checks/'+id;
    save(file+'_4x',cut(view,region,4));
  }
  for(const [name,box,n] of [['sky',[982,0,298,215],4],['lower',[907,532,373,188],3],
    ['pool',[211,454,339,161],4],['roof',[433,0,561,154],2],['tree',[0,0,465,438],2]]){
    save('checks/'+name+'_'+n+'x',cut(back,box,n));
  }
}
