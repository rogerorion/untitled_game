/* Offline web sample. Run with node tools/pack.cjs [path-to-typescript]. */
const fs=require('node:fs');
const ts=require(process.argv[2]||'typescript');
const scripts=['PilgrimMap','VigilSound','Street','Forest','ForestMap','Chapter','ForestView','PrologueView','VigilView','WebInput'].map(name=>{
    const code=ts.transpileModule(fs.readFileSync('assets/'+name+'.ts','utf8'),{
        compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2019}
    }).outputText;
    return '(function(exports){'+code+'})(modules["./'+name+'"]={});'
}).join('\n');
const art={};
const voices=JSON.parse(fs.readFileSync('assets/resources/VigilVoices.json','utf8'));
const dir='assets/resources/vigil/';
for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.png'))){
    art[file.slice(0,-4)]='data:image/png;base64,'+fs.readFileSync(dir+file).toString('base64');
}
const html=`<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><title>无题 · untitled — 第一章《十九》 · 第二章《磨剑声》</title>
<style>*{margin:0}body{background:#180f18;display:grid;place-items:center;height:100vh;height:100dvh;overflow:hidden}canvas{width:min(100vw,177.77778vh);width:min(100vw,177.77778dvh);height:auto;touch-action:none;image-rendering:pixelated}</style>
<body><script>
const modules={},require=n=>modules[n];
${scripts}
const art={},sources=${JSON.stringify(art)};
Promise.all(Object.keys(sources).map(async k=>{let img=new Image();img.src=sources[k];await img.decode();art[k]=img})).then(()=>{
    const app=new (require('./VigilView').VigilView)(art);
    app.sound.loadVoices(${JSON.stringify(voices)});
    const canvas=app.screen.canvas;document.body.appendChild(canvas);
    require('./WebInput').bindWebInput(app,canvas);
    let last=performance.now();
    function step(now){app.frame((now-last)/1000);last=now;requestAnimationFrame(step)}
    requestAnimationFrame(step);
}).catch(e=>{console.error(e);document.body.innerText=e.message});
</script></body></html>`;
fs.writeFileSync('untitled.html',html);
