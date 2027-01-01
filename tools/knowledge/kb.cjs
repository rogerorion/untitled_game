#!/usr/bin/env node
'use strict';

const {scan} = require('./scan.cjs');
const {build, status, review} = require('./state.cjs');
const {find} = require('./find.cjs');

const usage = [
    'node tools/knowledge/kb.cjs status [--all] [--json]   只读，列出差异和待复核条目',
    'node tools/knowledge/kb.cjs find 关键词 [--all] [--json]   只读，查当前原文与关联',
    'node tools/knowledge/kb.cjs build   仅生成索引',
    'node tools/knowledge/kb.cjs review 条目ID@版本 [...]   确认已回读的指定版本'
].join('\n');

function diagnostics(data, state) {
    const warnings = [...data.problems];
    if (state.warning) warnings.push(state.warning);
    if (state.index.outdated.length) warnings.push('索引缺失或过期，本次使用实时资料。需重建 ' + state.index.outdated.join('、'));
    for (const file of data.uncovered) warnings.push('未分配专题 ' + file);
    for (const file of data.unlisted) warnings.push('未在策划索引直接登记 ' + file);
    for (const file of data.unregistered) warnings.push('美术素材清单尚未链接制作记录 ' + file);
    for (const id of state.removed) warnings.push('已移除知识条目，保留原复核记录 ' + id);
    return warnings;
}

function main([command, ...args]) {
    if (!command || ['help','--help','-h'].includes(command)) return console.log(usage);
    const json = args.includes('--json');
    const all = args.includes('--all');
    const terms = args.filter(s => !['--json','--all'].includes(s));
    const query = terms.join(' ').trim();
    if (!['status','find','build','review'].includes(command) || (command === 'find' && !query) ||
        (command === 'status' && terms.length) || (command === 'build' && args.length)) throw Error(usage);

    const data = scan();
    if (command === 'build') {
        const updated = build(data);
        console.log('设计资料 %d 份，源素材文档 %d 份，知识条目 %d 个。%s。复核记录保持不变。',
            data.materials.length, data.artDocs.length, Object.keys(data.entries).length,
            updated.length ? '更新 ' + updated.join('、') : '索引已是最新');
        for (const issue of data.problems) console.warn('请核对 ' + issue);
        return;
    }
    if (command === 'review') {
        console.log('已记录 %d 项指定版本。', review(data, args));
        return;
    }
    const state = status(data);
    const issues = diagnostics(data, state);
    const entries = Object.entries(state.report);
    const pending = entries.filter(([,record]) => record.reason !== '已复核');
    const summary = {materials:data.materials.length, artDocs:data.artDocs.length, entries:entries.length, pending:pending.length};
    if (!json) {
        console.log('设计资料 %d 份，源素材文档 %d 份，知识条目 %d 个，待处理 %d 个。',
            summary.materials, summary.artDocs, summary.entries, summary.pending);
        for (const issue of issues) console.log('! ' + issue);
    }
    if (command === 'find') {
        const matches = find(data, state.report, query);
        const results = all ? matches : matches.slice(0, 20);
        if (json) return console.log(JSON.stringify({summary, issues, total:matches.length, results}, null, 2));
        for (const hit of results) {
            const stateLabel = hit.state ? ' · ' + hit.state : '';
            console.log('[' + hit.kind + stateLabel + '] ' + hit.file + (hit.line ? ':' + hit.line : '') +
                (hit.text ? '  ' + hit.text : ''));
        }
        if (!matches.length) console.log('没有直接命中，改用别称、编号或专题查原文。');
        if (matches.length > results.length) console.log('显示前 20 条，共 %d 条，可加 --all。',matches.length);
        return;
    }
    const rows = (all ? entries : pending).map(([id,{reason, token, changed, blockers}]) =>
        ({id, reason, version:id + '@' + token, changed, blockers}));
    if (json) return console.log(JSON.stringify({summary, issues, index:state.index, rows}, null, 2));
    for (const {file,state:kind} of state.index.changes || []) console.log(kind + ' ' + file);
    for (const row of rows) {
        console.log('[' + row.reason + '] ' + row.version);
        for (const file of row.changed) console.log('  来源或引用变化 ' + file);
        for (const note of row.blockers) console.log('  ' + note);
    }
}

try { main(process.argv.slice(2)); }
catch (error) {
    console.error('知识库操作未完成。' + error.message);
    process.exitCode = 1;
}
