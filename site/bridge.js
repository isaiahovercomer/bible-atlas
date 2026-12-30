/* 和姊妹網站「主恢復全球開展代禱地圖」（propaoverseas）互相接通：日／夜主題、國家代碼、來回的按鈕、時間軸的最後一站。設計見 docs/BRIDGE.md。
   頁首的小段程式已經先把 data-theme 設好（免得閃一下）；這裏管切換、連結和國家。 */
window.BABridge = function (A) {
  'use strict';
  const HOST = 'https://propaoverseas.pages.dev/', root = document.documentElement, qs = new URLSearchParams(location.search), $ = s => document.querySelector(s), esc = A.esc, zh = () => A.lang === 'zh', T = (a, b) => zh() ? a : b;
  const theme = () => root.dataset.theme === 'night' ? 'night' : 'day', url = iso => `${HOST}?from=timemap&theme=${theme()}${iso ? `&country=${iso}` : ''}`;
  const ALIAS = { PSE: 'ISR', VAT: 'ITA', SMR: 'ITA', MAC: 'HKG' };                       // 地圖上併在鄰國裏的
  // 從那邊帶着國家過來時，先看哪一件事（其他國家看那裏的第一件）
  const KEY = { ISR: 308, ITA: 384, GRC: 360, TUR: 364, EGY: 125, SYR: 326, IRQ: 466, JOR: 130, LBN: 399, CYP: 339, MLT: 383 };
  let D = null, OF = new Map(); const ready = A.load('country').then(d => { D = d; for (const k in d) for (const p of d[k].p) OF.set(p, k); paint(); if (A.S.ev) A.card(); }).catch(() => {});
  const MORE = () => T('查看此地今日主恢復的開展與代禱 ›', 'The Lord’s recovery here today ›'), link = iso => iso ? `<a class="pao" href="${url(iso)}">${esc(MORE())}</a>` : '';
  const iso = p => OF.get(p) || null;
  // 一件事牽涉幾個地方時，取地方最多的那一國；一樣多就取先寫的
  const evIso = ev => { const n = new Map(); for (const p of ev.p) { const k = iso(p); if (k) n.set(k, (n.get(k) || 0) + 1); } return [...n].sort((a, b) => b[1] - a[1]).map(q => q[0])[0] || null; };
  const near = (lat, lon) => { let m = 1.1, k = null; for (const p of A.PLACES) { const d = Math.hypot(p.x - lon, p.y - lat); if (d < m && OF.has(p.id)) { m = d; k = OF.get(p.id); } } return k; };

  // ---------- 時間軸的最後一站 ----------
  const END = { id: 'today', y: 2026, zh: '神聖歷史的延續（使徒行傳之後 → 當代全球開展）', en: 'The divine history goes on (after the Acts → spreading today)', k: 'church', r: [], p: [], w: [], x: 1, go: 1 };
  if (!A.EVENTS.includes(END)) A.EVENTS.push(END);
  const endCard = () => `<button class="x" aria-label="${T('關閉', 'Close')}">×</button><div class="yr">${T('今天', 'Today')}</div><h2>${esc(A.nm(END))}</h2><div class="tools"><a class="pao big" href="${url()}">${T('看主恢復全球開展地圖 ›', 'See the worldwide map ›')}</a></div><div class="tools"><a class="pao big" target="_blank" rel="noopener noreferrer" href="https://golden-lampstand-tw.jovial-gnome-8835.chatgpt.site/">${T('看見金燈臺 · 臺灣探訪（私人測試） ↗','Golden Lampstands · Taiwan (private test) ↗')}</a></div><div class="meta">${T('聖經中的神聖歷史至今仍在全地繼續。到姊妹網站看各國今日的開展，並為各地代禱。', 'The divine history in the Bible is still going on over all the earth. See the spread in each country today on our sister site, and pray.')}</div>`;
  // 使徒行傳的末了，也指出這條路
  const onward = ev => ev.id === 385 ? `<button class="pao" data-today="1">${T('神聖歷史的延續 ›', 'The history goes on ›')}</button>` : '';
  document.addEventListener('click', e => { if (e.target.closest('[data-today]')) A.setYear(END.y, { event: END, fly: true }); });

  // ---------- 日／夜 ----------
  function setTheme(t, keep = true) { t = t === 'night' ? 'night' : 'day'; if (t === 'night') root.dataset.theme = 'night'; else delete root.dataset.theme; if (keep) try { localStorage.setItem('ba.theme', t); } catch (e) {} $('meta[name=theme-color]').content = t === 'night' ? '#10181e' : '#dfe6ea'; if (A.globe && A.globe.theme) A.globe.theme(); try { const u = new URL(location.href); if (u.searchParams.has('theme')) { u.searchParams.set('theme', t); history.replaceState(null, '', u); } } catch (e) {} paint(); if (A.S.ev) A.card(); }
  const ic = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, SUN = ic('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M18.700 5.300l-1.800 1.800M7.100 16.900l-1.800 1.800"/>'.replace(/(\.\d)00/g, '$1')), MOON = ic('<path d="M20 14.5A8.5 8.5 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z"/>'.replace(/(\.\d)00/g, '$1')), EARTH = ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.600 2.500 4 5.600 4 9s-1.400 6.500-4 9c-2.600-2.500-4-5.600-4-9s1.400-6.500 4-9Z"/>'.replace(/(\.\d)00/g, '$1'));
  const go = document.createElement('a'); go.id = 'btn-pao'; go.className = 'tb'; const sw = document.createElement('button'); sw.id = 'btn-theme'; sw.className = 'tb'; $('#btn-lang').before(go, sw); sw.onclick = () => setTheme(theme() === 'night' ? 'day' : 'night');
  let back = null; if (qs.get('from') === 'propaoverseas') { back = document.createElement('a'); back.id = 'backpao'; document.querySelector('#top').prepend(back); document.body.classList.add('frompao'); }
  function paint() {
    const n = theme() === 'night'; go.href = url(); go.innerHTML = `${EARTH}<span>${T('主恢復全球開展地圖', 'Worldwide spread')}</span>`; go.title = T('主恢復全球開展代禱地圖', 'The Lord’s recovery worldwide');
    sw.innerHTML = `${n ? SUN : MOON}<span>${n ? T('日間', 'Day') : T('夜間', 'Night')}</span>`; sw.setAttribute('aria-label', n ? T('換成日間的顏色', 'Switch to day colours') : T('換成夜間的顏色', 'Switch to night colours')); sw.title = sw.getAttribute('aria-label');
    if (back) { back.href = url(); back.textContent = T('← 返回全球開展代禱地圖', '← Back to the worldwide map'); }
    document.querySelectorAll('a.pao').forEach(a => { try { const u = new URL(a.href); u.searchParams.set('theme', theme()); a.href = u; } catch (e) {} });
  }

  // ---------- 一個國家：聖經裏的地方和事件 ----------
  async function country(code) {
    await ready; const k = ALIAS[code] || code, c = D && D[k]; if (!c) { A.toast(T('地圖上還沒有這個國家的歷史記載。', 'No history of this country on the map yet.')); return false; }
    const s = new Set(c.p), l = A.EVENTS.filter(v => v.k !== 'birth' && v.k !== 'death' && v.p.some(p => s.has(p))), ev = A.EVENTS.find(v => v.id === KEY[k]) || l[0] || null, at = A.PL.get((ev && ev.p.find(p => s.has(p))) || c.p[0]), bible = c.p.filter(p => !p.startsWith('h-')).length;
    A.setYear(ev ? ev.y : at.y0 != null ? at.y0 : A.S.year, { event: ev }); A.tuck();
    const [w, so, e, n] = c.b, z = Math.max(3.5, Math.min(6.5, Math.log2(360 / Math.max(2.5, e - w, (n - so) * 1.3)) + .2)), drop = (innerHeight - A.headH() - A.footH()) * .3; A.cam.point(at.y, at.x, z, .9, drop);
    const html = `<div class="ctry"><h3>${esc(T(c.zh, c.en))}</h3><div class="meta">${bible ? T(`聖經裏的地方 ${bible} 處`, `${bible} places of the Bible`) + (l.length ? T('，', ', ') : '') : ''}${l.length ? T(`事件 ${l.length} 則`, `${l.length} events`) : ''}</div>${link(k)}${l.length ? `<div class="hl">${l.map(v => `<button class="lk${v === ev ? ' on' : ''}" data-ev="${esc(v.id)}">${A.fmtY(v.y)}${T('　', ' ')}${esc(A.nm(v))}</button>`).join('')}</div>` : `<div class="hl">${c.p.slice(0, 40).map(p => A.PL.get(p)).filter(p => p.zh || !zh()).map(p => esc(A.nm(p))).join(T('、', ', '))}</div>`}</div>`;
    setTimeout(() => { A.cam.popup(at.y, at.x, html, 300, true); const o = $('.ctry .lk.on'), h = o && o.parentNode; if (o) h.scrollTop = o.offsetTop - h.offsetTop - 60; }, 950); return true;
  }
  const asked = (qs.get('country') || '').toUpperCase(); if (/^[A-Z]{3}$/.test(asked)) A.ready3.then(async () => { const wait = () => $('#boot') && !$('#boot').classList.contains('off'); for (let i = 0; i < 40 && wait(); i++) await new Promise(f => setTimeout(f, 250)); await country(asked); try { const u = new URL(location.href); u.searchParams.delete('country'); history.replaceState(null, '', u); } catch (e) {} });
  paint();
  return { url, link, iso, evIso, near, country, theme, setTheme, paint, endCard, onward, END, ready };
};
