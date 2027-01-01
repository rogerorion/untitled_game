'use strict';

const {kb} = require('./scan.cjs');

const lower = s => s.toLowerCase();
const strip = s => s.replace(/<a\b[^>]*><\/a>/gi, '').replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/https?:\/\/[^\s]+/gi,'[外链]').replace(/[*`]/g,'').replace(/\s+/g, ' ').trim();

function snippet(text, at) {
    const start = Math.max(at - 42, 0);
    return (start ? '…' : '') + text.slice(start, start + 122) + (text.length > start + 122 ? '…' : '');
}

function find(data, report, query) {
    const [base, fragment] = lower(query).split('#');
    const q = fragment || base || '#';
    const terms = new Set([q]);
    const hits = new Map();
    const primary = new Set();
    const reverse = new Set();
    const byFile = new Map(Object.entries(data.entries).map(([id,e]) => [e.file, id]));
    function hit(file, line, rank, kind, text) {
        const key = file + ':' + line;
        if (hits.has(key) && hits.get(key).rank <= rank) return;
        const id = byFile.get(file);
        hits.set(key, {file, line, rank, kind, text, ...(id ? {id, state:report[id].reason} : {})});
    }
    function reference(target) {
        for (const from of data.refs[target] || []) reverse.add(from);
    }
    for (const [id, entry] of Object.entries(data.entries)) {
        const keys = [id, entry.title, ...entry.aliases].map(lower);
        const exact = keys.includes(q);
        if (!exact && !keys.some(key => key.includes(q))) continue;
        const entity = id.startsWith('entities/');
        const identity = lower(entry.title) === q || lower(id.split('/').at(-1)) === q ||
            (entity && lower(entry.title).split(/[（） ·]+/).includes(q));
        if (identity) {
            primary.add(entry.file);
            reference(entry.file);
        }
        hit(entry.file, 1, identity ? 0 : exact ? 2 : 5, entity ? '档案' : '专题', entry.title);
    }
    for (const [file, loc] of Object.entries(data.locations)) {
        if (fragment && base && !lower(file).endsWith(base)) continue;
        for (const item of loc.items || []) {
            if (lower(item.id) !== q && !lower(item.name).includes(q)) continue;
            const exact = lower(item.id) === q || lower(item.name) === q;
            if (exact) {
                terms.add(lower(item.id));
                terms.add(lower(item.name));
                reference(file + '#' + item.anchor);
            }
            hit(file, item.line, exact ? 0 : 3, '物品', strip(data.docs.get(file).lines[item.line-1]));
        }
        for (const [anchor, n] of Object.entries(loc.anchors)) {
            if (lower(anchor) !== q) continue;
            reference(file + '#' + anchor);
            hit(file, n, 1, '锚点', '#' + anchor);
        }
    }
    // Related keywords (e.g. “配装” in a weapon topic) are not interchangeable aliases.
    for (const frame of data.frames) {
        if (lower(frame.id) === q || lower(frame.name).includes(q)) {
            hit(frame.file, 0, 3, '帧表', [frame.name, frame.id, frame.kind].filter(Boolean).join(' · '));
        }
    }
    const matchedFiles = new Set();
    for (const [file,{kind}] of Object.entries(data.sources)) {
        if (!fragment && lower(file).includes(q)) {
            const exact = lower(file) === q || lower(file).endsWith('/' + q);
            hit(file, 0, exact ? 0 : kind === '现用图' ? 1 : file.endsWith('.md') ? 5 : 3, kind, '');
            matchedFiles.add(file);
        }
    }
    // Searching a document includes citations to any of its sections. An ID stays specific.
    for (const target of Object.keys(data.refs)) {
        if (matchedFiles.has(target.split('#')[0])) reference(target);
    }

    const expressions = [...terms].map(term => {
        const literal = term.replace(/[.*+?^$()|[\]{}\\]/g, '\\$&');
        return new RegExp(/^[a-z]+\d+$/i.test(term) ? '\\b' + literal + '\\b' : literal, 'i');
    });
    const score = text => {
        for (const expr of expressions) {
            const index = text.search(expr);
            if (index >= 0) return index;
        }
        return -1;
    };
    for (const [file,doc] of data.docs) {
        const knowledge = byFile.has(file);
        for (const [i,line] of doc.lines.entries()) {
            if (knowledge && (i === 0 || line.startsWith('**检索词**'))) continue;
            const n = i+1;
            const linked = reverse.has(file + ':' + n);
            const text = strip(line);
            const at = score(text);
            if (!linked && at < 0) continue;
            const heading = line.startsWith('#');
            hit(file, n, linked ? (knowledge ? 4 : 1) : heading ? 3 : knowledge ? 5 : 6,
                linked ? '引用' : heading ? '标题' : knowledge ? '知识' : '提及', snippet(text, at));
        }
    }
    // Surface topic and object guidance even when the raw document uses only a numeric ID.
    const matched = new Set([...hits.values()].filter(h => h.rank <= 3 || h.rank === 6).map(h => h.file));
    for (const file of matched) {
        const topic = file.match(/^requirements\/([^/]+)\//)?.[1];
        const owner = data.entries['topics/' + topic];
        if (owner) hit(owner.file, 1, 2, '专题', owner.title);
        if (!primary.has(file) || !file.startsWith(kb + '/')) continue;
        for (const {target, line} of data.docs.get(file).links) {
            if (!target.startsWith('requirements/') || data.docs.get(file).broken.includes(target)) continue;
            const [dest, anchor] = target.split('#');
            const doc = data.docs.get(dest);
            const n = anchor ? doc?.anchors[anchor] : 0;
            if (n || !matched.has(dest)) {
                const label = n && doc.headings.find(([at]) => at >= n && at <= n + 2);
                const role = data.sources[dest]?.kind;
                const image = role === '现用图' || role === '历史参考';
                hit(dest, n || 0, label || image ? 2 : 7, image ? role : '档案来源',
                    (label ? label[2] + ' · ' : anchor ? '#' + anchor + ' · ' : '') + file + ':' + line);
            }
        }
    }
    return [...hits.values()].sort((a,b) => a.rank - b.rank ||
        (a.file === b.file ? a.line - b.line : a.file < b.file ? -1 : 1));
}

module.exports = {find};
