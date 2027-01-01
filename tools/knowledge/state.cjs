'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {randomUUID} = require('node:crypto');
const {kb, abs, hash, scan, read, sorted} = require('./scan.cjs');
const ledger = kb + '/reviews.json';
const folder = kb + '/generated/';

function serialize(value) {
    // One record per line keeps diffs local, even for references into a long chapter.
    const rows = Object.entries(sorted(value)).map(([key, item]) =>
        '  ' + JSON.stringify(key) + ': ' + JSON.stringify(item));
    return '{\n' + rows.join(',\n') + '\n}\n';
}

function catalog(entries) {
    const labels = {topics:'专题', chapters:'分章导航', characters:'人物', organizations:'组织',
        locations:'地点', items:'物品'};
    const groups = new Map(Object.keys(labels).map(key => [key, []]));
    for (const [id, {title, file}] of Object.entries(entries)) {
        if (id === 'navigation') continue;
        const parts = id.split('/');
        const key = parts[0] === 'topics' ? (parts.length > 2 ? 'chapters' : 'topics') : parts[1];
        if (!groups.has(key)) groups.set(key, []);
        const href = path.posix.relative(folder, file).replace(/ /g, '%20');
        groups.get(key).push('[' + title.replace(/[[\]]/g, '\\$&') + '](' + href + ')');
    }
    const sections = ['# 专题与重点档案', '[返回 AI 阅读导航](../../README.md) · 本页随索引重建，含剧情剧透。'];
    for (const [key, links] of groups) {
        if (!links.length) continue;
        sections.push('## ' + (labels[key] || key) + '（' + links.length + '）');
        for (let i = 0; i < links.length; i += 6) sections.push(links.slice(i,i+6).join(' · '));
    }
    return sections.join('\n\n') + '\n';
}

function generated(data) {
    return {
        'catalog.md':catalog(data.entries),
        'sources.json':serialize(data.sources),
        'entries.json':serialize(data.entries),
        'locations.json':serialize(data.locations),
        'references.json':serialize(data.refs),
        'frames.json':serialize(Object.fromEntries(data.frames.map(({file, ...frame}) => [file, frame])))
    };
}

function differences(old, current) {
    return [...new Set([...Object.keys(old), ...Object.keys(current)])].sort()
        .filter(k => old[k] !== current[k]);
}

function indexStatus(data) {
    const outdated = [];
    let changes = null;
    for (const [name, expected] of Object.entries(generated(data))) {
        try {
            const existing = read(folder + name);
            if (existing === expected) continue;
            if (name === 'sources.json') {
                const before = JSON.parse(existing);
                const hashes = index => Object.fromEntries(Object.entries(index).map(([file, info]) => [file,info.hash]));
                changes = differences(hashes(before),hashes(data.sources))
                    .map(file => ({file, state:!data.sources[file] ? '已移除' : !before[file] ? '新增' : '内容变化'}));
            }
        } catch { /* A missing or damaged index is never consulted for answers. */ }
        outdated.push(name);
    }
    return {outdated, changes};
}

function loadReviews() {
    if (!fs.existsSync(abs(ledger))) return {};
    const rows = JSON.parse(read(ledger));
    const record = o => !!o && typeof o === 'object' && !Array.isArray(o);
    if (!record(rows) || Object.values(rows).some(v => !record(v) || typeof v.entry !== 'string' ||
        !record(v.sources) || Object.values(v.sources).some(h => typeof h !== 'string'))) {
        throw Error('复核记录格式无效');
    }
    return rows;
}

// A token represents the exact text and source versions shown before review.
function reviews(data, previous) {
    const result = {};
    for (const [id, entry] of Object.entries(data.entries)) {
        const doc = data.docs.get(entry.file);
        const row = {entry:entry.hash, sources:data.dependencies[id]};
        const old = previous[id];
        const blockers = [...doc.broken];
        for (const file of Object.keys(row.sources)) {
            if (data.badSources.has(file)) blockers.push('需核实来源 ' + file);
        }
        if (!doc.headings.length || !entry.aliases.length) blockers.push('缺标题或检索词');
        if (id !== 'navigation' && !Object.keys(row.sources).some(p => p.startsWith('requirements/'))) {
            blockers.push('缺少设计来源');
        }
        const changed = old ? differences(old.sources, row.sources) : [];
        const reason = blockers.length ? '需修复' : !old ? '待初审' :
            old.entry !== row.entry || changed.length ? '待复核' : '已复核';
        const token = hash(JSON.stringify([id, row]));
        result[id] = {reason, token, blockers, changed, row};
    }
    return result;
}

function status(data) {
    let previous = {}, warning;
    try { previous = loadReviews(); }
    catch (err) { warning = '无法读取 ' + ledger + '，请从已知有效版本恢复。' + err.message; }
    const report = reviews(data, previous);
    const removed = Object.keys(previous).filter(id => !data.entries[id]);
    return {index:indexStatus(data), warning, report, removed};
}

// Stage in the destination directory. If a guard or rename fails, leave the last good file intact.
function write(file, text, guard) {
    const dest = abs(file);
    fs.mkdirSync(path.dirname(dest), {recursive:true});
    const tmp = dest + '.' + randomUUID() + '.tmp';
    try {
        fs.writeFileSync(tmp, text, {flag:'wx'});
        if (guard) guard();
        fs.renameSync(tmp, dest);
    } finally {
        if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
    }
}

function build(data) {
    const updated = [];
    for (const [name, content] of Object.entries(generated(data))) {
        const file = folder + name;
        if (fs.existsSync(abs(file)) && read(file) === content) continue;
        write(file, content);
        updated.push(name);
    }
    return updated;
}

function review(data, args) {
    if (!args.length) throw Error('需逐项指定 条目ID@版本，例如从 status --all 取得的版本。请先回读对应原文。');
    const selected = args.map(arg => {
        const at = arg.lastIndexOf('@');
        if (at <= 0 || !/^[a-f0-9]{64}$/.test(arg.slice(at+1))) throw Error('需要完整的 条目ID@版本');
        return [arg.slice(0,at),arg.slice(at+1)];
    });
    function verify(snapshot) {
        const rows = reviews(snapshot, {});
        for (const [id, version] of selected) {
            const entry = rows[id];
            if (!entry || entry.token !== version) throw Error(id + ' 不存在或版本变化，需重新核对');
            if (entry.blockers.length) throw Error(id + ' 无法确认，' + entry.blockers.join('、'));
        }
        return rows;
    }
    const records = verify(data);
    // No wildcard or implicit acknowledgement. Concurrent writers must not lose other reviews.
    const lock = abs(ledger + '.lock');
    const handle = fs.openSync(lock, 'wx');
    try {
        const current = loadReviews();
        for (const [id] of selected) current[id] = records[id].row;
        write(ledger, serialize(current), () => verify(scan()));
    } finally {
        fs.closeSync(handle);
        fs.unlinkSync(lock);
    }
    return selected.length;
}

module.exports = {build, status, review};
