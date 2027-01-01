'use strict';

// All frames share one palette. raster.cjs starts each RGBA row with a filter byte.
function palette(frames, artwork) {
  const counts = new Map();
  for (const {data, width, height, stride} of frames) {
    for (let y = 0; y < height; y++) {
      for (let p = y * stride + 1, end = p + width * 4; p < end; p += 4) {
        if (data[p + 3] !== 255) throw Error('Composite GIF frames on an opaque background first');
        const rgb = data.readUInt32BE(p) >>> 8;
        counts.set(rgb, (counts.get(rgb) || 0) + 1);
      }
    }
  }
  // A detailed background can push sparse features (eyes, seam, rivets) out
  // of the palette. Optionally bank the sprite colors before ranking scenery.
  const fixed = new Set();
  for (const {data, width, height, stride} of artwork) {
    for (let y = 0; y < height; y++) {
      for (let i = y * stride + 1; i < y * stride + 1 + 4 * width; i += 4) {
        if (data[i + 3] === 255) fixed.add(data.readUInt32BE(i) >>> 8);
      }
    }
  }
  const colors = [...counts.keys()].sort((a, b) =>
    Number(fixed.has(b)) - Number(fixed.has(a)) || counts.get(b) - counts.get(a));
  const table = Buffer.alloc(256 * 3);
  const index = new Map();
  colors.slice(0, 256).forEach((rgb, i) => {
    table.writeUIntBE(rgb, i * 3, 3);
    index.set(rgb, i);
  });
  // Resolve each excess color once, independent of the frame or its position.
  for (const rgb of colors.slice(256)) {
    let best = Infinity, nearest = 0;
    for (let i = 0; i < table.length; i += 3) {
      const dr = (rgb >> 16) - table[i];
      const dg = ((rgb >> 8) & 255) - table[i + 1];
      const db = (rgb & 255) - table[i + 2];
      const distance = dr * dr + dg * dg + db * db;
      if (distance < best) { best = distance; nearest = i / 3; }
    }
    index.set(rgb, nearest);
  }
  return {table, index};
}

function lzw({data, width, height, stride}, index) {
  const clear = 256, end = 257;
  const dictionary = new Map(), bytes = [];
  let next = 258, bits = 9, buffer = 0, pending = 0;
  function emit(code) {
    buffer |= code << pending;
    pending += bits;
    while (pending >= 8) {
      bytes.push(buffer & 255);
      buffer >>>= 8;
      pending -= 8;
    }
    // The decoder adds its entry one code later than the encoder.
    if (bits < 12 && next === (1 << bits)) bits++;
  }
  emit(clear);
  let prefix;
  for (let y = 0; y < height; y++) {
    for (let p = y * stride + 1, limit = p + width * 4; p < limit; p += 4) {
      const pixel = index.get(data.readUInt32BE(p) >>> 8);
      if (prefix === undefined) { prefix = pixel; continue; }
      const key = (prefix << 8) | pixel;
      const match = dictionary.get(key);
      if (match !== undefined) { prefix = match; continue; }
      emit(prefix);
      if (next < 4096) dictionary.set(key, next++);
      else {
        emit(clear);
        dictionary.clear();
        next = 258;
        bits = 9;
      }
      prefix = pixel;
    }
  }
  emit(prefix);
  emit(end);
  if (pending) bytes.push(buffer);
  const blocks = [8]; // Minimum code size, then length-prefixed GIF sub-blocks.
  for (let i = 0; i < bytes.length; i += 255) {
    blocks.push(Math.min(255, bytes.length - i), ...bytes.slice(i, i + 255));
  }
  blocks.push(0);
  return Buffer.from(blocks);
}

const le16 = n => [n & 255, n >> 8];
module.exports = function encode(frames, durations, artwork = []) {
  if (!frames.length || frames.length !== durations.length) throw Error('Expected a duration per GIF frame');
  const {width, height} = frames[0];
  if (![width, height].every(n => Number.isInteger(n) && n > 0 && n <= 65535) ||
      frames.some(f => f.width !== width || f.height !== height)) throw Error('Invalid GIF frame dimensions');
  if (durations.some(ms => !Number.isInteger(ms / 10) || ms < 0 || ms > 655350))
    throw Error('Expected GIF durations in multiples of 10 ms');

  const {table, index} = palette(frames, artwork);
  const size = [...le16(width), ...le16(height)];
  const parts = [
    Buffer.from('GIF89a'), Buffer.from([...size, 0xf7, 0, 0]), table,
    Buffer.from([0x21, 0xff, 11]), Buffer.from('NETSCAPE2.0'), Buffer.from([3, 1, 0, 0, 0])
  ];
  const cache = new Map();
  frames.forEach((frame, i) => {
    // Each opaque image covers the canvas. Keep it visible until its successor.
    if (!cache.has(frame)) cache.set(frame, lzw(frame, index));
    parts.push(Buffer.from([0x21, 0xf9, 4, 4, ...le16(durations[i] / 10), 0, 0]),
               Buffer.from([0x2c, 0, 0, 0, 0, ...size, 0]), cache.get(frame));
  });
  parts.push(Buffer.from([0x3b]));
  return Buffer.concat(parts);
};
