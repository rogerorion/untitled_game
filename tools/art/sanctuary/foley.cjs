const fs=require('node:fs');
module.exports=()=>{
  const path='assets/resources/sanctuary/';
  fs.mkdirSync(path,{recursive:true});
  let seed=912;
  function sample(id,duration,voices,noise){
    const rate=24000, n=Math.round(rate*duration), b=Buffer.alloc(44+n*2);
    b.write('RIFF');b.writeUInt32LE(n*2+36,4);b.write('WAVEfmt ',8);
    b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);
    b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);
    let prev=0;
    for(let i=0;i<n;i++){
      const t=i/rate;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const v=seed/2147483648-1;
      let value=0;
      for(const [start,freq,d,gain] of voices) {
        const age=t-start;
        if(age>0)value+=Math.sin(6.283185*age*freq)*Math.exp(-age/d)*gain*Math.min(1,age*900);
      }
      for(const [start,d,gain] of noise){
        const u=(t-start)/d;
        if(u>0&&u<1)value+=gain*Math.sin(u*Math.PI)*(v-prev*.67);
      }
      prev=v;
      b.writeInt16LE(Math.round(Math.max(-1,Math.min(1,value))*Math.min(1,(n-i)/240)*30000),44+i*2);
    }
    fs.writeFileSync(path+id+'.wav',b);
  }
  sample('steel',.87,[[0,910,.065,.21],[0,1235,.12,.13],[.08,143,.062,.26],[.08,1817,.16,.14],[.10,3280,.1,.12]],[[0,.016,.32],[.08,.05,.21]]);
  sample('page',.49,[[.04,194,.069,.15],[.22,201,.04,.12]],[[.018,.23,.084],[.12,.07,.08],[.17,.21,.074]]);
  sample('nib',.68,[],[[.02,.08,.082],[.14,.12,.068],[.28,.055,.078],[.36,.14,.065],[.51,.12,.075]]);
  sample('step',.44,[[0,94,.033,.37],[.046,192,.04,.18],[.07,265,.03,.10]],[[.015,.083,.07],[.08,.08,.025]]);
};
