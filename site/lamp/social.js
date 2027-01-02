// 共用的光：每個會所的打卡與禱告、自己的護照、排行榜。伺服器在 /api/lamp；沒有伺服器（離線或放在別處）時只用本機的記錄。
const Social = (() => {
  const E = {}, S = { on: false, halls: {}, me: null, login: null, providers: {} }, q = s => document.getElementById(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  const hallOf = new Map(halls.map(h => [h.id, displayHallRecord(h)])), PEND = 'lampstand.tw.pending', day = () => new Date(Date.now() + 288e5).toISOString().slice(0, 10), LAMPS = [1, 60, 150, 350, 800, 1800, 4000], SETS = [5, 10, 30, 50, 100, 200, 362], BADGES = [[1, '初次點燈'], [3, '三處足跡'], [7, '七處點燈'], [12, '十二處探訪'], [30, '三十處同行'], [60, '六十處探訪'], [100, '百處足跡'], [200, '兩百處足跡'], [362, '全臺點亮']];
  const api = async (p, o) => { const r = await fetch('/api/lamp/' + p, { credentials: 'same-origin', ...o }); if (!(r.headers.get('content-type') || '').includes('json')) throw Error('no api'); return [r.status, await r.json()]; };
  const read = () => { try { return JSON.parse(localStorage.getItem(PEND) || '[]').map(x => ({ ...x, hall: OLD_HALL[x.hall] || x.hall })).filter(x => x.day === day()); } catch { return []; } }, write = a => { try { localStorage.setItem(PEND, JSON.stringify(a)); } catch {} };
  const redraw = () => { badge(); if (window.m || typeof m !== 'undefined' && m) m.triggerRepaint(); };
  // 亮度 0–1：一次打卡就看得見，七盞燈全亮時最亮
  const of = id => S.halls[id], glow = id => { const h = of(id); return h ? Math.min(1, .16 + .84 * Math.log(1 + h.xp / 20) / Math.log(1 + 200)) : 0; }, lamps = id => (of(id) || {}).lamps || 0;
  const flames = n => `<span class="fl" role="img" aria-label="亮了 ${n} 盞燈">${'●'.repeat(n)}<i>${'●'.repeat(7 - n)}</i></span>`;
  function takeMe(me) { S.me = { ...(S.me && { stars: S.me.stars, nick: S.me.nick, wins: S.me.wins, spins: S.me.spins }), ...me }; own(); summary(); card(); redraw(); if (typeof Friends === 'object') { Friends.load(); Friends.invite(); } }

  // 足跡分人：沒登入時只看得到「沒登入時在這台裝置打的卡」；登入後只看自己帳號的。斷線時才用上次存下來的帳號足跡，登出或沒登入就刪掉
  const MINE = 'lampstand.tw.mine', store = (k, v) => { try { v && Object.keys(v).length ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch { /* 存不了就只留在這一頁 */ } }, kept = k => { try { const v = JSON.parse(localStorage.getItem(k) || '{}') || {}; for (const id in v) if (OLD_HALL[id]) { v[OLD_HALL[id]] ||= v[id]; delete v[id]; } return v; } catch { return {}; } };
  function own() {
    const V = {}; for (const id in S.me.halls) if (S.me.halls[id].v) V[id] = S.me.halls[id].first; for (const x of read()) if (!x.who || x.who === S.me.name) V[x.hall] ||= x.day.replace(/-/g, '/');
    const g = kept(STORE); for (const id in V) delete g[id]; store(STORE, g); store(MINE, V); visits = V;      // 以前把帳號的足跡也存進這台裝置，這裏清掉
  }
  function guest(offline) { if (!offline) store(MINE, null); visits = { ...kept(STORE), ...(offline ? kept(MINE) : {}) }; summary(); redraw(); }
  // 打卡：登入的算帳號的，沒登入的才記在這台裝置
  E.keep = next => { visits = next; if (S.me) return store(MINE, next); localStorage.setItem(STORE, JSON.stringify(next)); };
  E.forget = () => { store(STORE, null); write([]); guest(); card(); };

  async function load() {
    try { const [c, d] = await api('state'); if (c !== 200) throw Error(c); S.on = true; S.halls = d.halls; S.stars = d.stars || {}; redraw(); } catch { S.on = false; if (!S.me) guest(true); return card(); }
    if (!E.told && !Object.keys(S.halls).length) { E.told = 1; q('enter').addEventListener('click', () => setTimeout(() => tip('燈臺都還沒點亮。點選一座，打卡或禱告就會亮'), 3500), { once: true }); }
    try { S.providers = await (await fetch('/api/config')).json(); } catch {}
    const [c, d] = await api('me').catch(() => [0]); if (c === 200) { takeMe(d); flush(); } else if (c) { S.me = null; guest(); card(); if (typeof Friends === 'object') Friends.invite(); }
  }
  // 伺服器不收這次打卡的原因
  const NO = { no_position: '沒有收到位置，請再按一次打卡', old_position: '位置是之前的，請在現場再打一次', rough_position: '位置太粗略，走到窗邊或室外再試一次', too_far: '你的位置離這個會所太遠', too_fast: '離你上一次打卡太遠，這麼短的時間到不了' };
  async function send(hall, kind, at) {
    if(!hallActionAllowed(hall))return [400,{error:'hall_address_unverified'}];
    const [c, d] = await api('log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ hall, kind, at }) }); if (c === 401) { S.me = null; guest(); card(); }
    if (d.me) takeMe(d.me); if (d.hall) { S.halls[hall] = d.hall; redraw(); if (kind === 'visit') setTimeout(() => ignite(hall), 3600); } return [c, d];
  }
  async function flush() { for (const x of read()) { if(!hallActionAllowed(x.hall)||x.who&&x.who!==S.me?.name)continue; const [c, d] = await send(x.hall, 'visit', x.at).catch(() => [0]); if (c === 422) tip(`${hallOf.get(x.hall)?.names[0] || '會所'}：補記沒有成功。${NO[d.error] || ''}`); if (c === 200 || c === 409 || c === 400 || c === 422) write(read().filter(y => y.hall !== x.hall)); } }
  // 到現場打卡：手機先比對，再把這一次的位置交給伺服器核對；伺服器核對完就丟掉，不存。回 [有沒有算, 說明]
  async function visit(id, at) {
    if(!hallActionAllowed(id))return [false,'現行聚會地址待核，暫停新增打卡'];
    if (!S.on || !S.me) { const a = read(); if (!a.some(x => x.hall === id)) write([...a, { hall: id, day: day(), at }]); return [true, S.on ? '今天登入的話，這次打卡會加到這個會所的光裏' : '連上網路後會補記']; }
    try { const [c, d] = await send(id, 'visit', at && { x: at.x, y: at.y, r: at.r });      // 當場送的用伺服器的時間，不怕手機的鐘不準
      if (c === 422) return [false, NO[d.error] || '這次沒有算，請再試一次']; if (c === 200) return [true, `經驗值 +${d.gain}${d.up ? '，升到第 ' + d.me.level + ' 級' : ''}。這個會所亮了 ${d.hall.lamps} 盞燈${typeof Siege === 'object' ? Siege.logged(id, d.siege) : ''}`]; if (c === 409) return [true, '今天已經在這裏打過卡了，明天再來']; } catch {} write([...read().filter(x => x.hall !== id), { hall: id, day: day(), at, ...(S.me && { who: S.me.name }) }]); return [true, '連上網路後會補記'];
  }
  const visitedToday = id => S.me ? (S.me.halls[id] || {}).today === 'visit' : read().some(x => x.hall === id);

  // ---- 登入與護照 ----
  const NAME = { line: 'LINE', google: 'Google' }, start = (k, link) => `/api/auth/${k}/start?${link ? 'mode=link&' : ''}next=${encodeURIComponent('/lamp/')}`;
  // 右上角的帳號：登入、綁定另一種登入、登出
  function badge() { const b = q('acct'); b.hidden = !S.on; b.classList.toggle('in', !!S.me); b.innerHTML = S.me ? `<i>${S.me.level}</i><span>${esc(S.me.name || '我的帳號')}</span>` : '登入'; const L = Object.values(S.halls), pc = percent(), M = S.me, mine = M ? M.places : journey().length, pray = M ? Object.values(M.halls).filter(h => h.p && !h.v).length : 0, been = [mine ? `到過 ${mine} 處` : '', pray ? `禱告 ${pray} 處` : ''].filter(Boolean).join('・'); q('cover').innerHTML = `${!M && mine ? '這台裝置' : '我'}照亮了 <b>${pc}%</b>${been ? `<small>${been}</small>` : ''}<i><u style="width:${Math.min(100, pc)}%"></u></i>`; q('tally').textContent = mine || pray ? `${M ? '我' : '這台裝置'}照亮了臺灣 ${pc}%` : '臺灣還在霧裏，去打卡或禱告，霧就散開'; if ((mine || pray) && M) q('tally').append(document.createElement('br'), `我打卡 ${M.visits} 次・禱告 ${M.prays} 次`); if (S.on && L.length) q('tally').append(document.createElement('br'), `大家一起點亮 ${L.length} 座燈臺`); }
  async function account() {
    const e = q('account-in'); if (!q('account').open) q('account').showModal(); if (!S.me) { e.innerHTML = `<p>登入後，打卡和禱告才會算進大家共用的光，換手機護照也還在。</p>${signIn()}<small style="display:block;margin-top:10px">和「聖經之旅」是同一個帳號。</small>`; return; }
    e.innerHTML = '<p>正在讀取…</p>'; let d = {}; try { d = await (await fetch('/api/auth/me')).json(); } catch {} if (!S.me) return account(); const has = new Set((d.identities || []).map(x => x.provider)), can = d.providers || S.providers;
    e.innerHTML = `<div class="lv"><b>${S.me.level}</b><div><strong>${esc(S.me.name || '')}</strong><small>第 ${S.me.level} 級，經驗值 ${S.me.xp}</small></div></div><p style="margin:14px 0 0">登入方式</p>${['line', 'google'].filter(k => has.has(k) || can[k]).map(k => `<div class="idp"><div>${NAME[k]}${has.has(k) ? '' : '<small>綁定後，用哪一種登入都是同一本護照</small>'}</div>${has.has(k) ? '<span class="ok">✓ 已綁定</span>' : `<a class="btn" href="${start(k, 1)}">綁定</a>`}</div>`).join('')}<div class="row"><button class="btn gold" id="a-pass">看我的護照</button><button class="btn" id="a-out">登出</button></div>`;
    if (d.isAdmin) e.insertAdjacentHTML('beforeend', '<div class="row"><a class="btn" href="admin.html">管理後台</a></div>');
    q('a-pass').onclick = () => { q('account').close(); q('book').click(); }; q('a-out').onclick = async () => { try { const r = await fetch('/api/auth/logout', { method: 'POST' }); if (!r.ok) throw 0; } catch { return tip('沒有登出，請再試一次'); } store(MINE, null); S.me = null; q('account').close(); Steady.restart(); };      // 整頁重開，好友、物品、足跡都不留在畫面上
  }
  const signIn = () => { const b = []; for (const [k, t] of [['line', '用 LINE 登入'], ['google', '用 Google 登入']]) if (S.providers[k]) b.push(`<a class="btn" href="${start(k)}">${t}</a>`); return b.length ? `<div class="row">${b.join('')}</div>` : '<small>這個測試站不能登入，請到正式站。</small>'; };
  function card() {
    badge();
    const e = q('me'); if (!e) return; if (!S.on) { e.innerHTML = '<small>現在連不上共用記錄，先用本機的護照。</small>'; return; }
    if (!S.me) { e.innerHTML = `<p>登入後，每次打卡和禱告都會讓會所更亮，也累積你的經驗值。</p>${signIn()}${journey().length ? `<p class="note">下面 ${journey().length} 處是這台裝置上留下的足跡，不屬於哪個帳號。</p><button class="btn" id="g-clear">清掉這台裝置的足跡</button>` : ''}`; if (q('g-clear')) q('g-clear').onclick = () => { const b = q('g-clear'); if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = '確定清掉？帳號裏的記錄不受影響'; return; } E.forget(); tip('這台裝置的足跡清掉了'); }; return; }
    const m_ = S.me, medals = BADGES.filter(b => m_.places >= b[0]).map(b => `<span>✦ ${b[1]}</span>`).join(''), w = Math.max(3, Math.min(100, (m_.xp - m_.from) / (m_.next - m_.from) * 100)), nx = SETS.find(n => n > m_.places);
    e.innerHTML = `<div class="lv"><b>${m_.level}</b><div><strong>${esc(m_.name || '我的護照')}</strong><small>經驗值 ${m_.xp}，再 ${m_.next - m_.xp} 升級</small><div class="bar"><i style="width:${w}%"></i></div></div></div><small>到過 ${m_.places} 處・打卡 ${m_.visits} 次・禱告 ${m_.prays} 次・人氣 ★ ${m_.stars || 0}・退敵 ${m_.wins || 0} 次${nx ? `<br>再到 ${nx - m_.places} 處，集滿 ${nx} 處有獎勵` : `<br>${halls.length} 處全部到過了`}</small>${medals ? `<div class="tags">${medals}</div>` : ''}`;
  }

  // ---- 會所卡：打卡次數、禱告集氣 ----
  let now = null, hold = 0, t0 = 0; const HOLD = 10000;
  function open(id) { now = hallOf.get(id); if (!now) return; draw(); if (!q('hall').open) q('hall').showModal(); }
  function draw(msg = '') {
    if (DISPLAY_ALIAS[now.id]) {const current=activeHalls.find(a=>a.id===DISPLAY_ALIAS[now.id]),h=of(now.id),mine=S.me&&S.me.halls[now.id];q('hall-in').innerHTML='<h2>烏日會所・歷史編號</h2><p class="note">2013年9月25日門牌整編：仁德街116巷24號＝信義街105巷60號（仁德會所）。此舊編號只保留歷史紀錄，不是另一處聚會地址。</p>'+ (h?'<small>舊編號累計 '+h.v+' 次打卡、'+h.p+' 次禱告</small>':'')+(mine||visits[now.id]?'<p>你的舊編號紀錄：'+(mine?mine.v+' 次打卡、'+mine.p+' 次禱告':'已到訪')+(visits[now.id]?'・首次 '+esc(visits[now.id]):'')+'</p>':'')+'<div class="row"><button class="btn gold" id="current-hall">查看仁德會所・現址</button><a class="btn" target="_blank" rel="noopener" href="/lampstand/hall-wuri">門牌佐證 ↗</a></div>';q('current-hall').onclick=()=>open(current.id);return}
    const a = now, h = of(a.id) || { v: 0, p: 0, n: 0, xp: 0, lamps: 0 }, mine = S.me && S.me.halls[a.id], t = mine && mine.today, nx = LAMPS.find(x => x > h.xp), noLocation=MODEL[a.id]?.noLocation, allowed=hallActionAllowed(a.id), can = allowed && S.on && S.me && !t;
    q('hall-in').innerHTML = `<h2>${esc(a.names[0])}</h2>${a.names.length > 1 ? `<small>${a.names.slice(1).map(esc).join('、')}</small>` : ''}<small>${esc(a.addr[0])}</small>${Catalog.line(a)}${noLocation?'<p class="note" style="color:#a34e27;font-weight:700">公開聚會場址未核實；不展示任何未證實住宅的模型與定位。</p>':MODEL[a.id]?.status === "historical" ? '<p class="note" style="color:#a34e27;font-weight:700">歷史舊址｜現行聚會地址待核實，請勿依舊址直接前往聚會。</p>' : MODEL[a.id]?.status === 'address-unverified' ? '<p class="note" style="color:#a34e27;font-weight:700">實景招牌位置｜現行聚會地址待核實，請勿僅依此模型前往聚會。</p>' : MODEL[a.id]?.status === 'venue-unverified' ? '<p class="note" style="color:#a34e27;font-weight:700">公開地址已核對｜實際聚會位置未確認，相關實景外觀僅供參考；暫停打卡及導航。</p>' : ''}${MODEL[a.id] ? `<a class="mdl" href="/lampstand/${MODEL[a.id].page}">${MODEL[a.id].img ? `<img loading="lazy" src="/lampstand/${MODEL[a.id].img}" alt="">` : ''}<span>${noLocation?'查看場址查核資料與圖卡 ›':'細看 3D 模型 ›'}<small>${esc(MODEL[a.id].note)}</small></span></a>` : ''}
    ${S.on ? `<div class="glow">${flames(h.lamps)}<small>${!noLocation&&reach(a.id) ? `我在這裏照亮周圍 ${reach(a.id).toFixed(1)} 公里。` : ''}${!allowed?(noLocation?'此處僅保留既有紀錄':'此處僅保留舊址紀錄'):h.lamps ? nx ? `再 ${nx - h.xp} 點，多亮一盞` : '七盞燈都亮了' : '還沒有人點亮，等你點第一盞'}</small></div><div class="nums"><div><b>${h.v}</b>次打卡</div><div><b>${h.p}</b>次禱告</div><div><b>${h.n}</b>人</div></div>` : ''}
    ${mine || visits[a.id] ? `<small>你打卡 ${mine ? mine.v : 1} 次${mine && mine.p ? `、禱告 ${mine.p} 次` : ''}${visits[a.id] ? `，第一次到訪 ${esc(visits[a.id])}` : ''}</small>` : ''}
    ${can ? `<button id="pray" class="pray"><i></i><span>按住 10 秒，為這裏禱告</span></button><small class="v">七燈臺就是七個召會。（啟一20）</small>` : allowed && S.on && !S.me ? signIn() : ''}
    <p class="msg" aria-live="polite">${esc(msg || (!allowed ? '現行聚會地址待核：暫停新增打卡及遊戲點燈，既有足跡保留。' : t === 'visit' ? '今天已經在這裏打過卡了，明天再來' : t === 'pray' ? '今天已經為這裏禱告過。到現場還可以打卡' : ''))}</p>
    ${allowed && typeof Loot === 'object' && Loot.can(a.id) ? '<button class="btn gold wide" id="h-spin">轉動金燈臺</button>' : ''}${noLocation ? '' : `${allowed && t !== 'visit' ? '<button class="btn gold wide" id="here">我在現場，打卡</button>' : ''}<div class="hacts">${allowed && t === 'visit' ? '<div><b>同伴</b><button class="btn" id="h-near">誰同在這裏</button></div>' : ''}<div><b>在地圖上</b><button class="btn" id="orbit">環繞</button><button class="btn" id="h-fly">低空飛過來</button></div><div><b>到外面看</b><a class="btn ext" target="_blank" rel="noopener" href="${allowed ? 'https://www.google.com/maps/dir/?api=1&destination=' : 'https://www.google.com/maps/search/?api=1&query='}${a.y},${a.x}">${allowed ? '導航 ↗' : '實景參考位置 ↗'}</a><a class="btn ext" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${a.y},${a.x}">附近街景 ↗</a></div>${MODEL[a.id] ? `<div><b>分享</b><a class="btn ext" target="_blank" rel="noopener" href="${/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'https://line.me/R/share?text=' + encodeURIComponent(a.names[0] + '｜看見金燈臺\n' + 'https://bible-timemap.pages.dev/lampstand/' + MODEL[a.id].page) : 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent('https://bible-timemap.pages.dev/lampstand/' + MODEL[a.id].page) + '&text=' + encodeURIComponent(a.names[0] + '｜看見金燈臺')}">LINE ↗</a><a class="btn ext" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://bible-timemap.pages.dev/lampstand/' + MODEL[a.id].page)}">Facebook ↗</a><a class="btn" href="/lampstand/${MODEL[a.id].page}?share=1">環景影片</a></div>` : ''}</div>`}<div id="rv"></div>`; Reviews.mount(a.id);
    const b = q('pray'); if (b) { const s = e => { if (e.type === 'keydown' && (e.repeat || ![' ', 'Enter'].includes(e.key))) return; e.preventDefault(); if (e.pointerId != null) b.setPointerCapture(e.pointerId); if (!hold) { t0 = performance.now(); hold = requestAnimationFrame(tick); } }; b.onpointerdown = b.onkeydown = s; b.onpointerup = b.onpointercancel = b.onkeyup = b.onblur = halt; b.oncontextmenu = e => e.preventDefault(); }
    if (q('h-spin')) q('h-spin').onclick = () => { q('hall').close(); Loot.open(a.id); };
    if(q('h-fly'))q('h-fly').onclick = () => { q('hall').close(); if (mode !== 1) show(1); Route.to(a.id); };
    if(q('orbit'))q('orbit').onclick = () => { q('hall').close(); if (mode !== 1) show(1); orbit(a); };
    const nb = q('h-near'); if (nb) nb.onclick = () => { q('hall').close(); Friends.here(a.id); };
    const g = q('here'); if (g) g.onclick = () => { q('hall').close(); q('gps').click(); };
  }
  function halt() { if (!hold) return; cancelAnimationFrame(hold); hold = 0; const b = q('pray'); if (b) { b.firstElementChild.style.width = 0; b.lastElementChild.textContent = '按住 10 秒，為這裏禱告'; } }
  async function tick(t) {
    const b = q('pray'); if (!b || !q('hall').open) return halt(); const k = Math.max(0, t - t0) / HOLD; b.firstElementChild.style.width = Math.min(100, k * 100) + '%'; b.lastElementChild.textContent = k < 1 ? `禱告中，還有 ${Math.ceil((1 - k) * 10)} 秒` : '阿們';
    if (k < 1) { hold = requestAnimationFrame(tick); return; } hold = 0; b.disabled = true; const a = now;
    try { const [c, d] = await send(a.id, 'pray'); if (c === 200) ignite(a.id); if (now === a) draw(c === 200 ? `阿們。這裏的光 +${3 + (d.me.halls[a.id].v + d.me.halls[a.id].p === 1 ? 20 : 0)}，你的經驗值 +${d.gain}${typeof Siege === 'object' ? Siege.logged(a.id, d.siege) : ''}` : c === 429 ? '今天已經為 40 個會所禱告，明天再繼續' : c === 409 ? '' : '沒有記到，請再試一次'); } catch { if (now === a) draw('網路不通，沒有記到，請再試一次'); }
  }

  // ---- 排行榜 ----
  let range = 'week', by = 'v', who = 'halls', cache = {};
  async function rank() {
    const box = q('rank-list'); document.querySelectorAll('[data-range]').forEach(b => b.setAttribute('aria-pressed', b.dataset.range === range)); document.querySelectorAll('[data-by]').forEach(b => b.setAttribute('aria-pressed', b.dataset.by === by));
    document.querySelectorAll('[data-who]').forEach(b => b.setAttribute('aria-pressed', b.dataset.who === who)); q('by').hidden = q('rank-note').hidden = who === 'people'; q('rank').dataset.who = who; q('rank').dataset.range = range; if (who === 'people') return Reviews.people(range); const key = range; if (!cache[key]) { box.textContent = '正在讀取…'; try { const [c, d] = await api('state?range=' + key); if (c !== 200) throw 0; cache[key] = d.halls; } catch { box.textContent = '現在連不上排行榜，請稍後再試'; return; } } if (key !== range || who !== 'halls') return;
    const L = Object.entries(cache[key]).filter(([id, h]) => h[by] > 0 && hallOf.has(id)).sort((a, b) => b[1][by] - a[1][by] || b[1].xp - a[1].xp).slice(0, 50); box.replaceChildren();
    if (!L.length) { box.textContent = by === 'v' ? '這段時間還沒有人打卡，去點亮第一盞吧' : '這段時間還沒有記錄'; return; }
    let no = 0, prev = null; L.forEach(([id, h], i) => { if (h[by] !== prev) { no = i + 1; prev = h[by]; } const a = hallOf.get(id), b = document.createElement('button'); b.className = 'rk' + (no < 4 ? ' top' : ''); b.innerHTML = `<b>${no}</b><span>${esc(a.names[0])}<small>${flames((of(id) || h).lamps)}${(S.stars || {})[id] ? ` ★ ${S.stars[id][0].toFixed(1)}` : ''}${visits[id] ? ' 去過' : ''}</small></span><em>${h[by]}<small>${{ v: '次打卡', p: '次禱告', xp: '點光' }[by]}</small></em>`; b.onclick = () => { q('rank').close(); if(MODEL[id]?.noLocation)return open(id);go(a.x, a.y, 16.4, 55); setTimeout(() => open(id), 1700); }; box.append(b); });
  }
  E.start = () => { q('acct').onclick = () => { endPilot(); cancel(); account(); }; q('rankb').onclick = () => { endPilot(); cancel(); cache = {}; q('rank').showModal(); rank(); }; document.querySelectorAll('[data-range]').forEach(b => b.onclick = () => { range = b.dataset.range; rank(); }); document.querySelectorAll('[data-who]').forEach(b => b.onclick = () => { who = b.dataset.who; rank(); }); document.querySelectorAll('[data-by]').forEach(b => b.onclick = () => { by = b.dataset.by; rank(); }); q('hall').onclose = halt; card(); load(); addEventListener('online', load); document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); }); setInterval(() => { if (!document.hidden && S.on) api('state').then(([c, d]) => { if (c === 200) { S.halls = d.halls; redraw(); } }).catch(() => {}); }, 60000); const u = new URL(location.href); if (u.searchParams.has('auth_notice')) { u.searchParams.delete('auth_notice'); history.replaceState(null, '', u); tip('綁定完成'); } if (u.searchParams.has('auth_error')) { u.searchParams.delete('auth_error'); history.replaceState(null, '', u); tip('沒有登入成功，請再試一次'); } };
  Object.defineProperty(E, 'now', { get: () => q('hall').open && now ? now.id : null }); E.refresh = () => { if (q('hall').open && now && !hold) draw(); };
  return Object.assign(E, { async pray(hall) { const [c, d] = await send(hall, 'pray'); if (c === 200) ignite(hall); return c === 200 ? d : null; }, S, redraw, glow, lamps, of, open, visit, visitedToday, load });
})();
