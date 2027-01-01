'use strict';

// Paths in the index are relative to the project, including on Windows.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const kb = 'ai/knowledge';
const projectRules = ['AGENTS.md', 'nywm_prj.md', 'nywm_Engineering.md'];
const artManifest = 'source-assets/nywm_ArtManifest.md';
const artGuides = new Map([
    [artManifest, '美术素材清单'],
    ['source-assets/README.md', '源素材管理'],
    ['source-assets/templates/asset/README.md', '制作记录模板']
]);
const artStorage = new Set(['drafts', 'temp', 'source', 'final', 'history']);
const abs = file => path.join(root, file);
const hash = data => createHash('sha256').update(data).digest('hex');
const sorted = object => Object.fromEntries(Object.keys(object).sort().map(key => [key, object[key]]));
const normalize = text => text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
const read = file => normalize(fs.readFileSync(abs(file), 'utf8'));
const textFile = /\.(?:md|json|html?|svg|txt|csv|ts|js|cjs)$/i;

function files(dir, include) {
    const list = [];
    for (const entry of fs.readdirSync(abs(dir), {withFileTypes:true})) {
        const file = dir + '/' + entry.name;
        if (entry.name === '.git' || (include && !include(file, entry))) continue;
        if (entry.isDirectory()) list.push(...files(file, include));
        else if (entry.isFile()) list.push(file);
        else throw Error('请核实非普通文件 ' + file);
    }
    return list.sort();
}

// Discover new groups independently of links in the manifest. Skip the artwork itself.
function includeArtDoc(file, entry) {
    if (file.startsWith('source-assets/art/')) {
        return entry.isDirectory() ? !artStorage.has(entry.name.toLowerCase()) : entry.name === 'README.md';
    }
    if (!entry.isDirectory()) return artGuides.has(file);
    return file === 'source-assets/art' || [...artGuides.keys()].some(doc => doc.startsWith(file + '/'));
}

function topicFor(file) {
    if (file.startsWith('source-assets/')) return '00_art';
    return file.match(/^requirements\/([^/]+)\//)?.[1];
}

function role(file) {
    if (artGuides.has(file)) return artGuides.get(file);
    if (file.startsWith('source-assets/art/')) return '制作记录';
    if (file.includes('/history/') || file.endsWith('/nywm_EquipmentAtlas.png')) return '历史参考';
    if (file.includes('/current/') || file.endsWith('/nywm_EquipmentAtlas_Pixel.png')) return '现用图';
    if (file.includes('/99_records/')) return '开发记录';
    if (file.endsWith('/sprites/roster.png')) return '全身总览';
    if (file.endsWith('/sprites/faces.png')) return '头像总览';
    if (file.endsWith('-study.png')) return '动作特写';
    if (file.endsWith('/sprites/index.json')) return '帧表清单';
    if (file.includes('/sprites/')) return '帧表';
    if (projectRules.includes(file)) return '项目规则';
    if (file.endsWith('/README.md')) return '目录';
    return file.endsWith('.md') ? '设计资料' : '配套资料';
}

function linkTarget(file, raw) {
    if (/^(?:[a-z]+:|\/)/i.test(raw)) return;
    const [base, anchor] = raw.split('#');
    const target = base ? path.posix.join(path.posix.dirname(file), base) : file;
    if (target.startsWith('../') || target === '..' || target.includes('\\')) return;
    return target.replace(/\/$/, '') + (anchor ? '#' + anchor : '');
}

function parseMarkdown(file, text) {
    const lines = text.split('\n');
    const headings = [], anchors = {}, items = [], assets = [], links = [];
    const aliases = new Set();
    let fence;
    for (const [index, line] of lines.entries()) {
        const n = index + 1;
        const mark = line.match(/^\s*(`{3,}|~{3,})/);
        if (mark) {
            if (!fence) fence = mark[1];
            else if (mark[1].startsWith(fence)) fence = undefined;
            continue;
        }
        if (fence) continue;
        const heading = line.match(/^(#{1,6})\s+(.+)/);
        if (heading) headings.push([n, heading[1].length, heading[2].trim()]);
        if (line.startsWith('**检索词**')) {
            for (const name of line.slice('**检索词**'.length).split(/[、，,；;]/)) {
                const alias = name.replace(/[`*]/g, '').trim();
                if (alias) aliases.add(alias);
            }
        }
        if (file === artManifest) {
            const asset = line.match(/^\|\s*`?([A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+)`?\s*\|/);
            if (asset) assets.push({id:asset[1], line:n});
        }
        const plain = line.replace(/`[^`]*`/g, '');
        for (const match of plain.matchAll(/<a\s+id=["']([^"']+)["']/gi)) anchors[match[1]] = n;
        const item = plain.match(/^\|\s*<a id="([^"]+)"><\/a>\s*([a-z]+\d+)\s*\|\s*([^|]+)/i);
        if (item) items.push({id:item[2], name:item[3].trim(), anchor:item[1], line:n});
        for (const match of plain.matchAll(/\]\(\s*<?([^\s)>]+)>?(?:\s+"[^"]*")?\s*\)/g)) {
            let raw = match[1];
            try { raw = decodeURIComponent(raw); } catch { /* literal percent sign */ }
            const target = linkTarget(file, raw);
            if (target) links.push({target, line:n});
        }
    }
    return {file, lines, headings, anchors, items, assets, links, aliases:[...aliases]};
}

function hasAnchor(doc, anchor) {
    if (Object.hasOwn(doc.anchors, anchor)) return true;
    const slug = s => s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_\s-]/gu, '').replace(/\s/g, '-');
    return doc.headings.some(([, , title]) => title === anchor || slug(title) === anchor);
}

function scan() {
    const sources = {}, entries = {}, locations = {}, refs = {}, docs = new Map(), problems = [];
    const badSources = new Set();
    const directories = new Set();
    function problem(file, message) {
        problems.push(file + message);
        badSources.add(file);
    }
    const materials = files('requirements');
    const artDocs = fs.existsSync(abs('source-assets')) ? files('source-assets', includeArtDoc) : [];
    const topicSources = [...materials, ...artDocs];
    const standaloneDocs = new Set([...projectRules, 'ai/README.md', ...artDocs].map(file => file.toLowerCase()));
    const articles = [kb + '/topics', kb + '/entities'].flatMap(dir =>
        fs.existsSync(abs(dir)) ? files(dir).filter(f => f.endsWith('.md')) : []);
    if (fs.existsSync(abs('ai/README.md'))) articles.push('ai/README.md');

    // Scan both raw and authored content. Never walk generated files or review records.
    const sprites = 'requirements/08_characters/sprites/index.json';
    let spriteText;
    for (const file of [...projectRules, ...topicSources, ...articles]) {
        for (let dir = path.posix.dirname(file); dir !== '.'; dir = path.posix.dirname(dir)) {
            directories.add(dir);
        }
        const data = textFile.test(file) ? read(file) : fs.readFileSync(abs(file));
        if (file === sprites) spriteText = data;
        const digest = hash(data);
        if (!file.startsWith('ai/')) {
            const kind = file.endsWith('.md') && !data.replace(/^#.*$/gm, '').trim() ? '待补充' : role(file);
            sources[file] = {kind, hash:digest};
        }
        if (file.endsWith('.md')) {
            const doc = parseMarkdown(file, data);
            docs.set(file, doc);
            const {headings, anchors, aliases, items, assets} = doc;
            locations[file] = {headings, anchors};
            if (items.length) locations[file].items = items;
            if (assets.length) locations[file].assets = assets;
            if (file.startsWith('ai/')) {
                const id = file === 'ai/README.md' ? 'navigation' : file.slice(kb.length + 1, -3);
                entries[id] = {file, title:headings[0]?.[2] || id, aliases, hash:digest};
            }
        }
    }
    const frames = [];
    if (sources[sprites]) {
        try {
            const {characters} = JSON.parse(spriteText);
            if (!Array.isArray(characters)) throw Error('characters');
            const seen = new Set();
            for (const [i, row] of characters.entries()) {
                const {id, name, file, chapter, kind} = row || {};
                if (![id, name, file].every(v => typeof v === 'string' && v.trim())) {
                    problem(sprites, ' 缺少编号、名称或文件名，记录 ' + (i + 1));
                    continue;
                }
                // Index both files under the same character and chapter.
                for (const image of row.closedFile ? [file, row.closedFile] : [file]) {
                    const target = linkTarget(sprites, image);
                    if (!sources[target] || !target.endsWith('.png')) problem(sprites, ' 缺失帧表 ' + image);
                    else if (seen.has(target)) problem(sprites, ' 重复帧表 ' + image);
                    else {
                        seen.add(target);
                        frames.push({id, name, file:target, chapter, kind});
                    }
                }
            }
        } catch {
            problem(sprites, ' 无法解析帧表索引');
        }
    }
    // Distinguish a reference from a semantic dependency. A link alone never authorizes edits.
    for (const doc of docs.values()) {
        doc.broken = [];
        for (const {target, line} of doc.links) {
            const [file, anchor] = target.split('#');
            const from = doc.file + ':' + line;
            if (!Object.hasOwn(refs, target)) refs[target] = [];
            if (refs[target].at(-1) !== from) refs[target].push(from);
            // On Windows existsSync alone would accept a wrong-case link with no digest.
            const indexed = /^(requirements|ai\/knowledge\/(entities|topics))(\/|$)/i.test(file) ||
                standaloneDocs.has(file.toLowerCase());
            const exists = indexed ? (docs.has(file) || Object.hasOwn(sources, file) || directories.has(file))
                : fs.existsSync(abs(file));
            if (!exists ||
                (anchor && docs.has(file) && !hasAnchor(docs.get(file), anchor))) {
                doc.broken.push(target);
                problem(doc.file, ':' + line + ' → ' + target);
            }
        }
    }

    // Direct links plus topic membership catch unlinked additions, removals and in-place image changes.
    // For linked articles use their text digest only, so cycles cannot cause recursive scans.
    const digests = {...Object.fromEntries(Object.entries(sources).map(([k,v]) => [k,v.hash])),
        ...Object.fromEntries(Object.values(entries).map(e => [e.file,e.hash]))};
    const dependencies = {};
    for (const [id, entry] of Object.entries(entries)) {
        const doc = docs.get(entry.file);
        const inputs = {};
        const topic = id.match(/^topics\/([^/]+)$/)?.[1];
        if (topic) {
            for (const file of topicSources) if (topicFor(file) === topic) inputs[file] = digests[file];
        }
        for (const {target} of doc.links) {
            const file = target.split('#')[0];
            if (file === entry.file) continue;
            if (Object.hasOwn(digests, file)) inputs[file] = digests[file];
            else if (directories.has(file)) {
                for (const source of topicSources) if (source.startsWith(file + '/')) inputs[source] = digests[source];
            } else if (/^(tools|assets)\//.test(file) && textFile.test(file) && fs.existsSync(abs(file))
                && fs.lstatSync(abs(file)).isFile() && fs.realpathSync(abs(file)).startsWith(root + path.sep)) {
                // Only explicitly cited project files, e.g. the voice exporter.
                inputs[file] = digests[file] = hash(read(file));
            }
        }
        dependencies[id] = sorted(inputs);
    }
    const uncovered = topicSources.filter(f => f !== 'requirements/README.md' && !entries['topics/' + topicFor(f)]);
    const listed = new Set(docs.get('requirements/README.md')?.links.map(l => l.target.split('#')[0]));
    const unlisted = materials.filter(f => f.endsWith('.md') && f !== 'requirements/README.md' && !listed.has(f));
    const registered = new Set(docs.get(artManifest)?.links.map(l => l.target.split('#')[0]));
    const unregistered = artDocs.filter(f => !artGuides.has(f) && !registered.has(f));
    return {sources:sorted(sources), entries:sorted(entries), locations:sorted(locations), refs:sorted(refs),
        frames, materials, artDocs, docs, dependencies, problems, badSources, uncovered, unlisted, unregistered};
}

module.exports = {scan, kb, abs, hash, read, sorted, topicFor};
