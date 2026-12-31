// Offline animation board: both ranks share the same clock implementation as the level.
const fs = require('node:fs');
const ts = require('typescript');
const {createCanvas,loadImage} = require('@napi-rs/canvas');
const {spawnSync} = require('node:child_process');
const source = fs.readFileSync('assets/script/map/sanctuary/IdleCycle.ts','utf8');
const mod = {};
new Function('exports',ts.transpileModule(source,{
    compilerOptions:{target:ts.ScriptTarget.ES2019,module:ts.ModuleKind.CommonJS}
}).outputText)(mod);

async function exportSheet(){
    const [court,actors,poses] = await Promise.all(['court','cast','watch'].map(
        name=>loadImage('assets/resources/sanctuary/'+name+'.png')));
    const rank = mod.watchCycles();
    const folder = 'local/圣所样板/';
    fs.mkdirSync(folder,{recursive:true});
    const page = createCanvas(450,196),c=page.getContext('2d');
    c.imageSmoothingEnabled=false;
    const frames=[];
    for(let i=0;i<144;i++){
        c.drawImage(court,553,420,page.width,page.height,0,0,page.width,page.height);
        c.fillStyle='#0a163555';c.fillRect(0,0,page.width,page.height);
        rank.forEach((cycle,j)=>{
            const col=cycle.frame(i/12,true);
            const standing=j<5, x=53+(j%5)*81+(standing?20:0),y=standing?98:174;
            c.fillStyle='#140f1c91';c.beginPath();c.ellipse(x,y,26,5,0,0,Math.PI*2);c.fill();
            const row=cycle.gesture?(cycle.gesture-1)*4+(standing?0:2)+j%2:
                standing?14+(j%2)*2:24+j%2;
            c.drawImage(cycle.gesture?poses:actors,col*128,row*128,128,128,x-64,y-105,128,128);
        });
        frames.push(page.toBuffer('image/png'));
    }
    const output=spawnSync(process.argv[2]||'ffmpeg',[
        '-v','error','-y','-framerate','12','-f','image2pipe','-i','pipe:0',
        '-filter_complex','scale=900:392:flags=neighbor,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:diff_mode=rectangle',
        '-loop','0',folder+'守夜人待机.gif'
    ],{input:Buffer.concat(frames),windowsHide:true});
    if(output.status!==0)throw output.error||Error(output.stderr.toString());
}
exportSheet().catch(e=>{console.error(e);process.exitCode=1;});
