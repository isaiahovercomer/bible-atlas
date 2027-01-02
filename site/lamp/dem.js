/* 地形圖磚：高度藏在 PNG 的顏色裏（紅色差一格就是 256 公尺），所以直接拆檔案，不經過畫布。
   有些手機瀏覽器為了防追蹤，會在畫布讀出來的顏色加雜訊，平地就冒出尖塔。這裏把海底補平，也去掉來源裏孤立的尖點。 */
const Dem = (() => {
  const T = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n; });
  const crc = a => { let c = -1; for (const b of a) c = T[(c ^ b) & 255] ^ c >>> 8; return (c ^ -1) >>> 0; };
  const pipe = async (b, S) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(S)).arrayBuffer()), SIG = [137, 80, 78, 71, 13, 10, 26, 10];
  // → {w, h, px}，px 是 RGB；不是八位元、不交錯的 RGB 就回 null
  async function decode(buf) {
    const a = new Uint8Array(buf), v = new DataView(a.buffer, a.byteOffset, a.length); if (SIG.some((b, i) => a[i] !== b)) return null; let w, h, p = 8; const parts = [];
    while (p + 8 <= a.length) { const n = v.getUint32(p), t = String.fromCharCode(...a.subarray(p + 4, p + 8)), d = p + 8; if (t === 'IHDR') { w = v.getUint32(d); h = v.getUint32(d + 4); if (a[d + 8] !== 8 || a[d + 9] !== 2 || a[d + 12]) return null; } else if (t === 'IDAT') parts.push(a.subarray(d, d + n)); else if (t === 'IEND') break; p = d + n + 4; }
    const r = await pipe(new Blob(parts), new DecompressionStream('deflate')), s = w * 3, px = new Uint8Array(s * h); if (r.length < (s + 1) * h) return null;
    for (let y = 0; y < h; y++) {
      const f = r[y * (s + 1)], i = y * (s + 1) + 1, o = y * s;
      for (let x = 0; x < s; x++) {
        const l = x > 2 ? px[o + x - 3] : 0, u = y ? px[o + x - s] : 0, c = x > 2 && y ? px[o + x - s - 3] : 0; let q = 0;
        if (f === 1) q = l; else if (f === 2) q = u; else if (f === 3) q = l + u >> 1; else if (f === 4) { const e = l + u - c, A = Math.abs(e - l), B = Math.abs(e - u), C = Math.abs(e - c); q = A <= B && A <= C ? l : B <= C ? u : c; }
        px[o + x] = r[i + x] + q;
      }
    }
    return { w, h, px };
  }
  async function encode({ w, h, px }) {
    const s = w * 3, raw = new Uint8Array((s + 1) * h); for (let y = 0; y < h; y++) raw.set(px.subarray(y * s, y * s + s), y * (s + 1) + 1);
    const chunk = (t, d) => { const o = new Uint8Array(d.length + 12), v = new DataView(o.buffer); v.setUint32(0, d.length); for (let i = 0; i < 4; i++) o[4 + i] = t.charCodeAt(i); o.set(d, 8); v.setUint32(d.length + 8, crc(o.subarray(4, d.length + 8))); return o; }, H = new Uint8Array(13), hv = new DataView(H.buffer); hv.setUint32(0, w); hv.setUint32(4, h); H[8] = 8; H[9] = 2;
    return new Blob([new Uint8Array(SIG), chunk('IHDR', H), chunk('IDAT', await pipe(raw, new CompressionStream('deflate'))), chunk('IEND', new Uint8Array(0))]).arrayBuffer();
  }
  // 海底補到 0；細圖磚（一格四十公尺以內）裏比四周最高的還高出 60 公尺的單點，是壞資料
  function mend({ w, h, px }, z) {
    let hit = false; for (let i = 0; i < px.length; i += 3) if (px[i] < 128) { px[i] = 128; px[i + 1] = px[i + 2] = 0; hit = true; }
    if (z >= 12) { const at = (x, y) => { const i = (y * w + x) * 3; return px[i] * 256 + px[i + 1]; }; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const e = at(x, y); if (e - at(x - 1, y) < 60 || e - at(x + 1, y) < 60) continue; let top = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (a || b) top = Math.max(top, at(x + a, y + b)); if (e - top >= 60) { const i = (y * w + x) * 3; px[i] = top >> 8; px[i + 1] = top & 255; px[i + 2] = 0; hit = true; } } }
    return hit;
  }
  async function tile(buf, z) { try { const d = await decode(buf); return d && mend(d, z) ? await encode(d) : buf; } catch { return buf; } }
  return { decode, encode, mend, tile };
})();
if (typeof module !== 'undefined') module.exports = Dem;
