/* 倪柝聲與李常受的軌跡（專屬頁）。網址：?y=年&m=月&w=nee|lee&l=en&tab=works。設計見 docs/LIVES.md。 */
(async () => {
  'use strict';
  const qs = new URLSearchParams(location.search), $ = s => document.querySelector(s), get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let zh = (qs.get('l') || get('ba.lang') || navigator.language || 'zh').toLowerCase().startsWith('zh'); const T = (a, b) => zh ? a : b;
  const load = n => fetch(`data/${n}.json`).then(r => { if (!r.ok) throw new Error(n); return r.json(); });
  let D, base, world; try { [D, base, world] = await Promise.all([load('lives'), load('base'), load('world')]); } catch (e) { $('#say').innerHTML = `<button class="nee">${T('載入沒有成功，請檢查網路，再重新整理。', 'It did not load. Check the connection and reload.')}</button>`; return; }
  const X = window.LIVES.core(D), esc = X.esc, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), pn = k => X.pl(k)[zh ? 'zh' : 'en'], wide = () => matchMedia('(min-width:900px)').matches;
  let mode = X.WHO.includes(qs.get('w')) ? qs.get('w') : 'both', tab = ['stay', 'works', 'both'].includes(qs.get('tab')) ? qs.get('tab') : null, lf = '', px = innerWidth < 700 ? 58 : 74, playing = 0, sel = null;
  const who = () => mode === 'both' ? X.WHO : [mode], y0 = +qs.get('y') || 1932, m0 = clamp((+qs.get('m') || X.best(y0) + 1) - 1, 0, 11);
  let t = clamp(X.pick(y0, m0), 1905, 1997.45);

  const IC = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

  // ---------- 地圖 ----------
  const map = L.map('lmap', { zoomControl: false, attributionControl: false, minZoom: 1.5, maxZoom: 10, zoomSnap: .5, worldCopyJump: true, maxBounds: [[-62, -540], [82, 540]] }).setView([31, 118], 4.5); L.control.zoom({ position: 'bottomright' }).addTo(map);
  for (const [n, z] of [['base', 200], ['relief', 250], ['lines', 420], ['pts', 440]]) map.createPane(n).style.zIndex = z;
  const cv = L.canvas({ pane: 'base', padding: .3 }), LAND = { renderer: cv, interactive: false, style: { fillColor: '#ece6da', fillOpacity: 1, color: '#ece6da', weight: 1.2 } };
  for (const d of [0, 360, -360]) { const c2 = c => [c[1], c[0] + d]; L.geoJSON(world.land, { ...LAND, coordsToLatLng: c2 }).addTo(map); L.geoJSON(base.land, { ...LAND, coordsToLatLng: c2 }).addTo(map); if (!d) for (const lk of base.lakes) L.geoJSON(lk.g, { renderer: cv, interactive: false, style: { fillColor: '#b7ccd5', fillOpacity: 1, weight: 0 } }).addTo(map); }
  if (window.BARelief && !(navigator.connection && navigator.connection.saveData)) BARelief.layer(L, 'relief').addTo(map);
  const gL = L.layerGroup().addTo(map), gM = L.layerGroup().addTo(map);
  const near = lon => { const c = map.getCenter().lng; return lon + Math.round((c - lon) / 360) * 360; };       // 畫在離畫面中央最近的那一份世界上
  let lastKey = '';
  function draw() {
    const key = [mode, zh, who().map(w => { const q = X.at(w, t); return q ? q.i + '/' + (q.g || 0) : -1; }), X.ym(t)[0], !!X.both(t), Math.round(map.getCenter().lng / 60), map.getZoom()].join(); if (key === lastKey) return; lastKey = key;
    gL.clearLayers(); gM.clearLayers(); const Y = X.ym(t)[0], now = who().map(w => [w, X.at(w, t)]).filter(q => q[1]), tog = mode === 'both' && X.both(t), seen = new Map();
    for (const w of who()) { const tr = X.trail(w, t, Y); for (const [l, f] of [...tr.old.map(s => [s.l, 0]), ...tr.fresh.map(s => [s.l, 1])]) for (const d of [0, 360, -360]) { const ll = l.map(c => [c[1], c[0] + d]); if (f) gL.addLayer(L.polyline(ll, { pane: 'lines', color: '#fff', weight: 7, opacity: .8, interactive: false })); gL.addLayer(L.polyline(ll, { pane: 'lines', color: X.C[w], weight: f ? 4.5 : 1.6, opacity: f ? 1 : .3, interactive: false })); }
      for (const q of D[w]) if (q.a <= t) { if (!seen.has(q.p)) seen.set(q.p, new Set()); seen.get(q.p).add(w); } }
    const hot = new Set(now.map(q => q[1].p));
    // 擠在一起的圓點合成一個；地名：信息多的先寫，會疊到的就不寫
    const pts = [...seen].map(([p, ws]) => { const q = X.pl(p), ll = [q.y, near(q.x)]; return { p, ws, ll, c: map.latLngToContainerPoint(ll), n: D.works.filter(k => (k.p || []).includes(p) && ws.has(k.w)).length }; }).sort((a, b) => b.n - a.n), groups = [];
    for (const q of pts) { const g = groups.find(k => Math.hypot(k[0].c.x - q.c.x, k[0].c.y - q.c.y) < 24); if (g) g.push(q); else groups.push([q]); }
    const hc = [...hot].map(p => { const c = map.latLngToContainerPoint([X.pl(p).y, near(X.pl(p).x)]); return [c.x - 80, c.y - 50, c.x + 80, c.y + 4]; }), boxes = [...hc, ...groups.map(g => [g[0].c.x - 8, g[0].c.y - 8, g[0].c.x + 8, g[0].c.y + 8])];
    for (const g of groups) {
      const q = g[0], ws = new Set(g.flatMap(k => [...k.ws])), n = g.length, name = n > 1 ? T(`${pn(q.p)}等 ${n} 處`, `${pn(q.p)} +${n - 1}`) : pn(q.p), w = name.length * (zh ? 13.5 : 7.4) + 16, b = [q.c.x + 9, q.c.y - 9, q.c.x + w, q.c.y + 9], free = !boxes.some(k => b[0] < k[2] && b[2] > k[0] && b[1] < k[3] && b[3] > k[1]) && !g.some(k => hot.has(k.p) && n < 2);
      gM.addLayer(L.marker(q.ll, { title: name, alt: name, icon: L.divIcon({ className: 'pd' + (n > 1 ? ' m' : ''), html: `<i style="background:${ws.size > 1 ? X.C.both : X.C[[...ws][0]]}">${n > 1 ? n : ''}</i>${free ? `<span>${esc(name)}</span>` : ''}`, iconSize: [36, 36] }) }).on('click', () => { if (n > 1 && map.getZoom() < 9) map.flyToBounds(L.latLngBounds(g.map(k => k.ll)).pad(.3), { paddingTopLeft: [40, 80], paddingBottomRight: [40, 30 + under()], maxZoom: 9, duration: .7 }); else place(q.p); })); if (free) boxes.push(b);
    }
    const put = (p, k, label) => { const q = X.pl(p); gM.addLayer(L.marker([q.y, near(q.x)], { zIndexOffset: 900, title: label, alt: label, icon: L.divIcon({ className: 'lvw0 ' + k, html: X.mark(k, zh, k === 'both' ? T('同在', 'Both: ') + pn(p) : pn(p)), iconSize: [0, 0] }) }).on('click', () => place(p))); };
    if (tog) put(tog.p, 'both', T('兩人同在', 'Both in ') + pn(tog.p)); else for (const [w, q] of now) put(q.p, w, X.NAME[zh ? 'zh' : 'en'][w] + ' ' + pn(q.p));
  }
  // 抽屜蓋住了地圖下面多少
  const under = () => { const e = $('#sheet'); if (e.hidden || wide()) return 0; return clamp($('#lmap').getBoundingClientRect().bottom - e.getBoundingClientRect().top, 0, map.getSize().y - 150); };
  function fly(force) {
    const ps = who().map(w => X.at(w, t)).filter(Boolean).map(q => X.pl(q.p)); if (!ps.length) return; const a = ps[0], b = ps[1] || a; let bx = b.x; if (bx - a.x > 180) bx -= 360; if (bx - a.x < -180) bx += 360;
    const s = map.getSize(), low = under(), topY = $('#say').offsetHeight + 64, ok = [[a.y, near(a.x)], [b.y, near(b.x)]].every(c => { const p = map.latLngToContainerPoint(c); return p.x > 50 && p.x < s.x - 50 && p.y > topY && p.y < s.y - 30 - low; }); if (ok && !force) return;
    const k = near((a.x + bx) / 2) - (a.x + bx) / 2, box = L.latLngBounds([[Math.min(a.y, b.y) - 2.5, Math.min(a.x, bx) + k - 3], [Math.max(a.y, b.y) + 2.5, Math.max(a.x, bx) + k + 3]]); map.flyToBounds(box, { paddingTopLeft: [50, Math.min(topY, s.y * .5)], paddingBottomRight: [50, 24 + low], maxZoom: 5.5, duration: .7 });
  }
  let at = null;
  function place(p) { at = p; open('place'); const q = X.pl(p); setTimeout(() => { const z = Math.max(4.5, map.getZoom()), c = map.project([q.y, near(q.x)], z).add([0, under() / 2 - ($('#say').offsetHeight + 30) / 2]); map.flyTo(map.unproject(c, z), z, { duration: .6 }); }, 30); }

  // ---------- 時間軸：中央是現在，左右拖 ----------
  const line = $('#line');
  function strip() {
    const r = line.getBoundingClientRect(), d = devicePixelRatio || 1, W = r.width, H = r.height; if (!W) return; if (line.width !== Math.round(W * d) || line.height !== Math.round(H * d)) { line.width = Math.round(W * d); line.height = Math.round(H * d); }
    const c = line.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); const x = v => W / 2 + (v - t) * px, ws = who(), small = H < 100, ax = 18, lh = ws.length > 1 ? (H - ax - (small ? 14 : 22)) / 2 : (H - ax - 22) * .62, gap = ws.length > 1 ? 14 : 0, F = 'system-ui,-apple-system,"PingFang TC","Noto Sans TC",sans-serif', ly = i => ax + 6 + i * (lh + gap * .5);
    c.textBaseline = 'middle'; const ya = Math.floor(t - W / 2 / px) - 1, yb = Math.ceil(t + W / 2 / px) + 1, stepY = px > 44 ? 1 : px > 20 ? 2 : px > 9 ? 5 : 10;
    for (let y = ya; y <= yb; y++) { const p = x(y); c.fillStyle = y % 10 ? '#e3eaed' : '#b9c5cc'; c.fillRect(p, ax, 1, H - ax); if (y % stepY === 0 && y >= 1900 && y <= 2000) { c.fillStyle = '#3f4b53'; c.font = '600 13px ' + F; c.textAlign = 'left'; c.fillText(y, p + 4, 9); } }
    const gold = q => { const a = x(q.a), b = x(q.b); if (b < -20 || a > W + 20) return; const w = Math.max(4, b - a); c.fillStyle = '#ffd24a'; c.strokeStyle = '#b97b00'; c.lineWidth = 2; c.beginPath(); c.roundRect(a - 2, ax + 1, w + 4, H - ax - 3, 6); c.fill(); c.stroke(); };
    if (ws.length > 1) D.both.forEach(gold);
    ws.forEach((w, i) => {
      const y = ly(i), h = lh - 10; let prev = null;
      for (const q of D[w]) { const a = x(q.a), b = x(q.b); if (prev !== null && a > prev + 1) { c.fillStyle = '#aab6bd'; c.fillRect(prev, y + h / 2 - 1, a - prev, 2); } prev = b; if (b < 0 || a > W) continue; c.globalAlpha = 1; c.fillStyle = X.C[w]; c.beginPath(); c.roundRect(a + .5, y, Math.max(2, b - a - 1), h, 5); c.fill(); if (q.c) { c.save(); c.clip(); c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 3; for (let k = Math.max(a, -10) - 20; k < Math.min(b, W) + 20; k += 10) { c.beginPath(); c.moveTo(k, y + h); c.lineTo(k + 9, y); c.stroke(); } c.restore(); } const s0 = Math.max(a, 2), s1 = Math.min(b, W - 2); c.font = '600 14px ' + F; const s = pn(q.p), tw = c.measureText(s).width; if (s1 - s0 > tw + 8) { c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(s, (s0 + s1) / 2, y + h / 2 + 1); } }
      for (const q of D.works) if (q.w === w) { const p = x(X.wt(q)); if (p < -5 || p > W + 5) continue; const on = sel === q.i; c.fillStyle = on ? '#b2522e' : X.C[w]; c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.arc(p, y + h + 5.5, on ? 6 : 4, 0, 7); c.fill(); c.stroke(); }
    });
    c.fillStyle = '#15191c'; c.fillRect(W / 2 - 1.25, 0, 2.5, H); c.beginPath(); c.moveTo(W / 2 - 8, 0); c.lineTo(W / 2 + 8, 0); c.lineTo(W / 2, 9); c.fill();
  }
  let vx = 0, drag = null, ptr = new Map(), pinch = 0;
  line.addEventListener('pointerdown', e => { play(false); line.setPointerCapture(e.pointerId); ptr.set(e.pointerId, e.clientX); if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.abs(a - b) / px; drag = null; } else drag = { x: e.clientX, t, at: performance.now(), m: 0, lx: e.clientX }; vx = 0; });
  line.addEventListener('pointermove', e => { if (!ptr.has(e.pointerId)) return; ptr.set(e.pointerId, e.clientX); if (ptr.size === 2 && pinch) { const [a, b] = [...ptr.values()]; zoom(clamp(Math.abs(a - b) / pinch, 5, 260)); return; } if (!drag) return; const n = performance.now(); vx = .7 * vx + .3 * (e.clientX - drag.lx) / Math.max(1, n - drag.at); drag.at = n; drag.lx = e.clientX; drag.m = Math.max(drag.m, Math.abs(e.clientX - drag.x)); if (drag.m > 4) goto(drag.t - (e.clientX - drag.x) / px, 1); });
  const up = e => { ptr.delete(e.pointerId); if (!drag) { pinch = 0; return; } const d = drag; drag = null; if (d.m <= 4) { if (e.type === 'pointerup') tapLine(e); return; } let v = performance.now() - d.at > 60 ? 0 : clamp(vx, -3, 3), l = performance.now(); if (matchMedia('(prefers-reduced-motion:reduce)').matches) v = 0; const run = n => { const dt = Math.min(40, n - l); l = n; v *= Math.pow(.994, dt); if (Math.abs(v) < .03 || drag || ptr.size) return settle(); goto(t - v * dt / px, 1); requestAnimationFrame(run); }; requestAnimationFrame(run); };
  line.addEventListener('pointerup', up); line.addEventListener('pointercancel', up);
  function tapLine(e) { const r = line.getBoundingClientRect(), v = t + (e.clientX - r.left - r.width / 2) / px, yy = e.clientY - r.top; const hit = D.works.filter(q => who().includes(q.w)).map(q => [Math.abs(X.wt(q) - v) * px, q]).filter(q => q[0] < 12).sort((a, b) => a[0] - b[0])[0]; const w = who().length > 1 ? (yy < r.height * .56 ? 'nee' : 'lee') : who()[0], bottom = who().length > 1 ? Math.abs((yy - 18) % ((r.height - 18) / 2) - (r.height - 18) / 2) < 16 : yy > r.height * .6; if (hit && bottom && hit[1].w === w) return pickWork(hit[1]); goto(v); }
  line.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey) zoom(px * Math.exp(-e.deltaY / 200)); else { goto(t + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / px * .6, 1); clearTimeout(wh); wh = setTimeout(settle, 250); } }, { passive: false }); let wh = 0;
  line.addEventListener('keydown', e => { const k = { ArrowRight: 1 / 12, ArrowLeft: -1 / 12, PageUp: 1, PageDown: -1 }[e.key]; if (k) { e.preventDefault(); goto(t + k); } });
  const zoom = v => { px = clamp(v, 5, 260); strip(); }; $('#zi').onclick = () => zoom(px * 1.6); $('#zo').onclick = () => zoom(px / 1.6);
  const settle = () => { fly(); mark(); url(); };
  function goto(v, quiet) { t = clamp(v, mode === 'nee' ? 1920.1 : 1905, mode === 'nee' ? 1972.4 : 1997.44); head(); strip(); draw(); if (!quiet) settle(); }
  const url = () => { try { const [y, m] = X.ym(t), u = new URL(location.href), p = u.searchParams; p.set('y', y); p.set('m', m + 1); mode === 'both' ? p.delete('w') : p.set('w', mode); tab ? p.set('tab', tab) : p.delete('tab'); zh ? (p.has('l') && p.set('l', 'zh')) : p.set('l', 'en'); history.replaceState(null, '', u); } catch (e) {} };

  // ---------- 現在 ----------
  let headKey = '', saying = get('ba.lv.say') === null ? wide() : get('ba.lv.say') === '1';
  function head() {
    const s = X.fmt(t, zh); $('#tt').textContent = s; const tog = mode === 'both' && X.both(t), now = who().map(w => [w, X.at(w, t)]);
    line.setAttribute('aria-valuetext', s); line.setAttribute('aria-valuemin', 1905); line.setAttribute('aria-valuemax', 1997); line.setAttribute('aria-valuenow', Math.floor(t));
    const k = [zh, mode, saying, tog && tog.a, now.map(q => q[1] ? q[1].i + '' + (q[1].g || 0) : t < 1950 ? 'a' : 'z')].join(); if (k === headKey) return; headKey = k;
    const why = q => `${q.g ? T('這段時間沒有查到記載；上一處是：', 'No record found for this time; last known: ') : ''}${esc(zh ? q.zh : q.en)}`, I = X.INI[zh ? 'zh' : 'en'], N = X.NAME[zh ? 'zh' : 'en'], none = w => w === 'nee' && t > 1972 ? T('一九七二年離世', 'died in 1972') : T('還沒有記載', 'no record yet');
    const top = tog ? `<span class="tg">${T('兩人同在', 'Both in ')}<b>${esc(pn(tog.p))}</b></span>` : now.map(([w, q]) => `<span class="${w}"><i>${I[w]}</i><b>${q ? esc(pn(q.p)) : none(w)}</b></span>`).join('');
    $('#say').className = (tog ? 'both' : '') + (saying ? ' open' : ''); $('#say').innerHTML = `<button aria-expanded="${saying}" aria-label="${esc(T('展開或收合說明', 'Show or hide the details'))}">${top}${IC(saying ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6')}</button>${saying ? `<div>${tog ? `<time>${esc(X.span(tog, zh))}</time>` : ''}${now.filter(q => q[1]).map(([w, q]) => `<p class="${w}"><b>${esc(N[w])}</b>${why(q)}${tog ? '' : `<time>${esc(X.span(q, zh))}</time>`}</p>`).join('')}</div>` : ''}`;
  }
  $('#say').onclick = e => { if (!e.target.closest('button')) return; saying = !saying; set('ba.lv.say', saying ? '1' : '0'); headKey = ''; head(); };

  // ---------- 清單 ----------
  const yOf = q => q.y;
  // 合輯區：跨很多年或查不到日期的書，沒有年份，不上時間軸
  const KIND = { '合輯': 'Collection', '日期沒有查明': 'Date not found' }, cols = () => (D.collections || []).filter(q => who().includes(q.w));
  const coll = q => `<article class="lvk lvc ${q.w}"><div class="wh"><b>${esc(X.NAME[zh ? 'zh' : 'en'][q.w])}</b><span class="kd">${esc(zh ? q.kind : KIND[q.kind] || q.kind)}</span></div><h3><a class="bk" href="read.html?b=${encodeURIComponent(q.b[0])}${zh ? '' : '&l=en'}">${esc(zh ? `《${q.zh}》` : q.en || q.zh)}</a>${q.b.slice(1).map((id, i) => `<a class="bk n" href="read.html?b=${encodeURIComponent(id)}${zh ? '' : '&l=en'}">${i + 2}</a>`).join('')}</h3>${zh && q.en ? `<div class="en">${esc(q.en)}</div>` : ''}<p>${esc(zh ? q.note : q.ne)}</p><div class="sr">${T('出處：', 'Source: ')}${X.src(q.s, zh)}</div></article>`;
  function open(k) { tab = k; if (!k) tall = false; $('#sheet').hidden = !k; document.body.classList.toggle('sh', !!k); document.body.classList.toggle('pl', k === 'place'); document.body.classList.toggle('tall', tall); tabs(); if (k) list(); url(); }
  let tall = false; const size = v => { tall = v; document.body.classList.toggle('tall', v); $('#grab').setAttribute('aria-expanded', String(v)); };
  function tabs() { const n = D.works.filter(q => who().includes(q.w)).length + cols().length; $('#tabs').innerHTML = [['stay', T('行蹤', 'Places')], ['works', T(`信息著作 ${n}`, `Messages ${n}`)], ['both', T('同在的日子', 'Together')]].map(([k, s]) => `<button data-k="${k}" aria-pressed="${tab === k}">${s}</button>`).join(''); }
  function list() {
    const x = `<button class="x" aria-label="${T('收起', 'Close')}">${IC('M6 6l12 12M18 6 6 18')}</button>`, F = $('#flt'), B = $('#list');
    if (tab === 'place') {
      const p = at, st = who().flatMap(w => D[w].filter(k => k.p === p).map(k => [w, k])).sort((a, b) => a[1].a - b[1].a), l = D.works.filter(k => (k.p || []).includes(p) && who().includes(k.w));
      F.innerHTML = `<strong>${esc(pn(p))}</strong>${x}`; F.querySelector('.x').onclick = () => open(wide() ? 'works' : null); B.scrollTop = 0;
      B.innerHTML = (st.length ? `<h2 class="yy">${T('甚麼時候在這裏', 'When they were here')}</h2>` : '') + st.map(([w, k]) => `<button class="st ${w}" data-t="${k.a + .02}" data-a="${k.a}" data-b="${k.b}"><time>${esc(X.span(k, zh))}</time><b>${esc(X.NAME[zh ? 'zh' : 'en'][w])}</b><span>${esc(zh ? k.zh : k.en)}</span></button>`).join('') + (l.length ? `<h2 class="yy">${T(`在這裏釋放的信息著作：${l.length}`, `Given here: ${l.length}`)}</h2>${l.map(k => X.work(k, zh)).join('')}` : ''); return;
    }
    if (tab === 'works') {
      const l = D.works.filter(q => who().includes(q.w) && (!lf || q.l === (lf === 'no' ? '' : lf))); let y = 0;
      F.innerHTML = `<strong>${T('信息著作', 'Messages and books')}</strong><select aria-label="${T('語言', 'Language')}">${[['', T('各種語言', 'Any language')], ['zh', T('中文', 'Chinese')], ['en', T('英文', 'English')], ['no', T('沒有查明', 'Not found')]].map(([v, s]) => `<option value="${v}"${v === lf ? ' selected' : ''}>${s}</option>`).join('')}</select>${x}<p>${T('依釋放的時間排。實心的語言是書上寫明的；虛線框的「推定」，是照地點和時期推的。點書名看內容。', 'In the order they were given. A solid language label is stated in the source; a dashed “inferred” one follows from the place and period. Tap a title to open it.')} <a href="books.html${zh ? '' : '?l=en'}">${T('全部書目', 'All titles')}</a></p>`;
      F.querySelector('select').onchange = e => { lf = e.target.value; list(); };
      const c = lf === 'zh' || lf === 'en' ? [] : cols();
      B.innerHTML = (l.map(q => (q.y !== y ? `<h2 class="yy">${y = q.y}</h2>` : '') + X.work(q, zh)).join('') + (c.length ? `<h2 class="yy" id="cols">${T('合輯與日期沒有查明的書報', 'Collections and undated titles')}</h2><p class="lvcn">${T('跨很多年、沒有單一年代的合輯（詩歌、書信、雜錄、筆記等），和目錄上查不到日期的書，不硬放在某一年，列在這裏。', 'Collections spanning many years (hymns, letters, gleanings, notes) and titles whose date is not given in the contents are not forced into a year; they are listed here.')}</p>${c.map(coll).join('')}` : '')) || `<p>${T('沒有。', 'None.')}</p>`;
    } else if (tab === 'stay') {
      const l = who().flatMap(w => D[w].map(q => [w, q])).sort((a, b) => a[1].a - b[1].a); let y = 0;
      F.innerHTML = `<strong>${T('行蹤', 'Where they were')}</strong>${x}<p>${T('月分寫「約」的，是書上只說了前後，按上下文排的。', '“c.” marks months placed from the context, where the source gives only the order.')}</p>`;
      B.innerHTML = l.map(([w, q]) => { const v = X.ym(q.a)[0]; return (v !== y ? `<h2 class="yy">${y = v}</h2>` : '') + `<button class="st ${w}" data-t="${q.a + .02}" data-a="${q.a}" data-b="${q.b}"><time>${esc(X.span(q, zh))}</time><b>${esc(X.NAME[zh ? 'zh' : 'en'][w])}　${esc(pn(q.p))}</b><span>${esc(zh ? q.zh : q.en)}</span></button><div class="srs">${T('出處：', 'Source: ')}${X.src(q.s, zh)}</div>`; }).join('');
    } else {
      F.innerHTML = `<strong>${T(`同在的日子：${D.both.length} 段`, `Together: ${D.both.length} times`)}</strong>${x}<p>${T('從一九三二年在煙臺第一次見面，到一九五〇年在香港最後一次同工。', 'From their first meeting in Chefoo in 1932 to their last labor together in Hong Kong in 1950.')}</p>`;
      B.innerHTML = D.both.map(q => { const a = X.at('nee', q.a + .005), b = X.at('lee', q.a + .005); return `<button class="st bo" data-t="${(q.a + q.b) / 2}" data-a="${q.a}" data-b="${q.b}"><time>${esc(X.span(q, zh))}</time><b>${esc(pn(q.p))}</b><span>${T('倪：', 'Nee: ')}${esc(zh ? a.zh : a.en)}</span><span>${T('李：', 'Lee: ')}${esc(zh ? b.zh : b.en)}</span></button><div class="srs">${T('出處：', 'Source: ')}${X.src([...new Set([...a.s, ...b.s])], zh)}</div>`; }).join('');
    }
    F.querySelector('.x').onclick = () => open(null); mark(true);
  }
  function mark(jump) { if (!tab || tab === 'place') return; const B = $('#list'); let on = null; if (tab === 'works') { let best = 9e9; B.querySelectorAll('.lvk[data-w]').forEach(e => { const q = D.works[+e.dataset.w], d = sel === q.i ? -1 : Math.abs(X.wt(q) - t); e.classList.remove('now'); if (d < best) { best = d; on = e; } }); if (on && sel !== null && best < 0) on.classList.add('now'); } else B.querySelectorAll('.st').forEach(e => { const n = t >= +e.dataset.a && t < +e.dataset.b; e.classList.toggle('now', n); if (n && !on) on = e; }); if (!on && tab !== 'works') on = [...B.querySelectorAll('.st')].find(e => +e.dataset.a >= t); if (on && (jump || wide()) && !hold) B.scrollTop = on.offsetTop - B.offsetTop - 44; }
  let hold = false;
  function pickWork(q, from) { sel = q.i; if (!from) { hold = false; if (tab !== 'works') { lf = ''; open('works'); } } goto(X.wt(q)); mark(!from); if (q.p && q.p[0] && from) { const p = X.pl(q.p[0]); map.flyTo([p.y, near(p.x)], Math.max(4.5, map.getZoom()), { duration: .7 }); } }
  $('#sheet').addEventListener('click', e => {
    if (e.target.closest('a, summary')) return; hold = true; const p = e.target.closest('.lvp'), s = e.target.closest('.st'), w = e.target.closest('.lvk[data-w]');
    if (p) { size(false); place(p.dataset.lp); }
    else if (s) { goto(+s.dataset.t); if (!wide()) open(null); fly(true); } else if (w) { pickWork(D.works[+w.dataset.w], true); if (!wide()) open(null); } setTimeout(() => { hold = false; }, 50);
  });
  $('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) open(tab === b.dataset.k && !wide() ? null : b.dataset.k); };

  { let y0 = null, was = 0; const g = $('#grab'), up = e => { if (y0 === null) return; const d = e.clientY - y0; y0 = null; was = Date.now(); if (d < -24) size(true); else if (d > 24) tall ? size(false) : open(null); else if (Math.abs(d) < 6) size(!tall); }; g.addEventListener('pointerdown', e => { y0 = e.clientY; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', () => { y0 = null; }); g.onclick = () => { if (Date.now() - was > 400) size(!tall); }; }
  // 只看地圖；時間軸也可以收成一行
  const clean = on => { if (on && !wide()) open(null); document.body.classList.toggle('clean', on); const b = $('#full'); b.innerHTML = IC(on ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? T('顯示畫面', 'Show everything') : T('只看地圖', 'Map only')); };
  $('#full').onclick = () => clean(!document.body.classList.contains('clean'));
  const slim = on => { document.body.classList.toggle('slim', on); set('ba.lv.line', on ? '0' : '1'); const b = $('#tf'); b.innerHTML = IC(on ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'); b.setAttribute('aria-expanded', String(!on)); b.setAttribute('aria-label', T('展開或收合時間軸', 'Show or hide the timeline')); };
  $('#tf').onclick = () => slim(!document.body.classList.contains('slim'));

  // ---------- 控制 ----------
  const nextT = () => D.both.find(q => q.a > t + .02 && !(t >= q.a && t < q.b));
  function play(on) { if (on === !!playing) return; cancelAnimationFrame(playing); playing = 0; if (on) { let l = performance.now(), f = 0; const run = n => { const dt = Math.min(60, n - l); l = n; const slow = X.both(t) && mode === 'both' ? .13 : .42; goto(t + dt / 1000 * slow, 1); if (n - f > 900) { f = n; fly(); } if (t >= (mode === 'nee' ? 1972.39 : 1997.43)) return play(false); playing = requestAnimationFrame(run); }; playing = requestAnimationFrame(run); } else settle(); btn(); }
  function btn() { const b = $('#tn'); b.innerHTML = playing ? IC('M8 5v14M16 5v14') : IC('M7 5l12 7-12 7z'); b.classList.toggle('on', !!playing); b.setAttribute('aria-label', playing ? T('暫停', 'Pause') : T('播放', 'Play')); }
  $('#tn').onclick = () => play(!playing); $('#tp').onclick = () => { play(false); const y = Math.floor(t - .02); goto(X.pick(y, 0) < 1905 ? 1905 : y + .02); };
  $('#tg').onclick = () => { play(false); if (mode !== 'both') setMode('both'); const q = nextT() || D.both[0]; goto((q.a + Math.min(q.b, q.a + .08)) / 2, 1); fly(true); mark(); url(); };
  function setMode(m) { mode = m; sel = null; text(); goto(t); if (tab) list(); }
  $('#mode').onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };
  $('#lang').onclick = () => { zh = !zh; set('ba.lang', zh ? 'zh' : 'en'); text(); goto(t); if (tab) list(); };
  function text() {
    document.documentElement.lang = zh ? 'zh-Hant' : 'en'; document.title = T('倪柝聲與李常受的軌跡｜聖經之旅', 'Watchman Nee and Witness Lee | The Bible Journey'); $('#hd h1').textContent = T('倪柝聲與李常受的軌跡', 'Nee and Lee: Journeys');
    $('#reader-query').placeholder = T('搜尋文集', 'Search collections'); $('label[for=reader-query]').textContent = T('搜尋文集', 'Search collections'); $('.reader-search-entry button').textContent = T('搜尋', 'Search'); $('#home').innerHTML = IC('M15 5l-7 7 7 7'); $('#home').setAttribute('aria-label', T('回大地圖', 'Back to the map')); $('#home').href = `./?y=${X.ym(t)[0]}${zh ? '' : '&l=en'}`; $('#lang').textContent = T('EN', '中文'); $('#mode').setAttribute('aria-label', T('看誰', 'Whom to show'));
    $('#mode').innerHTML = [['both', T('一起看', 'Together')], ['nee', T('倪柝聲', 'Nee')], ['lee', T('李常受', 'Lee')]].map(([k, s]) => `<button class="${k}" data-m="${k}" aria-pressed="${mode === k}">${s}</button>`).join('');
    $('#tp').innerHTML = IC('M15 5l-7 7 7 7'); $('#tp').setAttribute('aria-label', T('往前一年', 'Back one year')); $('#tg').textContent = T('下次同在', 'Next together'); $('#zi').setAttribute('aria-label', T('時間軸放大', 'Zoom in')); $('#zo').setAttribute('aria-label', T('時間軸縮小', 'Zoom out')); line.setAttribute('aria-label', T('時間軸，左右拖動', 'Timeline; drag left or right')); $('#lmap').setAttribute('aria-label', T('地圖', 'Map')); headKey = lastKey = ''; btn(); tabs(); clean(document.body.classList.contains('clean')); slim(document.body.classList.contains('slim'));
  }
  if (get('ba.lv.line') === '0') document.body.classList.add('slim'); const cam = SHOT.button(); $('#lang').before(cam); SHOT.set({ title: () => `${mode === 'both' ? T('倪柝聲與李常受', 'Nee and Lee') : X.NAME[zh ? 'zh' : 'en'][mode]}　${X.fmt(t, zh)}`, bare: '#hd,#mode,#time,#tabs,#sheet,.leaflet-control-container,#full' });
  text(); if (wide() && !tab) tab = 'works'; if (tab) open(tab); goto(t, 1); fly(true); url(); map.on('moveend', draw); $('#home').addEventListener('click', () => { $('#home').href = `./?y=${X.ym(t)[0]}${zh ? '' : '&l=en'}`; });
  let ww = wide(); addEventListener('resize', () => { if (wide() !== ww) { ww = wide(); open(ww ? tab || 'works' : null); } map.invalidateSize(); strip(); }); if (window.ResizeObserver) new ResizeObserver(() => { map.invalidateSize(); strip(); }).observe($('main'));
  window.LV = { X, goto, setMode, open, map, get t() { return t; }, get mode() { return mode; }, get tab() { return tab; } };
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
