// The first pass is a local proof. Only the two independent cart layers
// are redrawn. We always composite from the rasterised layer files.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {dir,cut,png,reload,paper,blend,original,W,H}=require('../paper.cjs');
const {castMask}=require('../v02/light.cjs');
const {hero}=require('../v03/yard.cjs');
const {handcart}=require('./handcart.cjs');
const prefix='v05/',old='v04/';
const names=fs.readdirSync(path.join(dir,old,'layers')).filter(n=>n.endsWith('.png')).sort().map(n=>'layers/'+n.slice(0,-4));
if(names.length!==32||names[19]!=='layers/20_cart_cast'||names[20]!=='layers/21_cart')throw Error('Re-export v04 first');
const save=(k,s)=>{png(prefix+k,s);return reload(prefix+k);};
const box=[968,229,312,264],feet=[1090,467];
const effects=[3,4,7,11,16,17,20,28,29,30,31];
function draw(model,k){
  const p=paper();
  if(k===20){model.shadow(p);castMask(p.s);}else model.body(p);
  return p.s;
}
function proof(){
  const bg=paper().s,plain=paper().s,fore=[];
  names.forEach((name,i)=>{
    const k=i+1;
    if(k===20||k===21)return;
    const s=reload(old+name);
    if(k>21)fore.push([s,k]);
    else{blend(bg,s);if(!effects.includes(k))blend(plain,s);}
  });
  const make=(opts,id)=>{
    const model=handcart(opts);
    const base=cut(bg,[0,0,W,H]),flat=cut(plain,[0,0,W,H]);
    const cast=save(id+'_shadow',draw(model,20)),cart=save(id+'_body',draw(model,21));
    blend(blend(base,cast),cart);blend(flat,cart);
    for(const [s,k] of fore){blend(base,s);if(!effects.includes(k))blend(flat,s);}
    const view=hero(base,feet),clear=hero(flat,feet,false,false);
    save(id+'_env',cut(base,box));save(id,cut(view,box));
    save(id+'_4x',cut(view,box,4));save(id+'_plain',cut(clear,box));
    console.log(id,model.points);
    return view;
  };
  save('checks/idle',original().cell);
  make({},'checks/trial');
  if(process.argv.includes('--angles')){
    const grid=paper(2*312*2,2*196*3);
    const tests=[[54,14],[54,30],[48,21],[48,37],[41,26],[41,42]];
    tests.forEach(([elevation,yaw],i)=>{
      const s=make({elevation,yaw},'work/study_'+elevation+'_'+yaw);
      grid.s.paste(s,(i%2)*624,Math.floor(i/2)*392,2,968,215,312,196);
    });
    save('work/angles',grid.s);
  }
}
function paint(){
  const model=handcart(),env=paper().s,flat=paper().s;
  names.forEach((name,i)=>{
    const k=i+1;
    const layer=save(name,k===20||k===21?draw(model,k):reload(old+name));
    blend(env,layer);
    if(!effects.includes(k))blend(flat,layer);
  });
  const main='SC_SCENE_SAMPLE_v05',back=save('SC_SCENE_SAMPLE_ENV_v05',env);
  save('checks/plain_env',flat);
  save('checks/cart_3x',cut(back,[978,219,282,184],3));
  for(const [id,foot,region] of [
    ['open',[631,477],[485,330,312,208]],['steps',[650,363],[480,214,312,208]],
    ['wood',[806,406],[692,230,312,208]],['bench',[312,394],[201,226,312,208]],['cart',feet,box]]){
    const step=id==='steps';
    const view=save(id==='open'?main:'checks/'+id,hero(back,foot,step));
    save('checks/plain_'+id,hero(flat,foot,step,false));
    const file=['steps','wood'].includes(id)?main+'_'+id:'checks/'+id;
    save(file+'_4x',cut(view,region,4));
    if(id==='wood')save('checks/wood_previous_4x',cut(view,[704,230,312,208],4));
  }
}
if(process.argv.includes('--study'))proof();else paint();
