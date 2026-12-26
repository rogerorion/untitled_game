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
const cues=events.flat().concat(notes.map(row=>row[2]),relics.map(row=>row.join('｜')));
assert.equal(cues.length,30);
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
    for(let i=0;i<900 && a.mode==='play';i++)step(1);
    assert.equal(a.mode, 'talk');
    while(a.mode==='talk')a.tap('KeyE');
    assert.equal(a.stage, stage+1);
}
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
interact(7);
assert.equal(a.mode,'end');
a.tap('Enter');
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
