'use strict';
const path = require('node:path');

// The v01–v14 studies compare against the old 12-column idle, including its blink in column 9.
const stem = path.resolve(__dirname, '../history/pre-v14/xix');
function original() {
  const {dir, reload, cut} = require('../../../../scenes/common/scene_sample/source/paper.cjs');
  const strip = reload(path.relative(dir, stem));
  if (strip.width !== 12 * 128 || strip.height !== 2 * 128) {
    throw Error('Expected the pre-v14 idle and walk sheet at ' + stem + '.png');
  }
  return {strip, cell: cut(strip, [0, 0, 128, 128]), anchor: [64, 105]};
}

module.exports = {original, file: stem + '.png'};
