import test from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { readFileSync } from 'node:fs';
const Dem = new Function(readFileSync(new URL('../site/lamp/dem.js', import.meta.url), 'utf8').replace(/if \(typeof module[^\n]*/, '') + ';return Dem')();
const make = f => { const px = new Uint8Array(16 * 16 * 3); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const e = f(x, y) + 32768, i = (y * 16 + x) * 3; px[i] = e >> 8; px[i + 1] = e & 255; px[i + 2] = (x * 7 + y) & 255; } return { w: 16, h: 16, px }; };
const high = ({ px }, x, y) => { const i = (y * 16 + x) * 3; return px[i] * 256 + px[i + 1] - 32768; };
test('地形圖磚：拆開再寫回去一點都不變', async () => { const a = make((x, y) => x * 20 + y), b = await Dem.decode(await Dem.encode(a)); assert.deepEqual(b.px, a.px); });
test('地形圖磚：五種濾波都解得對', async () => {
  const a = make((x, y) => x * y * 3 + 5), s = 48, row = []; for (let y = 0; y < 16; y++) { const t = y % 5; row.push(t); for (let x = 0; x < s; x++) { const v = a.px[y * s + x], l = x > 2 ? a.px[y * s + x - 3] : 0, u = y ? a.px[(y - 1) * s + x] : 0, c = x > 2 && y ? a.px[(y - 1) * s + x - 3] : 0, e = l + u - c, [A, B, C] = [l, u, c].map(k => Math.abs(e - k)); row.push((v - [0, l, u, l + u >> 1, A <= B && A <= C ? l : B <= C ? u : c][t]) & 255); } }
  const src = Buffer.from(await Dem.encode(a)), z = zlib.deflateSync(Buffer.from(row)), i = src.indexOf('IDAT') - 4, len = Buffer.alloc(4); len.writeUInt32BE(z.length);
  const b = await Dem.decode(Buffer.concat([src.subarray(0, i), len, Buffer.from('IDAT'), z, Buffer.alloc(4), src.subarray(src.indexOf('IEND') - 4)])); assert.deepEqual(b.px, a.px);
});
test('地形圖磚：海底補平，孤立的尖點去掉，真的山不動', async () => {
  const a = make((x, y) => x < 3 ? -40 : x === 8 && y === 8 ? 260 : x > 11 ? (x - 11) * 90 : 12), b = await Dem.decode(await Dem.tile(await Dem.encode(a), 13));
  assert.equal(high(b, 1, 5), 0); assert.equal(high(b, 8, 8), 12); assert.equal(high(b, 15, 4), 360);
  const same = await Dem.encode(make(() => 9)); assert.equal(await Dem.tile(same, 13), same);
});
