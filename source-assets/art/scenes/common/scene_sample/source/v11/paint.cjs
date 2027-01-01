'use strict';
// Scene standard candidate v11. Build only from the v10 working layers,
// the approved native cell and the six local, independently toggleable passes.
const fs=require('node:fs'),path=require('node:path');
const {dir,png,cut,paper,original,blend,reload,W,H}=require('../paper.cjs');
const {actor}=require('./light.cjs');
const {paving}=require('./paving.cjs');
const {roofs}=require('./roofs.cjs');
const {goods}=require('./goods.cjs');
const {crown}=require('./crown.cjs');
const to='v11/',main='SC_SCENE_SAMPLE_v11';
const save=(id,s)=>{png(to+id,s);return reload(to+id);};
const {cell}=original(),master=reload('../../../../characters/player/xix/history/pre-armor-v11/CHR_XIX_IDLE');
if(!cut(master,[0,0,128,128]).data.equals(cell.data)||!reload('v10/checks/idle').data.equals(cell.data))
  throw Error('Use the approved v14 pose');
const fields=[
 ['open',[631,491],[485,330,312,208]],['bench',[312,394],[201,226,312,208]],
 ['steps',[650,363],[480,214,312,208]],['wood',[806,406],[700,230,312,208]],
 ['cart',[1073,466],[968,229,312,264]],['rain',[371,527],[220,413,312,208]],
 ['door',[650,303],[480,106,312,232]],['oak',[312,394],[49,211,312,228]],
 ['shade',[307,406],[201,226,312,208]]
];
const study=process.argv.includes('--study');
const names=fs.readdirSync(path.join(dir,'v10','layers')).filter(n=>n.endsWith('.png')).sort();
const fx=[3,4,7,11,16,17,20,28,29,30,31],copy=s=>cut(s,[0,0,W,H]);
if(names.length!==32)throw Error('Check v10 environment layers');
let lit=paper().s,plain=paper().s;
const base=paper().s,basePlain=paper().s;
for(const file of names){
  const name=file.slice(0,-4),id='layers/'+name,i=parseInt(file);
  const p=paper();
  reload('v10/'+id).data.copy(p.s.data);
  blend(base,p.s);
  if(!fx.includes(i))blend(basePlain,p.s);
  if(i===1)paving(p);
  if(i===25)crown(p,name);
  if(i===5||i===9)roofs(p,name);
  if([1,2,17,18,22].includes(i))goods(p,name);
  const s=study?p.s:save(id,p.s);
  blend(lit,s);
  if(!fx.includes(i))blend(plain,s);
}
if(!reload('v10/SC_SCENE_SAMPLE_ENV_v10').data.equals(base.data)||
  !reload('v10/checks/plain_env').data.equals(basePlain.data))throw Error('Unexpected v10 changes');
if(study)save('checks/idle',cell);
else{
  if(!reload(to+'checks/idle').data.equals(cell.data))throw Error('Repeat study');
  lit=save('SC_SCENE_SAMPLE_ENV_v11',lit);plain=save('checks/plain_env',plain);
}
for(const [name,foot,box] of fields){
  let {raw,light,cast}=actor(name,foot);
  if(!study){
    const target='actors/'+name;
    raw=save(target+'_pose',raw);light=save(target+'_light',light);cast=save(target+'_cast',cast);
  }
  // The reference has the same environment and exact same cast as the lit view.
  const originalView=blend(blend(copy(lit),cast),raw);
  const shot=blend(copy(originalView),light);
  const off=blend(copy(plain),raw);
  const key='checks/trial_'+name;
  const zoom=cut(shot,box,4);
  const trial=[[key+'_plain',cut(off,box)],[key+'_raw',cut(originalView,box)],
    [key,cut(shot,box)],[key+'_4x',zoom],[key+'_raw_4x',cut(originalView,box,4)]];
  if(study){
    for(const [f,s] of trial)save(f,s);
  }else{
    for(const [f,s] of trial)if(!s.data.equals(reload(to+f).data))throw Error('Review '+name+' again');
    const out=name==='open'?main:'checks/'+name;
    const close=['steps','wood'].includes(name)?main+'_'+name:'checks/'+name;
    save(out,shot);save(out+'_raw',originalView);save('checks/plain_'+name,off);
    save(close+'_4x',zoom);save(close+'_raw_4x',cut(originalView,box,4));
  }
}
for(const [name,box,k] of [['crown',[0,0,411,225],3],['stores',[804,254,443,171],3],
 ['valley',[1002,0,278,192],4],['roof',[379,0,642,139],2],['path',[495,386,355,191],3]]){
  const view=cut(lit,box,k),id='checks/'+name+'_'+k+'x';
  if(study)save(id,view);
  else if(!reload(to+id).data.equals(view.data))throw Error('Review '+id);
}
