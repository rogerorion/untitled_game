// Recreate the original exponential pitch and gain curves as mono PCM assets.
const fs=require('node:fs');
const dir='assets/resources/sound/';
fs.mkdirSync(dir,{recursive:true});
const tones=[
 [224,.22,48,'triangle'],[1060,.16,480],[680,.43,132,'triangle'],[395,.21,98],[116,.9,29,'triangle'],
 [523,1.2],[392,1.2],[659,1.2],[105,.5,59],[280,.11,136],[470,.09,625],[270,.22,52,'triangle'],
 [820,.18,72,'triangle'],[75,.24,36],[940,.2,660],[125,.25,61],[490,.23,75],[128,.35,40,'sawtooth'],
 [175,.5,38,'triangle'],[1150,.4,830],[143,.28,50],[330,.23,68],[118,.32,35,'sawtooth'],[92,.08,51],
 [392,.9],[354,.29,88],[171,.29,88],[87,.5,36],[1140,.17,660],[580,.23,73],[138,.32,40,'sawtooth'],
 ...[587,880,1174].map(f=>[f,.5]),...[1,2,2.76,4.14,5.42].map((r,i)=>[196*r,5-i*.65,195*r])
];
for(const [f,d,end=f,type='sine'] of tones){
    const rate=24000,n=Math.round(d*rate),data=Buffer.alloc(44+n*2);
    data.write('RIFF');data.writeUInt32LE(data.length-8,4);data.write('WAVEfmt ',8);
    data.writeUInt32LE(16,16);data.writeUInt16LE(1,20);data.writeUInt16LE(1,22);
    data.writeUInt32LE(rate,24);data.writeUInt32LE(rate*2,28);data.writeUInt16LE(2,32);
    data.writeUInt16LE(16,34);data.write('data',36);data.writeUInt32LE(n*2,40);
    let phase=0;
    for(let i=0;i<n;i++){
        phase=(phase+f*Math.pow(end/f,i/n)/rate)%1;
        const wave=type==='sawtooth'?phase*2-1:type==='triangle'?1-4*Math.abs(.5-phase):Math.sin(2*Math.PI*phase);
        data.writeInt16LE(Math.round(wave*32000*Math.min(i/rate/.009,1)*Math.exp(-7*i/n)),44+i*2);
    }
    fs.writeFileSync(dir+'fx'+Math.round(f*100)+'_'+Math.round(d*1000)+'.wav',data);
}

// Short, deterministic sounds for the stone steps. Keep the previous bank intact.
require('../art/sanctuary/foley.cjs')();
