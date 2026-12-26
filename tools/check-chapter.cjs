/* Logic regression tests. Rendering and input integration are checked in the browser. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require(process.argv[2] || 'typescript');
require.extensions['.ts'] = (m, file) => {
    const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 }
    });
    m._compile(js.outputText, file);
};
global.document = {createElement: () => ({getContext: () => ({drawImage(){},fillRect(){}})})};
const {Chapter, itemsAt, events, notes, relics} = require('../assets/Chapter.ts');
const bank=JSON.parse(fs.readFileSync('assets/resources/VigilVoices.json','utf8'));
assert.ok(bank.music, 'Missing chapter music');
const music=Buffer.from(bank.music,'base64');
assert.ok(music.toString('ascii',0,3)==='ID3'||(music.readUInt16BE(0)&0xffe0)===0xffe0,'Invalid music MP3 header');
const preview='local/Untitled-Audition/01-Harvest.mp3';
if(fs.existsSync(preview))assert.ok(music.equals(fs.readFileSync(preview)),'Bundled music differs from approved track');
const {streetLines,landmarks}=require('../assets/Street.ts');
const {prologue,forestLines,sites}=require('../assets/Forest.ts');
const cues=events.flat().concat(notes.map(row=>row[2]),relics.slice(0,4).map(row=>row.join('｜')),streetLines.flat(),prologue,forestLines.flat());
assert.equal(cues.length,109);
assert.equal(Object.keys(bank.cues).length,cues.length);
const sound = new Chapter({}).sound;
sound.loadVoices(bank);
let previousEnd=0;
for(const line of cues){
    sound.speak(line);
    assert.ok(sound.voiced,'Missing voice '+line);
    const [t, duration]=bank.cues[line.replace(/\n/g,'')];
    assert.ok(t>=previousEnd && duration>.1,'Invalid slice '+line);
    previousEnd=t+duration;
}
console.log('Checked all '+cues.length+' dialogue, note and inventory recordings');
const a = new Chapter({});
const step = frames => {for(let i=0;i<frames;i++)a.tick(1/60)};
function interact(stage) {
    assert.equal(a.stage, stage);
    a.tap('KeyE');
    if(!stage){
        for(let j=0;j<4;j++){
            assert.equal(a.mode,'intro');assert.equal(a.line,j);assert.equal(a.lines[j],prologue[j]);a.tap('KeyE');
        }
    }
    for(let i=0;i<900 && a.mode==='play';i++)step(1);
    assert.equal(a.mode, 'talk');
    while(a.mode==='talk'&&a.stage===stage)a.tap('KeyE');
    assert.equal(a.stage, stage+1);
}
a.tap('Digit2');a.tap('Numpad2');
assert.equal(a.mode,'title');
for(let i=0;i<5;i++)interact(i);
assert.equal(itemsAt[a.stage],3);
step(670);
assert.equal(a.mode,'death');
a.tap('Enter');
assert.equal(a.hp,3);
assert.equal(a.stage,5);
a.key('KeyA');step(17);a.key('KeyA',false);
assert.equal(a.enemy,'windup');
a.tap('KeyJ');step(20);
interact(6);
assert.equal(itemsAt[a.stage],4);
a.sound.loadVoices(bank);
a.tap('KeyB');
for(let i=0;i<4;i++){
    a.tap('ArrowRight');
    assert.equal(a.selected,i);
    assert.ok(a.sound.voiced);
    a.tap('KeyR');
    assert.equal(a.sound.line,relics[i].join('｜').replace(/\n/g,''));
}
a.tap('Escape');
assert.equal(a.mode,'play');
assert.ok(!a.sound.voiced);
a.tap('KeyB');a.tap('ArrowLeft');a.tap('KeyB');
a.hp=2;
function continueToStreet(){
    const selected=a.selected,hp=a.hp;
    interact(7);
    assert.equal(a.mode,'talk');
    assert.equal(a.street.step,0);assert.equal(a.inventorySize,4);
    assert.equal(a.selected,selected);assert.equal(a.hp,hp);
    assert.equal(a.sound.line,streetLines[0][0]);
}
continueToStreet();
a.tap('KeyE');a.tap('KeyE');a.tap('KeyE');a.tap('Escape');a.tap('KeyR');
assert.equal(a.mode,'title');
assert.equal(a.stage,0);
a.stage=5;
a.startFight(true);
for(let i=0;i<90 && a.enemy==='approach';i++)step(1);
assert.equal(a.enemy,'windup');
step(43);
a.key('KeyS');a.tap('Space');step(15);a.key('KeyS',false);
assert.equal(a.hp,3);
assert.ok(a.stamina<100);
let passed=0;
for(const stage of [1,2,3,4,7]){
    a.stage=stage;
    for(let x=a.goal[0]-130;x<=a.goal[0]+(stage===3?655:300);x+=32){
        for(let y=120;y<=285;y+=36){
            if(!a.can(x,y))continue;
            a.stop();a.mode='play';a.x=x;a.y=y;a.walkTo(...a.goal,true);
            for(let i=0;i<790 && a.mode==='play' && a.auto;i++)step(1);
            assert.equal(a.mode,'talk','route from '+x+','+y+' at stage '+stage);
            passed++;
        }
    }
}
console.log('Chapter, retry, dodge, pickups and '+passed+' routes passed');
function startFromSanctuary(){
    a.reset();
    for(let i=0;i<5;i++)interact(i);
    for(let i=0;i<180&&a.enemy==='approach';i++)step(1);
    assert.equal(a.enemy,'windup');
    a.tap('KeyJ');step(20);
    interact(6);
    continueToStreet();
}
for(const reverse of [false,true]){
    startFromSanctuary();
    const s=a.street;
    const confirm=()=>a.tap('KeyE');
    const read=i=>{
        if(a.mode==='play'){
            confirm();
            for(let n=0;n<1450&&a.mode==='play'&&a.auto;n++)step(1);
        }
        if(i===14){
            assert.equal(a.mode,'seal');a.tap('ArrowLeft');a.tap('Escape');confirm();
            a.tap('ArrowLeft');a.tap('ArrowDown')
        }
        assert.equal(a.mode,'talk',JSON.stringify([i,a.mode,s.step,a.x,a.y,a.goal,a.toast]));
        assert.equal(a.lines,streetLines[i]);
        while(a.mode==='talk'){assert.ok(a.sound.voiced);confirm()}
    };
    for(const i of [0,1,2,...(reverse?[4,3]:[3,4]),5,6,7,8,9,10,11,12,13,14,15]){
        if(reverse&&i===4){a.walkTo(...landmarks[i],false);step(380)}
        read(i);
        if(i===5){
            assert.equal(a.mode,'bells');confirm();assert.equal(s.rope,0);
            a.tap('ArrowRight');confirm();a.tap('Escape');read(5);
            a.tap('ArrowLeft');confirm();a.tap('ArrowLeft');confirm();
            assert.equal(s.step,6);
        }
        if([1,7,11].includes(i)){
            const before=s.marks;
            assert.ok(s.battle);
            if(!reverse){
                step(1000);assert.equal(a.mode,'death');confirm();assert.equal(s.marks,before);
            }
            for(let j=0;j<960&&s.battle;j++){
                if(i===11&&a.enemy==='windup'&&a.timer<.085&&a.dash<=0)a.tap('Space');
                if((a.enemy==='windup'&&i!==11||a.enemy==='recover')&&Math.hypot(a.x-a.ex,a.y-a.ey)<35)a.tap('KeyJ');
                step(1);
            }
            assert.equal(s.marks,before+1,JSON.stringify([i,a.mode,s.health,a.x,a.ex]));
        }
        if(i===13){
            a.tap('KeyB');assert.equal(a.selected,4);assert.ok(a.sound.voiced);a.tap('KeyB')
        }
    }
    assert.equal(a.mode,'end');assert.equal(s.marks,3);
    confirm();assert.equal(a.mode,'talk');assert.equal(a.forest.step,0);assert.equal(a.inventorySize,5);
    forestRun(reverse);
}
console.log('Street passed: both clue orders, bells, 3 retries, 3 marks, seal, exit');
startFromSanctuary();
while(a.mode==='talk')a.tap('KeyE');
for(const i of [16,17,18]){
    a.walkTo(...landmarks[i],false);
    for(let n=0;n<1600&&a.path.length;n++)step(1);
    assert.equal(a.street.near(a.x,a.y),i);
    a.tap('KeyE');
    assert.equal(a.lines,streetLines[i]);assert.ok(a.sound.voiced);
    a.tap('KeyE');assert.equal(a.street.step,1);
}
assert.equal(a.street.seen.size,3);
console.log('All three optional traces reachable without advancing the main story');

function forestRun(reverse){
    const f=a.forest;
    const confirm=()=>a.tap('KeyE');
    const go=(i)=>{
        a.walkTo(...sites[i],false);
        for(let n=0;n<1500&&a.path.length;n++)step(1);
        assert.ok(Math.hypot(a.x-sites[i][0],a.y-sites[i][1])<27,'walk to '+i+' at '+[a.x,a.y]);
    };
    const read=i=>{
        if(a.mode==='play'){
            confirm();
            for(let n=0;n<1450&&a.mode==='play'&&a.auto;n++)step(1);
        }
        assert.equal(a.mode,'talk',JSON.stringify([i,a.mode,f.step,a.x,a.y,a.goal,a.toast]));
        assert.equal(a.lines,forestLines[i]);
        while(a.mode==='talk'){assert.ok(a.sound.voiced);confirm()}
    };
    assert.ok(!a.can(669,205));
    for(const i of [0,1,2,3,...(reverse?[6,4,5]:[4,5,6]),7,8,9,10,11,12,13]){
        if(reverse&&i===6)go(6);
        if(reverse&&[1,3,10].includes(i)){
            const index={1:14,3:15,10:16}[i],before=f.step;
            go(index);read(index);assert.equal(f.step,before);
        }
        read(i);
        if(i===7){
            assert.equal(f.north&&f.south,true);assert.equal(a.mode,'gears');
            confirm();a.tap('Escape');confirm();assert.equal(a.mode,'gears');
            a.tap('KeyR');
            if(reverse){
                for(const x of [130,254,192,192])a.pointer(1,x,112,'down',true);
            }else{
                a.tap('KeyA');confirm();a.tap('KeyA');confirm();a.tap('KeyA');confirm();confirm();
            }
            assert.equal(a.mode,'play');assert.equal(f.lowered,true);assert.ok(a.can(669,205));
        }
        if([1,4,11].includes(i)){
            const before=f.wins;
            assert.ok(f.battle);
            if(!reverse){
                step(1200);assert.equal(a.mode,'death');confirm();
                assert.equal(f.wins,before);assert.equal(f.health,f.duel.hp);
            }
            const patterns=new Set();
            for(let n=0;n<2400&&f.battle&&a.mode==='play';n++){
                if(a.enemy==='windup'){
                    patterns.add([f.sweep,f.chain].join());
                    if(a.timer<.145&&a.dash<=0){
                        const k=a.ex<a.x?'KeyA':'KeyD';
                        a.key(k);a.tap('Space');a.key(k,false)
                    }
                }
                if(a.enemy==='recover'&&a.timer<(f.enraged?.62:.85)&&a.attack<=0){
                    if(Math.hypot(a.x-a.ex,a.y-a.ey)<38)a.tap('KeyJ');
                    else a.walkTo(a.ex,a.ey,false)
                }
                step(1);
            }
            assert.equal(f.wins,before+1,JSON.stringify([i,a.mode,f.health,a.x,a.ex,a.stamina]));
            if(i===11)assert.equal(patterns.size,4);
        }
    }
    assert.equal(a.mode,'end');assert.equal(f.seen.size,reverse?3:0);assert.equal(f.wins,3);
    confirm();assert.equal(a.mode,'title');assert.equal(a.forest,null);
    console.log('Forest passed: '+(reverse?'south first, touch gears and optional traces':'north first, keyboard gears and 3 retries'));
}

// Twenty-four frames to turn a page, forty-two to notice a new goal. No
// detours, deaths or idle time. Advance the actual game clock in 1/60 s steps.
function timeStory(){
    a.reset();a.sound.loadVoices(bank);
    const count={voice:0,travel:0,combat:0,interaction:0,puzzle:0};
    const wait=(kind,frames)=>{count[kind]+=frames;step(frames)};
    const total=()=>Math.round(Object.values(count).reduce((x,y)=>x+y,0)/60);
    const press=k=>a.tap(k);
    const confirm=()=>press('KeyE');
    confirm();
    for(let i=0;i<4;i++){
        assert.equal(a.line,i);
        const duration=Math.ceil(a.sound.duration*60);
        wait('voice',duration);
        while(a.mode==='intro'&&a.line===i)wait('interaction',1);
    }
    let pages=0,first=0;
    for(let loops=0;loops<20000;loops++){
        if(a.mode==='talk'){
            assert.ok(a.sound.duration>0);
            pages++;
            wait('voice',Math.ceil(a.sound.duration*60));wait('interaction',24);confirm();
        }else if(a.mode==='end'){
            if(a.forest)break;
            first=total();wait('interaction',60);confirm();
        }else if(['gears','bells','seal'].includes(a.mode)){
            wait('puzzle',180);
            const keys={gears:'aeaeaee',bells:'deaeae',seal:'aas'}[a.mode];
            for(const k of keys){wait('puzzle',35);press('Key'+k.toUpperCase())}
        }else if(a.mode==='play'&&!a.fighting){
            wait('interaction',42);confirm();
            for(let n=0;n<1500&&a.auto;n++)wait('travel',1);
        }else if(a.mode==='play'){
            const f=a.forest;
            if(a.enemy==='windup'&&a.timer<.14&&a.dash<=0){
                const key=a.x>a.ex?'KeyA':'KeyD';
                a.key(key);press('Space');a.key(key,false)
            }
            if(a.enemy==='recover'&&a.timer<(f?.enraged?.62:.7)&&a.attack<=0){
                if(Math.hypot(a.x-a.ex,a.y-a.ey)<(f?38:34))press('KeyJ');
                else a.walkTo(a.ex,a.ey,false);
            }
            wait('combat',1);
        }else throw new Error('unexpected mode '+[a.mode,a.stage,a.street?.step,a.forest?.step]);
    }
    assert.equal(a.mode,'end');assert.equal(a.forest?.wins,3);assert.equal(pages,91);
    console.log('Timed simulation, seconds',Object.fromEntries(Object.entries(count).map(([k,v])=>[k,Math.round(v/60)])),
        'first including intro',first,'second',total()-first,'total',total());
}
timeStory();

assert.equal(a.forestUnlocked,true);
a.tap('Enter');assert.equal(a.mode,'title');
a.tap('Digit2');assert.equal(a.forest?.step,0);
assert.equal(a.inventorySize,5);assert.equal(a.mode,'talk');
a.reset();a.tap('Enter');step(45);a.tap('KeyR');assert.equal(a.elapsed,0);
a.tap('Escape');assert.equal(a.lines,events[0]);
a.reset();a.mode='play';a.stage=1;
a.tap('KeyJ');step(10);a.tap('Space');
assert.equal(a.buffered,'dash');step(4);
assert.ok(a.dash>0);assert.ok(a.invuln>0);assert.ok(a.attack<=0);
step(7);a.tap('KeyJ');assert.equal(a.buffered,'swing');
step(5);assert.ok(a.attack>0);assert.ok(a.dash<=0);
console.log('Chapter unlock, replay, skip, dodge cancel and buffered swing passed');
