'use strict';
// Assemble the current character on the signed-off courtyard layers.
// No earlier drafts or game exports are needed.
const fs=require('node:fs'),path=require('node:path');
const {W,H,read,cut,paper,png,blend}=require('../paper.cjs');
const {actor}=require('./light.cjs');
const {fields,fx}=require('./framing.cjs');
const root=path.resolve(__dirname,'../../../../../../..');
const sprites=path.join(root,'requirements/08_characters/sprites');
const {characters,size,anchor}=require(path.join(sprites,'index.json'));
const hero=characters.find(c=>c.id==='xix');
if(size!==128||anchor.join(',')!=='64,105'||hero.idleRows[0]!==0)
  throw Error('Review the courtyard pose and its anchor');
const frame=[0,0,size,size],cell=cut(read(path.join(sprites,hero.file)),frame);
const master=read(path.join(root,'source-assets/art/characters/player/xix/final/CHR_XIX_IDLE.png'));
if(!cell.data.equals(cut(master,frame).data))throw Error('Refresh the open-visor atlas first');

const env=paper().s,plain=paper().s,source=path.join(__dirname,'layers');
const names=fs.readdirSync(source).filter(n=>n.endsWith('.png')).sort();
if(names.length!==32)throw Error('Review the v11 layer list');
for(const name of names){
  const layer=read(path.join(source,name));
  blend(env,layer);
  if(!fx.includes(parseInt(name)))blend(plain,layer);
}
if(!env.data.equals(read(path.join(__dirname,'../../final/SC_SCENE_SAMPLE_ENV.png')).data))
  throw Error('The v11 environment has changed');

const save=(id,s)=>png('armor-v11/'+id,s);
const copy=s=>cut(s,[0,0,W,H]),main='SC_SCENE_SAMPLE_v11';
const study=process.argv.includes('--study');
for(const [name,originalFoot,box] of fields){
  if(study&&name!=='wood')continue;
  // The raised visor would touch the last line of shade at y=395.
  const foot=name==='open'?[631,494]:originalFoot;
  const {cast,raw,light}=actor(name,foot,{cell,anchor});
  const original=blend(blend(copy(env),cast),raw);
  const scene=blend(copy(original),light);
  save('checks/'+name+'_plain',cut(blend(copy(plain),raw),box));
  for(const [suffix,s] of [['_raw',original],['',scene]]){
    save('checks/'+name+suffix,cut(s,box));
    if(study){save('checks/trial'+suffix+'_4x',cut(s,box,4));continue;}
    if(name==='open')save(main+suffix,s);
    if(name==='steps'||name==='wood')save(main+'_'+name+suffix+'_4x',cut(s,box,4));
    if(['open','wood','shade'].includes(name))
      save('work/board/'+name+suffix,cut(s,[foot[0]-48,foot[1]-107,128,140],3));
  }
  if(!study){
    save('actors/'+name+'_pose',raw);
    save('actors/'+name+'_cast',cast);
    save('actors/'+name+'_light',light);
    if(name==='open'){
      const old=copy(env);
      for(const layer of ['cast','pose','light'])
        blend(old,read(path.join(__dirname,'actors/open_'+layer+'.png')));
      const same=actor(name,originalFoot,{cell,anchor});
      const held=blend(blend(blend(copy(env),same.cast),same.raw),same.light);
      for(const [id,view] of [['before',old],['same',held],['adjusted',scene]])
        save('work/board/'+id,cut(view,[582,376,140,156],3));
    }
  }
}
