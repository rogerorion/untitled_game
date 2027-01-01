// Run from the project root. Only the offline character guide is written.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {loadImage, createCanvas} = require('@napi-rs/canvas');
const costumes = require('./costumes.cjs');
const documents = path.resolve(__dirname, '../../requirements/08_characters');
const source = process.argv[2] || 'E:/asserts_resources/俯视RPG成套素材/角色';
const read = name => fs.readFileSync(name, 'utf8');

function roster() {
    const md = read(path.join(__dirname, 'wardrobe.md')).replace(/\r/g, '');
    const people = [];
    const titles = ['权力来源','利益目标','与十九','任务类型','核心矛盾','外观与动作'];
    const sections = md.split(/^## /m).filter(section=>/^(?:.+角色|主角)\n/.test(section));
    assert.equal(sections.length,6);
    for (const section of sections) {
        const [title,...cards] = section.split(/^### /m);
        for (const card of cards) {
            const name = card.split('\n')[0].trim();
            const quote = card.match(/^> (.+)$/m)?.[1];
            const fields = [...card.matchAll(/^- \*\*(.+?)\*\*　(.+)$/gm)];
            assert.deepEqual(fields.map(f=>f[1]),titles,name);
            const outfits = costumes.filter(c=>c.name===name);
            assert.ok(quote && outfits.length,name);
            people.push({name,category:title.trim().replace(/角色$/,''),quote,
                details:fields.map(f=>f[2]),outfits,core:outfits[0].rank});
        }
    }
    assert.equal(people.length,38);
    assert.equal(people.filter(p=>p.core).length,8);
    assert.equal(people.flatMap(p=>p.outfits).length,40);
    assert.equal(new Set(people.map(p=>p.name)).size,38);
    assert.equal(new Set(costumes.map(c=>c.group)).size,6);
    assert.equal(new Set(costumes.filter(c=>c.group==='平民流民').map(c=>c.source)).size,1);
    return people.sort((a,b)=>(a.core||100)-(b.core||100));
}

// Read the artist's original four-frame strips as indexed sprite cells. Verify
// against each master so an atlas with a different layout cannot be substituted.
async function pixels(file) {
    const image = await loadImage(path.join(source,file));
    const ctx = createCanvas(image.width,image.height).getContext('2d');
    ctx.drawImage(image,0,0);
    return ctx;
}

async function cells(id) {
    const base = id+'-'+id;
    const full = await pixels(base+'.png');
    const coords = {Walk:[0,0], Sword:[1,0], Axe:[2,0], Pickaxe:[3,0], Watercan:[1,4], Hoe:[2,4], Dead:[0,7]};
    const palette = [], actions = {};
    for (const [action,[x,y]] of Object.entries(coords)) {
        actions[action] = [];
        const dirs = action==='Dead' ? [''] : ['_Down','_Left','_Right','_Up'];
        for (const [i,dir] of dirs.entries()) {
            const strip = await pixels(base+'_'+action+dir+'.png');
            assert.deepEqual(strip.getImageData(0,0,128,32).data,full.getImageData(128*x,32*(y+i),128,32).data);
            const frames = [];
            for (let f=0;f<4;f++) {
                const data = strip.getImageData(f*32,0,32,32).data;
                // Sparse rows, starting at the first visible column.
                const rows = [];
                for (let row=0;row<32;row++) {
                    let line='';
                    for (let col=0;col<32;col++) {
                        const offset=(32*row+col)*4;
                        if (!data[offset+3]) {line+=' '; continue;}
                        const color='#'+Buffer.from(data.slice(offset,offset+3)).toString('hex');
                        if (!palette.includes(color)) palette.push(color);
                        line+=String.fromCharCode(65+palette.indexOf(color));
                    }
                    if (line.trim()) rows.push([row,line.search(/\S/),line.trim()]);
                }
                frames.push(rows);
            }
            actions[action].push(frames);
        }
    }
    return {palette,actions};
}

(async()=>{
    const people = roster(), sheets={};
    for (const id of new Set(costumes.map(c=>c.source))) sheets[id]=await cells(id);
    assert.equal(Object.keys(sheets).length,5);
    const data=JSON.stringify({people,sheets}).replace(/</g,'\\u003c');
    const content = read(path.join(__dirname,'guide.html'))
        .replace('/* ACTORS */',()=>read(path.join(__dirname,'actors.js')))
        .replace('/* STAGE */',()=>read(path.join(__dirname,'stage.js')))
        .replace('/* DATA */',()=>data);
    fs.writeFileSync(path.join(documents,'untitled_characters_legacy.html'),content);
    console.log('Verified 5 sheets and 125 strips. Compiled 38 roles, 40 looks, 6 groups.');
})().catch(e=>{console.error(e);process.exitCode=1});
