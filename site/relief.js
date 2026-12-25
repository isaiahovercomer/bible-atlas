/* 地形：公開的高程圖磚（AWS Terrain Tiles，Terrarium 格式）→ 平面地圖的山影，也供 3D 地球的立體地形使用。 */
(() => {
  'use strict';
  const URL_ = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
  const N = 256, cache = new Map();
  const lon = (z, x) => x / 2 ** z * 360 - 180;
  const lat = (z, y) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / 2 ** z))) * 180 / Math.PI;
  // Elevations of one tile. The sea floor is raised to 0; the Jordan valley and the Dead Sea keep their depth.
  function elevation(z, x, y) {
    const k = z + '/' + x + '/' + y;
    if (cache.has(k)) return cache.get(k);
    const p = fetch(URL_(z, x, y)).then(r => { if (!r.ok) throw new Error('dem ' + r.status); return r.blob(); }).then(createImageBitmap).then(im => {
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
  async function encoded(z, x, y) {
    // elevation server out of reach: flat land, so that the globe still opens
    const e = await elevation(z, x, y).catch(() => new Float32Array(N * N)), c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d'), im = g.createImageData(N, N), d = im.data;
    for (let i = 0; i < e.length; i++) { const v = e[i] + 32768; d[i * 4] = v >> 8; d[i * 4 + 1] = v & 255; d[i * 4 + 2] = (v % 1) * 256; d[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0);
    return new Promise((ok, no) => c.toBlob(b => b ? b.arrayBuffer().then(ok, no) : no(new Error('png')), 'image/png'));
  }
  // Hill shading: light from the north-west, drawn as brown shadow and white light on a transparent tile.
  function shade(cv, e, z, y) {
    const g = cv.getContext('2d'), im = g.createImageData(N, N), d = im.data;
    const m = 40075016 * Math.cos(lat(z, y + .5) * Math.PI / 180) / 2 ** z / N, k = 2.2 * Math.min(1, z / 7 + .2) * (z < 7 ? 2 ** ((7 - z) * .55) : 1) / m / 2;
    for (let j = 0, i = 0; j < N; j++) for (let q = 0; q < N; q++, i++) {
      const a = e[i + (q < N - 1 ? 1 : 0)] - e[i - (q ? 1 : 0)], b = e[i + (j < N - 1 ? N : 0)] - e[i - (j ? N : 0)];
      const s = (a + b) * k * ((q && q < N - 1) && (j && j < N - 1) ? 1 : 1.6), o = i * 4;      // >0: facing the light
      if (s > 0) { d[o] = d[o + 1] = 255; d[o + 2] = 250; d[o + 3] = Math.min(150, s * 210); }
      else { d[o] = 78; d[o + 1] = 58; d[o + 2] = 38; d[o + 3] = Math.min(135, -s * 190); }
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
