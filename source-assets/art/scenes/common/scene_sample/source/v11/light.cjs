'use strict';
// Lighting keys use the common 128 px cell of both standing poses. Each
// output pixel is an opaque swatch to be placed OVER a pristine base pose.
// There is no interpolation, global tint or modification of the silhouette.
const {paper,original}=require('../paper.cjs');
const {shadow}=require('../v10/shadow.cjs');
const archived=original();
const iron='20232f 2e3948 485a6a 698798 9fb9bf e8f2e0';
const fabric='301925 49202b 682733 8b3740 ae5150';
const skin='482628 78382a ab583b cd7950 e89f69 f8c48a d6cebb';
const hide='412927 603a2c 895637 b7824f e6b974';
const badge='744129 a06635 c78d44 ecc371 fff0ac';
function colours(...pairs){
  const out=new Map();
  for(const [before,after] of pairs){
    const tones=after.split(' ');
    if(tones.length!==before.split(' ').length)throw Error('Incomplete colour keys');
    before.split(' ').forEach((x,i)=>out.set(parseInt(x,16),parseInt(tones[i],16)));
  }
  return out;
}
const sun=colours(
  [iron,'212331 333c49 555f68 8e8d83 d8bd8e ffeecc'],
  [fabric,'371b25 5a2528 843031 b44739 db7744'],
  [skin,'482628 843c29 b85c37 df8046 ffae64 ffce80 f4d8ac'],
  [hide,'492929 743c2a aa602f d78d45 ffc976'],
  [badge,'8b4926 c37a33 eea146 ffda82 fff7c4']);
const gleam=colours([iron,'282734 3c4051 81705f d29e66 ffd997 fff5d3']);
const indirect=colours([iron,'222431 353c4a 565f70 848c95 bbbcb2 f7edd4'],
  [fabric,'321926 50202a 742c34 9a3d3c bd5b44'],
  [hide,'462a28 693c2b 975a34 c48647 efc276']);
const sky=colours([iron,'1e2032 2a3148 3e4b67 5c7597 8eaece c6dfed'],
  [fabric,'2b1929 421f31 5a273b 753745 944952'],
  [skin,'442430 693535 9c5144 b86b52 d69169 f0bd8d c8bfb9'],
  [hide,'392637 513233 6d493d 936653 c79e7c'],
  [badge,'643a35 85523c ac7953 d7aa75 f6e3c8']);
const reflected=colours([iron,'202332 303d57 4a6285 7295b2 b3d3df e7f0ec']);
const ember=colours([iron,'20232f 323945 525965 888888 d2b38e fce3b1'],
  [skin,'482628 773829 b25b3a d27849 ef9e67 f9c583 d6cebb']);
// Alpha on a sunlit paving stone is inherited from v10. Cut directional
// cast in the shade but retain the two dark, slightly offset boot contacts.
const setups={
 open:['sun',1],steps:['sun',1],wood:['edge',.82],bench:['tree',.14],
 oak:['tree',.14],shade:['tree',.14],cart:['wall',.28],rain:['rain',.19],door:['door',.55]
};
function key(x,y,stage){
  const rim=
    (y<=17&&x<=63&&x+y<=78)||(y>=19&&y<=24&&x<=55)||
    (y===20&&x<=62)||(x===54&&y<=29)||
    (y>=42&&y<=46&&x+y<=94)||(y===49&&x<51)||
    (x>=73&&x<=80&&y>=40&&y<=43&&y+x<=118)||
    (y>=59&&y<=65&&x<46)||(x<56&&y===78)||
    (y>=50&&y<=52&&x+y<109&&x>=54);
  const bounce=y>=75&&x<=57&&y!==94||x>=65&&x<=75&&y>=75&&y<78||x>80&&y>=89;
  const facing=
    (x<65&&y<20)||(x<61&&y<=31)||(x<63&&y>=32&&y<46)||
    (x<56&&y<=66)||(x<62&&y<53)||(y>=42&&y<=45&&x<80)||
    (x<=68&&y<44&&y>=38)||(x<47&&y>=47&&y<84)||
    (x>=74&&x<=79&&y>=59&&y<=66)||(y>=77&&y<=80&&x<=56)||
    (x<=54&&y>=99&&y<=101);
  if(stage==='tree'||stage==='rain'||stage==='wall'){
    // Flecks through the canopy and a hint of the open sky in the puddle.
    if(stage==='tree'&&((y>=16&&y<=18&&x<62)||(y===44&&x<54)))return indirect;
    if(stage==='rain'&&(bounce||y>=97))return reflected;
    if(stage==='wall'&&rim)return indirect;
    return sky;
  }
  if(stage==='door'&&!facing)return x>=71&&y<67?ember:sky;
  if(stage==='edge'&&x>=65&&x+y>95)return sky;
  if(rim&&stage!=='door')return gleam;
  if(facing)return sun;
  if(y>=25&&y<=34&&x>60)return null;
  if((x<68&&y<=67)||bounce||(x>70&&y<=45)||x<49||y>97)return indirect;
  return null;
}
function actor(name,foot,{cell,anchor}=archived){
  const [mode,strength]=setups[name];
  const [x,y]=foot,ox=x-anchor[0],oy=y-anchor[1];
  const raw=paper().s,light=paper().s;
  raw.paste(cell,ox,oy);
  for(let j=0;j<128;j++)for(let i=0;i<128;i++){
    const q=cell.data.readUInt32BE(j*cell.stride+i*4+1);
    if(!(q&255))continue;
    const rgb=q>>>8,map=key(i,j,mode);
    const tone=map?.get(rgb);
    if(tone!=null&&tone!==rgb)
      light.data.writeUInt32BE(tone*256+255,(oy+j)*light.stride+4*(ox+i)+1);
  }
  const cast=shadow(foot,name==='steps'||name==='door');
  if(strength!==1){
    for(let j=-10;j<=35;j++)for(let i=-24;i<96;i++){
      const k=(y+j)*cast.stride+4*(x+i)+4,a=cast.data[k];
      if(!a||a>=149)continue;
      const sole=(i+7)**2/121+(j+1)**2/11<=1.1||(i-8)**2/100+(j+3)**2/11<=1.1;
      const scale=sole?1:i<21&&j<7?Math.max(strength,.46):strength;
      cast.data[k]=Math.round(a*scale);
    }
  }
  return {raw,light,cast};
}
module.exports={actor};
