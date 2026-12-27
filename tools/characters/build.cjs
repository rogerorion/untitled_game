// Rebuild the standalone viewer with Node only. Run from any working directory.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const people = require('./roster.cjs');
const documents = path.resolve(__dirname, '../../requirements');
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8').replace(/\r\n/g,'\n');
const index = read('../../requirements/untitled_characters.md').split('## 分章出场索引')[1].split('## 序章')[0];
const rows = index.split('\n').filter(line=>/^\| (序章|第一章|第二章)《/.test(line));
assert.equal(rows.length,3);
for(const [i,count] of [3,7,3].entries()){
  const names = people.filter(p=>p.chapter===i).map(p=>p.name);
  assert.equal(names.length,count);
  assert.deepEqual(names,rows[i].split('|')[2].trim().split('、'));
}
assert.equal(new Set(people.map(p=>p.id)).size,13);
assert.equal(people.length,13);
const slots = {
  DATA: JSON.stringify(people).replace(/</g,'\\u003c'),
  PIXELS: read('pixels.js'), FIGURES: read('figures.js'),
  LANDSCAPE: read('landscape.js'), VIEWER: read('viewer.js')
};
let html=read('atlas.html');
for(const [key,src] of Object.entries(slots)){
  const slot='/* '+key+' */';
  assert.equal(html.split(slot).length,2,slot);
  html=html.replace(slot,()=>src);
}
new (require('node:vm').Script)(html.split('<script>')[1].split('</script>')[0]);
fs.writeFileSync(path.join(documents,'untitled_characters.html'),html);
console.log('Built standalone guide for 13 characters (3 + 7 + 3).');
