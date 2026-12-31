// 轉動金燈臺、會所圖卡、收集圖鑑。到現場打過卡，在地圖主畫面上轉；每處每天一次，掉出甚麼由伺服器決定
const Loot = (() => {
  // 名字、少不少見（0 常見、1 少見、2 稀有、3 珍貴）、圖
  const GEAR = {
    oil: ['燈油', 0, '<path d="M9 3h6v3l2.500 3.500V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V9.500L9 6zM12 11.500c-1.600 2-2 2.800-2 3.700a2 2 0 0 0 4 0c0-.9-.4-1.700-2-3.700"/>'],
    bread: ['餅', 0, '<path d="M3.500 13a8.500 6.500 0 0 1 17 0v4.500a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1zM8.500 10.500l1.500 3M12 9.700l1.500 3M15.500 10.500l1.500 3"/>'],
    grape: ['葡萄', 0, '<path d="M12 6V3M12 5c2-2 4-2 5-1.500C16.500 5.500 14.500 6.500 12 6"/><circle cx="8.500" cy="10" r="2.200"/><circle cx="13" cy="9.500" r="2.200"/><circle cx="16.500" cy="12" r="2.200"/><circle cx="11" cy="13.700" r="2.200"/><circle cx="14.700" cy="16" r="2.200"/><circle cx="11.500" cy="18.500" r="2.200"/>'],
    fig: ['無花果', 0, '<path d="M12 3v3.500c3 1.500 6.500 5 6.500 8.800A6 6 0 0 1 12 21a6 6 0 0 1-6.500-5.700c0-3.800 3.500-7.300 6.500-8.800M9 13v3M12 12v5M15 13v3"/>'],
    pome: ['石榴', 1, '<path d="M9.500 3l1 3h3l1-3 .5 3.700a7.300 7.300 0 1 1-6 0zM9.500 12.500v.1M12.500 11v.1M14.500 14v.1M11.500 15v.1M9.500 17v.1M14 17.500v.1"/>'],
    staff: ['杖', 1, '<path d="M9 21V8a3.500 3.500 0 1 1 7 0v1.500"/>'],
    boots: ['鞋', 1, '<path d="M7 3v11l-3 3v3h16v-2.500c0-2-3-2.500-5-4L13 11V3zM7 7h6"/>'],
    belt: ['腰帶', 1, '<path d="M2.500 9h19v6h-19zM9 7.500h6v9H9zM12 9.500v5M17.500 12v.1M20 12v.1"/>'],
    horn: ['號筒', 2, '<path d="M3 11l11-1.500 7-4.500v14l-7-4.500L3 13zM7 13v4h4v-3.500"/>'],
    shield: ['盾牌', 2, '<path d="M12 3l7.500 2.500V11c0 5-3.300 8.300-7.500 10-4.200-1.700-7.500-5-7.500-10V5.500zM12 8.500a3 3 0 1 1 0 6 3 3 0 0 1 0-6"/>'],
    helmet: ['頭盔', 2, '<path d="M4.500 19v-6a7.500 7.500 0 0 1 15 0v6h-5v-5h-5v5zM12 5.500V3M8 3h8"/>'],
    sword: ['劍', 3, '<path d="M12 2.500l2 3V15h-4V5.500zM7.500 15h9M12 15v5M10.500 21h3"/>']
  }, RARE = ['常見', '少見', '稀有', '珍貴'];
  const PIC = { fx: 'fx0.jpg', xj: 'xj0.jpg', tp: 'tp0.jpg', zy: 'zy0.jpg', nantou: 'nt.jpg' }, q = s => document.getElementById(s), E = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';'), art = (k, x = '') => `<i class="gear g${GEAR[k][1]}${x}"><svg viewBox="0 0 24 24" aria-hidden="true">${GEAR[k][2]}</svg></i>`, show_ = s => s.replaceAll('台', '臺');
  const day = () => new Date(Date.now() + 288e5).toISOString().slice(0, 10), me = () => Social.S.me, rows = () => (me() && me().spins) || [], hallAt = id => halls.find(h => h.id === id), pic = id => { const M = MODEL[id]; return M ? '/lampstand/' + (M.img || PIC[M.id]) : './lamp.png'; };
  const got = id => me() ? Boolean((me().halls[id] || {}).v) : Boolean(visits[id]), done = id => rows().some(r => r.hall === id && r.day === day()), can = id => Boolean(me() && (me().halls[id] || {}).today === 'visit' && !done(id)), known = L => L.filter(k => GEAR[k]);
  let epoch = 0; const pop = () => { if (!q('loot').open) q('loot').showModal(); q('loot').scrollTop = 0; return ++epoch; }; q('loot').addEventListener('close', () => { epoch++; });
  const load3d = () => new Promise(ok => { if (typeof LAMP3D === 'object') return ok(true); if (typeof scene3d === 'function') scene3d(true); let n = 0; const t = setInterval(() => { if (typeof LAMP3D === 'object' || n++ > 80) { clearInterval(t); ok(typeof LAMP3D === 'object'); } }, 100); });
  const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch { /* 不能震動就算了 */ } }, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- 在主畫面上轉 ----
  // 放手時多快，就照那個速度一路慢下來，剛好停在正面；每過一根枝子，手機輕輕震一下，燈臺也跟着微微晃
  const POW = 3.1, TAU = Math.PI * 2; let W = null;
  function plan(angle, w) { const T0 = Math.min(6.2, 3.6 + Math.abs(w) * .1), far = w * T0 / POW, to = Math.round((angle + far) / TAU) * TAU, d = Math.abs(to - angle) < TAU ? Math.sign(w) * TAU + Math.round(angle / TAU) * TAU - angle : to - angle; return { from: angle, d, T: Math.abs(d * POW / w), t: 0 }; }
  async function open(id) {
    const a = hallAt(id); if (!a || W) return; if (done(id) || !can(id)) return got(id) ? card(id) : book();
    for (const d of document.querySelectorAll('dialog[open]')) d.close(); if (mode !== 1) show_map(); stopAll();
    const box = q('wheel'), cv = q('wheel-c'); W = { id, angle: 0, w: 0, hold: null, plan: null, state: 'load', wob: [0, 0, 0, 0], peg: 0, t: 0, in: 0, shake: 0 }; const my = W;
    q('wheel-n').textContent = a.names[0]; q('wheel-m').textContent = '左右撥動金燈臺'; q('wheel-go').disabled = true; q('wheel-out').hidden = true; q('wheel-ui').hidden = false; q('drops').replaceChildren(); box.hidden = false; $('map').closest('main').classList.add('wheeling'); if (ready && m.getZoom() < 14) go(a.x, a.y, 16, 45);
    const three = await load3d(); if (W !== my) return; try { my.G = three ? LAMP3D.makeWheel(cv, { hi: true }) : null; } catch { my.G = null; }
    if (!my.G) q('wheel-c').classList.add('flat'); my.state = 'wait'; q('wheel-go').disabled = false; fit(); let last = performance.now();
    (function frame(now) { if (W !== my) return; const dt = Math.min(.04, Math.max(.001, (now - last) / 1000)); last = now; tick(my, dt); requestAnimationFrame(frame); })(last);
  }
  const show_map = () => show(1), stopAll = () => { endPilot(); cancel(); };
  function fit() { if (W && W.G) { const r = q('wheel').getBoundingClientRect(); W.G.size(r.width, r.height, r.height < 420 ? .72 : .6, r.height < 420 ? .6 : .44); } } addEventListener('resize', () => setTimeout(fit, 80));
  function tick(D, dt) {
    D.t += dt; D.in = Math.min(1, D.in + dt / .7); const before = D.angle;
    if (D.plan) { const p = D.plan; p.t += dt; const u = Math.min(1, p.t / p.T); D.angle = p.from + p.d * (1 - (1 - u) ** POW); D.w = p.d * POW / p.T * (1 - u) ** (POW - 1); if (u >= 1) { D.plan = null; D.w = 0; D.rest = 0; D.angle = Math.round(D.angle / TAU) * TAU; D.end && D.end(); } }
    else if (D.state === 'wait' && D.hold === null) D.angle += (Math.sin(D.t * .9) * .32 - D.angle) * Math.min(1, dt * 2.2);
    // 停下來以後輕輕回擺兩下
    let sway = 0; if (D.rest !== undefined) { D.rest += dt; sway = .07 * Math.exp(-D.rest * 3.2) * Math.sin(D.rest * 15); }
    // 過枝子：一格一格的感覺，越慢越明顯
    const step = Math.PI / 7, k = Math.floor(D.angle / step); if (k !== D.peg) { D.peg = k; const s = Math.abs(D.w); if (D.state === 'spin' && s > .15) { const now = performance.now(); if (now - (D.buzzed || 0) > 65) { D.buzzed = now; buzz(s > 6 ? 7 : 12); } const f = calm() ? 0 : .035 + .09 * Math.min(1, s / 12); D.wob[2] += (Math.random() - .5) * f * 2; D.wob[3] += (Math.random() - .5) * f * 2; } }
    const o = D.wob; for (const i of [0, 1]) { o[i + 2] += (-o[i] * 420 - o[i + 2] * 13) * dt; o[i] += o[i + 2] * dt; }
    const e = 1 - (1 - D.in) ** 3; if (D.G) D.G.draw({ angle: D.angle + sway, speed: (D.angle - before) / dt, tiltX: o[0], tiltZ: o[1], lift: (1 - e) * 26, scale: .8 + .2 * e, t: D.t, dt }); else q('wheel-c').style.transform = `scaleX(${Math.cos(D.angle).toFixed(3)})`;
  }
  async function turn(w) {
    const D = W; if (!D || D.state !== 'wait') return; D.state = 'spin'; D.rest = undefined; q('wheel-go').disabled = true; q('wheel-m').textContent = '轉動中…'; buzz(20);
    const v = Math.sign(w || 1) * Math.min(24, Math.max(13, Math.abs(w)) + Math.random() * 3), ask = fetch('/api/lamp/spin', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ hall: D.id }) }).then(async r => [r.status, await r.json()], () => [0, {}]).catch(() => [0, {}]);
    D.plan = plan(D.angle, v); if (calm()) D.plan.T = .5; const stopped = new Promise(ok => { D.end = ok; }), [c, d] = (await Promise.all([ask, stopped]))[0]; if (W !== D) { if (c === 200 && me()) me().spins = d.spins; return; }
    if (c !== 200) { D.state = 'wait'; q('wheel-go').disabled = false; q('wheel-m').textContent = c === 401 ? '請先登入' : c === 409 ? '要今天在這裏打過卡，才可以轉' : '沒有連上，再轉一次'; return; }
    if (me()) me().spins = d.spins; if (typeof Siege === 'object') Siege.load(); D.state = 'drop'; q('wheel-m').textContent = ''; buzz([30, 45, 55]); if (D.G) D.G.burst(70); await drops(D, known(d.drop.items)); if (W === D) result(D, d.drop);
  }
  // 物品從燈上掉下來，彈兩下，落在座前
  async function drops(D, items) {
    const box = q('wheel').getBoundingClientRect(), floor = box.height * (box.height < 420 ? .74 : .635), n = items.length, gap = Math.min(76, (box.width - 40) / n), all = []; q('wheel-ui').hidden = true;
    items.forEach((k, i) => {
      const el = document.createElement('div'); el.className = 'drop'; el.innerHTML = art(k); q('drops').append(el); const j = Math.round((i + .5) / n * 6 - 3), from = D.G ? D.G.lampAt(j) : [box.width / 2 + j * 24, box.height * .25], x1 = box.width / 2 + (i - (n - 1) / 2) * gap, F = [];
      if (calm()) { el.style.transform = `translate(${x1}px,${floor}px)`; return; }
      // 真的拋物線：先往上一點，落地彈回四成、一成五
      const g = 2100, up = 330, h = floor - from[1], t1 = (up + Math.sqrt(up * up + 2 * g * h)) / g, v1 = (g * t1 - up) * .4, t2 = 2 * v1 / g, v2 = v1 * .42, t3 = 2 * v2 / g, T = t1 + t2 + t3, spin = (i % 2 ? -1 : 1) * 400;
      for (let s = 0; s <= 40; s++) { const t = s / 40 * T, y = t < t1 ? from[1] - up * t + g * t * t / 2 : t < t1 + t2 ? floor - v1 * (t - t1) + g * (t - t1) ** 2 / 2 : floor - v2 * (t - t1 - t2) + g * (t - t1 - t2) ** 2 / 2, u = 1 - (1 - t / T) ** 1.7; F.push({ transform: `translate(${from[0] + (x1 - from[0]) * u}px,${Math.min(floor, y)}px) rotate(${spin * (1 - u)}deg) scale(${.55 + .45 * Math.min(1, t / .3)})`, opacity: Math.min(1, t / .08) }); }
      all.push(el.animate(F, { duration: T * 1000, delay: i * 190, fill: 'both', easing: 'linear' }).finished); setTimeout(() => { buzz(GEAR[k][1] > 1 ? 35 : 14); D.wob[2] += .05; }, (i * .19 + t1) * 1000);
    }); await Promise.all(all).catch(() => {}); await new Promise(ok => setTimeout(ok, 350));
  }
  function result(D, r) {
    const a = hallAt(D.id), n = rows().filter(x => x.hall === a.id).length, first = n === 1 && (me().halls[a.id] || {}).v === 1, L = known(r.items), c = L.reduce((o, k) => (o[k] = (o[k] || 0) + 1, o), {}); q('wheel-out').innerHTML = `<button class="mini" id="w-card" aria-label="看${E(a.names[0])}的圖卡"><img src="${pic(a.id)}" alt=""${MODEL[a.id] ? '' : ' class="own"'}></button><div><b>${first ? '收下新圖卡' : '再訪這個會所'}</b><small>${E(a.names[0])}</small><p>${Object.entries(c).map(([k, x]) => `<span class="r${GEAR[k][1]}">${GEAR[k][0]}${x > 1 ? ' ×' + x : ''}</span>`).join('')}</p></div><div class="row"><button class="btn gold" id="w-ok">收下</button><button class="btn" id="w-dex">看圖鑑</button></div>`; q('wheel-out').hidden = false;
    q('w-ok').onclick = close; q('w-dex').onclick = () => { close(); book(); }; q('w-card').onclick = () => { close(); card(a.id); };
  }
  function close() { const D = W; W = null; if (D && D.G) D.G.dispose(); const old = q('wheel-c'), fresh = old.cloneNode(false); fresh.removeAttribute('style'); fresh.classList.remove('flat'); old.replaceWith(fresh); hands(fresh); q('wheel').hidden = true; $('map').closest('main').classList.remove('wheeling'); q('drops').replaceChildren(); paint(); }
  function hands(c) {
    let x0 = 0, x = 0, t = 0, v = 0, at = 0; c.onpointerdown = e => { if (!W || W.state !== 'wait' || !e.isPrimary) return; W.hold = e.pointerId; c.setPointerCapture(e.pointerId); x0 = x = e.clientX; t = e.timeStamp; v = 0; at = W.angle; };
    c.onpointermove = e => { if (!W || W.hold !== e.pointerId) return; const dt = Math.max(1, e.timeStamp - t) / 1000, k = 5.2 / Math.min(420, c.clientWidth); v = v * .6 + (e.clientX - x) * k / dt * .4; x = e.clientX; t = e.timeStamp; W.angle = at + (x - x0) * k; W.w = v; };
    c.onpointerup = c.onpointercancel = e => { if (!W || W.hold !== e.pointerId) return; W.hold = null; if (e.timeStamp - t > 120) v = 0; if (Math.abs(v) > 1.5 || Math.abs(x - x0) > 60) turn(v || Math.sign(x - x0)); };
  }
  hands(q('wheel-c')); q('wheel-go').onclick = () => turn(16); q('wheel-x').onclick = close; addEventListener('keydown', e => { if (!W) return; if (e.key === 'Escape') close(); });

  // ---- 圖卡 ----
  function card(id) {
    const a = hallAt(id); if (!a) return book(); const h = (me() && me().halls[id]) || { v: 1, first: visits[id] }, items = known(rows().filter(x => x.hall === id).flatMap(r => r.items)), no = halls.indexOf(a) + 1;
    q('loot-in').innerHTML = `<h2>會所圖卡</h2><canvas id="card-c" width="720" height="936" role="img" aria-label="${E(a.names[0])}的圖卡"></canvas>${items.length ? `<div class="got">${items.slice(-8).map(k => art(k)).join('')}<small>在這裏領過 ${items.length} 件</small></div>` : ''}<div class="row">${can(id) ? '<button class="btn gold" id="card-t">轉動金燈臺</button>' : ''}<a class="btn gold" id="card-s" download="${E(a.names[0])}.png">存成圖片</a><button class="btn" id="card-b">回圖鑑</button></div>`;
    const key = pop(), cv = q('card-c'), c = cv.getContext('2d'), img = new Image(); q('card-b').onclick = book; if (q('card-t')) q('card-t').onclick = () => open(id);
    const text = (s, y, size, color, w = 600) => { c.fillStyle = color; c.textAlign = 'center'; do c.font = `${w} ${size--}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif`; while (c.measureText(s).width > 600 && size > 16); c.fillText(s, 360, y); };
    const paint = p => { if (key !== epoch) return; let g = c.createLinearGradient(0, 0, 0, 936); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#fdebc3'); c.fillStyle = g; c.fillRect(0, 0, 720, 936);
      c.save(); c.beginPath(); c.roundRect(44, 116, 632, 560, 26); c.clip(); g = c.createLinearGradient(0, 116, 0, 676); g.addColorStop(0, '#8fcbea'); g.addColorStop(1, '#eaf6fb'); c.fillStyle = g; c.fillRect(44, 116, 632, 560);
      if (p) { const k = Math.max(632 / img.naturalWidth, 560 / img.naturalHeight), w = img.naturalWidth * k, h = img.naturalHeight * k; c.drawImage(img, 360 - w / 2, 396 - h / 2, w, h); } else { g = c.createRadialGradient(360, 400, 20, 360, 400, 330); g.addColorStop(0, 'rgba(255,224,140,.95)'); g.addColorStop(1, 'rgba(255,224,140,0)'); c.fillStyle = g; c.fillRect(44, 116, 632, 560); c.save(); c.translate(360, 640); if (!gold || !gold.draw(c, .35, 1.3, 4.1, 7)) { if (icon.complete && icon.naturalWidth) c.drawImage(icon, -170, -430, 340, 340); } c.restore(); }
      c.restore(); c.strokeStyle = '#e0a93a'; c.lineWidth = 3; c.beginPath(); c.roundRect(44, 116, 632, 560, 26); c.stroke(); c.lineWidth = 5; c.beginPath(); c.roundRect(16, 16, 688, 904, 38); c.stroke();
      text('看見金燈臺', 82, 34, '#8a5b00', 700); text(a.names[0], 752, 46, '#1f3b4d', 700); text(a.addr[0], 802, 25, '#4b6272', 400); text(`第 ${no} 號・${h.first || ''} 收下・到過 ${h.v} 天`, 866, 24, '#8a5b00');
      try { q('card-s').href = cv.toDataURL('image/png'); } catch { q('card-s').hidden = true; } };
    paint(false); if (MODEL[id]) { img.onload = () => paint(true); img.src = pic(id); } else if (!gold) load3d().then(() => paint(false));
  }

  // ---- 收集圖鑑 ----
  let tab = 'hall';
  function book() {
    const mine = halls.filter(h => got(h.id)), all = known(rows().flatMap(r => r.items)), kinds = new Set(all), turnable = me() ? Object.keys(me().halls).filter(id => hallAt(id) && can(id)) : [];
    const bar = (n, of) => `<div class="prog"><i style="width:${n ? Math.max(2, n / of * 100) : 0}%"></i></div>`; let body;
    if (tab === 'hall') { const by = new Map(); for (const h of halls) { const c = Catalog.city(h); if (!by.has(c)) by.set(c, []); by.get(c).push(h); } const S = [...by].map(([c, L]) => [c, L, L.filter(h => got(h.id)).length]).sort((a, b) => b[2] - a[2]);
      body = `<p class="sum">會所圖卡 <b>${mine.length}</b> / ${halls.length}</p>${bar(mine.length, halls.length)}<small>到現場打卡就收下那個會所的圖卡</small>${S.map(([c, L, n], i) => `<details data-city="${E(c)}"${n || (!mine.length && !i) ? ' open' : ''}><summary>${E(show_(c))}<em>${n} / ${L.length}</em></summary><div class="dex"></div></details>`).join('')}`;
    } else body = `<p class="sum">物品 <b>${kinds.size}</b> / ${Object.keys(GEAR).length} 種</p>${bar(kinds.size, Object.keys(GEAR).length)}<small>打卡以後轉動金燈臺，一次掉一到四件，第一次到的會所多一件。燈油可以用在「守護金燈臺」，領到就放進去了；其他的先收藏。</small><div class="items">${Object.entries(GEAR).map(([k, g]) => { const n = all.filter(x => x === k).length; return `<div class="${n ? '' : 'no'}">${art(k)}<b>${n ? g[0] : '？'}</b><small>${RARE[g[1]]}${n ? '・' + n + ' 件' : ''}</small></div>`; }).join('')}</div>`;
    q('loot-in').innerHTML = `<h2>收集圖鑑</h2>${me() ? '' : '<p>登入以後，打卡收到的圖卡和物品都會存在這裏。</p>'}${turnable.map(id => `<button class="btn gold wide" data-spin="${id}">${E(hallAt(id).names[0])}：今天可以轉一次</button>`).join('')}<div class="seg"><button data-dex="hall" aria-pressed="${tab === 'hall'}">會所圖卡</button><button data-dex="item" aria-pressed="${tab === 'item'}">物品</button></div>${body}`; pop(); const R = q('loot-in');
    for (const b of R.querySelectorAll('[data-spin]')) b.onclick = () => open(b.dataset.spin); for (const b of R.querySelectorAll('[data-dex]')) b.onclick = () => { tab = b.dataset.dex; book(); };
    const fill = d => { const g = d.querySelector('.dex'); if (!d.open || g.children.length) return; g.innerHTML = halls.filter(h => Catalog.city(h) === d.dataset.city).sort((a, b) => got(b.id) - got(a.id) || Boolean(MODEL[b.id]) - Boolean(MODEL[a.id])).map(h => { const y = got(h.id); return `<button data-hall="${h.id}" class="${y ? '' : 'no'}"><img loading="lazy" alt="" src="${pic(h.id)}"${MODEL[h.id] ? '' : ' class="own"'}><span>${E(h.names[0].replace(/^.{2,3}市召會(?=.)/, ''))}</span></button>`; }).join(''); for (const b of g.children) b.onclick = () => got(b.dataset.hall) ? card(b.dataset.hall) : (q('loot').close(), Social.open(b.dataset.hall)); };
    for (const d of R.querySelectorAll('details')) { fill(d); d.ontoggle = () => fill(d); }
  }
  if (new URLSearchParams(location.search).has('bag')) { let n = 0; const t = setInterval(() => { if (me() || n++ > 12) { clearInterval(t); book(); } }, 250); }
  return { open, book, card, can, done, got, close, get W() { return W; } };
})();
