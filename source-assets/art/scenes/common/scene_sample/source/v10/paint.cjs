'use strict';
const fs=require('node:fs'),path=require('node:path');
const {dir,png,cut,paper,original,blend,reload,W,H}=require('../paper.cjs');
const {arch}=require('./arch.cjs');
const {shadow}=require('./shadow.cjs');
const to='v10/',main='SC_SCENE_SAMPLE_v10';
const save=(id,s)=>{png(to+id,s);return reload(to+id);};
const {cell,anchor}=original();
const master=reload('../../../../characters/player/xix/history/pre-armor-v11/CHR_XIX_IDLE');
if(!cut(master,[0,0,128,128]).data.equals(cell.data)||!reload('v09/checks/idle').data.equals(cell.data))
  throw Error('Check the v14 master and approved cell');
const fields=[
 ['open',[631,491],[485,330,312,208]],['door',[650,303],[480,106,312,232]],
 ['steps',[650,363],[480,214,312,208]],['wood',[806,406],[700,230,312,208]],
 ['bench',[312,394],[201,226,312,208]],['cart',[1073,466],[968,229,312,264]],
 ['rain',[371,527],[220,413,312,208]],['oak',[312,394],[49,211,312,228]]
];
const study=process.argv.includes('--study'),trial=['open','door','steps','wood'];
const names=fs.readdirSync(path.join(dir,'v08','layers')).filter(n=>n.endsWith('.png')).sort();
const effects=[3,4,7,11,16,17,20,28,29,30,31];
if(names.length!==32||names[7]!=='08_house.png')throw Error('Review the original layer list');
let lit=paper().s,plain=paper().s;
const base=paper().s,basePlain=paper().s;
for(const file of names){
  const id='layers/'+file.slice(0,-4),i=parseInt(file);
  let s=reload('v08/'+id);
  blend(base,s);
  if(!effects.includes(i))blend(basePlain,s);
  if(i===8){
    const p=paper();s.data.copy(p.s.data);arch(p);s=p.s;
  }
  if(!study)s=save(id,s);
  blend(lit,s);
  if(!effects.includes(i))blend(plain,s);
}
if(!reload('v09/SC_SCENE_SAMPLE_ENV_v09').data.equals(base.data)||
   !reload('v08/checks/plain_env').data.equals(basePlain.data))throw Error('Unexpected environment change');
if(study)save('checks/idle',cell);
else{
  if(!reload(to+'checks/idle').data.equals(cell.data))throw Error('Repeat the local study');
  lit=save('SC_SCENE_SAMPLE_ENV_v10',lit);plain=save('checks/plain_env',plain);
}
for(const [name,foot,box] of fields){
  if(study&&!trial.includes(name))continue;
  const [x,y]=foot;
  const art=paper().s;
  art.paste(cell,x-anchor[0],y-anchor[1]);
  let cast=shadow(foot,['steps','door'].includes(name));
  if(!study&&name==='open'){
    cast=save('actors/xix_cast',cast);save('actors/xix',art);
  }
  const shot=blend(blend(cut(lit,[0,0,W,H]),cast),art);
  const off=blend(cut(plain,[0,0,W,H]),art);
  const crop=cut(shot,box,4),key='checks/trial_'+name;
  if(study){
    save(key+'_plain',cut(off,box));save(key,cut(shot,box));save(key+'_4x',crop);
  }else{
    if(trial.includes(name)&&(!cut(shot,box).data.equals(reload(to+key).data)||
       !cut(off,box).data.equals(reload(to+key+'_plain').data)||
       !crop.data.equals(reload(to+key+'_4x').data)))throw Error('Repeat local study for '+name);
    save(name==='open'?main:'checks/'+name,shot);save('checks/plain_'+name,off);
    save((['steps','wood'].includes(name)?main+'_'+name:'checks/'+name)+'_4x',crop);
  }
}
if(!study){
  // Two continuous 2x crops with the stairs as a fixed visual reference.
  const {s,B}=paper(1288,944);B('#1b1925',0,0,1288,944);
  const font={v:[0,0,17,17,17,10,4],0:[14,17,17,17,17,17,14],9:[14,17,17,15,1,1,14],1:[4,12,4,4,4,4,14]};
  for(const [id,x,accent] of [['v09',12,'#b7b2bc'],['v10',652,'#ffd28b']]){
    B('#514453',x,30,258);B('#514453',x+366,30,258);
    [...id].forEach((c,i)=>font[c].forEach((row,y)=>{
      for(let j=0;j<5;j++)if(row&(16>>j))B(accent,x+283+i*21+j*3,20+y*3,3,3);
    }));
    s.paste(reload(id+'/SC_SCENE_SAMPLE_'+id),x,56,2,480,94,312,438);
  }
  save(main+'_compare',s);
}
