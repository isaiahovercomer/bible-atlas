/* 聖經之旅 The Bible Journey（原名：聖經史地時間軸） */
(async function () {
'use strict';
const VERSION = '2.17.0';
// Just after an update the page can arrive in its old form with the new program (or the other way round): fetch both again.
if (!document.getElementById('btn-3d') || !document.getElementById('ver').textContent.includes('v' + VERSION)) {
  let n = 0; try { n = +sessionStorage.getItem('ba.retry') || 0; sessionStorage.setItem('ba.retry', n + 1); } catch (e) { n = 9; }
  if (n < 4) { setTimeout(() => location.reload(), 600 + n * 1500); return; }
} else { try { sessionStorage.removeItem('ba.retry'); } catch (e) {} }
const IL = 'https://isaiahovercomer.github.io/interlinear-bible/';
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- data ----------
// 座標存成和上一點的差（scripts/speed/pack.py），讀進來還原
const unpack = (o, p) => { if (Array.isArray(o)) { for (let i = 0; i < o.length; i++) if (o[i] && typeof o[i] === 'object') o[i] = unpack(o[i], p); return o; } const L = o['~']; if (L) { const r = new Array(L.length / 2); let x = 0, y = 0; for (let i = 0; i < L.length; i += 2) r[i / 2] = [(x += L[i]) / p, (y += L[i + 1]) / p]; return r; } for (const k in o) if (o[k] && typeof o[k] === 'object') o[k] = unpack(o[k], p); return o; };
const PACKED = new Set(['base', 'world', 'polities']);
async function load(name) {
  if (window.BA_DATA) return window.BA_DATA[name];
  const r = await fetch(`data/${PACKED.has(name) ? 'p/' : ''}${name}.json`, { credentials: 'same-origin' }); if (!r.ok) throw new Error('load ' + name);
  const d = await r.json(); return PACKED.has(name) ? unpack(d.d, d.p) : d;
}
const BT = window.BOOT; if (BT) { BT.plan([['data', '地圖和歷史資料', 'the map and its history', 4], ['map', '地圖', 'the map', 1]]); BT.tick('app'); }
const got = p => p.then(d => { if (BT) BT.tick('data'); return d; });
// 樣式表不擋開場畫面，所以在這裏等它到齊
const dressed = Promise.all([...document.querySelectorAll('link[data-css]')].map(l => l.sheet && l.rel === 'stylesheet' ? 0 : new Promise(ok => { const t = setInterval(() => { if (l.sheet && l.rel === 'stylesheet') { clearInterval(t); ok(); } }, 30); setTimeout(() => { clearInterval(t); ok(); }, 15000); })));
let first4; try { first4 = await Promise.all([got(load('core')), got(load('places')), got(load('polities')), got(load('base')), dressed]); } catch (e) { if (BT) BT.fail(); throw e; }
const [core, PLACES, pol, base] = first4;
const { eras: ERAS, books: BOOKS, events: EVENTS, routes: ROUTES, people: PEOPLE } = core;
const PL = new Map(PLACES.map(p => [p.id, p]));
const PE = new Map(PEOPLE.map(p => [p.id, p]));
const SRC = core.sources || {};
const KIDS = new Map(), JESUS = 'jesus_905';
for (const p of PEOPLE) for (const k of [p.f, p.mo]) if (k) { if (!KIDS.has(k)) KIDS.set(k, []); KIDS.get(k).push(p); }
const BK = new Map(BOOKS.map(b => [b.id, b]));
const RT = new Map(ROUTES.map(r => [r.id, r]));
const Y_MIN = ERAS[0].y0, Y_MAX = ERAS[ERAS.length - 1].y1;

// ---------- i18n ----------
const T = {
  zh: { title: '聖經之旅', title_s: '聖經之旅', search: '搜尋地名、人物、事件', list: '列表', layers: '圖層', about: '關於', clean: '只看地圖', unclean: '顯示畫面', a_menu: '選單', a_find: '搜尋', a_grip: '展開或收合', tab_events: '事件', tab_routes: '路線', tab_books: '書卷', tab_people: '人物', era_people: '這個時期的人物', back_people: '‹ 這個時期的人物', life: '生平事件', rel_routes: '相關路線', nopeople: '這個時期還沒有人物資料。', whatsnew: '新功能',
    lamp: '看見金燈臺', lamp_s: '金燈臺', pack: '預先下載', all: '全部', l_lives: '倪柝聲、李常受的軌跡', lives: '倪柝聲與李常受', l_pin: '走進現場的圖釘', pin_h: '走進現場', pin_q: '經文沒有說明確切的地點，這裏約略標示。', pin_all: '看全部場景與導覽 ›', l_realm: '列國疆域', l_tribe: '十二支派與新約分封', l_prov: '羅馬行省', provnote: '界線為約略；依第二世紀初的資料，按新約時代調整', towns: '依約書亞記的城邑清單推算，界線為約略', l_region: '地區名稱', l_place: '地名', l_route: '行程路線', l_river: '河流湖泊', l_relief: '地形', hist: '歷代歸屬', share: '分享', explore: '探索', fab_d: '走進現場・導覽・遊戲', flat: '平面', to3d: '切換成 3D 地球', to2d: '切換成平面地圖', g_load: '載入中…', g_fail: '載入失敗，請檢查網路後再試一次。', readch: '讀這一章', noplace: '這一章沒有地名', back_books: '‹ 全部書卷', pickch: '選一章，看經文提到的地方（灰色的章沒有地名）', pickbook: '點書卷，從經文看地圖', seechap: '看這章的地方', l_road: '羅馬大道', para: '平行與引用經文', here: '這裏發生的事', nhist: '名稱沿革', nh_b: '聖經裏的別名', nh_h: '歷代名稱', nh_m: '今名或今地', photoby: '照片', pd: '公有領域', attr: '註明出處即可使用', chnow: '這時期所記的經文章', l_modern: '現代國界', l_allpl: '顯示所有時期的地名',
    place: '地名', person: '人物', event: '事件', route: '路線', book: '書卷', refs: '經文出處', modern: '今名', conf: ['位置不確定', '位置可能', '位置很可能', '位置確定'],
    type: { s: '城鎮', r: '地區', m: '山', w: '水', v: '谷', i: '海島', c: '安營處', n: '曠野／自然區' }, sketch: '示意範圍，並非精確邊界', until: '至',
    written: '著時', covers: '所記時期', wplace: '著地', wherebk: '新約各卷寫於何處', where_d: '依聖經恢復本各卷介言；點地名可以在地圖上看', perhaps: '，不確定', onmap: '在地圖上看', noroute: '這個時期還沒有路線資料。', noevent: '這個時期的內容還在整理中。',
    showroute: '看路線', born: '生', died: '卒', open: '在原文聖經開啟', proof: '譯名由經文自動擷取，待校對', bc: y => `主前 ${y} 年`, ad: y => `主後 ${y} 年`, approx: '約',
    tree: '系譜圖', tree_all: '聖經系譜（從亞當起）', kin: '配偶', husb: '馬利亞的丈夫', treehint: '點 ▸ 展開下一代；點人名看他的生平；點上面先祖的名字，從那一位看起。', family: '家族', father: '父', mother: '母', spouse: '配偶', children: '子女', src: '出處', period: '召會的七個時期（啟示錄二至三章）',
    sep: '、', colon: '：', gap: '　', paren: s => `（${s}）`, nev: n => `${n} 事件`, nverses: n => `${n} 節`, nrefs: n => `${n} 處`,
    a_lang: '中 / EN：切換語言', a_map: '地圖', a_close: '關閉', a_prev: '上一個事件', a_next: '下一個事件', a_play: '播放', a_pause: '暫停', a_speed: '播放速度', a_zin: '放大', a_zout: '縮小' },
  en: { title: 'The Bible Journey', title_s: 'The Bible Journey', search: 'Search places, people, events', list: 'List', layers: 'Layers', about: 'About', clean: 'Map only', unclean: 'Show controls', a_menu: 'Menu', a_find: 'Search', a_grip: 'Expand or collapse', tab_events: 'Events', tab_routes: 'Routes', tab_books: 'Books', tab_people: 'People', era_people: 'People of this period', back_people: '‹ People of this period', life: 'Life events', rel_routes: 'Related routes', nopeople: 'No people for this period yet.', whatsnew: "What's new",
    lamp: 'Golden Lampstand', lamp_s: 'Lampstand', pack: 'Download ahead', all: 'All', l_lives: 'Watchman Nee and Witness Lee', lives: 'Nee & Lee', l_pin: 'Pins of the 3D scenes', pin_h: 'Walk into the scene', pin_q: 'The Scripture does not give the exact place; it is marked here only roughly.', pin_all: 'All scenes and tours ›', l_realm: 'Kingdoms & empires', l_tribe: 'Tribes & NT districts', l_prov: 'Roman provinces', provnote: 'Approximate borders, from early second-century data adjusted to New Testament times', towns: 'Derived from the town lists in Joshua; borders are approximate', l_region: 'Region names', l_place: 'Places', l_route: 'Journeys', l_river: 'Rivers & lakes', l_relief: 'Relief', hist: 'Who ruled here', share: 'Share', explore: 'Explore', fab_d: 'Scenes, tours and games', flat: 'Flat', to3d: 'Switch to the 3D globe', to2d: 'Switch to the flat map', g_load: 'Loading…', g_fail: 'Could not load. Check the connection and try again.', readch: 'Read this chapter', noplace: 'No places named in this chapter', back_books: '‹ All books', pickch: 'Pick a chapter to see its places (grey: none named)', pickbook: 'Tap a book to open the map from a passage', seechap: 'Places in this chapter', l_road: 'Roman roads', para: 'Parallels and quotations', here: 'Events here', nhist: 'Names through the ages', nh_b: 'Other names in the Bible', nh_h: 'Names in later sources', nh_m: 'Today', photoby: 'Photo', pd: 'public domain', attr: 'free with attribution', chnow: 'Chapters recording this time', l_modern: 'Modern borders', l_allpl: 'Show places of every period',
    place: 'Place', person: 'Person', event: 'Event', route: 'Route', book: 'Book', refs: 'References', modern: 'Modern name', conf: ['location uncertain', 'location possible', 'location likely', 'location certain'],
    type: { s: 'Settlement', r: 'Region', m: 'Mountain', w: 'Water', v: 'Valley', i: 'Island', c: 'Campsite', n: 'Natural area' }, sketch: 'Schematic extent, not a surveyed border', until: 'to',
    written: 'Written', covers: 'Period covered', wplace: 'Place', wherebk: 'Where the New Testament books were written', where_d: 'From the book introductions of the Recovery Version; tap a place to see it on the map', perhaps: ', uncertain', onmap: 'Show on the map', noroute: 'No routes for this period yet.', noevent: 'Content for this period is still being prepared.',
    showroute: 'Show route', born: 'b.', died: 'd.', open: 'Open in the interlinear Bible', proof: 'Chinese name extracted automatically; to be proof-read', bc: y => `${y} BC`, ad: y => `AD ${y}`, approx: 'c. ',
    tree: 'Family tree', tree_all: 'Bible genealogy (from Adam)', kin: 'spouse', husb: 'Husband of Mary', treehint: 'Tap ▸ for the next generation, a name for that person’s life, or an ancestor above to start from there.', family: 'Family', father: 'Father', mother: 'Mother', spouse: 'Spouse', children: 'Children', src: 'Source', period: 'The seven periods of the church (Revelation 2–3)',
    sep: ', ', colon: ': ', gap: ' ', paren: s => ` (${s})`, nev: n => n === 1 ? '1 event' : `${n} events`, nverses: n => n === 1 ? '1 verse' : `${n} verses`, nrefs: n => `${n} refs`,
    a_lang: '中 / EN: switch language', a_map: 'Map', a_close: 'Close', a_prev: 'Previous event', a_next: 'Next event', a_play: 'Play', a_pause: 'Pause', a_speed: 'Playback speed', a_zin: 'Zoom in', a_zout: 'Zoom out' }
};
const qs = new URLSearchParams(location.search);
// 語言：網址 ?l= 優先，其次是手動切換時記住的選擇，最後看系統首選語言（zh 開頭用中文，其他用英文）
const asLang = v => /^zh(?![a-z])/i.test(v || '') ? 'zh' : /^en(?![a-z])/i.test(v || '') ? 'en' : null;
function sysLang() { const n = navigator; return asLang((n.languages && n.languages[0]) || n.language) === 'zh' ? 'zh' : 'en'; }
let stored = null;
try { stored = asLang(localStorage.getItem('ba.lang')); } catch (e) {}
let lang = asLang(qs.get('l')) || stored || sysLang();
// 網址原本帶 l 時跟著改成目前語言，免得重新整理後又被舊參數蓋過
function langParam(u) { if (lang === 'en') u.searchParams.set('l', 'en'); else if (u.searchParams.has('l')) u.searchParams.set('l', 'zh'); }
const t = k => T[lang][k];
const nm = o => lang === 'zh' ? (o.zh || o.en) : (o.en || o.zh);
const fmtY = y => y < 0 ? t('bc')(-y) : t('ad')(y);
function fmtW(w) { return w == null ? '' : Array.isArray(w) ? (w[0] < 0 && w[1] < 0 ? (lang === 'zh' ? `主前 ${-w[0]}–${-w[1]} 年` : `${-w[0]}–${-w[1]} BC`) : (lang === 'zh' ? `主後 ${w[0]}–${w[1]} 年` : `AD ${w[0]}–${w[1]}`)) : fmtY(w); }
function refLabel(osis) { const [b, c, v] = osis.split('.'); const bk = BK.get(b); return (lang === 'zh' ? (bk ? bk.ab : b) : b + ' ') + c + ':' + v; }
const refLink = osis => { const [b, c] = osis.split('.'); return `<a class="ref" href="${IL}#${b}.${c}" target="_blank" rel="noopener" title="${esc(t('open'))}">${esc(refLabel(osis))}</a>`; };

const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
// ---------- state ----------
const S = { year: +qs.get('y') || -1921, zoomEra: null, layers: { realm: true, prov: true, tribe: true, region: true, place: true, route: true, river: true, relief: !(navigator.connection && navigator.connection.saveData), road: false, modern: false, allpl: false, pin: true, lives: true }, hot: null, rts: null, chap: null, book: null, tour: null, tab: 'events', ev: null, route: null, person: null, playing: null };
if (S.year === 0 || S.year < Y_MIN || S.year > Y_MAX) S.year = -1921;
const eraIdx = y => { for (let i = 0; i < ERAS.length; i++) if (y < ERAS[i].y1) return i; return ERAS.length - 1; };
const evEra = v => v.er != null ? v.er : eraIdx(v.y);
const curEra = () => S.ev ? evEra(S.ev) : eraIdx(S.year);

// ---------- map ----------
const map = L.map('map', { zoomControl: false, minZoom: 2, maxZoom: 11, maxBounds: [[-60, -200], [85, 200]], maxBoundsViscosity: .8, attributionControl: false, zoomSnap: .5, wheelPxPerZoomLevel: 90 });
{ const z = innerWidth < 760 ? 6.5 : 7; map.setView([31.9, 35.6], z, { animate: false }); map.setView(map.unproject(map.project([31.9, 35.6], z).add([0, ((innerWidth < 760 ? 165 : 150) - (innerWidth < 760 ? 118 : 74)) / 2]), z), z, { animate: false }); }
L.control.zoom({ position: 'bottomright' }).addTo(map);
L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);
for (const [n, z] of [['base', 200], ['relief', 250], ['realm', 300], ['lines', 420], ['pts', 440], ['labels', 460]]) map.createPane(n).style.zIndex = z;
map.getPane('labels').classList.add('leaflet-zoom-hide');
map.getPane('labels').style.pointerEvents = 'none';
const cvBase = L.canvas({ pane: 'base', padding: .4 }), cvPts = L.canvas({ pane: 'pts', padding: .4, tolerance: 9 }), svgRealm = L.svg({ pane: 'realm', padding: .4 }), svgLines = L.svg({ pane: 'lines', padding: .4 });
// Land is filled without an outline and the coastline is drawn as lines, so the straight edges where the detailed box
// meets the coarse rest of the world (loaded afterwards, for the church-history eras) do not show. The land-coloured
// outline widens each fill by half a pixel, which closes the hairline between the two fills when zoomed far out.
const LAND = { fillColor: '#ece6da', fillOpacity: 1, color: '#ece6da', weight: 1.2 }, COAST = { renderer: cvBase, interactive: false, color: '#8d9aa0', weight: .9 };
const CUTX = new Set([-13, 82, -12.95, 81.95, -180, 180]), CUTY = new Set([2, 54, 2.05, 53.95, -57, 84]);
function coast(gj) {
  const out = [];
  for (const poly of gj.type === 'Polygon' ? [gj.coordinates] : gj.coordinates) for (const ring of poly) {
    let cur = [];
    for (let i = 0; i < ring.length - 1; i++) {
      const p = ring[i], q = ring[i + 1];
      if ((p[0] === q[0] && CUTX.has(p[0])) || (p[1] === q[1] && CUTY.has(p[1]))) { if (cur.length > 1) out.push(cur); cur = []; continue; }
      if (!cur.length) cur.push([p[1], p[0]]);
      cur.push([q[1], q[0]]);
    }
    if (cur.length > 1) out.push(cur);
  }
  return out;
}
L.geoJSON(base.land, { renderer: cvBase, interactive: false, style: LAND }).addTo(map);
L.polyline(coast(base.land), COAST).addTo(map);
load('world').then(w => {
  if (!w || !w.land) return;
  L.polyline(coast(w.land), COAST).addTo(map).bringToBack();
  L.geoJSON(w.land, { renderer: cvBase, interactive: false, style: LAND }).addTo(map).bringToBack();
}).catch(() => {});
const gWater = L.layerGroup().addTo(map);
for (const lk of base.lakes) L.geoJSON(lk.g, { renderer: cvBase, interactive: false, style: { fillColor: '#b7ccd5', fillOpacity: 1, color: '#7f9fae', weight: .8 } }).addTo(gWater);
// minor rivers are left out when zoomed far out
const RIV = [3, 5, 7, 99].map(k => [k, L.layerGroup()]);
for (const rv of base.rivers) L.geoJSON(rv.g, { renderer: cvBase, interactive: false, style: { color: '#7f9fae', weight: rv.k <= 4 ? 2 : rv.k <= 7 ? 1.3 : .8, opacity: .9 } }).addTo(RIV.find(g => rv.k <= g[0])[1]);
function riversByZoom() { const z = map.getZoom(), lim = z < 4 ? 3 : z < 5 ? 5 : z < 6 ? 7 : 99; for (const [k, g] of RIV) { if (k <= lim) gWater.addLayer(g); else gWater.removeLayer(g); } }
map.on('zoomend', riversByZoom); riversByZoom();
const gModern = L.layerGroup();
for (const c of base.borders) L.geoJSON(c.g, { renderer: cvBase, interactive: false, style: { fill: false, color: '#9a9a9a', weight: .8, dashArray: '3 4' } }).addTo(gModern);
const gRealm = L.layerGroup().addTo(map), gRegion = L.layerGroup().addTo(map), gRoute = L.layerGroup().addTo(map), gPts = L.layerGroup().addTo(map), gHot = L.layerGroup().addTo(map);
const polLayer = new Map();
const polHtml = p => `<h3>${esc(nm(p))}</h3><div class="en">${esc(lang === 'zh' ? p.en : p.zh)}</div><div class="meta">${fmtY(p.y0)} ${t('until')} ${fmtY(p.y1)}${p.src === 'sketch' ? '<br>' + esc(t('sketch')) : p.src === 'towns' ? '<br>' + esc(t('towns')) : p.k === 'prov' ? '<br>' + esc(t('provnote')) : ''}${p.rf ? '<br>' + p.rf.map(refLink).join(t('sep')) : ''}</div>`;
const routeHtml = r => `<h3>${esc(nm(r))}</h3><div class="meta">${fmtY(r.y)} · ${refLink(r.r)}</div>`;
// The camera and the popups go through `cam`, so the flat map and the globe answer to the same buttons.
// height of the guided-tour card, which the camera keeps clear of
const wide = () => innerWidth >= 761;
// the map fills the page: the bars that float over its top and foot, and the open list beside it, are kept clear too
const topH = () => $('#top').getBoundingClientRect().bottom, headH = () => { const l = $('#lives'); return !l || l.hidden || !l.offsetHeight ? topH() : l.getBoundingClientRect().bottom; }, footH = () => document.body.classList.contains('clean') || (S.tour && !wide()) ? 8 : innerHeight - $('#tl').getBoundingClientRect().top, sideW = () => wide() && !$('#panel').hidden ? 354 : 0;
const padB = () => S.tour ? Math.min($('#tour').offsetHeight + 14, $('main').clientHeight * .6) : 0;
// a popup keeps clear of the event card: below it on a phone, beside it on a wider screen
const padCard = () => { const c = $('#card'); const h = headH() + 8; return !wide() || c.hidden || !c.offsetHeight ? [8, h] : [c.offsetLeft + c.offsetWidth + 10, h]; };
const cam2 = {
  zoom: () => map.getZoom(),
  // drop: how far below the middle the place should come to rest, to leave room for a popup above it
  point: (lat, lon, z, dur = .8, drop = 0) => map.flyTo(map.unproject(map.project([lat, lon], z).add([sideW() / 2, (padB() + footH() - headH()) / 2 - drop]), z), z, { duration: dur }),
  bounds: (b, o = {}) => map.flyToBounds(b, { paddingTopLeft: [Math.min(o.pad || 60, innerWidth / 8), headH() + (padB() ? 26 : 34)], paddingBottomRight: [Math.min(o.pad || 60, innerWidth / 6) + sideW(), footH() + (padB() ? 34 : 70) + padB()], maxZoom: o.max || 9, duration: o.dur || .8 }),
  has: (lat, lon, pad = -.2) => map.getBounds().pad(pad).contains([lat, lon]),
  popup: (lat, lon, html, w = 280, wait) => L.popup({ autoPan: !wait, maxWidth: w, autoPanPaddingTopLeft: padCard(), autoPanPaddingBottomRight: [wide() ? 76 + sideW() : 8, footH() + 8], maxHeight: Math.max(150, Math.min(350, (map.getSize().y - headH() - footH()) * .62)), offset: [0, -2] }).setLatLng([lat, lon]).setContent(html).openOn(map),
  close: () => map.closePopup()
};
let sheetN = 1, cam = cam2, globe = null;      // globe: the 3D view (globe.js), loaded when it is first opened
function polityLayer(p) {
  if (!polLayer.has(p)) {
    const tribe = p.k === 'tribe', prov = p.k === 'prov';
    const ly = L.geoJSON(p.g, { renderer: svgRealm, style: { fillColor: p.col, fillOpacity: prov ? .16 : tribe ? .30 : .22, color: p.col, weight: tribe || prov ? 1 : 1.4, opacity: .85, dashArray: tribe || p.src === 'sketch' ? '5 4' : null } });
    ly.on('click', e => cam.popup(e.latlng.lat, e.latlng.lng, polHtml(p)));
    polLayer.set(p, ly);
  }
  return polLayer.get(p);
}
let activePol = [], activeReg = [], activeRoutes = [], shownPlaces = [];

function eventsHere(p) {
  const l = EVENTS.filter(v => v.p.includes(p.id));
  return l.length ? `<div class="refs here"><b>${esc(t('here'))}${esc(t('paren')(t('nev')(l.length)))}</b><div class="hl">${l.map(v => `<button class="lk" data-ev="${v.id}">${fmtY(v.y)}${t('gap')}${esc(nm(v))}</button>`).join('')}</div></div>` : '';
}
document.addEventListener('click', e => {                     // the card may be in the map or in the drawer
  const b = e.target.closest('.lk[data-ev], [data-hist], [data-share]'); if (!b || !b.closest('main, #card')) return;
  e.stopPropagation();
  if (b.dataset.ev) { const ev = EVENTS.find(v => v.id == b.dataset.ev); cam.close(); setYear(ev.y, { event: ev, fly: true }); }
  else if (b.dataset.hist) withPlay(x => x.history(PL.get(b.dataset.hist)));
  else withPlay(x => x.share(b.dataset.share, b.dataset.id));
}, true);
const inBox = p => p.x > -13 && p.x < 82 && p.y > 2 && p.y < 54;
const placeTools = p => `<div class="tools">${bridge ? bridge.link(bridge.iso(p.id)) : ''}${inBox(p) ? `<button data-hist="${esc(p.id)}">${esc(t('hist'))}</button>` : ''}<button data-share="p" data-id="${esc(p.id)}">${esc(t('share'))}</button></div>`;
// ---------- photographs of the sites (photos.json is read once the map is up; the pictures come from the open repository through a CDN) ----------
let PHOTO = null;
const PH = 'https://cdn.jsdelivr.net/gh/isaiahovercomer/bible-atlas@main/photos/';
const phReady = load('photos').then(d => { PHOTO = d; }).catch(() => {});
// names through the ages: other names in the Bible, names in later sources, the name today (names.json)
let NAMES = null;
const nmReady = load('names').then(d => { NAMES = d; for (const x of idx) if (x.k === 'place') { const h = nameHist(x.o); if (h) x.s += '|' + [...h.b.flatMap(n => [n[0], n[1]]), ...h.h.map(n => n[0]), ...(h.m || [])].join('|').toLowerCase(); } }).catch(() => {});
const nameHist = p => { let h = NAMES && NAMES[p.id]; if (typeof h === 'string') h = NAMES[h]; return h || null; };
const nhHtml = p => {
  const h = nameHist(p); if (!h) return ''; const zh = lang === 'zh', main = PL.get(typeof NAMES[p.id] === 'string' ? NAMES[p.id] : p.id);
  const li = [];
  for (const [z, e, ref] of main === p ? h.b : [[main.zh, main.en, null], ...h.b.filter(n => n[0] !== p.zh)]) li.push(`<li><b>${esc(zh ? z : e)}</b>${zh ? ` <i>${esc(e)}</i>` : ''}${ref ? ` ${refLink(ref)}` : ''}</li>`);
  const old = h.h.map(([n, z, e]) => `<li><b>${esc(n)}</b> <i>${esc(zh ? z : e)}</i></li>`);
  return `<details class="nh"><summary>${esc(t('nhist'))}</summary>${li.length ? `<div>${esc(t('nh_b'))}</div><ul>${li.join('')}</ul>` : ''}${old.length ? `<div>${esc(t('nh_h'))}</div><ul>${old.join('')}</ul>` : ''}${h.m ? `<div>${esc(t('nh_m'))}</div><ul><li><b>${esc(h.m[zh ? 0 : 1])}</b>${zh ? ` <i>${esc(h.m[1])}</i>` : ''}</li></ul>` : ''}</details>`;
};
function licence(l) {
  const m = l.match(/^CC-(BY(?:-SA)?)-(\d\.\d)(?:-(\w+))?$/);
  if (m) return [`CC ${m[1]} ${m[2]}${m[3] ? ' ' + m[3] : ''}`, `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/${m[3] ? m[3].toLowerCase() + '/' : ''}`];
  return { PD: [t('pd')], 'CC-Zero': ['CC0', 'https://creativecommons.org/publicdomain/zero/1.0/'], GFDL: ['GFDL', 'https://www.gnu.org/licenses/fdl-1.3.html'], FAL: ['Free Art License', 'https://artlibre.org/licence/lal/en/'], 'OGL-1.0': ['OGL 1.0', 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/1/'], attribution: [t('attr')] }[l] || [l];
}
function photo(p) {
  const k = PHOTO && PHOTO.p[p.id]; if (!k) return null;
  const [by, lic, url, en, zh] = PHOTO.i[k];
  return { src: PH + k + '.webp', by, lic: licence(lic), url: url.replace(/^~/, 'https://commons.wikimedia.org/wiki/'), cap: lang === 'zh' ? zh : en[0].toUpperCase() + en.slice(1), en };
}
const phCredit = h => { const a = (u, x) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(x)}</a>` : esc(x); return `${esc(t('photoby'))}${t('colon')}${a(h.url, h.by)}${lang === 'zh' ? '，' : ', '}${a(h.lic[1], h.lic[0])}`; };
const phHtml = p => { const h = photo(p); return h ? `<figure class="pho"><img src="${esc(h.src)}" alt="${esc(h.cap)}" width="268" height="150" onerror="this.parentNode.remove()"><figcaption>${esc(h.cap)}<small>${phCredit(h)}</small></figcaption></figure>` : ''; };
function placePopup(p) {
  if (p.h) return `<h3>${esc(nm(p))}</h3><div class="en">${esc(lang === 'zh' ? p.en : (p.zh || ''))}</div>${p.m ? `<div class="meta">${esc(t('modern'))}${t('colon')}${esc(p.m)}</div>` : ''}${eventsHere(p)}${placeTools(p)}`;
  const refs = p.r.map(refLink).join(t('sep'));
  const more = p.n > p.r.length ? ` …${t('paren')(t('nrefs')(p.n))}` : '';
  return `<h3>${esc(nm(p))}</h3><div class="en">${esc(lang === 'zh' ? p.en : (p.zh || ''))}</div>
  <div class="meta">${esc(T[lang].type[p.t] || '')} · ${esc(t('conf')[p.c])}${p.m ? `<br>${esc(t('modern'))}${t('colon')}${esc(p.m)}` : ''}${p.q && lang === 'zh' ? `<br>${esc(t('proof'))}` : ''}</div>
  ${phHtml(p)}${nhHtml(p)}${eventsHere(p)}<div class="refs"><b>${esc(t('refs'))}</b>${t('gap')}${refs}${more}</div>${placeTools(p)}`;
}
function openPlace(p, fly) {
  tuck();                                                     // on a phone the drawer makes room for the popup
  if (fly) cam.point(p.y, p.x, Math.max(cam.zoom(), 8), .8, (innerHeight - headH() - footH()) * .3);
  cam.popup(p.y, p.x, placePopup(p), 290, !!fly);
  if (fly && cam === cam2) map.once('moveend', () => { const o = map._popup; if (o && map.hasLayer(o)) { o.options.autoPan = true; o._adjustPan(); } });
}

// ---------- relief (hill shading from the open elevation tiles, relief.js) ----------
let gRelief = null;
function showRelief() {
  if (!S.layers.relief || !window.BARelief || (globe && globe.on)) { if (gRelief) gRelief.remove(); return; }
  if (!gRelief) gRelief = BARelief.layer(L, 'relief');
  gRelief.addTo(map);
}
// ---------- Roman roads (loaded when the layer is first switched on) ----------
let gRoads = null;
async function showRoads() {
  if (!S.layers.road) { if (gRoads) gRoads.remove(); return; }
  if (!gRoads) { const d = await load('roads').catch(() => null); if (!d) return; gRoads = L.polyline(d.roads.map(l => l.map(c => [c[1], c[0]])), { renderer: svgLines, color: '#8a5a44', weight: 1.4, opacity: .75, interactive: false }); }
  if (S.layers.road) gRoads.addTo(map);
}
// ---------- drawing by year ----------
function eraMask() {
  const i = curEra();
  let m = 1 << i;
  if (i === 11) m |= (1 << 10) | (1 << 12);
  if (i === 14) m |= 1 << 13;
  if (i <= 1) m |= 3;
  return m;
}
function drawRealms() {
  const y = S.year;
  gRealm.clearLayers(); gRegion.clearLayers();
  activePol = pol.polities.filter(p => y >= p.y0 && y < p.y1 && S.layers[p.k]);
  // the tribes are drawn above the realm they belong to
  const up = p => p.k === 'tribe' ? 2 : p.k === 'prov' ? 1 : 0;
  activePol.sort((a, b) => up(a) - up(b));
  if (!globe || !globe.on) for (const p of activePol) gRealm.addLayer(polityLayer(p));
  activeReg = S.layers.region ? pol.regions.filter(r => y >= r.y0 - 40 && y <= r.y1 + 40).sort((a, b) => b.n - a.n) : [];
}
function drawRoutes() {
  gRoute.clearLayers();
  if (!S.layers.route) { activeRoutes = []; return; }
  const y = S.year, w = y < -30 ? 2 : 0;
  const linked = new Set(S.rts || (S.ev && S.ev.rt) || []);
  activeRoutes = ROUTES.filter(r => S.route ? r === S.route : (linked.size || S.hot ? linked.has(r.id) : (r.y <= y && r.y >= y - w)));
  if (globe && globe.on) return;
  for (const r of activeRoutes) {
    const sel = r === S.route || linked.has(r.id);
    const ln = L.polyline(r.l.map(l => l.map(c => [c[1], c[0]])), { renderer: svgLines, color: sel ? '#b2522e' : '#c97a52', weight: sel ? 4 : 3, opacity: sel ? .95 : .75, className: 'route-anim' });
    ln.on('click', e => cam.popup(e.latlng.lat, e.latlng.lng, routeHtml(r)));
    gRoute.addLayer(ln);
    const a = r.l[0][0], l2 = r.l[r.l.length - 1], b = l2[l2.length - 1];
    gRoute.addLayer(L.circleMarker([a[1], a[0]], { renderer: svgLines, radius: 4, color: '#fff', weight: 1.5, fillColor: '#b2522e', fillOpacity: 1, interactive: false }));
    gRoute.addLayer(L.circleMarker([b[1], b[0]], { renderer: svgLines, radius: 5, color: '#b2522e', weight: 2, fillColor: '#fff', fillOpacity: 1, interactive: false }));
  }
}
const hotIds = () => S.hot || (S.ev ? S.ev.p : []);
function drawHot() {
  gHot.clearLayers();
  if (globe && globe.on) return;
  for (const id of hotIds()) { const p = PL.get(id); if (p) gHot.addLayer(L.marker([p.y, p.x], { icon: L.divIcon({ className: '', html: '<div class="pulse"></div>', iconSize: [18, 18], iconAnchor: [9, 9] }), interactive: false, keyboard: false })); }
}
function refreshLabels() {
  if (globe && globe.on) return;
  const z = map.getZoom(), b = map.getBounds().pad(.15), pane = map.getPane('labels');
  const boxes = [], html = [];
  // 圖釘先佔位置；地名放不下就換一邊：右、左、下、上
  if (S.layers.pin) for (const g of pinGroups()) { const q = map.latLngToLayerPoint([g.lat, g.lon]); boxes.push([q.x - 20, q.y - 55, q.x + 20, q.y - 14]); }
  const put = (lat, lon, text, cls, w, h, center, style) => {
    const pt = map.latLngToLayerPoint([lat, lon]);
    const gap = /hot/.test(cls) ? 13 : 6, mid = pt.x - w / 2, at = center ? [[mid, 0], [mid, 22], [mid, -22]] : [[pt.x + gap, 0], [pt.x - gap - w, 0], [mid, gap + 10], [mid, -gap - 10]];
    const ok = at.find(([x, dy]) => { const y = pt.y + dy - h / 2; return !boxes.some(q => x < q[2] && x + w > q[0] && y < q[3] && y + h > q[1]); });
    if (!ok) return false;
    const [x0, dy] = ok, y0 = pt.y + dy - h / 2;
    boxes.push([x0, y0, x0 + w, y0 + h]);
    html.push(`<span class="lb ${cls}" style="left:${Math.round(center ? pt.x : x0)}px;top:${Math.round(pt.y + dy)}px;${style || ''}">${esc(text)}</span>`);
    return true;
  };
  const tw = s => lang === 'zh' ? s.length * 14 + 4 : s.length * 7.4 + 6;
  for (const p of activePol) if (p.k === 'realm' && b.contains([p.c[1], p.c[0]])) put(p.c[1], p.c[0], nm(p), 'realm', tw(nm(p)) * 1.3, 20, true, `color:${p.col};filter:brightness(.62)`);
  if (z >= 4.5) for (const p of activePol) if (p.k === 'prov' && b.contains([p.c[1], p.c[0]])) put(p.c[1], p.c[0], nm(p), 'prov', tw(nm(p)), 16, true, `color:${p.col};filter:brightness(.55)`);
  if (z >= 6.5) for (const p of activePol) if (p.k === 'tribe' && b.contains([p.c[1], p.c[0]])) put(p.c[1], p.c[0], nm(p), 'tribe', tw(nm(p)), 16, true);
  // places
  gPts.clearLayers(); shownPlaces = [];
  if (S.layers.place) {
    const mask = eraMask(), hot = new Set(hotIds());
    const cap = z < 5 ? 18 : z < 6 ? 40 : z < 7 ? 90 : z < 8 ? 200 : z < 9 ? 420 : 900;
    const cand = PLACES.filter(p => (S.layers.allpl || (p.e & mask) || hot.has(p.id)) && b.contains([p.y, p.x]) && p.t !== 'r')
      .sort((a, c) => (hot.has(c.id) - hot.has(a.id)) || c.n - a.n).slice(0, cap);
    for (const p of cand) {
      const big = p.n >= 40 || hot.has(p.id);
      const mk = L.circleMarker([p.y, p.x], { renderer: cvPts, radius: big ? 4 : 3, color: '#fff', weight: 1, fillColor: p.t === 'm' ? '#8a5a44' : p.t === 'w' ? '#4d86a3' : p.c >= 2 ? '#2e3438' : '#7b878d', fillOpacity: 1 });
      mk.on('click', () => openPlace(p));
      gPts.addLayer(mk); shownPlaces.push(p);
    }
    let n = 0;
    for (const p of cand) { if (n > 130) break; if (lang === 'zh' && !p.zh) continue; const s = nm(p); if (put(p.y, p.x, s, 'pl' + (p.n >= 40 || hot.has(p.id) ? ' big' : '') + (hot.has(p.id) ? ' hot' : ''), tw(s), 15, false)) n++; }
  }
  if (z >= 5) { let n = 0; for (const r of activeReg) { if (n > 14) break; if (b.contains([r.c[1], r.c[0]]) && !activePol.some(p => p.zh === r.zh) && put(r.c[1], r.c[0], nm(r), 'region', tw(nm(r)), 14, true)) n++; } }
  if (S.layers.modern) for (const c of base.borders) if (b.contains([c.y, c.x])) put(c.y, c.x, lang === 'zh' ? c.zh : c.en, 'modern', tw(lang === 'zh' ? c.zh : c.en), 12, true);
  pane.innerHTML = html.join('');
}
map.on('moveend zoomend', refreshLabels);

// ---------- timeline ----------
const WSUM = ERAS.reduce((s, e) => s + e.w, 0);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function yearToFrac(y) {
  if (S.zoomEra != null) { const e = ERAS[S.zoomEra]; return clamp((y - e.y0) / (e.y1 - e.y0), 0, 1); }
  let acc = 0;
  for (const e of ERAS) { if (y < e.y1 || e === ERAS[ERAS.length - 1]) return (acc + e.w * clamp((y - e.y0) / (e.y1 - e.y0), 0, 1)) / WSUM; acc += e.w; }
  return 1;
}
function fracToYear(f) {
  f = clamp(f, 0, 1);
  let y;
  if (S.zoomEra != null) { const e = ERAS[S.zoomEra]; y = e.y0 + f * (e.y1 - e.y0); }
  else { let acc = 0; y = Y_MAX; for (const e of ERAS) { if (f * WSUM <= acc + e.w) { y = e.y0 + (f * WSUM - acc) / e.w * (e.y1 - e.y0); break; } acc += e.w; } }
  y = Math.round(y);
  return y === 0 ? 1 : clamp(y, Y_MIN, Y_MAX);
}
// 倪柝聲、李常受的軌跡（lives.js）：時間軸走到一九〇〇年以後才載入
let lives = null, livesP = null;
function livesOn() { if (!livesP) livesP = script('lives.js').then(() => { lives = window.BALives(API); lives.draw(); }).catch(() => { livesP = null; }); }
function buildTimeline() {
  const chips = $('#chips');
  chips.innerHTML = `<button class="chip${S.zoomEra == null ? ' on' : ''}" data-i="-1" style="${S.zoomEra == null ? 'background:#34393d' : ''}">${esc(t('all'))}</button>` + ERAS.map((e, i) => `<button class="chip${S.zoomEra === i ? ' on' : ''}" data-i="${i}" style="${S.zoomEra === i ? 'background:' + e.col : 'border-left:4px solid ' + e.col}">${esc(nm(e))}</button>`).join('');
  const segs = $('#segs');
  if (S.zoomEra != null) { const e = ERAS[S.zoomEra]; segs.innerHTML = `<div class="seg on" style="flex:1;background:${e.col}"></div>`; }
  else segs.innerHTML = ERAS.map((e, i) => `<div class="seg" data-i="${i}" style="flex:${e.w};background:${e.col}">${esc(nm(e))}</div>`).join('');
  segs.querySelectorAll('.seg').forEach(el => { if (el.scrollWidth > el.clientWidth + 1) el.textContent = ''; });
  const e = S.zoomEra != null ? ERAS[S.zoomEra] : null;
  $('#range').textContent = e ? `${fmtY(e.y0)} — ${fmtY(e.y1)}` : `${fmtY(Y_MIN)} — ${fmtY(Y_MAX)}`;
  drawTicks();
}
function drawTicks() {
  const cv = $('#ticks'), r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
  cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
  const c = cv.getContext('2d'); c.scale(d, d); c.clearRect(0, 0, r.width, r.height);
  const e = S.zoomEra != null ? ERAS[S.zoomEra] : null;
  c.fillStyle = 'rgba(255,255,255,.85)';
  for (const ev of EVENTS) { if (e && (ev.y < e.y0 || ev.y > e.y1)) continue; const x = yearToFrac(ev.y) * r.width; const minor = ev.k === 'birth' || ev.k === 'death'; c.fillRect(Math.round(x), minor ? r.height - 6 : r.height - 12, 1, minor ? 6 : 12); }
  if (!e || e.y1 >= 2026) { c.fillStyle = '#ffd24a'; c.fillRect(r.width - 6, 0, 6, r.height); }      // 最後一站：神聖歷史的延續
  if (lives && S.layers.lives) lives.band(c, y => yearToFrac(y) * r.width, r.width);
}
function evIndexAt(y) { let lo = 0, hi = EVENTS.length - 1, a = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (EVENTS[m].y <= y) { a = m; lo = m + 1; } else hi = m - 1; } return a; }

function setYear(y, o = {}) {
  y = clamp(Math.round(y), Y_MIN, Y_MAX); if (y === 0) y = 1;
  const before = curEra();
  if (S.tour && !o.tour) endTour();
  S.year = y; S.hot = o.hot || null; S.rts = o.rts || null; S.chap = o.chap || null;
  if (o.event !== undefined) S.ev = o.event;
  else { const i = evIndexAt(y); S.ev = i >= 0 && EVENTS[i].y === y ? EVENTS[i] : null; }
  if (o.route !== undefined) S.route = o.route; else if (!o.keepRoute) S.route = null;
  if (S.zoomEra != null && (y < ERAS[S.zoomEra].y0 || y > ERAS[S.zoomEra].y1)) { S.zoomEra = eraIdx(y); buildTimeline(); }
  render(before !== curEra() || o.force);
  if (o.fly) flyHot();
  try { const u = new URL(location.href); u.searchParams.set('y', y); langParam(u); history.replaceState(null, '', u); } catch (e) {}
}
function flyHot() {
  if (S.ev && S.ev.go) return cam.bounds([[-42, -160], [62, 170]]);
  const rt = (S.rts || (S.ev && S.ev.rt) || []).map(id => RT.get(id)).filter(Boolean);
  const ps = hotIds().map(id => PL.get(id)).filter(Boolean), p = ps[0];
  if (rt.length && !S.hot) {
    const bb = rt.map(r => r.bb).reduce((a, c) => [Math.min(a[0], c[0]), Math.min(a[1], c[1]), Math.max(a[2], c[2]), Math.max(a[3], c[3])]);
    if (!cam.has(bb[1], bb[0], 0) || !cam.has(bb[3], bb[2], 0) || bb[2] - bb[0] < 360 / 2 ** cam.zoom() / 4) cam.bounds([[bb[1], bb[0]], [bb[3], bb[2]]]);
  } else if (ps.length > 1 && (S.chap || ps.some(q => q.h))) cam.bounds([[Math.min(...ps.map(q => q.y)), Math.min(...ps.map(q => q.x))], [Math.max(...ps.map(q => q.y)), Math.max(...ps.map(q => q.x))]], { pad: 80, max: S.chap ? 9 : 6 });
  else if (p && !cam.has(p.y, p.x)) cam.point(p.y, p.x, p.h ? clamp(cam.zoom(), 4.5, 6) : Math.max(cam.zoom(), 6.5), .7);
}
function render(full) {
  const e = ERAS[curEra()];
  $('#year').textContent = fmtY(S.year);
  $('#eraname').innerHTML = `<span class="er">${esc(nm(e))}</span>${S.ev ? `<span class="ev"><i>${lang === 'zh' ? '　·　' : ' · '}</i>${esc(nm(S.ev))}</span>` : ''}`;
  $('#cursor').style.left = (yearToFrac(S.year) * 100) + '%';
  document.querySelectorAll('.seg').forEach(s => s.classList.toggle('on', S.zoomEra != null || +s.dataset.i === curEra()));
  drawRealms(); drawRoutes(); drawHot(); refreshLabels(); renderCard(); if (lives) lives.draw(); else if (S.year >= 1900 && S.year <= 1997) livesOn();
  if (globe && globe.on) globe.draw();
  if (full || S.tab === 'books') renderPanel(); else markPanel();
  if (full) showChip();
}
const srcLinks = ks => (ks || []).map(k => SRC[k]).filter(Boolean).map(s => `<a class="ref" href="${esc(s[s.length - 1])}" target="_blank" rel="noopener">${esc(lang === 'zh' || s.length < 3 ? s[0] : s[1])}</a>`).join(t('sep'));
let SCENES = []; fetch('scenes/index.json').then(r => r.json()).then(d => { SCENES = d; if (S.ev) renderCard(); drawPins(); refreshLabels(); }).catch(() => {});
// ---------- a pin on the map for every scene one can walk into; those that would overlap share one ----------
const gPin = L.layerGroup().addTo(map);
const sceneDone = () => { try { return (JSON.parse(localStorage.getItem('ba.scene.v1')) || {}).done || {}; } catch (e) { return {}; } };
const sceneUrl = o => `scene.html?s=${esc(o.id)}${lang === 'zh' ? '' : '&l=en'}`;
function pinGroups() {
  const k = 256 * 2 ** cam.zoom() / 360, out = [];
  for (const o of SCENES) { if (!o.at) continue; const g = out.find(q => Math.abs(q.lon - o.at[1]) * k < 46 && Math.abs(q.lat - o.at[0]) * k * 1.2 < 46); if (g) { g.l.push(o); g.q = g.q && !!o.at[2]; } else out.push({ lat: o.at[0], lon: o.at[1], l: [o], q: !!o.at[2] }); }
  const d = sceneDone(), nx = SCENES.find(o => !d[o.id]);
  for (const g of out) { const n = g.l.map(o => o.n), a = n[0], b = n[n.length - 1]; g.t = n.length < 2 ? a : b - a === n.length - 1 ? a + '–' + b : '×' + n.length; g.c = (g.l.every(o => d[o.id]) ? ' done' : '') + (g.l.includes(nx) ? ' nx' : '') + (n.length > 1 ? ' m' : ''); g.a = g.l.map(nm).join(lang === 'zh' ? '、' : ', '); }
  return out;
}
const pinHtml = g => `<span class="pin${g.c}"><svg viewBox="0 0 44 58" aria-hidden="true"><use href="#pin-g"/></svg><b>${g.t}</b></span>`;
const pinPop = g => { const d = sceneDone(); return `<div class="pinpop"><h3>${esc(t('pin_h'))}</h3>${g.q ? `<div class="meta">${esc(t('pin_q'))}</div>` : ''}<div class="pl">${g.l.map(o => `<a href="${sceneUrl(o)}"><img src="scenes/thumb/${esc(o.id)}.webp" alt="" width="84" height="52" loading="lazy"><span><b>${esc(nm(o))}</b><small>${o.n}．${esc(lang === 'zh' ? o.rz : o.re)}${d[o.id] ? '　✓' : ''}</small></span></a>`).join('')}</div>${bridge && !g.q ? bridge.link(bridge.near(g.lat, g.lon)) : ''}<button class="allsc" data-explore="1">${esc(t('pin_all'))}</button></div>`; };
function drawPins() {
  gPin.clearLayers(); const on = S.layers.pin ? pinGroups() : [];
  if (globe && globe.on) { globe.pins(on.map(g => ({ lat: g.lat, lon: g.lon, html: pinHtml(g), label: g.a, open: () => { closeMenus(); tuck(); cam.popup(g.lat, g.lon, pinPop(g), 300); } }))); return; }
  if (globe) globe.pins([]);
  for (const g of on) L.marker([g.lat, g.lon], { icon: L.divIcon({ className: 'pinw', html: pinHtml(g), iconSize: [44, 58], iconAnchor: [22, 55], popupAnchor: [0, -46] }), title: g.a, alt: g.a, riseOnHover: true, zIndexOffset: 500 }).on('click', () => { closeMenus(); tuck(); cam.popup(g.lat, g.lon, pinPop(g), 300); }).addTo(gPin);
}
map.on('zoomend', drawPins);
document.addEventListener('click', e => { if (e.target.closest('[data-explore]')) { cam.close(); $('#btn-play').click(); } });
let cardKey = '';
const livesUrl = (y, w) => `lives.html?${y ? `y=${y}` : 'y=1932&m=6'}${!w || w.includes('hp-nee') === w.includes('hp-lee') ? '' : w.includes('hp-nee') ? '&w=nee' : '&w=lee'}${lang === 'zh' ? '' : '&l=en'}`;
let bridge = null;                                             // the sister site (bridge.js)
function renderCard() {
  const c = $('#card'), k = S.chap ? 'c' + JSON.stringify(S.chap) : S.route ? 'r' + S.route.id : ''; c.classList.toggle('esc', !!k);      // on a phone the card lives in the drawer (see `sheet`)
  if (k !== cardKey) { cardKey = k; if (k && !wide()) sheet(S.chap ? 2 : 1); }
  c.scrollTop = 0;
  document.body.classList.toggle('touring', !!S.tour);
  if (S.tour) { c.hidden = true; return; }
  if (S.chap) { chapCard(c); return; }
  if (S.route) { const r = S.route; c.hidden = false; c.innerHTML = `<button class="x" aria-label="${esc(t('a_close'))}">×</button><div class="yr">${fmtY(r.y)} · ${esc(t('route'))}</div><h2>${esc(nm(r))}</h2><div class="meta">${refLink(r.r)}</div><div class="tools"><button data-share="r" data-id="${esc(r.id)}">${esc(t('share'))}</button></div>`; return; }
  const ev = S.ev;
  if (!ev) { c.hidden = true; return; }
  if (ev.go && bridge) { c.hidden = false; c.innerHTML = bridge.endCard(); return; }
  const who = ev.w.map(id => PE.get(id)).filter(Boolean).map(p => `<button class="chipbtn pe" data-pe="${esc(p.id)}">${esc(nm(p))}</button>`).join('');
  const where = ev.p.map(id => PL.get(id)).filter(Boolean).map(p => `<button class="chipbtn" data-pl="${p.id}">${esc(nm(p))}</button>`).join('');
  const rts = (ev.rt || []).map(id => RT.get(id)).filter(Boolean).map(r => `<button class="chipbtn" data-rt="${r.id}">↝ ${esc(nm(r))}</button>`).join('');
  c.hidden = false;
  const srcs = srcLinks(ev.src);
  c.innerHTML = `<button class="x" aria-label="${esc(t('a_close'))}">×</button><div class="yr">${ev.x ? '' : esc(t('approx'))}${fmtY(ev.y)}</div>${ev.k === 'period' ? `<div class="tag">${esc(t('period'))}</div>` : ''}<h2>${esc(nm(ev))}</h2>
    ${ev.r.length ? `<div class="meta">${ev.r.map(refLink).join(t('sep'))}</div>` : ''}${ev.pp ? `<div class="meta src">${esc(t('para'))}${t('colon')}${ev.pp.map(refLink).join(t('sep'))}</div>` : ''}${srcs ? `<div class="meta src">${esc(t('src'))}${t('colon')}${srcs}</div>` : ''}${who ? `<div>${who}</div>` : ''}${where || rts ? `<div>${where}${rts}</div>` : ''}<div class="tools">${SCENES.filter(o => o.ev === ev.id).map(o => `<a class="scenebtn" href="scene.html?s=${esc(o.id)}${lang === 'zh' ? '' : '&l=en'}">${esc(lang === 'zh' ? '走進現場 ›' : 'Walk into the scene ›')}<small>${esc(lang === 'zh' ? o.rz : o.re)}</small></a>`).join('')}${ev.w.some(id => id === 'hp-nee' || id === 'hp-lee') ? `<a class="lva" href="${livesUrl(ev.y, ev.w)}">${esc(lang === 'zh' ? '看生平軌跡 ›' : 'See the journey ›')}</a>` : ''}<button data-share="e" data-id="${ev.id}">${esc(t('share'))}</button>${bridge ? bridge.onward(ev) + bridge.link(bridge.evIso(ev)) : ''}</div>`;
}
$('#card').addEventListener('click', e => {
  if (!wide() && sheetN < 2 && !e.target.closest('button, a')) { sheet(2, true); cam.close(); return; }
  const b = e.target.closest('button'); if (!b) return;
  if (b.classList.contains('x')) { S.ev = null; S.route = null; S.chap = S.hot = null; render(); }
  else if (b.dataset.cv) { const ev = EVENTS.find(v => v.id == b.dataset.cv); setYear(ev.y, { event: ev, fly: true }); }
  else if (b.dataset.pl) openPlace(PL.get(b.dataset.pl), true);
  else if (b.dataset.pe) showPerson(PE.get(b.dataset.pe));
  else if (b.dataset.rt) showRoute(ROUTES.find(r => r.id === b.dataset.rt));
});
// ---------- opening the map from a passage ----------
let chapIdx = null;
const needChap = () => chapIdx ? Promise.resolve(chapIdx) : load('chap').then(d => (chapIdx = d));
const chapLabel = (b, c) => nm(BK.get(b)) + (lang === 'zh' ? ` ${c} ${b === 'Ps' ? '篇' : '章'}` : ` ${c}`);
async function openChapter(b, c) {
  await needChap();
  if (!BK.get(b) || !(c >= 1 && c <= chapIdx.n[b])) return;
  const d = chapIdx.c[`${b}.${c}`] || [[], []], at = (core.chapters || []).find(x => x[0] === b && x[1] === c);
  const evs = EVENTS.filter(v => v.r.some(r => r.startsWith(`${b}.${c}.`)));
  const y = evs.length ? evs[0].y : at ? at[2] : S.year;
  S.book = b;
  setYear(y, { event: null, hot: d[0].map(x => x[0]), rts: ROUTES.filter(r => r.r.startsWith(`${b}.${c}.`)).map(r => r.id), chap: { b, c, pl: d[0], w: d[1], ev: evs }, fly: true });
}
function chapCard(c) {
  const k = S.chap, n = chapIdx.n[k.b];
  const chip = ([id, v]) => { const p = PL.get(id); return `<button class="chipbtn" data-pl="${esc(id)}">${esc(nm(p))}<small> ${v}</small></button>`; };
  c.hidden = false;
  c.innerHTML = `<button class="x" aria-label="${esc(t('a_close'))}">×</button><div class="yr">${fmtY(S.year)}</div><h2>${esc(chapLabel(k.b, k.c))}</h2><div class="meta"><a class="ref" href="${IL}#${k.b}.${k.c}" target="_blank" rel="noopener">${esc(t('readch'))}</a></div>
    <div class="cl"><b>${esc(t('place'))}</b>${k.pl.map(chip).join('') || `<span class="meta">${esc(t('noplace'))}</span>`}</div>
    ${k.w.length ? `<div class="cl"><b>${esc(t('person'))}</b>${k.w.map(id => PE.get(id)).filter(Boolean).map(p => `<button class="chipbtn pe" data-pe="${esc(p.id)}">${esc(nm(p))}</button>`).join('')}</div>` : ''}
    ${k.ev.length ? `<div class="cl"><b>${esc(t('event'))}</b>${k.ev.map(v => `<button class="chipbtn" data-cv="${v.id}">${esc(nm(v))}</button>`).join('')}</div>` : ''}
    <div class="tools">${k.c > 1 ? `<button data-ch="${k.b}.${k.c - 1}">‹ ${k.c - 1}</button>` : ''}${k.c < n ? `<button data-ch="${k.b}.${k.c + 1}">${k.c + 1} ›</button>` : ''}<button data-share="c" data-id="${k.b}.${k.c}">${esc(t('share'))}</button></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-ch]'); if (b) { const [k, c] = b.dataset.ch.split('.'); openChapter(k, +c); if (innerWidth < 760) togglePanel(false); } });
// where a book was written: the place carried by its “written” event
const wEv = b => EVENTS.find(v => v.k === 'book' && v.r[0] === `${b.id}.1.1`);
const wPl = b => { const v = wEv(b); return v && v.p.length ? PL.get(v.p[0]) : null; };
const WHERE = '?where';
function whereView() {
  const by = new Map();
  for (const b of BOOKS) { const p = wPl(b); if (p) { if (!by.has(p)) by.set(p, []); by.get(p).push(b); } }
  const some = b => /大概|或許|不確定/.test(b.wn || '');
  return `<button class="row back" data-bk="">${esc(t('back_books'))}</button><div class="ph">${esc(t('wherebk'))}</div><div class="sh">${esc(t('where_d'))}</div>` + [...by].sort((x, y) => y[1].length - x[1].length).map(([p, l]) => `<button class="row wh" data-pl="${esc(p.id)}"><span class="y">${esc(nm(p))}</span><span>${l.map(b => `${esc(nm(b))}${t('paren')(fmtW(b.w) + (some(b) ? t('perhaps') : ''))}`).join('<br>')}</span></button>`).join('');
}
const bookInfo = b => { const p = wPl(b), l = []; if (b.c) l.push(`${esc(t('covers'))}${t('colon')}${fmtW(b.c[0] === b.c[1] ? b.c[0] : b.c)}`); if (b.w != null) l.push(`${esc(t('written'))}${t('colon')}${fmtW(b.w)}`); if (b.wn && (lang === 'zh' || p)) l.push(`${esc(t('wplace'))}${t('colon')}${esc(lang === 'zh' ? b.wn : p.en)}${p ? ` <button class="chipbtn" data-pl="${esc(p.id)}">${esc(t('onmap'))}</button>` : ''}`); return l.length ? `<div class="bi">${l.join('<br>')}</div>` : ''; };
function bookView() {
  if (S.book === WHERE) return whereView();
  const b = BK.get(S.book), n = chapIdx ? chapIdx.n[b.id] : 0;
  return `<button class="row back" data-bk="">${esc(t('back_books'))}</button><div class="ph">${esc(nm(b))}</div>${bookInfo(b)}<div class="sh">${esc(t('pickch'))}</div><div class="chg">${Array.from({ length: n }, (_, i) => { const d = chapIdx.c[`${b.id}.${i + 1}`], m = d ? d[0].length : 0; return `<button data-ch="${b.id}.${i + 1}" class="${S.chap && S.chap.b === b.id && S.chap.c === i + 1 ? 'on' : ''}${m ? '' : ' none'}">${i + 1}</button>`; }).join('')}</div>`;
}
// 「創12」「創世記 12 章」「Gen 12」「徒13:4」
function findPassage(q) {
  const m = q.trim().match(/^((?:[123]\s*)?[^\d\s:：.]+(?:\s+of\s+\w+)?)\s*(?:第\s*)?(\d{1,3})\s*(?:[章篇:：.]\s*(\d{1,3})?.*)?$/i); if (!m) return null;
  const k = m[1].replace(/\s+/g, '').toLowerCase();
  const b = BOOKS.find(x => [x.ab, x.zh, x.en, x.id].some(s => s && s.replace(/\s+/g, '').toLowerCase() === k)) || (/[a-z]{3}/.test(k) && BOOKS.find(x => x.en.replace(/\s+/g, '').toLowerCase().startsWith(k)));
  return b ? { b: b.id, c: +m[2] } : null;
}
function showPerson(p) {
  if (!p) return;
  S.person = p; S.tab = 'people';
  if ($('#panel').hidden) togglePanel(true); else renderPanel();
  $('#pbody').scrollTop = 0;   // start at the name and note, not at the current event
}
function showRoute(r) {
  setYear(r.y, { route: r, event: null });
  cam.bounds([[r.bb[1], r.bb[0]], [r.bb[3], r.bb[2]]], { pad: 50 });
}

// ---------- panel ----------
function renderPanel() {
  const body = $('#pbody'), i = curEra(), e = ERAS[i];
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
  let h = `<div class="ph" style="border-left:5px solid ${e.col}">${esc(nm(e))}${t('gap')}${fmtY(e.y0)} — ${fmtY(e.y1)}</div>`;
  if (S.tab === 'events') {
    const list = EVENTS.filter(v => evEra(v) === i);
    h += list.map(v => `<button class="row${v.k === 'birth' || v.k === 'death' || (v.k === 'book' && v.src) ? ' minor' : v.k === 'period' ? ' period' : ''}" data-ev="${v.id}"><span class="y">${fmtY(v.y).replace(/ 年$/, '')}</span><span>${esc(nm(v))}</span></button>`).join('') || `<div class="empty">${esc(t('noevent'))}</div>`;
  } else if (S.tab === 'routes') {
    const list = ROUTES.filter(r => r.y >= e.y0 && r.y < e.y1);
    h += list.map(r => `<button class="row" data-rt="${r.id}"><span class="y">${fmtY(r.y).replace(/ 年$/, '')}</span><span>${esc(nm(r))}<span class="sub">${esc(refLabel(r.r))}</span></span></button>`).join('') || `<div class="empty">${esc(t('noroute'))}</div>`;
  } else if (S.tab === 'people') {
    if (S.person) {
      const p = S.person;
      const life = (p.b != null ? `${t('born')} ${fmtY(p.b)}${t('gap')}` : '') + (p.d != null ? `${t('died')} ${fmtY(p.d)}` : '');
      const evs = EVENTS.filter(v => v.w.includes(p.id));
      const rts = p.h ? [] : ROUTES.filter(r => (p.zh && r.zh.includes(p.zh)) || r.en.includes(p.en));
      h = `<button class="row back" data-back="1">${esc(t('back_people'))}</button><div class="ph person"><b>${esc(nm(p))}</b>${t('gap')}<small>${esc(lang === 'zh' ? p.en : p.zh || '')}</small>${life ? `<span class="sub">${life}</span>` : ''}${p.h ? `<span class="sub note">${esc(lang === 'zh' ? p.nt : p.nte)}</span><span class="sub">${esc(t('src'))}${t('colon')}${srcLinks(p.src)}</span>` : `<span class="sub">${p.r.map(refLink).join(t('sep'))}${esc(t('paren')(t('nverses')(p.n)))}</span>`}<div class="tools">${p.id === 'hp-nee' || p.id === 'hp-lee' ? `<a class="lva" href="${livesUrl(0, [p.id])}">${esc(lang === 'zh' ? '看生平軌跡 ›' : 'See the journey ›')}</a>` : ''}<button data-share="w" data-id="${esc(p.id)}">${esc(t('share'))}</button></div></div>`;
      const rel = (lab, arr) => arr.length ? `<div class="fam"><span>${esc(lab)}</span><div>${arr.map(q => `<button class="chipbtn pe" data-pe="${esc(q.id)}">${esc(nm(q))}</button>`).join('')}</div></div>` : '';
      const kids = (KIDS.get(p.id) || []).slice().sort((x, y) => (x.b == null) - (y.b == null) || (x.b || 0) - (y.b || 0));
      const fam = rel(t(p.id === JESUS ? 'husb' : 'father'), [PE.get(p.f)].filter(Boolean)) + rel(t('mother'), [PE.get(p.mo)].filter(Boolean)) + rel(t('spouse'), (p.sp || []).map(id => PE.get(id)).filter(Boolean)) + rel(t('children'), kids);
      if (fam) h += `<div class="sh">${esc(t('family'))}</div><div class="famwrap">${fam}${p.h ? '' : `<button class="chipbtn treebtn" data-tree="${esc(p.id)}">${esc(t('tree'))}</button>`}</div>`;
      if (evs.length) h += `<div class="sh">${esc(t('life'))}</div>` + evs.map(v => `<button class="row${v.k === 'birth' || v.k === 'death' ? ' minor' : ''}" data-ev="${v.id}"><span class="y">${fmtY(v.y).replace(/ 年$/, '')}</span><span>${esc(nm(v))}</span></button>`).join('');
      if (rts.length) h += `<div class="sh">${esc(t('rel_routes'))}</div>` + rts.map(r => `<button class="row" data-rt="${r.id}"><span class="y">${fmtY(r.y).replace(/ 年$/, '')}</span><span>${esc(nm(r))}</span></button>`).join('');
    } else {
      const ids = new Map();
      for (const v of EVENTS) if (evEra(v) === i) for (const id of v.w) ids.set(id, (ids.get(id) || 0) + 1);
      const list = [...ids.keys()].map(id => PE.get(id)).filter(Boolean).sort((x, y) => ids.get(y.id) - ids.get(x.id) || y.n - x.n).slice(0, 60);
      h += `<button class="row back" data-tree="adam_78">${esc(t('tree_all'))}</button><div class="sh">${esc(t('era_people'))}</div>` + (list.map(p => `<button class="row" data-pe="${esc(p.id)}"><span class="y">${esc(t('nev')(ids.get(p.id)))}</span><span>${esc(nm(p))}<span class="sub">${esc(lang === 'zh' ? p.en : p.zh || '')}${p.b != null ? t('gap') + t('born') + ' ' + fmtY(p.b) : ''}</span></span></button>`).join('') || `<div class="empty">${esc(t('nopeople'))}</div>`);
    }
  } else if (S.book) {
    if (!chapIdx) needChap().then(() => { if (S.tab === 'books') renderPanel(); });
    h = bookView();
  } else {
    const y = S.year;
    const cur = b => (b.c && y >= b.c[0] && y <= b.c[1]) || (b.w != null && (Array.isArray(b.w) ? y >= b.w[0] && y <= b.w[1] : y === b.w));
    const by = new Map();
    for (const [b, c, y0, y1] of core.chapters || []) if (y >= y0 && y <= y1) { if (!by.has(b)) by.set(b, []); by.get(b).push(c); }
    const rng = cs => { const o = []; for (const c of cs) { const l = o[o.length - 1]; if (l && l[1] === c - 1) l[1] = c; else o.push([c, c]); } return o; };
    h = `<div class="sh">${esc(t('chnow'))}</div><div class="famwrap chn">${[...by].map(([b, cs]) => { const bk = BK.get(b); return `<div>${esc(nm(bk))} ${rng(cs).map(([a, z]) => `<a class="ref" href="${IL}#${b}.${a}" target="_blank" rel="noopener">${a === z ? a : a + '–' + z}</a>`).join(t('sep'))}</div>`; }).join('') || '—'}</div>` + `<div class="sh">${esc(t('pickbook'))}</div><button class="row back" data-bk="${WHERE}">${esc(t('wherebk'))} ›</button>` + BOOKS.map(b => `<button data-bk="${b.id}" class="row${cur(b) ? ' on' : ''}"><span class="y">${esc(lang === 'zh' ? b.zh : b.en)}</span><span>${b.c ? `${esc(t('covers'))}${t('colon')}${fmtW(b.c[0] === b.c[1] ? b.c[0] : b.c)}<br>` : ''}${b.w != null ? `${esc(t('written'))}${t('colon')}${fmtW(b.w)}` : ''}${b.wn && lang === 'zh' ? `　${esc(t('wplace'))}：${esc(b.wn)}` : ''}${b.n && lang === 'zh' ? `<span class="sub">${esc(b.n)}</span>` : ''}</span></button>`).join('');
  }
  body.innerHTML = h;
  markPanel(true);
}
function markPanel(scroll) {
  if (S.tab === 'books') return;
  let on = null;
  document.querySelectorAll('#pbody .row').forEach(r => { const hit = (S.ev && r.dataset.ev == S.ev.id) || (S.route && r.dataset.rt === S.route.id); r.classList.toggle('on', !!hit); if (hit) on = r; });
  if (on && !$('#panel').hidden) on.scrollIntoView({ block: 'nearest' });
}
$('#pbody').addEventListener('click', e => {
  const b = e.target.closest('.row, .chipbtn'); if (!b || b.dataset.ch) return;
  if (b.dataset.back) { S.person = null; renderPanel(); }
  else if (b.dataset.pl) { openPlace(PL.get(b.dataset.pl), true); if (innerWidth < 760) togglePanel(false); }
  else if (b.dataset.bk !== undefined) { S.book = b.dataset.bk || null; if (S.book === WHERE) { const l = [...new Set(BOOKS.map(wPl).filter(Boolean))]; setYear(64, { event: null, hot: l.map(p => p.id) }); cam.bounds([[Math.min(...l.map(p => p.y)), Math.min(...l.map(p => p.x))], [Math.max(...l.map(p => p.y)), Math.max(...l.map(p => p.x))]], { pad: 40 }); } renderPanel(); $('#pbody').scrollTop = 0; }
  else if (b.dataset.tree) showTree(b.dataset.tree);
  else if (b.dataset.pe) showPerson(PE.get(b.dataset.pe));
  else if (b.dataset.ev) { const ev = EVENTS.find(v => v.id == b.dataset.ev); if (!wide()) togglePanel(false); setYear(ev.y, { event: ev, fly: true }); }
  else if (b.dataset.rt) { if (!wide()) togglePanel(false); showRoute(ROUTES.find(r => r.id === b.dataset.rt)); }
});
$('#tabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) { S.tab = b.dataset.tab; renderPanel(); if (S.tab === 'books' || S.person) $('#pbody').scrollTop = 0; } });
function togglePanel(on) { closeMenus(); const p = $('#panel'); p.hidden = on === undefined ? !p.hidden : !on; $('#btn-list').setAttribute('aria-pressed', String(!p.hidden)); if (!p.hidden) renderPanel(); setTimeout(() => { map.invalidateSize(); if (globe) globe.resize(); drawTicks(); }, 60); }
$('#btn-list').onclick = () => togglePanel();
$('#panel-x').onclick = () => togglePanel(false);

// ---------- controls ----------
function step(d) {
  let i = evIndexAt(S.year);
  if (S.ev) i = EVENTS.indexOf(S.ev);
  else if (d > 0) i = i; else i = i + 1;
  const j = clamp(i + d, 0, EVENTS.length - 1);
  const ev = EVENTS[j];
  setYear(ev.y, { event: ev, fly: true });
  return j < EVENTS.length - 1;
}
function play(on) {
  if (S.playing) { clearInterval(S.playing); S.playing = null; }
  if (on) S.playing = setInterval(() => { if (!step(1)) play(false); }, +$('#speed').value);
  $('#play').textContent = S.playing ? '❚❚' : '▶';
  $('#play').setAttribute('aria-label', t(S.playing ? 'a_pause' : 'a_play'));
}
$('#prev').onclick = () => { play(false); step(-1); };
$('#next').onclick = () => { play(false); step(1); };
$('#play').onclick = () => play(!S.playing);
$('#speed').onchange = () => { if (S.playing) play(true); };
addEventListener('keydown', e => {
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (document.querySelector('dialog[open]')) return;
  if (e.shiftKey && /^Arrow(Left|Right)$/.test(e.key)) setYear(S.year + (e.key === 'ArrowRight' ? 10 : -10));
  else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === ' ') { e.preventDefault(); play(!S.playing); }
});
const bar = $('#bar');
let drag = false;
const barYear = e => { const r = bar.getBoundingClientRect(); return fracToYear((e.clientX - r.left) / r.width); };
bar.addEventListener('pointerdown', e => { drag = true; bar.setPointerCapture(e.pointerId); play(false); setYear(barYear(e)); });
bar.addEventListener('pointermove', e => { if (drag) setYear(barYear(e)); });
bar.addEventListener('pointerup', () => { drag = false; });
bar.addEventListener('pointercancel', () => { drag = false; });
// the row of period buttons can be wider than the window (English names): scroll it with the mouse wheel, and keep the current period in sight
$('#chips').addEventListener('wheel', e => { const c = $('#chips'); if (c.scrollWidth > c.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { c.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
function showChip() { const c = $('#chips'), b = c.querySelector(`.chip[data-i="${curEra()}"]`); if (!b || c.scrollWidth <= c.clientWidth) return; const x0 = b.offsetLeft - c.offsetLeft; if (x0 < c.scrollLeft || x0 + b.offsetWidth > c.scrollLeft + c.clientWidth) c.scrollLeft = Math.max(0, x0 - (c.clientWidth - b.offsetWidth) / 2); }
$('#chips').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  const i = +b.dataset.i;
  S.zoomEra = i < 0 ? null : i;
  buildTimeline();
  if (i >= 0 && curEra() !== i) { const first = EVENTS.find(v => evEra(v) === i && v.k !== 'birth' && v.k !== 'death') || EVENTS.find(v => evEra(v) === i); setYear(first ? first.y : ERAS[i].y0, { event: first || null, fly: true, force: true }); }
  else render(true);
});
addEventListener('resize', () => { buildTimeline(); });

// ---------- 3D globe, games, guided tours (separate files, loaded when first used) ----------
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src + (/vendor/.test(src) ? '' : '?v=' + VERSION); s.onload = ok; s.onerror = no; document.head.append(s); });
let toastT = 0;
function toast(m) { const d = $('#toast'); d.textContent = m; d.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { d.hidden = true; }, 2600); }
let globeP = null;
const name3 = () => { const b = $('#btn-3d'), on = globe && globe.on; b.textContent = on ? t('flat') : '3D'; b.dataset.l = on ? t('to2d') : t('to3d'); b.setAttribute('aria-label', b.dataset.l); };
async function setView(three) {
  const b = $('#btn-3d');
  if (three === !!(globe && globe.on)) return;
  if (three) {
    b.disabled = true; toast(t('g_load'));
    try { globe = await (globeP || (globeP = script('globe.js').then(() => window.BAGlobe(API)))); }
    catch (e) { globeP = null; globe = null; console.error(e); toast(t('g_fail')); b.disabled = false; showRelief(); return; }
    b.disabled = false; $('#toast').hidden = true;
    const c = map.getCenter(); map.closePopup();
    document.body.classList.add('v3'); globe.show(c.lat, c.lng, map.getZoom()); cam = globe.cam; render();
  } else {
    const c = globe.hide(); cam = cam2; document.body.classList.remove('v3');
    map.invalidateSize(); map.setView([c.lat, c.lon], clamp(Math.round(c.zoom * 2) / 2, 2, 11), { animate: false }); render();
  }
  showRelief(); drawPins(); name3();
}
// the floating bars change height with the language and the width of the screen: whatever is set between them follows
const fitBars = () => { const r = document.documentElement.style; r.setProperty('--top', Math.round(topH()) + 'px'); r.setProperty('--bot', Math.round(footH()) + 'px'); };
if (window.ResizeObserver) { const ro = new ResizeObserver(fitBars); ro.observe($('#top')); ro.observe($('#tl')); } addEventListener('resize', fitBars); fitBars();
$('#btn-3d').onclick = () => { closeMenus(); const to = !(globe && globe.on); try { localStorage.setItem('ba.view', to ? '3' : '2'); } catch (e) {} setView(to); };
let playP = null;
function withPlay(fn) { (playP || (playP = script('play.js').then(() => window.BAPlay(API)))).then(fn).catch(e => { playP = null; console.error(e); toast(t('g_fail')); }); }
$('#btn-play').onclick = () => withPlay(x => x.menu()); $('#btn-pack').onclick = () => withPlay(x => { x.menu(); const see = () => { const o = document.querySelector('#offl'); if (o) { o.scrollIntoView({ block: 'center' }); o.classList.add('look'); } }; see(); setTimeout(see, 700); }); if (qs.get('play') === '1') setTimeout(() => $('#btn-play').click(), 900);
function endTour() { S.tour = null; $('#tour').hidden = true; withPlay(x => x.tourEnded()); }

// ---------- layers ----------
function buildLayers() {
  $('#layers').innerHTML = ['pin', 'lives', 'realm', 'prov', 'tribe', 'region', 'place', 'route', 'river', 'relief', 'road', 'modern', 'allpl'].map(k => `<label><input type="checkbox" data-k="${k}"${S.layers[k] ? ' checked' : ''}> ${esc(t('l_' + k))}</label>`).join('');
}
$('#layers').addEventListener('change', e => {
  const k = e.target.dataset.k; S.layers[k] = e.target.checked;
  if (k === 'river') S.layers.river ? gWater.addTo(map) : gWater.remove();
  if (k === 'road') showRoads();
  if (k === 'relief') showRelief();
  if (k === 'pin') drawPins();
  if (k === 'lives') drawTicks();
  if (k === 'modern') S.layers.modern ? gModern.addTo(map) : gModern.remove();
  render();
});
$('#btn-layers').onclick = () => { const l = $('#layers'), on = l.hidden; closeMenus(); l.hidden = !on; $('#btn-layers').setAttribute('aria-expanded', String(!l.hidden)); };
const closeMenus = () => { $('#layers').hidden = true; $('#btn-layers').setAttribute('aria-expanded', 'false'); $('#results').hidden = true; menu(false); find(false); };
map.on('click', closeMenus);
// ---------- the space of the page: a menu and a search that fold away, and a drawer at the foot with three heights ----------
function menu(on) { document.body.classList.toggle('menu', on); $('#btn-menu').setAttribute('aria-expanded', String(on)); }
function find(on) { document.body.classList.toggle('find', on); $('#btn-find').setAttribute('aria-expanded', String(on)); if (on) $('#q').focus(); }
$('#btn-menu').onclick = () => { const on = !document.body.classList.contains('menu'); closeMenus(); menu(on); };
$('#btn-find').onclick = () => { const on = !document.body.classList.contains('find'); closeMenus(); find(on); };
$('#menu').addEventListener('click', e => { if (e.target.closest('button') && !e.target.closest('#btn-layers')) setTimeout(() => menu(false), 0); });
// 0 只留一行；1 事件和時間軸；2 全部。寬的畫面只有 0 和 2
function sheet(n, mine) { if (wide() && n === 1) n = 2; sheetN = Math.max(0, Math.min(2, n)); document.body.dataset.sheet = sheetN; $('#grip').setAttribute('aria-expanded', String(sheetN > 0)); if (mine) try { localStorage.setItem('ba.sheet' + (wide() ? 'w' : ''), sheetN); } catch (e) {} fitBars(); if (sheetN) requestAnimationFrame(() => { drawTicks(); showChip(); }); }
const tuck = () => { if (!wide() && sheetN) sheet(0); };
const clean = on => { closeMenus(); document.body.classList.toggle('clean', on); $('#btn-back').hidden = !on; fitBars(); };
$('#btn-clean').onclick = () => clean(true); $('#btn-back').onclick = () => clean(false);
map.on('dragstart', tuck);
{ let y0 = null, was = 0; const up = e => { if (y0 === null) return; const d = e.clientY - y0; y0 = null; was = Date.now(); const w = wide(); if (d < -22) sheet(w ? 2 : sheetN + 1, true); else if (d > 22) sheet(w ? 0 : sheetN - 1, true); else sheet(w ? (sheetN ? 0 : 2) : sheetN === 0 ? 1 : sheetN === 1 ? 2 : 1, true); };
  for (const el of [$('#grip'), $('#now')]) { el.addEventListener('pointerdown', e => { if (el.id === 'now' && (wide() || e.target.closest('button, select'))) return; y0 = e.clientY; try { el.setPointerCapture(e.pointerId); } catch (x) {} }); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', () => { y0 = null; }); }
  $('#grip').onclick = () => { if (Date.now() - was > 400) { y0 = 0; up({ clientY: 0 }); } }; }      // 鍵盤也能用
let docked = null;
function dock() { const p = !wide(); if (p === docked) return; docked = p; if (p) { $('#now').after($('#card')); $('#btn-lang').before($('#btn-3d')); } else { $('main').append($('#card')); $('main').insertBefore($('#btn-3d'), $('#btn-play')); menu(false); find(false); } let n = null; try { n = localStorage.getItem('ba.sheet' + (p ? '' : 'w')); } catch (e) {} sheet(p && innerHeight < 480 ? 0 : n === null ? (p ? 1 : 2) : p ? Math.min(1, +n) : +n); }
addEventListener('resize', dock);

// ---------- search ----------
const idx = [];
for (const p of PLACES) idx.push({ k: 'place', o: p, s: ((p.zh || '') + '|' + p.en + '|' + (p.m || '')).toLowerCase(), w: p.n });
for (const p of PEOPLE) idx.push({ k: 'person', o: p, s: ((p.zh || '') + '|' + p.en + '|' + (p.en2 || '')).toLowerCase(), w: p.n });
for (const v of EVENTS) idx.push({ k: 'event', o: v, s: ((v.zh || '') + '|' + v.en).toLowerCase(), w: 30 });
for (const r of ROUTES) idx.push({ k: 'route', o: r, s: (r.zh + '|' + r.en).toLowerCase(), w: 30 });
function search(q) {
  q = q.trim().toLowerCase(); const box = $('#results');
  if (!q) { box.hidden = true; return; }
  const ps = findPassage(q);
  const hit = idx.filter(x => x.s.includes(q)).sort((a, b) => (b.s.split('|').some(s => s === q) - a.s.split('|').some(s => s === q)) || (b.s.split('|').some(s => s.startsWith(q)) - a.s.split('|').some(s => s.startsWith(q))) || b.w - a.w).slice(0, 30);
  if (ps) hit.unshift({ k: 'book', o: { zh: chapLabel(ps.b, ps.c), en: chapLabel(ps.b, ps.c), ch: ps } });
  box.innerHTML = hit.map((x, i) => { const o = x.o; const sub = x.k === 'book' ? t('seechap') : x.k === 'place' ? (lang === 'zh' ? o.en : o.zh || '') : x.k === 'person' ? (o.b != null ? `${t('born')} ${fmtY(o.b)}` : o.h ? (lang === 'zh' ? o.en : o.zh) : t('nverses')(o.n)) : fmtY(o.y); return `<button data-i="${i}"><span class="k">${esc(t(x.k))}</span><span>${esc(nm(o))}</span><span class="s">${esc(sub)}</span></button>`; }).join('') || `<div class="empty">—</div>`;
  box.hidden = false; box._hit = hit;
}
$('#q').addEventListener('input', e => search(e.target.value));
$('#q').addEventListener('focus', e => search(e.target.value));
$('#results').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const x = $('#results')._hit[+b.dataset.i]; closeMenus(); const o = x.o;
  if (x.k === 'book') openChapter(o.ch.b, o.ch.c);
  else if (x.k === 'place') { if (o.y0 != null && !(o.e & eraMask())) setYear(o.y0, {}); openPlace(o, true); }
  else if (x.k === 'event') setYear(o.y, { event: o, fly: true });
  else if (x.k === 'route') showRoute(o);
  else {
    const ev = EVENTS.find(v => v.w.includes(o.id) && v.k !== 'death' && v.k !== 'birth') || EVENTS.find(v => v.w.includes(o.id));
    if (ev) setYear(ev.y, { event: ev, fly: true }); else if (o.b != null) setYear(o.b, {});
    showPerson(o);
  }
});

// ---------- family tree ----------
const childrenOf = p => (KIDS.get(p.id) || []).slice().sort((x, y) => (x.b == null) - (y.b == null) || (x.b || 0) - (y.b || 0));
const lineOf = p => { const o = []; for (let q = p; q && !o.includes(q); q = PE.get(q.f)) o.unshift(q); return o; };
function treeNode(p, path, depth) {
  const kids = childrenOf(p), on = path.includes(p), open = kids.length > 0 && depth === 0;
  const sp = (p.sp || []).map(id => PE.get(id)).filter(Boolean).map(nm).join(t('sep'));
  return `<li data-id="${esc(p.id)}"><div class="tn${on ? ' on' : ''}">${kids.length ? `<button class="tg" aria-expanded="${!!open}" aria-label="${esc(t('children'))}">${kids.length}</button>` : '<i class="tg"></i>'}<button class="nmb" data-pe="${esc(p.id)}">${esc(nm(p))}</button>${p.id === JESUS || !sp ? '' : `<small>${esc(t('kin'))}${t('colon')}${esc(sp)}</small>`}</div>${open ? treeKids(p, path, depth) : ''}</li>`;
}
const treeKids = (p, path, depth) => `<ul>${childrenOf(p).map(k => treeNode(k, path, depth + 1)).join('')}</ul>`;
function showTree(id, focus) {
  const root = PE.get(id); if (!root) return;
  const f = PE.get(focus) || root, line = lineOf(f), at = line.indexOf(root), path = at < 0 ? [root] : line.slice(at);
  const start = focus || !root.f || childrenOf(root).length ? root : PE.get(root.f);
  const d = $('#tree');
  d.dataset.focus = f.id;
  d.innerHTML = `<div class="dlg"><button class="close">${lang === 'zh' ? '關閉' : 'Close'}</button><h2>${esc(t('tree'))}${t('gap')}<small>${esc(nm(f))}</small></h2>
  <div class="anc">${line.map(q => `<button data-root="${esc(q.id)}" class="${q === start ? 'on' : ''}">${esc(nm(q))}${q.id === 'joseph_1715' && f.id === JESUS ? `<small>${esc(t('paren')(t('husb')))}</small>` : ''}</button>`).join('<i>›</i>')}</div>
  <p class="hint">${esc(t('treehint'))}</p><ul class="tr">${treeNode(start, start === root ? path : [start, root], 0)}</ul></div>`;
  if (!d.open) d.showModal();
  d.firstElementChild.scrollTop = 0;
}
$('#tree').addEventListener('click', e => {
  const d = $('#tree'), b = e.target.closest('button');
  if (e.target === d || (b && b.classList.contains('close'))) return d.close();
  if (!b) return;
  if (b.dataset.root) showTree(b.dataset.root, d.dataset.focus);
  else if (b.dataset.pe) { d.close(); showPerson(PE.get(b.dataset.pe)); }
  else if (b.classList.contains('tg')) {
    const li = b.closest('li'), ul = li.querySelector(':scope > ul');
    if (ul) ul.remove(); else li.insertAdjacentHTML('beforeend', treeKids(PE.get(li.dataset.id), [], 0));
    b.setAttribute('aria-expanded', String(!ul));
  }
});

// ---------- about ----------
function buildAbout() {
  const zh = lang === 'zh';
  $('#about').innerHTML = `<div class="dlg"><button class="close">${zh ? '關閉' : 'Close'}</button><h2>${esc(t('title'))} <small>v${VERSION}</small></h2>
  <p>${zh ? '拖動下方時間軸，或按 ◀ ▶ 逐一看事件；地圖會換成那個年代的列國疆域、地名與行程路線。點地名可看經文出處，點經節會開啟原文聖經。'
    : 'Drag the timeline or step through events; the map shows the kingdoms, places and journeys of that time. Tap a place for its references; a reference opens the interlinear Bible.'}</p>
  <h3>${esc(t('whatsnew'))}</h3>
  <p><b>v2.17.0</b>　${zh ? '右邊多了「<a href="lamp/">看見金燈臺</a>」的入口；選單裏有「預先下載」，先放着下載地形、關卡和人物，用的時候不必等，沒有網路也能玩。' : 'A button to the <a href="lamp/">Golden Lampstand</a> map, and “Download ahead” in the menu: save terrain, scenes and people first, then use them without waiting, even offline.'}</p>
  <p><b>v2.15.0</b>　${zh ? '「<a href="lamp/">看見金燈臺</a>」換上明亮的白天：臺灣罩在霧裏，點亮一座燈臺，周圍的霧就散開一圈；打卡和禱告越多，光圈越大，一起照亮全臺灣。五十多個會所有了立體模型，會所目錄照臺中四大區和各縣市排好。每個會所可以給星級、寫建議、放照片，也有個人的探訪排行榜。' : '<a href="lamp/">Golden Lampstands</a> is now in bright daylight. Taiwan lies under mist; light a lampstand and the mist clears around it, and the circle grows with every visit and prayer until the whole island is lit. More than fifty halls have 3D models, a directory lists them by district, and each hall takes ratings, tips and photos. There is a ranking of visitors too.'}</p>
  <p><b>v2.14.0</b>　${zh ? '新的一頁「<a href="lamp/">看見金燈臺</a>」：全臺會所的夜間立體地圖，山、街道和房子都立了起來。到現場打卡，或是按住十秒為一個會所禱告，每人每天每個會所一次。來的人越多，那裏的光越亮，七盞燈一盞一盞點起來；你的護照也會累積經驗值，還有本週、本月的會所排行榜。' : 'A new page, <a href="lamp/">Golden Lampstands</a>: a night map in 3D of the meeting halls in Taiwan, with its mountains, streets and houses. Check in on the spot, or hold for ten seconds to pray for a hall, once a day for each hall. The more people come, the brighter it shines, lamp by lamp up to seven. Your passport gathers experience, and there are weekly and monthly rankings of halls.'}</p>
  <p><b>v2.13.0</b>　${zh ? '出埃及記開始了，先走三關：接生婦施弗拉和不曉得約瑟的新王、蒲草箱、誰立你作首領。背包裏多了出埃及記的拼圖，四十片拼成會幕和雲柱。所有場景的草木也重新長過：遠處成了樹林，草地厚了，人走過會踩出一條路，過一會兒再站起來。' : 'Exodus begins with three scenes: Shiphrah and the new king who did not know Joseph, the basket of papyrus, and Who appointed you a ruler. The bag has a new forty-piece puzzle, the tabernacle and the pillar of cloud. Trees and grass have been regrown in every scene: there are woods in the distance, the meadows are thicker, and the grass bends where you walk and slowly rises again.'}</p>
  <p><b>v2.12.0</b>　${zh ? '全站換上新的美術：封面是亞伯拉罕帳棚的星夜，走進去時從帳棚的燈光打開；字體、卡片、按鈕和經文框全部重新設計，每一關開頭看得見那一關的畫面。倪柝聲、李常受的軌跡補齊了：文集書目從兩百多種增加到一千兩百多種，李弟兄一九五〇年以後走過的地方，照每次信息的日期一站一站排出來。新的「書報」頁可以按年分翻閱、搜尋書名和篇題；軌跡上的書名點開，就看得到時間、地點、篇題，並連到官方線上閱讀。' : 'A new look throughout: the cover is a starry night over Abraham’s tent, and you enter through its lamplight. Lettering, cards, buttons, and verse panels are redrawn, and every scene opens with its own picture. The journeys of Watchman Nee and Witness Lee are filled in: more than 1,200 titles, and Brother Lee’s travels after 1950 stop by stop. The new Books page lets you browse by year and search titles and contents, with links to the official online reading.'}</p>
  <p><b>v2.11.0</b>　${zh ? '「走進現場」的畫面更真了：王宮和城門後面看得見整座城，夜裏窗戶亮着燈；日光從樹和屋頂的縫裏射出來；人和東西貼地的地方有柔和的暗影；背着光的衣袍會透光。' : '“Walk into the scene” looks more real: whole cities rise behind the palace and the gates, their windows lit at night; sunlight streams between trees and roofs; people and things are softly shaded where they meet the ground; and robes glow when the light is behind them.'}</p>
  <p><b>v2.10.0</b>　${zh ? '「走進現場」的創世記補齊成五十關、五十片拼圖。新的關卡有與神同行的以諾、挪亞的葡萄園、亞比米勒的夢、利百加的「我去」、以撒和以實瑪利一同安葬父親、法老的夢、便雅憫、荒年、十二個兒子、約瑟的囑咐；每一關都有新的歧路和隱藏的結局。' : 'Genesis in “Walk into the scene” now has fifty scenes and fifty puzzle pieces. New ones include Enoch who walked with God, Noah’s vineyard, Abimelech’s dream, Rebekah’s “I will go,” Isaac and Ishmael burying their father, Pharaoh’s dreams, Benjamin, the years of famine, the twelve sons, and Joseph’s charge, each with its own wrong turnings and hidden endings.'}</p>
  <p><b>v2.9.0</b>　${zh ? '和姊妹網站「主恢復全球開展代禱地圖」接通了：選單裏可以直接過去；看以色列、羅馬、希臘、土耳其、埃及等地時，一按就看那裏今日的開展與代禱；時間軸最後多了一站「神聖歷史的延續」。地圖也有了夜間的顏色。' : 'Now joined with our sister site, the worldwide map of the Lord’s recovery: go there from the menu, or from a place in Israel, Rome, Greece, Turkey or Egypt to see the spread and the prayer there today. The timeline has a last stop, “The divine history goes on”, and the map has night colours.'}</p>
  <p><b>v2.8.0</b>　${zh ? '新的「倪柝聲與李常受的軌跡」：時間軸走到主今日的恢復，地圖上就看見兩個人各在哪裏；同在一處的月分是金色的。另有專屬的一頁，可以一起看，也可以分開看，兩百多項信息著作都寫明哪一年、在哪裏、用甚麼語言，並附出處。「走進現場」也全面翻新：可以「快進」和「略過」，人物是新的細緻模型，會呼吸、會轉頭看人；四十關各有自己的收場戲，配上音樂和電影鏡頭。每一頁都有相機按鈕，一按就截圖，可以存下來或分享。' : 'New: the journeys of Watchman Nee and Witness Lee. In the years of the Lord’s recovery the map shows where each of them was, with their months together in gold. Their own page shows them together or one at a time, with more than two hundred messages and books: the year, the place, the language and the source. The scenes are renewed too: you can speed up or skip, the people have new, finer models that breathe and look at one another, and each of the forty levels ends with its own closing act, with music and film-like cameras. Every page has a camera button: one tap takes a picture to save or share.'}</p>
  <p><b>v2.7.0</b>　${zh ? '「走進現場」走完了創世記：新增二十一關，從以撒出生、摩利亞山、伯特利的梯子、雅各摔跤，到約瑟被賣、解夢、和哥哥們相認，共四十關、四十片拼圖。選錯的路也改寫了：每一條「歧路」都有自己的一段戲，有危急的一刻要你動手或決定，再走到兩種不同的下場；看過了就回到那一刻，照經文重走。另有推石頭、忍住不動、排次序、量五分之一等新的玩法。' : '“Walk into the scene” now goes through the whole of Genesis: twenty-one new scenes, from the birth of Isaac, Moriah, the ladder at Bethel and the wrestling at Peniel to Joseph sold, the dreams, and “I am Joseph”. That makes forty scenes and forty puzzle pieces. Wrong turns are now stories of their own: each lost road has a moment of crisis in which you must act or decide, and two different ends; then you come back to that moment and go the way the verses go. There are new things to do as well: roll a stone, hold still, put things in order, measure out a fifth.'}</p>
  <p><b>v2.6.0</b>　${zh ? '一打開就是 3D 地球，地圖也空出來了：選單和搜尋收在上面兩個按鈕裏；事件和時間軸合成下面一個抽屜，往上拉看全部，往下收只剩一行，拖動地圖時自動收起。選單裏的「只看地圖」可以把其他東西都藏起來。' : 'The globe is now what you see first, and the map has room: the menu and the search fold into two buttons, and the event and the timeline share one drawer at the foot. Pull it up for everything, down for a single line; it folds by itself as you move the map. “Map only” in the menu hides the rest.'}</p>
  <p><b>v2.5.0</b>　${zh ? '網站改名「聖經之旅」，副標題「恢復本聖經實境探索」；網址不變。打開網站先看到主畫面，寫明正在載入甚麼、到了幾成，並可以在這裏登入。走進現場和擂台也一樣有進度。' : 'The site is now called The Bible Journey; the address is unchanged. An opening screen shows what is loading and how far it has come, and you can sign in there. The scenes and the arena show their progress too.'}</p>
  <p><b>v2.4.0</b>　${zh ? '「人物與擂台」全面擴充：認識的人從亞當到保羅共一百二十七位，各有自己的招式、屬性和專屬裝備，招式都附經節，一點就看恢復本。新的「歷代之路」一站一位，先讀經文猜是誰。你自己有六種職業和技能可以培養；家人、同工組在一起有羈絆；裝備增到八個部位、七階；另有十二寶石、差遣、每星期的上行的路、簽到和成就，隊伍最多四對四。「探索」裏多了「離線包」：存好以後，沒有網路也能玩、能過關，連上網再同步。' : 'People and Arena has grown: one hundred and twenty-seven people from Adam to Paul, each with his own skills, attributes and gear, every skill with a verse you can tap to read. On the new Road you read a verse at each stop and tell who it is. You can follow one of six callings and train its skills; families and fellow workers form bonds; gear now has eight places and seven tiers; and there are the twelve stones, errands, a weekly climb, daily sign-in and achievements, with up to four on a side. Explore now offers an offline pack: once saved, everything can be played without a connection and synced later.'}</p>
  <p><b>v2.3.0</b>　${zh ? '第十九關「所多瑪」：傍晚接待兩位客人，天明以前逃往瑣珥，路上不可回頭。從該隱與亞伯起，場景裏的人物全換成細緻的新模型，各有各的長相和衣服。圖鑑裏每個人都有了自己的故事，跟他熟了就能聽；登入後，隊伍和穿戴也跟着帳號。' : 'Scene 19, Sodom: receive two visitors at evening and flee to Zoar before the day is up, without looking back. From Cain and Abel on, the people in the scenes have new, finer figures with their own faces and clothes. Everyone in People now has stories to tell once you know him, and your team and gear follow your account.'}</p>
  <p><b>v2.2.0</b>　${zh ? '新的「人物與擂台」：走過場景就點亮裏面的人物，可以拍肩、擁抱、安慰、送禮、說話，也可以跟他較量；好感夠了，請他作隊友，一同上 3D 擂台，最多三對三。有主動、大招、被動，有四種稀有度的裝備，抽裝備只用遊戲裏的銀子，機率寫明。場景裏走動的時候，點一個人也能和他相處。' : 'New: “People and Arena”. Finishing a scene lights up the people in it. Pat, embrace, comfort, give, talk, or try your strength against them; win someone’s regard and he will join you in a 3D arena, up to three on a side. There are skills, passives and gear of four rarities; draws use only silver earned in the game, with the chances shown. In the scenes, tap a person while walking about.'}</p>
  <p><b>v2.1.0</b>　${zh ? '「走進現場」加上「試煉」：從該隱與亞伯那一關起，走動的時候會有黑影、毒蛇、惡狼跑出來攔阻。你有血量和體力，起先赤手空拳，後來在路上撿到杖、火把、投石索和短劍；每擊退一個都有經驗。不想打可以繞過去，也可以整個關掉。' : '“Walk into the scene” now has trials: from the scene of Cain and Abel on, shades, vipers and wolves come out to bar your way as you walk about. You have health and stamina, begin with bare hands, and find a staff, a torch, a sling and a short sword along the road; each one driven off gives experience. You can go round them, or turn trials off.'}</p>
  <p><b>v2.0.0</b>　${zh ? '全新的版面：地圖鋪滿整頁，標題、搜尋和時間軸浮在上面；地形依高低上色，山地和平原一眼就分得出來。「探索」成了畫面下方的大按鈕，每個場景都有自己的圖，地圖上也有立體圖釘，一按就能走進去。走完一關，可以直接接着走下一關。' : 'A new look: the map fills the page, with the title, search and timeline floating over it, and the land is coloured by its height. Explore is now the large button at the foot of the map, and every scene has its own picture and a pin on the map to enter it by. At the end of a scene you can go straight on to the next.'}</p>
  <p><b>v1.6.2</b>　${zh ? '「走進現場」有十八個場景，從起初、伊甸園、造方舟、洪水、巴別，到亞伯蘭蒙召、下埃及、救回羅得、數星、夏甲、幔利橡樹下。經文進行中隨時會有「這一刻」讓你選，選不同的路就演出不同的結果；每個場景有三種結局，另有兩個隱藏的，要靠途中的小動作引出來。' : '“Walk into the scene” has eighteen scenes, from the beginning, Eden, the ark, the flood and Babel to the call of Abram, Egypt, the rescue of Lot, the stars, Hagar and the oaks of Mamre. Moments to choose come up while the verses go on, and different roads are acted out differently; each scene has three endings and two hidden ones, brought about by small things done on the way.'}</p>
  <p><b>v1.5.0</b>　${zh ? '新的「走進現場」：用第一人稱或頭頂視角走進聖經的場景。第一關是創世記二章，以亞當的眼光給活物起名、尋找配偶；走對了，恢復本經文就浮現在旁邊。有立體箭頭指路、背包、拼圖和經驗，登入後記錄會跟着帳號。從「探索」或「神造亞當和夏娃」這則事件進入。' : 'New: “Walk into the scene”. Enter a Bible scene in first person or from above. The first is Genesis 2: as Adam, name the creatures and look for a counterpart, and the Recovery Version verses appear as you go. A 3D arrow shows the way; there is a bag, a puzzle and experience, and your record follows your account when you sign in. Open it from Explore or from the event “Creation of Adam and Eve”.'}</p>
  <p><b>v1.3.0</b>　${zh ? '六十多處重要地點有了「名稱沿革」：聖經裏的別名（附經節）、歷代的名稱和今名，例如伯特利原名路斯、拉巴今名安曼；用今名也能搜尋，試試「安曼」「伊茲密爾」「帕米拉」。主今日的恢復再增十三則。'
    : 'More than sixty important places now list their names through the ages: other names in the Bible with references, names in later sources, and the name today, such as Luz for Bethel and Amman for Rabbah. You can search by the modern name too; try “Amman”, “İzmir” or “Palmyra”. Thirteen more events in church history.'}</p>
  <p><b>v1.2.0</b>　${zh ? '「書卷」頁新增「新約各卷寫於何處」：從羅馬、以弗所、哥林多到拔摩海島，一次在地圖上看見各卷的著地；點開一卷書，也列出著時、著地和所記時期。主今日的恢復再增四十多則書報信息釋放的時間和地點，包括一九七〇年在臺中的特會。'
    : 'The Books tab now shows where the New Testament books were written, from Rome, Ephesus and Corinth to Patmos, all on one map; each book also lists when and where it was written. More than forty further ministry messages with their dates and places.'}</p>
  <p><b>v1.1.0</b>　${zh ? '點地名可以看遺址照片：八百多處地方，從耶路撒冷、耶利哥、迦百農到以弗所、哥林多、羅馬，每張都附說明、攝影者和授權。小遊戲多了「看照片認地方」。主今日的恢復再增書報信息釋放的時間和地點。'
    : 'Tap a place to see a photograph of the site: more than eight hundred places, from Jerusalem, Jericho and Capernaum to Ephesus, Corinth and Rome, each with a caption, the photographer and the licence. A new game asks you to name the place in a photograph. More ministry messages with their dates and places.'}</p>
  <p><b>v1.0.0</b>　${zh ? '大改版！按右上角「3D」就換成立體地球，山地起伏看得清楚，疆域、地名和行程一樣隨時間軸變換；平面地圖也有了地形。新的「探索」：十二條導覽故事，帶您一站一站走出埃及、大衛、主耶穌、保羅等行程；六種小遊戲和每日五題。書卷頁或搜尋（例如「徒13」）可以選一章，看那章提到的地方。點地名可看「歷代歸屬」，事件、地點、人物都可以分享連結。'
    : 'A major update. Tap “3D” for a globe with real relief, where borders, places and journeys change with the timeline; the flat map now has relief as well. The new Explore menu has twelve guided tours (the exodus, David, the Lord Jesus, Paul and more), six games and a daily five. Choose a chapter in the Books tab, or search for “Acts 13”, to see its places. Places show who ruled there through the ages, and events, places and people can be shared as links.'}</p>
  <p><b>v0.10.0</b>　${zh ? '新增「羅馬行省」圖層：亞西亞、加拉太、馬其頓、亞該亞、敘利亞與基利家等，看保羅的行程經過哪些省；召會歷史再增書報信息釋放的時間和地點。'
    : 'New Roman provinces layer: Asia, Galatia, Macedonia, Achaia, Syria and Cilicia and others, to follow Paul’s journeys from province to province; and more dates and places of ministry messages in church history.'}</p>
  <p><b>v0.9.0</b>　${zh ? '人物頁新增「系譜圖」：上面是從亞當起的先祖，下面可以一代一代展開後裔；兩千多個地名和人名逐一對過恢復本經文；召會歷史增到二百五十多則，加上漢城、東京、亞特蘭大、多倫多、聖保羅等地。'
    : 'People now have a family tree: ancestors from Adam above, descendants opening generation by generation below. Chinese names of places and people were checked against the Recovery Version text, and church history grew to over two hundred and fifty events, adding Seoul, Tokyo, Atlanta, Toronto and São Paulo.'}</p>
  <p><b>v0.8.0</b>　${zh ? '十二支派的地界改用約書亞記的城邑清單推算；新增新約時期的分封：亞基老、希律安提帕、腓力、低加波利、希律亞基帕與羅馬巡撫的猶太；召會歷史增到二百多則，包括許多書報信息釋放的時間和地點。'
    : 'The tribal territories are now derived from the town lists in Joshua; New Testament districts were added (Archelaus, Herod Antipas, Philip, the Decapolis, Herod Agrippa and Judea under the Roman governors); and church history now has over two hundred events, including when and where many of the ministry books were spoken.'}</p>
  <p><b>v0.7.0</b>　${zh ? '召會歷史與主今日的恢復增到一百五十多則事件、三十位人物；點地名可以看「這裏發生的事」；事件卡片附平行與引用經文；「書卷」頁列出目前年代所記的經文章；圖層多了羅馬大道。'
    : 'Over one hundred and fifty events and thirty people in church history and the Lord’s recovery; tap a place to see what happened there; event cards list parallel and quoting passages; the Books tab lists the chapters recording the current year; and there is a Roman roads layer.'}</p>
  <p><b>v0.6.0</b>　${zh ? '召會歷史也有「人物」了：路德馬丁、新生鐸夫、達祕、和受恩、倪柝聲、李常受等二十二位，附簡介與書報出處；點人名可以看他一生的事件。'
    : 'Church history now has people too: twenty-two of them, including Martin Luther, Zinzendorf, Darby, Margaret Barber, Watchman Nee and Witness Lee, each with a short note, sources and the events of their life.'}</p>
  <p><b>v0.5.0</b>　${zh ? '召會歷史與主今日的恢復擴充到九十則事件：加上聖經的繙譯與流傳（七十士譯本、武加大譯本、欽定本、西乃抄本、馬禮遜、和合本）、歷次得勝聚會、煙臺的復興與移民、鼓嶺訓練，以及召會生活開展到南洋、日本、美洲、歐洲、非洲、紐澳、俄國的年代與地點。'
    : 'Church history and the Lord’s recovery now cover ninety events: the translation and transmission of the Bible (the Septuagint, the Vulgate, the King James Version, Codex Sinaiticus, Morrison, the Chinese Union Version), the overcomer conferences, the revival and migrations from Chefoo, the Kuling training, and the years and places in which the church life spread to Southeast Asia, Japan, the Americas, Europe, Africa, Australasia and Russia.'}</p>
  <p><b>v0.4.0</b>　${zh ? '時間軸接上「召會歷史」和「主今日的恢復」兩個時期：啟示錄二、三章七個召會所豫表的七個時期，從康士坦丁、改教、摩爾維亞弟兄們、英國的弟兄們，到主的恢復在中國、臺灣、美國的進展；每則事件都附職事書報的出處，可以點開讀原文。地圖也延伸到全世界。另外，人物頁多了「家族」：父、母、配偶、子女，點名字就能一路看下去。'
    : 'The timeline now continues through “Church History” and “The Lord’s Recovery Today”: the seven periods signified by the seven churches in Revelation 2–3, from Constantine, the Reformation, the Moravian brothers and the Brethren in England to the Lord’s recovery in China, Taiwan and the United States. Every event links to its source in the ministry books, and the map now covers the whole world. A person’s page also shows the family: father, mother, spouse and children.'}</p>
  <p><b>v0.3.0</b>　${zh ? '列國疆域換成更細的資料，隨年代變化：示拿地、亞甲、埃及各時期、赫人、米坦尼、亞述帝國、巴比倫帝國、瑪代、波斯、希臘、多利買與西流基王朝、羅馬等；地圖上小國會疊在大帝國之上，可以直接點。另外補上一批先前沒有中文的人名、地名。'
    : 'Much finer kingdoms and empires that change through time: Shinar, Accad, the periods of Egypt, the Hittites, Mitanni, the Assyrian and Babylonian empires, Media, Persia, Greece, the Ptolemies and Seleucids, Rome and more. More Chinese names of people and places were filled in.'}</p>
  <p><b>v0.2.0</b>　${zh ? '「人物」頁籤：列出每個時期的人物，點人名可看他的生平事件和相關路線；事件卡片上的人名也可以直接點。' : 'People tab: browse the people of each period and open a person to see the events of their life and related routes; names on an event card are clickable too.'}</p>
  <h3>${zh ? '目前收錄' : 'Contents'}</h3><p>${zh ? `地名 ${PLACES.length} 處、人物 ${PEOPLE.length} 位、事件 ${EVENTS.length} 則、行程路線 ${ROUTES.length} 條、疆域與支派範圍 ${pol.polities.length} 幅、地區 ${pol.regions.length} 個。`
    : `${PLACES.length} places, ${PEOPLE.length} people, ${EVENTS.length} events, ${ROUTES.length} routes, ${pol.polities.length} territory outlines, ${pol.regions.length} regions.`}</p>
  <h3>${zh ? '年代' : 'Chronology'}</h3><p>${zh ? '各卷的著時與所記時期依聖經恢復本各卷介言；事件年代採同一套傳統年代（創造約主前 4004 年、出埃及約主前 1491 年），被擄歸回以後與使徒行傳的事件，按恢復本各卷介言的年代校正。所有年代都是約數。'
    : 'Dates of writing and periods covered follow the book introductions of the Recovery Version. Event dates use the same traditional chronology and are adjusted to those introductions for the post-exilic period and Acts. All dates are approximate.'}</p>
  <h3>${zh ? '召會歷史' : 'Church history'}</h3><p>${zh ? '主後一百年以後的事件與分期，依倪柝聲、李常受職事書報的說法整理，標題是本站自己寫的短句，每則都附出處連結。書報只說到「第幾世紀」的，用一般史書的年份補上，並標「約」。'
    : 'Events and periods after AD 100 are compiled from the ministry books of Watchman Nee and Witness Lee; the titles are short summaries written for this site, each with a link to its source. Where the books give only a century, a year from general history is used and marked “c.”.'}</p>
  <h3>${zh ? '人名與地名' : 'Names'}</h3><p>${zh ? '中文譯名是用 Strong 編號從恢復本經文直接取出的，不是另行翻譯；出現次數很少的地名可能擷取有誤，點開會標示「待校對」。'
    : 'Chinese names are read from the Recovery Version text through Strong numbers; rarely mentioned places may contain extraction errors and are flagged.'}</p>
  <h3>${zh ? '疆域' : 'Territories'}</h3><p>${zh ? '列國疆域取自 Cliopatria 資料集，是示意性的近似範圍，不是測繪成果；各國的年代是一般史學的年代，只有以色列、猶大兩國的起訖依本站採用的傳統年代。洪水以前不顯示列國。虛線邊框的十二支派，是用約書亞記十三至二十一章的城邑清單推算的（每一處歸給最近的城邑所屬的支派）；新約時期的分封（亞基老、安提帕、腓力等）是依經文手繪的略圖。'
    : 'Kingdoms and empires come from the Cliopatria dataset; they are schematic approximations, dated by conventional history, except that Israel and Judah follow the traditional chronology used on this site. Nothing is drawn before the flood. The twelve tribes (dashed outlines) are derived from the town lists in Joshua 13–21, each spot going to the tribe of the nearest town; the New Testament districts (Archelaus, Antipas, Philip and others) are sketches.'}</p>
  <h3>${zh ? '資料來源與授權' : 'Sources & licences'}</h3>
  <table><tr><th>${zh ? '內容' : 'Layer'}</th><th>${zh ? '來源' : 'Source'}</th><th>${zh ? '授權' : 'Licence'}</th></tr>
  <tr><td>${zh ? '地名座標、地區範圍' : 'Place locations, regions'}</td><td>OpenBible.info Bible Geocoding Data</td><td>CC BY 4.0</td></tr>
  <tr><td>${zh ? '歷代名稱' : 'Names through the ages'}</td><td><a href="https://pleiades.stoa.org/" target="_blank" rel="noopener">Pleiades</a>（${zh ? '核對用；經人工選定' : 'used as reference; selected by hand'}）</td><td>CC BY 3.0</td></tr>
  <tr><td>${zh ? '遺址照片' : 'Photographs'}</td><td>${zh ? 'Wikimedia Commons 等，由 OpenBible.info 選輯；已裁切、縮小。作者與出處列在每張照片下面' : 'Wikimedia Commons and others, selected by OpenBible.info; cropped and resized. Author and source are shown under each photograph'}</td><td>${zh ? '逐張標示' : 'shown per photograph'}</td></tr>
  <tr><td>${zh ? '人物、事件、經節年代' : 'People, events, verse years'}</td><td>Theographic Bible Metadata (viz.bible)</td><td>CC BY-SA 4.0</td></tr>
  <tr><td>${zh ? '行程路線' : 'Routes'}</td><td>UBS Bible Routes © United Bible Societies 2023 (Dr. Leen Ritmeyer)</td><td>CC BY-SA 4.0</td></tr>
  <tr><td>${zh ? '專有名詞與 Strong 編號' : 'Proper names & Strong numbers'}</td><td>STEPBible TIPNR (Tyndale House, Cambridge)</td><td>CC BY 4.0</td></tr>
  <tr><td>${zh ? '列國疆域' : 'Kingdoms & empires'}</td><td>Cliopatria (Seshat Global History Databank)</td><td>CC BY 4.0</td></tr>
  <tr><td>${zh ? '召會歷史' : 'Church history'}</td><td>${zh ? '倪柝聲、李常受職事書報（各則事件所附出處）' : 'Ministry books of Watchman Nee and Witness Lee (linked from each event)'} © Living Stream Ministry／${zh ? '臺灣福音書房' : 'Taiwan Gospel Book Room'}</td><td>—</td></tr>
  <tr><td>${zh ? '平行與引用經文' : 'Parallel passages'}</td><td>UBS Parallel Passages © United Bible Societies</td><td>CC BY-SA 4.0</td></tr>
  <tr><td>${zh ? '地形' : 'Relief'}</td><td><a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">AWS Terrain Tiles</a>（Mapzen；SRTM、GMTED2010、ETOPO1 ${zh ? '等' : 'and others'}）</td><td>${zh ? '開放資料' : 'open data'}</td></tr>
  <tr><td>${zh ? '走進現場' : 'Walk-in scenes'}</td><td>${zh ? '動物、人形與樹木模型' : 'Animals, figures and trees'} Quaternius、Kenney；${zh ? '人物' : 'people'} MakeHuman Community、ara3d；Three.js。${zh ? '場景是想像還原，只為陪襯經文；神不以任何形像出現' : 'The scenes are imagined, only to set off the text; God is never given a form'}</td><td>CC0；MIT</td></tr>
  <tr><td>${zh ? '地圖程式' : 'Map software'}</td><td>Leaflet 1.9.4；MapLibre GL JS 5.24；${zh ? '字形' : 'glyphs'} Noto Sans</td><td>BSD-2；BSD-3；OFL</td></tr>
  <tr><td>${zh ? '羅馬行省' : 'Roman provinces'}</td><td>Digital Atlas of the Roman Empire (DARE), Johan Åhlfeldt; <a href="https://github.com/klokantech/roman-empire" target="_blank" rel="noopener">klokantech/roman-empire</a></td><td>CC BY</td></tr>
  <tr><td>${zh ? '羅馬大道' : 'Roman roads'}</td><td>Ancient World Mapping Center (AWMC geodata)</td><td>ODbL 1.0</td></tr>
  <tr><td>${zh ? '海岸線、河流、現代國界' : 'Coastline, rivers, modern borders'}</td><td>Natural Earth</td><td>${zh ? '公有領域' : 'Public domain'}</td></tr>
  <tr><td>${zh ? '譯名、各卷年代' : 'Names, book dates'}</td><td>${zh ? '聖經恢復本' : 'Holy Bible Recovery Version'} © Living Stream Ministry／${zh ? '台灣福音書房' : 'Taiwan Gospel Book Room'}</td><td>—</td></tr></table>
  <p>${zh ? '功能設計參考開源專案「江山時序」（DeanChensj/jiangshan-map）；本站程式為另行撰寫。' : 'Feature design inspired by the open-source Jiangshan Atlas (DeanChensj/jiangshan-map); this site is written separately.'}</p></div>`;
}
$('#btn-lives').onclick = () => { location.href = livesUrl(S.year >= 1903 && S.year <= 1997 ? S.year : 0); };
$('#btn-about').onclick = () => { buildAbout(); $('#about').showModal(); };
$('#about').addEventListener('click', e => { if (e.target.classList.contains('close') || e.target === $('#about')) $('#about').close(); });

// ---------- language ----------
function applyLang() {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  document.title = lang === 'zh' ? '聖經之旅｜恢復本聖經實境探索' : 'The Bible Journey';
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  if (innerWidth < 761) $('#title').textContent = t('title_s');
  $('#q').placeholder = t('search');
  const bl = $('#btn-lang');
  bl.innerHTML = `<span lang="zh-Hant"${lang === 'zh' ? ' class="on"' : ''}>中</span> / <span lang="en"${lang === 'en' ? ' class="on"' : ''}>EN</span>`;
  bl.setAttribute('aria-label', t('a_lang'));
  for (const [s, k] of [['#map', 'a_map'], ['#panel-x', 'a_close'], ['#prev', 'a_prev'], ['#next', 'a_next'], ['#speed', 'a_speed'], ['.leaflet-control-zoom-in', 'a_zin'], ['.leaflet-control-zoom-out', 'a_zout'], ['#btn-menu', 'a_menu'], ['#btn-find', 'a_find'], ['#btn-clean', 'clean'], ['#grip', 'a_grip']]) {
    const el = $(s); if (!el) continue;
    el.setAttribute('aria-label', t(k)); if (k === 'clean') el.title = t(k); if (el.title) el.title = t(k);
  }
  $('#play').setAttribute('aria-label', t(S.playing ? 'a_pause' : 'a_play'));
  polLayer.clear();
  name3();
  if (S.tour) withPlay(x => x.redraw());
  if (bridge) bridge.paint(); buildLayers(); buildTimeline(); render(true); drawPins();
}
$('#btn-lang').onclick = () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem('ba.lang', lang); } catch (e) {}
  try { const u = new URL(location.href); langParam(u); history.replaceState(null, '', u); } catch (e) {}
  applyLang();
};

// ---------- boot ----------
dock();                                    // the list starts folded: the map has the room
$('#btn-list').setAttribute('aria-pressed', String(!$('#panel').hidden));
map.invalidateSize();
applyLang();
const i0 = evIndexAt(S.year);
if (i0 >= 0 && EVENTS[i0].y === S.year) {
  const main = v => v.y === S.year && (v.k === 'event' || v.k === 'church');
  const first = EVENTS.find(v => main(v) && v.p.length) || EVENTS.find(main) || EVENTS[i0];
  setYear(S.year, { event: first });
  // a link to a year whose event lies outside the opening view (church history): start the map there
  const p0 = qs.get('y') && first.p.length ? PL.get(first.p[0]) : null;
  if (p0 && !map.getBounds().contains([p0.y, p0.x])) map.setView([p0.y, p0.x], p0.h ? 5 : map.getZoom(), { animate: false });
}
if ('serviceWorker' in navigator && /github\.io$|pages\.dev$/.test(location.hostname)) {
  const had = !!navigator.serviceWorker.controller;
  let reloaded = false; const renew = () => { if (reloaded) return; if (window.BOOT && BOOT.open) { reloaded = true; location.reload(); return; } if (document.getElementById('newer')) return; const b = document.createElement('button'); b.id = 'newer'; b.textContent = lang === 'zh' ? '有新版本，點一下更新' : 'New version: tap to update'; b.onclick = () => { reloaded = true; location.reload(); }; document.body.append(b); };
  // 開着的時候換了新版：還在開場畫面就直接換，已經在看就放一顆按鈕，不打斷
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) renew(); }); navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'fresh') renew(); });
  const registerSW = () => navigator.serviceWorker.register('sw.js').catch(() => {});
  const later = () => { if ('requestIdleCallback' in window) requestIdleCallback(registerSW, { timeout: 2500 }); else setTimeout(registerSW, 1200); };
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true });
}
const API = window.BA = {
  card: () => renderCard(), get ready3() { return ready3; }, fit: () => fitBars(), ticks: () => drawTicks(), get lives() { return lives; },
  hash, drawPins, padB, headH, footH, sideW, S, core, pol, base, load, EVENTS, ROUTES, ERAS, BOOKS, PLACES, PL, PE, RT, IL, VERSION, map, script, toast, setYear, setView, openPlace, openChapter, showTree, showPerson, showRoute, play, clamp, tuck, sheet,
  esc, nm, t, fmtY, refLink, refLabel, chapLabel, placePopup, photo, phCredit, phReady, polHtml, routeHtml, hotIds, eraIdx, evEra, eraMask, closeMenus,
  get lang() { return lang; }, get cam() { return cam; }, get globe() { return globe; }, get pols() { return activePol; }, get regs() { return activeReg; }, get routes() { return activeRoutes; }
};
if (window.SHOT) { const b = SHOT.button(); b.id = 'btn-shot'; $('main').append(b); SHOT.set({ title: () => `${t('title')}　${fmtY(S.year)}${S.ev && !(lives && !lives.el.hidden) ? '　' + nm(S.ev) : ''}`, repaint: () => { if (globe && globe.on) globe.map.triggerRepaint(); }, bare: '#top,#tl,#card,#panel,#btn-play,#btn-3d,#lives,#tour,#btn-back,.maplibregl-control-container,.leaflet-control-container' }); }
// The globe is what one sees first. The flat map is for those who chose it, for phones without WebGL, and when there is no connection.
const asked = qs.get('v'), pref = (() => { try { return localStorage.getItem('ba.view'); } catch (e) { return null; } })(), can3 = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } })();
const want3 = can3 && (asked === '3' || (asked !== '2' && pref !== '2' && navigator.onLine !== false && (navigator.deviceMemory || 4) > 2));
if (!want3) showRelief();                      // 先開地球的人，平面地圖的地形等切過去再拿，不搶線路
const ready3 = (async () => {
  if (!want3) return; if (BT) BT.plan([['globe', '3D 地球', 'the globe', 1]]);
  await Promise.race([setView(true), new Promise(f => setTimeout(f, 14000))]); if (BT) BT.tick('globe');
  if (globe && globe.on && !['y', 'p', 'e', 'r', 'c', 't', 'w', 'country'].some(k => qs.get(k))) { globe.intro(BT && BT.open); if (BT && BT.open) { BT.say(lang === 'zh' ? '正在鋪設地形' : 'Laying out the land'); await Promise.race([new Promise(f => globe.map.once('idle', f)), new Promise(f => setTimeout(f, 'serviceWorker' in navigator && navigator.serviceWorker.controller ? 250 : 1400))]); BT.say(null); } }
})();
if (window.BABridge) { bridge = window.BABridge(API); API.bridge = bridge; if (S.ev) renderCard(); }
if (BT) BT.tick('map');
ready3.then(() => { if (BT) BT.home(window.BA_AUTH || null); });
// a shared link opens at the same event, place, person, route, passage, tour step or view
(async () => {
  const g = k => qs.get(k), by = (m, k) => m.get(g(k));
  await ready3;
  if (g('t')) { const [id, n] = g('t').split('.'); withPlay(x => x.tour(id, (+n || 1) - 1, false)); }
  else if (g('g')) withPlay(x => x.game(g('g')));
  else if (g('c')) { const [b, c] = g('c').split('.'); openChapter(b, +c); }
  else if (g('r') && by(RT, 'r')) showRoute(by(RT, 'r'));
  else if (g('e')) { const ev = EVENTS.find(v => v.y === S.year && hash(v.zh) === g('e')); if (ev) setYear(ev.y, { event: ev, fly: true }); }
  if (g('p') && by(PL, 'p')) await Promise.race([Promise.all([phReady, nmReady]), new Promise(f => setTimeout(f, 1500))]), openPlace(by(PL, 'p'), true);
  if (g('w') && by(PE, 'w')) showPerson(by(PE, 'w'));
})();
})();
