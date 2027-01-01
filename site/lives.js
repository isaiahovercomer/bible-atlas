/* 倪柝聲、李常受的軌跡：大地圖和專屬頁共用的部分，加上大地圖上的顯示。資料 data/lives.json，設計見 docs/LIVES.md。
   時間用「年＋月/12」表示；行蹤的一段 {a 起,b 迄,p 地,c 1=大概,zh,en,s 出處}。 */
(() => {
  'use strict';
  const C = { nee: '#0b6a66', lee: '#9a2f6c', both: '#d08a00' }, WHO = ['nee', 'lee'];
  const NAME = { zh: { nee: '倪柝聲', lee: '李常受' }, en: { nee: 'Watchman Nee', lee: 'Witness Lee' } }, INI = { zh: { nee: '倪', lee: '李' }, en: { nee: 'N', lee: 'L' } };
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function core(D) {
    const near = (a, b) => a === b || (/^(guling|fuzhou)$/.test(a) && /^(guling|fuzhou)$/.test(b)) || (/^(beiping|tianjin)$/.test(a) && /^(beiping|tianjin)$/.test(b));
    const X = {
      D, C, WHO, NAME, INI, esc, near, pl: k => D.places[k], y0: 1903, y1: 1998,
      ym: t => { const y = Math.floor(t + 1e-6), m = Math.min(11, Math.floor((t - y) * 12 + .012)); return [y, Math.max(0, m)]; },
      // 這個時候在哪裏。g：兩段記載中間的空白，留在上一處
      at(w, t) { const l = D[w]; let i = -1; while (i + 1 < l.length && l[i + 1].a <= t) i++; if (i < 0) return null; const q = l[i]; if (t < q.b) return { ...q, i }; return i + 1 < l.length ? { ...q, i, g: 1 } : null; },
      both: t => D.both.find(q => t >= q.a && t < q.b) || null,
      inYear: y => D.both.filter(q => q.a < y + 1 && q.b > y),
      // 一個月裏挑一個時刻：同在一處的那幾天優先
      pick(y, m) { const a = y + m / 12, b = a + 1 / 12, q = D.both.find(k => Math.min(b, k.b) - Math.max(a, k.a) > .01); return q ? (Math.max(a, q.a) + Math.min(b, q.b)) / 2 : (a + b) / 2; },
      // 一年的預設月分：有同在的日子，就停在那裏
      best(y) { const q = X.inYear(y).find(k => Math.min(y + 1, k.b) - Math.max(y, k.a) > .01); return q ? Math.min(11, Math.floor((Math.max(y, q.a) - y) * 12 + .012)) : 5; },
      fmt(t, zh) { const [y, m] = X.ym(t); return zh ? `${y} 年 ${m + 1} 月` : `${MON[m]} ${y}`; },
      span(q, zh) { if (q.n) return zh ? q.n : q.ne; const [y, m] = X.ym(q.a), [y2, m2] = X.ym(Math.max(q.a, q.b - .02)), c = q.c ? (zh ? '約 ' : 'c. ') : ''; if (y === y2 && m === m2) return c + X.fmt(q.a, zh); if (m === 0 && m2 === 11) return c + (y === y2 ? (zh ? `${y} 年` : `${y}`) : zh ? `${y}–${y2} 年` : `${y}–${y2}`); return c + (zh ? `${y} 年 ${m + 1} 月–${y === y2 ? '' : y2 + ' 年 '}${m2 + 1} 月` : `${MON[m].slice(0, 3)} ${y === y2 ? '' : y}–${MON[m2].slice(0, 3)} ${y2}`.replace(' –', '–')); },
      when(q, zh) { return q.m ? (zh ? `${q.y} 年 ${q.m} 月${q.d ? ` ${q.d} 日` : ''}` : `${MON[q.m - 1]} ${q.d ? q.d + ', ' : ''}${q.y}`) : zh ? `${q.y} 年` : `${q.y}`; },
      wt: q => q.y + ((q.m || 6) - .5) / 12,
      // 語言：書上寫明的，和只從地點、時期推的，分開說
      lang(q, zh) { return !q.l ? { t: zh ? '語言沒有查明' : 'language not found', c: 'no' } : q.ls ? { t: q.l === 'zh' ? (zh ? '中文' : 'Chinese') : (zh ? '英文' : 'English'), c: 'yes' } : { t: q.l === 'zh' ? (zh ? '中文（推定）' : 'Chinese (inferred)') : (zh ? '英文（推定）' : 'English (inferred)'), c: 'guess' }; },
      src: (ks, zh) => (ks || []).map(k => D.src[k]).filter(Boolean).map(s => `<a class="ref" href="${esc(s[2])}" target="_blank" rel="noopener">${esc(zh ? s[0] : s[1])}</a>`).join(zh ? '、' : ', '),
      work(q, zh, open) {
        const l = X.lang(q, zh), g = q.g ? `<details${open ? ' open' : ''}><summary>${zh ? `${q.g.length} 篇信息` : `${q.g.length} messages`}</summary><ul>${q.g.map(([d, a, b, u]) => { const p = d.split('-').map(Number); return `<li><i>${p[1] ? (zh ? `${p[1]} 月${p[2] ? ` ${p[2]} 日` : ''}` : MON[p[1] - 1].slice(0, 3) + (p[2] ? ' ' + p[2] : '')) + (p[0] !== q.y ? (zh ? `（${p[0]}）` : ` (${p[0]})`) : '') : p[0]}</i>${zh && u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(a)}</a>` : esc(zh ? a : b)}${zh && !u ? '<em>暫譯</em>' : ''}${zh ? `<small>${esc(b)}</small>` : ''}</li>`; }).join('')}</ul>${zh ? '<small class="tm">有底線的是《倪柝聲文集》中文版的篇題，點了可以讀原文；註明「暫譯」的，還沒查到中文版篇題。</small>' : ''}</details>` : '';
        return `<article class="lvk ${q.w}" data-w="${q.i}"><div class="wh"><b>${esc(NAME[zh ? 'zh' : 'en'][q.w])}</b><time>${esc(X.when(q, zh))}</time></div><h3>${(h => q.b ? `<a class="bk" href="read.html?b=${encodeURIComponent(q.b[0])}${zh ? '' : '&l=en'}">${h}</a>${q.b.slice(1).map((k, i) => `<a class="bk n" href="read.html?b=${encodeURIComponent(k)}${zh ? '' : '&l=en'}">${i + 2}</a>`).join('')}` : h)(`${zh && !/^[A-Z]/.test(q.zh) && !/的信息$|特會$|的談話$|的交通$|單篇|第一期|上海特會|得勝聚會$/.test(q.zh) ? `《${esc(q.zh)}》` : esc(zh ? q.zh : q.en)}`)}</h3>${zh && q.en && q.en !== q.zh ? `<div class="en">${esc(q.en)}</div>` : ''}<div class="mt">${(q.p || []).map(k => `<button class="lvp" data-lp="${esc(k)}">${esc(D.places[k][zh ? 'zh' : 'en'])}</button>`).join('') || `<span class="no">${zh ? '地點沒有查明' : 'place not found'}</span>`}<span class="lg ${l.c}">${l.t}</span>${q.k === 'w' ? `<span class="no">${zh ? '出版' : 'published'}</span>` : ''}</div>${(zh ? q.n : q.ne) ? `<p>${esc(zh ? q.n : q.ne)}</p>` : ''}${g}<div class="sr">${zh ? '出處：' : 'Source: '}${X.src(q.s, zh)}</div></article>`;
      },
      // 弧線：來回走的路不疊在一起，兩個人各彎一邊；跨太平洋的走近的一邊
      arc(p, q, w) {
        const a = D.places[p], b = D.places[q]; let dx = b.x - a.x; if (dx > 180) dx -= 360; if (dx < -180) dx += 360; const dy = b.y - a.y, k = w === 'nee' ? .16 : -.16, cx = a.x + dx / 2 - dy * k, cy = a.y + dy / 2 + dx * k * .8, o = [], n = 22;
        for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * a.x + 2 * u * t * cx + t * t * (a.x + dx), Math.max(-75, Math.min(80, u * u * a.y + 2 * u * t * cy + t * t * b.y))]); } return o;
      },
      // 到這時候為止走過的路：新的（這一年裏的）和舊的；同一條路只畫一次
      trail(w, t, from) { const l = D[w], now = X.at(w, t), end = now ? now.i : l[0].a > t ? -1 : l.length - 1, old = new Map(), fresh = []; for (let i = 1; i <= end; i++) { if (l[i].p === l[i - 1].p) continue; const s = { l: X.arc(l[i - 1].p, l[i].p, w), a: l[i].a }; if (l[i].a >= from) fresh.push(s); else old.set(l[i - 1].p + '>' + l[i].p, s); } return { old: [...old.values()], fresh }; },
      copies: l => [0, 360, -360].map(d => l.map(c => [c[0] + d, c[1]])).filter(q => q.some(c => c[0] > -180 && c[0] < 180)),
      mark(k, zh, label) { const I = INI[zh ? 'zh' : 'en']; return k === 'both' ? `<span class="lvm both"><i class="nee">${I.nee}</i><i class="lee">${I.lee}</i><em>${esc(label)}</em></span>` : `<span class="lvm ${k}"><i class="${k}">${I[k]}</i><em>${esc(label)}</em></span>`; }
    };
    return X;
  }
  window.LIVES = { core, C };

  // ---------- 大地圖 ----------
  window.BALives = function (A) {
    let X = null, busy = null, m = null, yr = null, fold = false, t0 = 0, marks = [], group = null, glOn = false, sig = ''; try { fold = localStorage.getItem('ba.lives') === '0'; } catch (e) {}
    const box = document.createElement('section'); box.id = 'lives'; box.hidden = true; document.querySelector('main').append(box);
    const zh = () => A.lang === 'zh', on = () => A.S.layers.lives && !A.S.tour && A.S.year >= 1903 && A.S.year <= 1997, L = window.L;
    const page = (y, mm, w) => `lives.html?y=${y}&m=${mm + 1}${w ? '&w=' + w : ''}${zh() ? '' : '&l=en'}`;
    const css = () => new Promise(ok => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'lives.css?v=' + A.VERSION; l.onload = l.onerror = ok; document.head.append(l); });
    function clear() { marks.forEach(k => k.remove()); marks = []; if (group) group.clearLayers(); if (glOn && A.globe && A.globe.map.getSource('lvp')) A.globe.map.getSource('lvp').setData({ type: 'FeatureCollection', features: [] }); }
    function draw() {
      if (!on()) { if (!box.hidden) { box.hidden = true; clear(); A.fit(); } return; }
      if (!X) { if (!busy) busy = Promise.all([A.load('lives'), css()]).then(([d]) => { X = core(d); draw(); A.ticks(); }).catch(() => { busy = null; }); return; }
      const y = A.S.year; if (y !== yr) { yr = y; m = X.best(y); } const z = zh(), t = X.pick(y, m), now = { nee: X.at('nee', t), lee: X.at('lee', t) }, tog = X.both(t), N = NAME[z ? 'zh' : 'en'], pn = k => X.pl(k)[z ? 'zh' : 'en'];
      const lane = (w, row) => { const o = []; for (let i = 0; i < 12; i++) { const a = X.at(w, X.pick(y, i)), k = a ? a.p + (a.g ? '?' : '') : ''; if (o.length && o[o.length - 1].k === k) o[o.length - 1].n++; else o.push({ k, i, n: 1, a }); } return o.map(q => `<span class="s ${w}${q.n < 2 ? ' t' : ''}${q.a ? q.a.g ? ' g' : q.a.c ? ' c' : '' : ' z'}" style="grid-row:${row};grid-column:${q.i + 2}/span ${q.n}">${q.a ? esc(pn(q.a.p)) : ''}</span>`).join(''); };
      const gold = []; for (let i = 0; i < 12; i++) if (X.both(X.pick(y, i))) gold.push(i);
      const works = X.D.works.filter(q => q.y === y), say = tog ? (z ? `${m + 1} 月，兩人同在<b>${esc(pn(tog.p))}</b>` : `${MON[m]}: both in <b>${esc(pn(tog.p))}</b>`) : (z ? `${m + 1} 月` : MON[m]) + WHO.filter(w => now[w]).map(w => `<span class="${w}">${z ? INI.zh[w] : INI.en[w]} <b>${esc(pn(now[w].p))}</b></span>`).join('') + (now.nee || now.lee ? '' : z ? '　這時還沒有行蹤的記載' : ' no record yet');
      box.hidden = false; box.className = (tog ? 'tog' : '') + (fold ? ' fold' : '');
      box.innerHTML = `<div class="gd"><b class="n nee" style="grid-row:1">${z ? N.nee : 'Nee'}</b><b class="n lee" style="grid-row:2">${z ? N.lee : 'Lee'}</b>${gold.map(i => `<i class="au${gold.includes(i - 1) ? '' : ' a'}${gold.includes(i + 1) ? '' : ' b'}" style="grid-column:${i + 2}"></i>`).join('')}${lane('nee', 1)}${lane('lee', 2)}<i class="cur" style="grid-column:${m + 2}"></i></div><div class="ln"><div class="say" role="status">${say}</div><a href="${page(y, m)}">${works.length ? (z ? `信息著作 ${works.length} ›` : `Messages ${works.length} ›`) : z ? '看軌跡 ›' : 'Journeys ›'}</a><button class="fd" aria-expanded="${!fold}" aria-label="${z ? '展開或收合十二個月' : 'Show or hide the twelve months'}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${fold ? 'm6 9 6 6 6-6' : 'm6 15 6-6 6 6'}"/></svg></button></div>`;
      A.fit(); paint(t, now, tog, works, y);
    }
    function paint(t, now, tog, works, y) {
      const z = zh(), k0 = [A.lang, t, !!(A.globe && A.globe.on)].join(); if (k0 === sig && marks.length) return; sig = k0; clear(); const three = A.globe && A.globe.on, feats = [], pn = k => X.pl(k)[z ? 'zh' : 'en'];
      for (const w of WHO) { const tr = X.trail(w, t, y); for (const s of tr.old) feats.push({ l: s.l, w, f: 0 }); for (const s of tr.fresh) feats.push({ l: s.l, w, f: 1 }); }
      const put = (p, html, cls, label, fn, below) => {
        if (three) { const e = document.createElement('button'); e.className = 'lvw0 ' + cls; e.innerHTML = html; e.setAttribute('aria-label', label); e.onclick = v => { v.stopPropagation(); fn(); }; marks.push(new window.maplibregl.Marker({ element: e, anchor: below ? 'top' : 'bottom', offset: [0, below ? 7 : -3] }).setLngLat([p.x, p.y]).addTo(A.globe.map)); }
        else marks.push(L.marker([p.y, p.x], { zIndexOffset: below ? 300 : 900, title: label, alt: label, icon: L.divIcon({ className: 'lvw0 ' + cls, html, iconSize: [0, 0] }) }).on('click', fn).addTo(A.map));
      };
      if (three) {
        const g = A.globe.map; if (!g.getSource('lvp')) { g.addSource('lvp', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } }); const col = ['match', ['get', 'w'], 'nee', C.nee, C.lee]; g.addLayer({ id: 'lvp0', type: 'line', source: 'lvp', layout: { 'line-cap': 'round' }, paint: { 'line-color': '#fff', 'line-width': ['case', ['==', ['get', 'f'], 1], 6.5, 2.5], 'line-opacity': .75 } }); g.addLayer({ id: 'lvp1', type: 'line', source: 'lvp', layout: { 'line-cap': 'round' }, paint: { 'line-color': col, 'line-width': ['case', ['==', ['get', 'f'], 1], 4, 1.4], 'line-opacity': ['case', ['==', ['get', 'f'], 1], 1, .5] } }); glOn = true; }
        g.getSource('lvp').setData({ type: 'FeatureCollection', features: feats.map(q => ({ type: 'Feature', geometry: { type: 'LineString', coordinates: q.l }, properties: { w: q.w, f: q.f } })) });
      } else { group = group || L.layerGroup().addTo(A.map); for (const q of feats) for (const l of X.copies(q.l)) { const ll = l.map(c => [c[1], c[0]]); if (q.f) group.addLayer(L.polyline(ll, { pane: 'lines', color: '#fff', weight: 6.5, opacity: .75, interactive: false })); group.addLayer(L.polyline(ll, { pane: 'lines', color: C[q.w], weight: q.f ? 4 : 1.5, opacity: q.f ? 1 : .5, interactive: false })); } }
      const info = w => { const q = now[w]; return `<h3 class="${w}">${esc(NAME[z ? 'zh' : 'en'][w])}</h3><div class="meta">${esc(pn(q.p))}${z ? '　' : ' · '}${esc(X.span(q, z))}</div><p class="lvd">${esc(z ? q.zh : q.en)}</p><div class="refs">${X.src(q.s, z)}</div>`; };
      const pop = ws => { const p = X.pl(now[ws[0]].p); room(p); A.cam.popup(p.y, p.x, `<div class="lvpop">${ws.map(info).join('')}<div class="tools"><a class="lva" href="${page(y, m, ws.length < 2 ? ws[0] : '')}">${z ? '看全部軌跡 ›' : 'See the whole journey ›'}</a></div></div>`, 290); };
      if (tog) put(X.pl(tog.p), X.mark('both', z, z ? '同在' + pn(tog.p) : 'Both: ' + pn(tog.p)), 'both', z ? `倪柝聲、李常受同在${pn(tog.p)}` : `Both in ${pn(tog.p)}`, () => pop(WHO)); else for (const w of WHO) if (now[w]) put(X.pl(now[w].p), X.mark(w, z, pn(now[w].p)), w, `${NAME[z ? 'zh' : 'en'][w]} ${pn(now[w].p)}`, () => pop([w]));
      const by = new Map(); for (const q of works) for (const p of q.p || []) { if (!by.has(p)) by.set(p, []); by.get(p).push(q); }
      for (const [p, l] of by) put(X.pl(p), `<span class="lvb ${l.every(q => q.w === 'nee') ? 'nee' : l.every(q => q.w === 'lee') ? 'lee' : 'mix'}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 4C6 2.6 3.6 2.4 2 2.8v9.6c1.7-.4 4-.2 6 1.2 2-1.4 4.3-1.6 6-1.2V2.8C12.4 2.4 10 2.6 8 4Zm0 0v9.6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>${l.length}</span>`, 'bk', z ? `${pn(p)}：這年的信息著作 ${l.length}` : `${pn(p)}: ${l.length} this year`, () => { const q = X.pl(p); room(q); A.cam.popup(q.y, q.x, `<div class="lvpop">${l.map(k => X.work(k, z)).join('')}</div>`, 300); }, true);
      // 人在畫面外：停手以後，把地圖帶過去
      clearTimeout(t0); const ps = WHO.map(w => now[w]).filter(Boolean).map(q => X.pl(q.p)); if (ps.length) t0 = setTimeout(() => { if (on() && !A.S.ev && !ps.some(p => A.cam.has(p.y, p.x))) see(ps); }, 700);
    }
    // 一在中國，一在美國的時候，從太平洋這邊看地球
    // 手機上先把上面的十二個月和下面的抽屜收起來，說明才不會疊在它們上面
    function room(p) { if (innerWidth > 760) return; box.classList.add('fold', 'tmp'); A.tuck(); A.fit(); A.cam.point(p.y, p.x, Math.max(A.cam.zoom(), 4.5), .5, (innerHeight - A.headH() - A.footH()) * .32); }
    function see(ps) { if (ps.every(p => p === ps[0])) return A.cam.point(ps[0].y, ps[0].x, Math.min(6, Math.max(4.5, A.cam.zoom()))); const x = ps.map(p => p.x), y = ps.map(p => p.y); if (A.globe && A.globe.on && Math.abs(x[0] - x[1]) > 180) { const c = (x[0] + x[1]) / 2 + 180; return A.globe.map.flyTo({ center: [c > 180 ? c - 360 : c, (y[0] + y[1]) / 2 + 6], zoom: innerWidth < 760 ? .9 : 1.7, pitch: 0, offset: [0, 20], duration: 1600 }); } A.cam.bounds([[Math.min(...y) - 2, Math.min(...x) - 2], [Math.max(...y) + 2, Math.max(...x) + 2]], { pad: 70, max: 6 }); }
    const go = i => { m = Math.max(0, Math.min(11, i)); draw(); const t = X.pick(A.S.year, m); see(WHO.map(w => X.at(w, t)).filter(Boolean).map(q => X.pl(q.p))); };
    box.addEventListener('click', e => {
      if (e.target.closest('.fd')) { fold = box.classList.contains('tmp') ? false : !fold; try { localStorage.setItem('ba.lives', fold ? '0' : '1'); } catch (x) {} draw(); return; }
      if (e.target.closest('.say')) return go(m);
      const g = e.target.closest('.gd'); if (g) { const c = g.querySelector('.cur').getBoundingClientRect(), n = g.querySelector('.n').getBoundingClientRect(), r = g.getBoundingClientRect(), w = (r.right - n.right) / 12; if (e.clientX > n.right) go(Math.floor((e.clientX - n.right) / w)); else if (c) go(m); }
    });
    return {
      draw, go, get core() { return X; }, get month() { return m; }, el: box,
      band(c, x, w) { if (!X) return; const r = (a, b, col, y, h) => { const p = x(a), q = x(b); if (q > 0 && p < w) { c.fillStyle = col; c.fillRect(p, y, Math.max(1.5, q - p), h); } }; r(1920.1, 1972.4, '#7fe0d6', 1, 3); r(1905, 1997.45, '#ffb3dc', 5, 3); for (const q of X.D.both) r(q.a, q.b, '#ffd24a', 0, 9); }
    };
  };
})();
