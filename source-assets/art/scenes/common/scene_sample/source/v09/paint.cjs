'use strict';
// The v08 background is locked. Only the v14 idle cell changes.
// All review shots reuse v08's positions, original shadows and raster.
const fs=require('node:fs'),path=require('node:path');
const {dir,png,cut,paper,original,blend,reload}=require('../paper.cjs');
const {hero}=require('../v03/yard.cjs');
const from='v08/',to='v09/',main='SC_SCENE_SAMPLE_v09';
const {cell}=original();
const master=reload('../../../../characters/player/xix/history/pre-armor-v11/CHR_XIX_IDLE');
if(!cut(master,[0,0,128,128]).data.equals(cell.data))throw Error('Check CHR_XIX_IDLE against the scene sprite');
const back=reload(from+'SC_SCENE_SAMPLE_ENV_v08'),plain=reload(from+'checks/plain_env');
const save=(id,s)=>{png(to+id,s);return reload(to+id);};
const fields=[
 ['wood',[806,406],[700,230,312,208]],['steps',[650,363],[480,214,312,208]],
 ['open',[631,477],[485,330,312,208]],['cart',[1073,466],[968,229,312,264]],
 ['bench',[312,394],[201,226,312,208]],['rain',[371,527],[220,413,312,208]],
 ['oak',[312,394],[49,211,312,228]],['door',[650,303],[480,130,312,208]]
];
const study=process.argv.includes('--study');
if(study){
  save('checks/idle',cell);
  const [,foot,box]=fields[0];
  save('checks/trial_plain',cut(hero(plain,foot,false,false),box));
  const shot=hero(back,foot);
  save('checks/trial',cut(shot,box));save('checks/trial_4x',cut(shot,box,4));
}else{
  const rebuilt=paper().s,flat=paper().s;
  const files=fs.readdirSync(path.join(dir,from,'layers')).filter(n=>n.endsWith('.png')).sort();
  if(files.length!==32)throw Error('Expected 32 archived layers');
  for(const f of files){
    const s=reload(from+'layers/'+f.slice(0,-4));blend(rebuilt,s);
    if(![3,4,7,11,16,17,20,28,29,30,31].includes(parseInt(f)))blend(flat,s);
  }
  if(!back.data.equals(rebuilt.data)||!plain.data.equals(flat.data))throw Error('Unexpected v08 layer change');
  if(!reload(to+'checks/idle').data.equals(cell.data))throw Error('Repeat local study with the current frame');
  const env=save('SC_SCENE_SAMPLE_ENV_v09',back);
  for(const [id,foot,box] of fields){
    const step=['steps','door'].includes(id);
    const p=save('checks/plain_'+id,hero(plain,foot,step,false));
    const shot=save(id==='open'?main:'checks/'+id,hero(env,foot,step));
    const close=save((['steps','wood'].includes(id)?main+'_'+id:'checks/'+id)+'_4x',cut(shot,box,4));
    if(id==='wood'&&(!cut(p,box).data.equals(reload(to+'checks/trial_plain').data)||
        !cut(shot,box).data.equals(reload(to+'checks/trial').data)||
        !close.data.equals(reload(to+'checks/trial_4x').data)))throw Error('Review the local study');
  }
  const {s,B}=paper(1224,684);B('#1b1925',0,0,1224,684);
  const font={v:[0,0,17,17,17,10,4],0:[14,17,17,17,17,17,14],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14]};
  for(const [v,x,accent] of [['v08',12,'#b7b2bc'],['v09',620,'#ffd28b']]){
    B('#514453',x,30,242);B('#514453',x+350,30,242);
    [...v].forEach((c,i)=>font[c].forEach((row,y)=>{
      for(let j=0;j<5;j++)if(row&(16>>j))B(accent,x+267+i*21+j*3,20+y*3,3,3);
    }));
    s.paste(reload(v+'/SC_SCENE_SAMPLE_'+v),x,56,4,563,360,148,154);
  }
  save(main+'_compare',s);
}
