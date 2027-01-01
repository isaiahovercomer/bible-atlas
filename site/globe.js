/* 3D 地球（MapLibre GL JS，BSD-3）。由 app.js 在第一次按「3D」時載入；時間軸、圖層、卡片都沿用主程式的狀態。 */
window.BAGlobe = async function (A) {
  'use strict';
  if (!document.querySelector('link[data-gl]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'vendor/maplibre-gl.css'; l.dataset.gl = 1; document.head.append(l); }
  if (!window.maplibregl) await A.script('vendor/maplibre-gl.js');
  const world = await A.load('world').catch(() => null);
  const M = window.maplibregl, box = document.getElementById('globe'), S = A.S;
  const F = (g, p) => ({ type: 'Feature', geometry: g, properties: p || {} }), FC = f => ({ type: 'FeatureCollection', features: f });
  const src = f => ({ type: 'geojson', data: FC(f || []) }), pt = (x, y) => ({ type: 'Point', coordinates: [x, y] });
  const dark = c => { const n = parseInt(c.slice(1), 16); return `rgb(${[n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v * .5)).join(',')})`; };
  // full-width brackets have no glyph: put the bracketed part on a second line instead
  const lab = s => s.replace(/（(.+?)）/g, '\n$1');
  M.addProtocol('dem', async q => { const [z, x, y] = q.url.replace('dem://', '').split('/').map(Number); return { data: await window.BARelief.encoded(z, x, y) }; });
  const dem = { type: 'raster-dem', tiles: ['dem://{z}/{x}/{y}'], tileSize: 256, maxzoom: 11, encoding: 'terrarium', attribution: 'Terrain: <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">AWS Terrain Tiles</a>' };
  const FONT = ['NotoSans'], BOLD = ['NotoSansBold'], SERIF = '"Noto Serif TC","Songti TC","PMingLiU",serif';
  const halo = { 'text-halo-color': 'rgba(255,255,255,.9)', 'text-halo-width': 1.6 };
  box.hidden = false; box.style.visibility = 'hidden';
  const map = new M.Map({
    container: box, center: [35.6, 31.9], zoom: 3, minZoom: .4, maxZoom: 11.5, maxPitch: 75, attributionControl: false, localIdeographFontFamily: SERIF,
    style: {
      version: 8, projection: { type: 'globe' }, glyphs: new URL('vendor/glyphs/', location.href).href + '{fontstack}/{range}.pbf',
      sky: { 'sky-color': '#b9cbd6', 'horizon-color': '#eef2f4', 'fog-color': '#eef2f4', 'fog-ground-blend': .8, 'sky-horizon-blend': .6, 'horizon-fog-blend': .5, 'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, .55, 4, .35, 6, 0] },
      sources: {
        land: src([F(A.base.land)].concat(world ? [F(world.land)] : [])), lakes: src(A.base.lakes.map(l => F(l.g))), rivers: src(A.base.rivers.map(r => F(r.g, { k: r.k }))),
        dem, dem2: dem, pol: src(), roads: src(), modern: src(A.base.borders.map(c => F(c.g))), route: src(), ends: src(), pts: src(), names: src(), hot: src(), pinb: src()
      },
      layers: [
        { id: 'sea', type: 'background', paint: { 'background-color': '#a5c0cb' } },
        { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#ece6da', 'fill-antialias': false } },
        { id: 'tint', type: 'color-relief', source: 'dem2', paint: { 'color-relief-opacity': .8, 'color-relief-color': ['interpolate', ['linear'], ['elevation'], -430, '#b9c3a4', -20, '#c3cfae', 0, 'rgba(195,207,174,0)', 8, 'rgba(195,207,174,.75)', 180, '#d6d3ae', 500, '#e6c79e', 1000, '#dba67c', 1900, '#c98a64', 3200, '#e2d3c6', 4600, '#f6f3ef'] } },
        { id: 'relief', type: 'hillshade', source: 'dem2', paint: { 'hillshade-exaggeration': ['interpolate', ['linear'], ['zoom'], 0, .75, 6, .55, 10, .4], 'hillshade-shadow-color': '#6a4636', 'hillshade-highlight-color': '#fffdf5', 'hillshade-accent-color': '#a8765a' } },
        { id: 'pol', type: 'fill', source: 'pol', paint: { 'fill-color': ['get', 'c'], 'fill-opacity': ['match', ['get', 'k'], 'prov', .18, 'tribe', .32, .26] } },
        { id: 'lakes', type: 'fill', source: 'lakes', paint: { 'fill-color': '#a5c0cb' } },
        { id: 'rivers', type: 'line', source: 'rivers', filter: ['<=', ['get', 'k'], ['step', ['zoom'], 3, 3, 5, 4, 7, 5, 99]], paint: { 'line-color': '#7f9fae', 'line-width': ['case', ['<=', ['get', 'k'], 4], 1.8, 1] } },
        { id: 'coast', type: 'line', source: 'land', paint: { 'line-color': '#8d9aa0', 'line-width': .6, 'line-opacity': .5 } },
        { id: 'polL', type: 'line', source: 'pol', paint: { 'line-color': ['get', 'c'], 'line-width': 1.3, 'line-opacity': .9 } },
        { id: 'modern', type: 'line', source: 'modern', paint: { 'line-color': '#8d8d8d', 'line-width': .8, 'line-dasharray': [3, 4] } },
        { id: 'roads', type: 'line', source: 'roads', paint: { 'line-color': '#8a5a44', 'line-width': 1.3, 'line-opacity': .75 } },
        { id: 'route', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['case', ['get', 's'], '#b2522e', '#c97a52'], 'line-width': ['case', ['get', 's'], 4, 3], 'line-dasharray': [1.5, 1.6] } },
        { id: 'pts', type: 'circle', source: 'pts', filter: ['>=', ['zoom'], ['get', 'm']], paint: { 'circle-radius': ['case', ['get', 'b'], 4, 3], 'circle-color': ['get', 'c'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 1 } },
        { id: 'ends', type: 'circle', source: 'ends', paint: { 'circle-radius': 5, 'circle-color': ['case', ['get', 'z'], '#fff', '#b2522e'], 'circle-stroke-color': ['case', ['get', 'z'], '#b2522e', '#fff'], 'circle-stroke-width': 2 } },
        { id: 'halo', type: 'circle', source: 'hot', paint: { 'circle-radius': 15, 'circle-color': '#b2522e', 'circle-opacity': .28 } },
        { id: 'hot', type: 'circle', source: 'hot', paint: { 'circle-radius': 7, 'circle-color': '#b2522e', 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } },
        { id: 'polT', type: 'symbol', source: 'names', minzoom: 0, filter: ['>=', ['zoom'], ['get', 'm']], layout: { 'text-field': ['get', 'n'], 'text-font': BOLD, 'text-size': ['match', ['get', 'k'], 'realm', 15.5, 'region', 12, 13], 'text-letter-spacing': ['match', ['get', 'k'], 'realm', .12, 0], 'symbol-sort-key': ['get', 'o'], 'text-max-width': 9, 'text-padding': 3, 'text-variable-anchor': ['center', 'top', 'left', 'right', 'bottom'], 'text-radial-offset': 1.2, 'text-justify': 'auto' }, paint: { 'text-color': ['get', 'c'], ...halo } },
        { id: 'ptsT', type: 'symbol', source: 'pts', filter: ['>=', ['zoom'], ['get', 'm']], layout: { 'text-field': ['get', 'n'], 'text-font': FONT, 'text-size': ['case', ['get', 'b'], 13.5, 12], 'text-variable-anchor': ['left', 'right', 'top', 'bottom'], 'text-radial-offset': .6, 'text-justify': 'auto', 'symbol-sort-key': ['get', 'o'], 'text-padding': 1 }, paint: { 'text-color': '#33261c', ...halo } },
        { id: 'hotT', type: 'symbol', source: 'hot', layout: { 'text-field': ['get', 'n'], 'text-font': BOLD, 'text-size': 14.5, 'text-variable-anchor': ['left', 'right', 'top', 'bottom'], 'text-radial-offset': .8, 'text-justify': 'auto', 'text-optional': true }, paint: { 'text-color': '#7c3218', ...halo } },
        // 圖釘是疊在地圖上面的按鈕，引擎看不到它：在同一個位置放一張透明的圖佔住，地名就會自己讓開
        { id: 'pinb', type: 'symbol', source: 'pinb', layout: { 'icon-image': 'pinb', 'icon-anchor': 'bottom', 'icon-offset': [0, -14], 'icon-allow-overlap': true, 'icon-padding': 0 } }
      ]
    }
  });
  map.addControl(new M.NavigationControl({ visualizePitch: true }), 'bottom-right');
  map.addControl(new M.AttributionControl({ compact: true }), 'bottom-left');
  map.touchPitch.enable();
  const fold = () => { const a = box.querySelector('.maplibregl-ctrl-attrib'); if (a) { a.removeAttribute('open'); a.classList.remove('maplibregl-compact-show'); } }; fold(); map.once('idle', fold);
  await new Promise((ok, no) => { map.once('style.load', ok); setTimeout(() => no(new Error('globe timeout')), 25000); });
  map.addImage('pinb', { width: 38, height: 40, data: new Uint8Array(38 * 40 * 4) });
  map.on('error', () => {});       // a missing elevation tile must not disturb the page
  const vis = (id, on) => map.setLayoutProperty(id, 'visibility', on ? 'visible' : 'none');
  const SKY = map.getStyle().sky;
  let popup = null, roads = null, prevPol = '', raf = 0;
  // 夜間的顏色（bridge.js 切換）
  const DAY = new Map(), night = () => document.documentElement.dataset.theme === 'night', put = (id, k, v) => { if (!map.getLayer(id)) return; const n = id + '|' + k; if (!DAY.has(n)) DAY.set(n, map.getPaintProperty(id, k)); map.setPaintProperty(id, k, night() ? v : DAY.get(n)); };
  function theme() {
    put('sea', 'background-color', '#122833'); put('land', 'fill-color', '#39434a'); put('tint', 'color-relief-opacity', .26); put('relief', 'hillshade-shadow-color', '#0b1216'); put('relief', 'hillshade-highlight-color', '#8aa0ac'); put('relief', 'hillshade-accent-color', '#1b262c'); put('lakes', 'fill-color', '#122833'); put('rivers', 'line-color', '#4c7f97'); put('coast', 'line-color', '#7f98a5'); put('modern', 'line-color', '#97a3aa');
    for (const id of ['polT', 'ptsT', 'hotT']) { put(id, 'text-halo-color', 'rgba(10,17,21,.92)'); put(id, 'text-color', id === 'polT' ? '#c9d8e0' : id === 'hotT' ? '#ffc79f' : '#edf2f4'); }
    map.setSky(night() ? { 'sky-color': '#0d161c', 'horizon-color': '#22323c', 'fog-color': '#1a272f', 'fog-ground-blend': .8, 'sky-horizon-blend': .6, 'horizon-fog-blend': .5, 'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, .5, 4, .3, 6, 0] } : SKY);
  }
  const G = {
    theme, on: false,
    cam: {
      zoom: () => map.getZoom() + 1,
      point: (lat, lon, z, dur = .8, drop = 0) => map.flyTo({ center: [lon, lat], offset: [-A.sideW() / 2, drop - (A.padB() + A.footH() - A.headH()) / 2], zoom: z - 1, pitch: z >= 7 ? 48 : z >= 5 ? 30 : 0, duration: Math.max(1100, dur * 1700) }),
      bounds: (b, o = {}) => {
        const [[s, w], [n, e]] = b;
        if (e - w > 100) { map.flyTo({ center: [(w + e) / 2, (s + n) / 2], offset: [-A.sideW() / 2, -(A.padB() + A.footH() - A.headH()) / 2], zoom: .9, pitch: 0, duration: 1600 }); return; }
        const P = Math.min(o.pad || 60, box.clientWidth / 5);
        const c = map.cameraForBounds([[w, s], [e, n]], { padding: { left: P, right: P + A.sideW(), top: A.headH() + 40, bottom: A.footH() + A.padB() + 44 }, maxZoom: (o.max || 9) - 1 });
        if (c) map.flyTo({ center: c.center, zoom: Math.max(.6, c.zoom - .25), pitch: c.zoom > 5 ? 40 : c.zoom > 3 ? 22 : 0, bearing: 0, duration: 1600 });
      },
      has: (lat, lon) => { const c = map.getCenter(), r = Math.PI / 180, d = Math.acos(Math.min(1, Math.sin(lat * r) * Math.sin(c.lat * r) + Math.cos(lat * r) * Math.cos(c.lat * r) * Math.cos((lon - c.lng) * r))) / r; if (d > 75) return false; const p = map.project([lon, lat]), w = box.clientWidth, h = box.clientHeight; return p.x > w * .12 && p.x < w * .88 && p.y > h * .15 && p.y < h * .85; },
      popup: (lat, lon, html, w = 280) => { G.cam.close(); popup = new M.Popup({ maxWidth: w + 'px', focusAfterOpen: false, offset: /pinpop/.test(html) ? 50 : 6 }).setLngLat([lon, lat]).setHTML(html).addTo(map); },
      close: () => { if (popup) popup.remove(); popup = null; }
    },
    show(lat, lon, z) { G.on = true; box.hidden = false; box.style.visibility = ''; map.resize(); setTimeout(fold, 60); map.jumpTo({ center: [lon, lat], zoom: Math.min(z - 1, 1.6), pitch: 0, bearing: 0 }); map.flyTo({ center: [lon, lat], zoom: Math.min(z - 1, 5.2), pitch: z > 5 ? 35 : 0, duration: 2200 }); },
    // the first sight: from far off down to the lands of the Bible, once the opening screen has gone
    intro(wait) { const wide = box.clientWidth > 760, to = { center: [37.5, 32.2], zoom: wide ? 4.3 : 3.6, pitch: wide ? 46 : 38, bearing: 0, offset: [-A.sideW() / 2, -(A.footH() - A.headH()) / 2] }; if (matchMedia('(prefers-reduced-motion:reduce)').matches) return map.easeTo({ ...to, duration: 0 }); map.stop(); map.jumpTo({ center: [30, 26], zoom: 1.4, pitch: 0 }); const go = () => map.flyTo({ ...to, duration: 2800 }); if (wait) addEventListener('boot-closed', go, { once: true }); else go(); },
    hide() { G.on = false; G.cam.close(); box.hidden = true; const c = map.getCenter(); return { lat: c.lat, lon: c.lng, zoom: map.getZoom() + 1 }; },
    resize() { if (G.on) map.resize(); },
    // dragging the time bar asks for many redraws: do one per frame
    draw() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (G.on) G.paint(); }); },
    paint() {
      const L = S.layers, zh = A.lang === 'zh', nm = o => lab(A.nm(o));
      const key = A.pols.map(p => p.id + p.y0).join();
      if (key !== prevPol) { prevPol = key; map.getSource('pol').setData(FC(A.pols.map((p, i) => F(p.g, { c: p.col, k: p.k, i })))); }
      const names = A.pols.map(p => F(pt(...p.c), { n: nm(p), c: dark(p.col), k: p.k, m: p.k === 'realm' ? 0 : p.k === 'prov' ? 3.4 : 5.3, o: p.k === 'realm' ? -p.a - 1000 : -p.a }));
      const on = new Set(A.pols.map(p => p.zh));
      A.regs.slice(0, 16).forEach((r, i) => { if (!on.has(r.zh)) names.push(F(pt(...r.c), { n: nm(r), c: '#575c5f', k: 'region', m: 4, o: i })); });
      if (L.modern) for (const c of A.base.borders) names.push(F(pt(c.x, c.y), { n: zh ? c.zh : c.en, c: '#777', k: 'region', m: 1.5, o: 50 }));
      map.getSource('names').setData(FC(names));
      const hotI = A.hotIds(), hot = new Set(hotI), mask = A.eraMask(), pts = [];
      if (L.place) A.PLACES.filter(p => (L.allpl || (p.e & mask)) && !hot.has(p.id) && p.t !== 'r' && (!zh || p.zh)).sort((a, b) => b.n - a.n).slice(0, 900).forEach((p, i) => pts.push(F(pt(p.x, p.y), { n: nm(p), id: p.id, b: p.n >= 40, o: -p.n, m: i < 12 ? 2 : i < 40 ? 4 : i < 100 ? 5 : i < 220 ? 6 : i < 420 ? 7 : 8, c: p.t === 'm' ? '#6b4f2a' : p.t === 'w' ? '#3d7ea6' : p.c >= 2 ? '#3b2f24' : '#8a7c69' })));
      map.getSource('pts').setData(FC(pts));
      map.getSource('hot').setData(FC(hotI.map(id => A.PL.get(id)).filter(Boolean).map(p => F(pt(p.x, p.y), { n: nm(p), id: p.id }))));
      const sel = new Set(S.rts || (S.ev && S.ev.rt) || []), rl = [], en = [];
      for (const r of A.routes) { rl.push(F({ type: 'MultiLineString', coordinates: r.l }, { s: r === S.route || sel.has(r.id), id: r.id })); const a = r.l[0][0], q = r.l[r.l.length - 1]; en.push(F(pt(...a), { z: false }), F(pt(...q[q.length - 1]), { z: true })); }
      map.getSource('route').setData(FC(rl)); map.getSource('ends').setData(FC(en));
      vis('rivers', L.river); vis('lakes', L.river); vis('modern', L.modern); vis('roads', L.road); vis('relief', L.relief);
      if (L.road && !roads) { roads = 1; A.load('roads').then(d => map.getSource('roads').setData(FC(d.roads.map(l => F({ type: 'LineString', coordinates: l }))))).catch(() => { roads = null; }); }
      if (!!map.getTerrain() !== L.relief) map.setTerrain(L.relief ? { source: 'dem', exaggeration: 1.7 } : null);
    },
    map
  };
  if (night()) theme();
  const at = (e, ids) => map.queryRenderedFeatures([[e.point.x - 7, e.point.y - 7], [e.point.x + 7, e.point.y + 7]], { layers: ids })[0];
  map.on('click', e => {
    A.closeMenus();
    let f = at(e, ['hot', 'pts', 'ptsT', 'hotT']);
    if (f) return A.openPlace(A.PL.get(f.properties.id));
    if ((f = at(e, ['route']))) return G.cam.popup(e.lngLat.lat, e.lngLat.lng, A.routeHtml(A.RT.get(f.properties.id)));
    if ((f = map.queryRenderedFeatures(e.point, { layers: ['pol'] })[0])) G.cam.popup(e.lngLat.lat, e.lngLat.lng, A.polHtml(A.pols[f.properties.i]));
  });
  let pins = [];
  G.pins = l => { map.getSource('pinb').setData(FC(l.map(g => F(pt(g.lon, g.lat))))); pins.forEach(m => m.remove()); pins = l.map(g => { const e = document.createElement('button'); e.className = 'pinw'; e.innerHTML = g.html; e.setAttribute('aria-label', g.label); e.onclick = v => { v.stopPropagation(); g.open(); }; return new M.Marker({ element: e, anchor: 'bottom', offset: [0, 3] }).setLngLat([g.lon, g.lat]).addTo(map); }); };
  map.on('zoomend', () => { if (G.on) A.drawPins(); });
  map.on('dragstart', e => { if (e.originalEvent) A.tuck(); });
  for (const id of ['hot', 'pts', 'route']) { map.on('mouseenter', id, () => { map.getCanvas().style.cursor = 'pointer'; }); map.on('mouseleave', id, () => { map.getCanvas().style.cursor = ''; }); }
  return G;
};
