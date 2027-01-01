// Read layers 1–30 from v06. Only the two topmost bench layers change.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {dir,cut,png,reload,paper,blend,original,W,H}=require('../paper.cjs');
const {castMask}=require('../v02/light.cjs');
const {hero}=require('../v03/yard.cjs');
const {bench}=require('./bench.cjs');
const prefix='v07/',old='v06/';
const names=fs.readdirSync(path.join(dir,old,'layers')).filter(n=>n.endsWith('.png')).sort().map(n=>'layers/'+n.slice(0,-4));
if(names.length!==32||names[30]!=='layers/31_bench_cast'||names[31]!=='layers/32_bench')throw Error('Re-export v06 first');
const save=(k,s)=>{png(prefix+k,s);return reload(prefix+k);};
const box=[201,226,312,208],feet=[312,394];
const effects=[3,4,7,11,16,17,20,28,29,30,31];
const model=bench();
const study=process.argv.includes('--study');
const bg=paper().s,plain=paper().s;
for(const [i,name] of names.entries()){
  const k=i+1;
  let s;
  if(k<31)s=reload(old+name);
  else{
    const p=paper();
    if(k===31){model.shadow(p);castMask(p.s);}else model.body(p);
    s=p.s;
  }
  if(!study)s=save(name,s);
  else if(k>30)s=save(k===31?'checks/trial_shadow':'checks/trial_body',s);
  blend(bg,s);
  if(!effects.includes(k))blend(plain,s);
}
function proof(){
  save('checks/idle',original().cell);
  const view=hero(bg,feet),clear=hero(plain,feet,false,false);
  save('checks/trial_env',cut(bg,box));
  save('checks/trial_plain',cut(clear,box));
  save('checks/trial',cut(view,box));
  save('checks/trial_4x',cut(view,box,4));
  console.log(model.points);
}
function paint(){
  const main='SC_SCENE_SAMPLE_v07',back=save('SC_SCENE_SAMPLE_ENV_v07',bg);
  save('checks/plain_env',plain);
  save('checks/bench_4x_env',cut(back,[296,260,192,134],4));
  for(const [id,foot,region] of [
    ['open',[631,477],[485,330,312,208]],['steps',[650,363],[480,214,312,208]],
    ['wood',[806,406],[676,230,312,208]],['bench',feet,box],['cart',[1073,466],[968,229,312,264]]]){
    const step=id==='steps';
    const view=save(id==='open'?main:'checks/'+id,hero(back,foot,step));
    save('checks/plain_'+id,hero(plain,foot,step,false));
    const file=['steps','wood'].includes(id)?main+'_'+id:'checks/'+id;
    save(file+'_4x',cut(view,region,4));
  }
}
if(study)proof();else paint();
