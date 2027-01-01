// From the project root: node tools/checks/check-journey.cjs [path-to-typescript]
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const assert = require('node:assert/strict');
// Keep relative TypeScript overrides anchored at tools/ after moving the checks.
const requireFromTools = require('node:module').createRequire(require.resolve('../package.json'));
const ts = requireFromTools(process.argv[2] || 'typescript');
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
    const prefab = path => 'assets/Prefabs/' + path + '.prefab';
    const uuid = path => json(prefab(path) + '.meta').uuid;
    assert.equal(scene.filter(item => item.asset?.__uuid__ === uuid('entry/Journey')).length, 1);
    const journey = json(prefab('entry/Journey'));
    const app = journey.find(obj => obj.mapPrefab && obj.spritePrefab);
    const config = json('assets/Prefabs.meta').userData;
    assert.equal(config.isBundle, true);
    assert.equal(config.bundleName, 'prefabs');
    for (const key of ['worldRoot','interfaceRoot','music','voice','effects','status'])
        assert.ok(journey[app[key].__id__], 'Missing property '+key);
    assert.equal(app.spritePrefab.__uuid__,uuid('map/MapSprite'));
    assert.equal(app.effectPrefab.__uuid__,uuid('map/MapEffect'));
    assert.equal(app.mapPrefab.__uuid__,uuid('map/MapView'));
    const pages = ['Title','Prologue','Dialogue','Hud','Inventory','Pause','Settings','Result','Bells','Seal','Gears','Vigil'];
    const {pagePaths} = moduleFrom('assets/script/ui/PagePaths.ts');
    const paths = [...new Set(Object.values(pagePaths))];
    assert.deepEqual(paths.map(p => p.split('/').pop()).sort(), pages.sort());
    const startup = JSON.stringify([scene,journey]);
    for (const path of paths) {
        const name = path.split('/').pop();
        const file = prefab(path);
        assert.ok(files.includes(file.slice('assets/'.length)), 'Check bundle path and case: '+path);
        assert.ok(!startup.includes(uuid(path)), 'Static reference: '+path);
        const page = json(file);
        const children = page[page[0].data.__id__]._children.map(id=>page[id.__id__]._name);
        for (const id of ['Panels','Text','Details','Icons']) assert.ok(children.includes(id),name+' '+id);
        if (name === 'Settings') {
            const at = ref => page[ref.__id__];
            const view = at(page[0].data)._components.map(at).find(c => c.sliders);
            const names = ['Master','Music','Voice','Effects'];
            assert.deepEqual(view.sliders.map(ref => at(ref)._progress),[.7,1,1,1]);
            assert.deepEqual(view.values.map(ref => at(ref)._string),['70%','100%','100%','100%']);
            assert.deepEqual(view.sliders.map(ref => at(at(ref).node)._name),names);
            assert.deepEqual(view.values.map(ref => at(at(ref).node)._name),names.map(k => k+'Value'));
            for (const ref of view.sliders) {
                const slider = at(ref);
                assert.equal(slider.__type__,'cc.Slider');
                assert.equal(at(slider._handle).__type__,'cc.Sprite');
                assert.equal(at(at(slider._handle).node)._parent.__id__,slider.node.__id__);
            }
            for (const ref of [view.mute,view.back,view.volume]) assert.equal(at(ref).__type__,'cc.Button');
            assert.equal(at(view.volumeLabel)._string,'音量设置');
            assert.equal(at(view.muteLabel).__type__,'cc.Label');
        }
    }
    console.log('Scene, entry component, map bindings and '+pages.length+' bundle paths passed');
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
    const signature = json('tools/audio/audio-export.json');
    const {referenceMaster} = moduleFrom('assets/script/audio/AudioSettings.ts');
    assert.equal(signature.reference,referenceMaster);
    const source = createHash('sha256').update(Buffer.from(master.music,'base64')).update(Buffer.from(master.mp3,'base64'));
    assert.equal(source.digest('hex'),signature.source,'Audio master changed. Re-export clips.');
    const playback = createHash('sha256').update(fs.readFileSync(dir+'sound/score.mp3'));
    assert.deepEqual(Object.keys(cues).sort(),Object.keys(master.cues).sort());
    assert.equal(new Set(Object.values(cues).map(c=>c[0])).size,Object.keys(cues).length);
    for (const [line,[id,seconds]] of Object.entries(cues)) {
        assert.equal(seconds,master.cues[line][1]);
        const file = dir+'sound/'+id+'.mp3';
        playback.update(fs.readFileSync(file));
        assert.ok(fs.statSync(file).size > seconds*10000,file);
        assert.equal(json(file+'.meta').imported,true);
    }
    assert.equal(playback.digest('hex'),signature.playback,'Playback clips differ from the calibrated export');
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

async function checkPrefabs() {
    const opens = [], loads = [];
    let bundle, refs = 0;
    class Prefab {
        addRef() { refs++; }
        decRef() { refs--; }
    }
    const {JourneyAssets} = moduleFrom('assets/script/resource/JourneyAssets.ts', {
        Prefab,
        assetManager: {
            getBundle(name) { assert.equal(name,'prefabs'); return bundle; },
            loadBundle(name,done) { assert.equal(name,'prefabs'); opens.push(done); }
        }
    });
    const {journal, pause} = moduleFrom('assets/script/ui/PagePaths.ts').pagePaths;
    const old = new JourneyAssets(), current = new JourneyAssets();
    const missing = current.prefab(journal);
    opens.shift()(new Error('bundle unavailable'));
    await assert.rejects(missing,/prefabs:ui\/inventory\/Inventory bundle unavailable/);

    const first = old.prefab(journal), next = current.prefab(journal), other = current.prefab(pause);
    assert.equal(opens.length,1);
    bundle = {load(path,type,done) {
        assert.equal(type,Prefab);
        loads.push({path,done});
    }};
    opens.shift()(null,bundle);
    await new Promise(resolve=>setImmediate(resolve));
    assert.deepEqual(loads.map(job=>job.path).sort(),[journal,pause].sort());
    old.close();
    const item = new Prefab();
    loads.find(job=>job.path===journal).done(null,item);
    loads.find(job=>job.path===pause).done(new Error('missing'));
    await assert.rejects(first,/Cancelled/);
    await assert.rejects(other,/pause\/Pause missing/);
    assert.equal(await next,item);
    assert.equal(await current.prefab(journal),item);
    assert.equal(refs,1);
    const retry = current.prefab(pause);
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(loads.length,3);
    loads[2].done(null,new Prefab());
    await retry;
    assert.equal(refs,2);
    current.close();
    assert.equal(refs,0);
    console.log('Bundle and prefab deduplication, cancellation, retry and release passed');
}

checkScene();
checkAssets();
checkLifetime().then(checkPrefabs).catch(e=>{console.error(e);process.exitCode=1});
