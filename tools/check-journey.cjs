// From the project root: node tools/check-journey.cjs [path-to-typescript]
const fs = require('node:fs');
const assert = require('node:assert/strict');
const ts = require(process.argv[2] || 'typescript');
const read = path => fs.readFileSync(path, 'utf8');
const json = path => JSON.parse(read(path));
function moduleFrom(path, engine = {}) {
    const js = ts.transpileModule(read(path), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 }
    }).outputText;
    const exports = {};
    new Function('exports', 'require', js)(exports, name => {
        assert.equal(name, 'cc');
        return engine;
    });
    return exports;
}

function checkScene() {
    const files = fs.readdirSync('assets', {recursive:true}).map(f => f.replaceAll('\\', '/'));
    const scenes = files.filter(f => f.endsWith('.scene'));
    for (const file of files) {
        if (file.endsWith('.ts')) assert.match(file, /^script\/[^/]+\/.+\.ts$/);
        if (file.endsWith('.prefab')) assert.match(file, /^Prefabs\/[^/]+\/.+\.prefab$/);
    }
    assert.deepEqual(scenes, ['ChapterOne.scene']);
    const scene = json('assets/ChapterOne.scene');
    function prefab(name) {
        let folder = 'ui/' + name.toLowerCase();
        if (name === 'Journey') folder = 'entry';
        if (name.startsWith('Map')) folder = 'map';
        if (['Bells','Seal','Gears'].includes(name)) folder = 'ui/puzzles';
        return 'assets/Prefabs/' + folder + '/' + name + '.prefab';
    }
    const uuid = name => json(prefab(name) + '.meta').uuid;
    assert.equal(scene.filter(item => item.asset?.__uuid__ === uuid('Journey')).length, 1);
    const journey = json(prefab('Journey'));
    const app = journey.find(obj => obj.mapPrefab && obj.pages);
    for (const key of ['worldRoot','interfaceRoot','music','voice','effects','status'])
        assert.ok(journey[app[key].__id__], 'Missing property '+key);
    assert.equal(app.spritePrefab.__uuid__,uuid('MapSprite'));
    assert.equal(app.effectPrefab.__uuid__,uuid('MapEffect'));
    assert.equal(app.mapPrefab.__uuid__,uuid('MapView'));
    const pages = ['Title','Prologue','Dialogue','Hud','Inventory','Pause','Result','Bells','Seal','Gears'];
    assert.deepEqual(app.pages.map(p=>p.__uuid__).sort(),pages.map(uuid).sort());
    for (const name of pages) {
        const page = json(prefab(name));
        const children = page[page[0].data.__id__]._children.map(id=>page[id.__id__]._name);
        for (const id of ['Panels','Text','Details','Icons']) assert.ok(children.includes(id),name+' '+id);
    }
    console.log('Scene, entry component, prefab bindings and '+pages.length+' pages passed');
}

function checkAssets() {
    const dir = 'assets/resources/';
    const {maps} = moduleFrom('assets/script/map/MapData.ts');
    const size = file => {
        const data = fs.readFileSync(dir+'scenery/'+file+'.png');
        return [data.readUInt32BE(16),data.readUInt32BE(20)];
    };
    for (let i=0;i<4;i++) assert.deepEqual(size('intro'+i),[384,148]);
    for (const [name,map] of Object.entries(maps)) {
        assert.deepEqual(size(name),[1408,416]);
        const [width,height] = size(name+'Props');
        assert.ok(map.props.length && map.blocks.length && map.fires.length);
        for (const [,,x,y,w,h] of map.props) {
            assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=width && y+h<=height,name+' atlas');
        }
    }
    const master = json('assets/VigilVoices.json');
    const cues = json(dir+'sound/cues.json');
    assert.deepEqual(Object.keys(cues).sort(),Object.keys(master.cues).sort());
    assert.equal(new Set(Object.values(cues).map(c=>c[0])).size,Object.keys(cues).length);
    for (const [line,[id,seconds]] of Object.entries(cues)) {
        assert.equal(seconds,master.cues[line][1]);
        const file = dir+'sound/'+id+'.mp3';
        assert.ok(fs.statSync(file).size > seconds*10000,file);
        assert.equal(json(file+'.meta').imported,true);
    }
    assert.deepEqual(fs.readFileSync(dir+'sound/score.mp3'),Buffer.from(master.music,'base64'));
    console.log('Map bounds, prologue plates and '+Object.keys(cues).length+' imported voice clips passed');
}

async function checkLifetime() {
    const jobs = [];
    const {JourneyAssets} = moduleFrom('assets/script/resource/JourneyAssets.ts',{
        resources:{load(path,type,finish){jobs.push(finish)}}
    });
    const old = new JourneyAssets(), current = new JourneyAssets();
    let refs = 0;
    const asset = {addRef(){refs++},decRef(){refs--}};
    const first = old.load('music',Object);
    const second = current.load('music',Object);
    const third = current.load('music',Object);
    assert.equal(jobs.length,1);
    old.close();
    jobs.shift()(null,asset);
    await assert.rejects(first,/Cancelled/);
    assert.equal(await second,asset);
    assert.equal(await third,asset);
    assert.equal(refs,1);
    const error = current.load('failed',Object);
    jobs.shift()(new Error('missing'));
    await assert.rejects(error,/failed missing/);
    const retry = current.load('failed',Object);
    jobs.shift()(null,asset);
    await retry;
    assert.equal(refs,2);
    current.close();current.close();
    assert.equal(refs,0);
    console.log('Coalesced loading, late completion, retry and balanced releases passed');
}

checkScene();
checkAssets();
checkLifetime().catch(e=>{console.error(e);process.exitCode=1});
