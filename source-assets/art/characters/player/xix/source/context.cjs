'use strict';

// Review only. Read the exported pixels, including the two existing idle cells.
const fs = require('node:fs');
const path = require('node:path');
const sample = require('../../../../scenes/common/scene_sample/source/paper.cjs');
const { pools, castMask } = require('../../../../scenes/common/scene_sample/source/v02/light.cjs');
const { reload, cut, paper, blend, shade } = sample;
const { original } = require('./pre-v14.cjs');
const sprites = path.resolve(__dirname, '../../../../../../requirements/08_characters/sprites');
const draft = name => path.resolve(__dirname, '../drafts/CHR_XIX_IDLE_v01_' + name);
// reload resolves stems relative to the sample's drafts folder and reads RGBA8.
const read = stem => reload(path.relative(sample.dir, stem));
const save = (name, s) => fs.writeFileSync(draft(name) + '.png', s.png());
const { cell, anchor: [ax, ay] } = original();
const cast = [cell, ...['a', 'b', 'c'].map(letter => read(draft(letter)))];
for (const s of cast) {
  if (s.width !== 128 || s.height !== 128) throw Error('Expected one 128 × 128 idle cell');
}

// Project each candidate's silhouette onto the sunlit stones. Each heel has
// its own contact point, even when the stance or the forward foot changes.
function shadow(layer, s, x, y) {
  const solid = (u, v) => s.data[v * s.stride + 4 * u + 4] > 0;
  layer.A(x, y, () => {
    for (let v = 0; v < ay; ++v) {
      const height = ay - v;
      for (let u = 0; u < s.width; ++u) {
        if (solid(u, v)) layer.B(pools[2], u - ax + height * 0.76, height * 0.34, 2, 1);
      }
    }
    layer.O(pools[1], 0, -2, 21, 5);
    for (const side of [-1, 1]) {
      for (let v = ay; v >= ay - 10; --v) {
        const foot = [];
        for (let i = 1; i < 24; ++i) if (solid(ax + side * i, v)) foot.push(side * i);
        if (foot.length < 3) continue;
        const center = Math.round((foot[0] + foot.at(-1)) / 2);
        const radius = Math.ceil(foot.length / 2);
        layer.O(pools[0], center, v - ay, radius + 2, 2);
        layer.O(shade[4], center, v - ay, radius, 1);
        break;
      }
    }
  });
}

const scene = reload('v02/SC_SCENE_SAMPLE_ENV_v02');
if (scene.width !== 1280 || scene.height !== 720) throw Error('Check sample viewport');
const shadows = paper();
const X = [600, 686, 772, 858], Y = 490;
cast.forEach((s, i) => shadow(shadows, s, X[i], Y));
blend(scene, castMask(shadows.s));
cast.forEach((s, i) => scene.paste(s, X[i] - ax, Y - ay));
save('scene', scene);
save('scene_4x', cut(scene, [537, 380, 384, 144], 4));
const plain = reload('v02/checks/plain_env');
cast.forEach((s, i) => plain.paste(s, X[i] - ax, Y - ay));
save('plain', plain);

// Original, A, B, C, young knight. Nearest-neighbour scales are integral.
const knight = cut(read(path.join(sprites, 'boy')), [0, 0, 128, 128]);
const sheet = paper(1600, 720);
sheet.B('#777777', 0, 0, 1600, 720);
sheet.B('#5c5c5c', 0, 380, 1600, 340);
[...cast, knight].forEach((s, i) => {
  const center = i * 320 + 160;
  sheet.s.paste(s, center - 160, 12, 4, ax - 40, ay - 86, 80, 90);
  sheet.s.paste(s, center - 152, 400, 8, ax - 19, 19, 38, 40);
});
const { data, stride, width, height } = sheet.s;
for (let y = 0; y < height; ++y) {
  for (let i = y * stride + 1, end = i + width * 4; i < end; i += 4) {
    const luma = Math.round(0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]);
    data[i] = data[i + 1] = data[i + 2] = luma;
  }
}
save('gray', sheet.s);
