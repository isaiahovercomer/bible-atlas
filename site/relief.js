/* 地形：公開的高程圖磚（AWS Terrain Tiles，Terrarium 格式）→ 平面地圖的山影，也供 3D 地球的立體地形使用。 */
(() => {
  'use strict';
  const URL_ = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
  // 常看的範圍用自己烘好的小檔（scripts/speed/dem.py），離得近、只有三分之一大；其他地方再向 AWS 拿
  const AREAS = [[0, 3, -180, -85, 180, 85], [4, 5, -22, 5, 75, 56], [6, 6, -11, 21, 62, 48], [7, 9, 33.8, 29.2, 36.6, 33.9]], tx = (lo, z) => Math.floor((lo + 180) / 360 * 2 ** z), ty = (la, z) => Math.floor((1 - Math.asinh(Math.tan(la * Math.PI / 180)) / Math.PI) / 2 * 2 ** z);
  const own = (z, x, y) => AREAS.some(([a, b, w, s, e, n]) => z >= a && z <= b && x >= tx(w, z) && x <= tx(e, z) && y >= ty(n, z) && y <= ty(s, z)), base_ = new URL('dem/', document.baseURI).href, ours = /^https?:/.test(base_) && !window.BA_DATA;
  const pull = async (z, x, y) => { if (ours && own(z, x, y)) try { const r = await fetch(`${base_}${z}/${x}/${y}.webp`); if (r.ok) return r; } catch (e) { /* 改向原站拿 */ } return fetch(URL_(z, x, y)); };
  const N = 256, cache = new Map();
  const lon = (z, x) => x / 2 ** z * 360 - 180;
  const lat = (z, y) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / 2 ** z))) * 180 / Math.PI;
  // Elevations of one tile. The sea floor is raised to 0; the Jordan valley and the Dead Sea keep their depth.
  function elevation(z, x, y) {
    const k = z + '/' + x + '/' + y;
    if (cache.has(k)) return cache.get(k);
    const p = pull(z, x, y).then(r => { if (!r.ok) throw new Error('dem ' + r.status); return r.blob(); }).then(createImageBitmap).then(im => {
      const c = document.createElement('canvas'); c.width = c.height = N;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, N, N);
      const d = g.getImageData(0, 0, N, N).data, e = new Float32Array(N * N);
      const w = lon(z, x), dx = (lon(z, x + 1) - w) / N, n = lat(z, y), dy = (lat(z, y + 1) - n) / N;
      for (let j = 0, i = 0; j < N; j++) {
        const la = n + dy * j, rift = la > 30.3 && la < 33.4;
        for (let q = 0; q < N; q++, i++) {
          let h = d[i * 4] * 256 + d[i * 4 + 1] + d[i * 4 + 2] / 256 - 32768;
          if (h < 0) { const lo = w + dx * q; if (!(rift && lo > 35.15 && lo < 35.95 && h > -460)) h = 0; }
          e[i] = h;
        }
      }
      return e;
    });
    cache.set(k, p); p.catch(() => cache.delete(k));
    if (cache.size > 160) cache.delete(cache.keys().next().value);
    return p;
  }
  // The same tile as a picture in the Terrarium encoding, for the 3D map.
  // A tile that fails would stay a pale patch on the globe: ask again, then enlarge the one above it; only with no connection at all is the land left flat.
  async function height(z, x, y) {
    for (let i = 0; i < 3; i++) { try { return await elevation(z, x, y); } catch (e) { if (navigator.onLine === false) break; await new Promise(f => setTimeout(f, 500 * (i + 1) ** 2)); } }
    if (!z) return new Float32Array(N * N); const p = await height(z - 1, x >> 1, y >> 1), e = new Float32Array(N * N), ox = (x & 1) * N / 2, oy = (y & 1) * N / 2;
    for (let j = 0, i = 0; j < N; j++) for (let q = 0; q < N; q++, i++) e[i] = p[(oy + (j >> 1)) * N + ox + (q >> 1)]; return e;
  }
  async function encoded(z, x, y) {
    const e = await height(z, x, y), c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d'), im = g.createImageData(N, N), d = im.data;
    for (let i = 0; i < e.length; i++) { const v = e[i] + 32768; d[i * 4] = v >> 8; d[i * 4 + 1] = v & 255; d[i * 4 + 2] = (v % 1) * 256; d[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0);
    return new Promise((ok, no) => c.toBlob(b => b ? b.arrayBuffer().then(ok, no) : no(new Error('png')), 'image/png'));
  }
  // Hill shading: light from the north-west, drawn as brown shadow and white light on a transparent tile.
  const TINT = [[-430, 185, 195, 164], [0, 198, 209, 178], [180, 214, 211, 174], [500, 230, 199, 158], [1000, 219, 166, 124], [1900, 201, 138, 100], [3200, 226, 211, 198], [4600, 246, 243, 239]];
  function shade(cv, e, z, y) {
    const g = cv.getContext('2d'), im = g.createImageData(N, N), d = im.data;
    const m = 40075016 * Math.cos(lat(z, y + .5) * Math.PI / 180) / 2 ** z / N, k = 2.2 * Math.min(1, z / 7 + .2) * (z < 7 ? 2 ** ((7 - z) * .55) : 1) / m / 2;
    for (let j = 0, i = 0; j < N; j++) for (let q = 0; q < N; q++, i++) {
      const a = e[i + (q < N - 1 ? 1 : 0)] - e[i - (q ? 1 : 0)], b = e[i + (j < N - 1 ? N : 0)] - e[i - (j ? N : 0)];
      const s = (a + b) * k * ((q && q < N - 1) && (j && j < N - 1) ? 1 : 1.6), o = i * 4;      // >0: facing the light
      // the land is tinted by its height (sage in the low places, apricot and terracotta in the hills, pale at the top); light and shadow lie over the tint
      const h = e[i]; let al = 0, r0 = 255, g0 = 255, b0 = 255;
      if (h !== 0) { let t = 1; while (t < TINT.length - 1 && TINT[t][0] < h) t++; const u = TINT[t - 1], v = TINT[t], f = Math.max(0, Math.min(1, (h - u[0]) / (v[0] - u[0]))); r0 = u[1] + (v[1] - u[1]) * f; g0 = u[2] + (v[2] - u[2]) * f; b0 = u[3] + (v[3] - u[3]) * f; al = h < 0 ? .72 : Math.min(1, h / 12) * .72; }
      const sa = s > 0 ? Math.min(.5, s * .8) : Math.min(.56, -s * .85), sr = s > 0 ? 255 : 92, sg = s > 0 ? 252 : 58, sb = s > 0 ? 246 : 44, A = sa + al * (1 - sa);
      if (A > 0) { d[o] = (sr * sa + r0 * al * (1 - sa)) / A; d[o + 1] = (sg * sa + g0 * al * (1 - sa)) / A; d[o + 2] = (sb * sa + b0 * al * (1 - sa)) / A; d[o + 3] = A * 255; }
    }
    g.putImageData(im, 0, 0);
  }
  function layer(L, pane) {
    const G = L.GridLayer.extend({
      createTile(c, done) {
        const cv = document.createElement('canvas'); cv.width = cv.height = N;
        const z = c.z - 1, n = 2 ** z, x = ((c.x % n) + n) % n;
        if (c.y < 0 || c.y >= n) { setTimeout(() => done(null, cv)); return cv; }
        elevation(z, x, c.y).then(e => { shade(cv, e, z, c.y); done(null, cv); }, () => done(null, cv));
        return cv;
      }
    });
    // one elevation tile covers 512 screen pixels: four times fewer downloads
    return new G({ pane, tileSize: 512, maxNativeZoom: 11, updateWhenIdle: true, keepBuffer: 1 });
  }
  window.BARelief = { elevation, encoded, layer };
})();
