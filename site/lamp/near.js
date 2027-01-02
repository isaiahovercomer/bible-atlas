// 到我附近：定位以後直接飛到最近的會所，停在看得到外觀、也轉得動燈臺的高度；底下列出附近幾處，點哪一張就飛到哪一處。
// 位置只在手機上用來找會所，不送出去。
const Near = (() => {
  const q = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), say = d => d < 1000 ? [Math.max(10, Math.round(d / 10) * 10), '公尺'] : [(d / 1000).toFixed(d < 1e4 ? 1 : 0), '公里'];
  const DIR = ['北', '東北', '東', '東南', '南', '西南', '西', '西北'], toward = (a, b) => Math.atan2((b.x - a.x) * Math.cos(a.y * rad), b.y - a.y) / rad;
  const short = h => h.names[0].replace(/^.{2,4}?(?:市|縣)?召會(?=.)/, '');
  let me = null, list = [], on = null, run = 0, timer = 0;
  function dot_(at) { if (!dot) { const e = document.createElement('div'); e.className = 'me-dot'; dot = new maplibregl.Marker({ element: e }); } dot.setLngLat([at.x, at.y]).addTo(m); }
  // 正在找位置的畫面：大字，離得遠也看得清楚
  function seek(t, s = '', bad = false) { const el = q('seek'); el.hidden = false; el.classList.toggle('bad', bad); q('seek-t').textContent = t; q('seek-s').textContent = s; q('seek-again').hidden = !bad; q('seek-all').textContent = bad ? '看全臺灣' : '不等了，看全臺灣'; }
  const quiet = () => { q('seek').hidden = true; clearInterval(timer); };
  function start() {
    if (!navigator.geolocation || !isSecureContext) return tip('這個瀏覽器不能定位'); const id = ++run, t0 = Date.now(); close(); endPilot(); cancel(); seek('正在找你的位置', '手機問你的時候，請按「允許」'); clearInterval(timer);
    timer = setInterval(() => { if (run !== id) return clearInterval(timer); const s = Math.round((Date.now() - t0) / 1000); if (s > 5 && !me) seek('正在找你的位置', `已經找了 ${s} 秒。走到窗邊或室外會快一點`); }, 1000);
    locate((p, first) => {
      if (run !== id || ![p.coords.longitude, p.coords.latitude].every(Number.isFinite)) return; const at = { x: p.coords.longitude, y: p.coords.latitude, r: p.coords.accuracy }, moved = me ? distance(me, at) : Infinity; me = at;
      const go_ = () => { if (run !== id) return; if (!ready) return setTimeout(go_, 200); quiet(); if (first) arrive_(); else if (moved > 120 && on === list[0]?.h.id) arrive_(); else { dot_(me); rank(); draw_(); } }; if (first) seek('找到你了', `誤差約 ${Math.round(at.r)} 公尺，正在打開附近的地圖`); go_();
    }, e => { if (run !== id) return; clearInterval(timer); me = null; seek(e.code === 1 ? '沒有允許定位' : '現在找不到位置', e.code === 1 ? '請到瀏覽器的網站設定，把「位置」改成允許，再試一次' : '請確認手機的定位是打開的，走到窗邊或室外再試一次', true); });
  }
  function rank() { list = visitHalls.filter(h => !(MODEL[h.id] && MODEL[h.id].noLocation)).map(h => ({ h, d: distance(me, h) })).sort((a, b) => a.d - b.d).slice(0, 8); }
  function arrive_() { rank(); if (mode !== 1) { mode0(); } dot_(me); if (!list.length || list[0].d > 1e5) { tip('你現在不在臺灣附近，先看全臺灣'); return home(); } to(list[0].h.id); }
  // 從地球進來時不要先飛去看全臺再飛回來
  function mode0() { show(1); cancel(); }
  function to(id) {
    const a = list.find(x => x.h.id === id); if (!a) return; on = id; endPilot(); cancel(); const M = MODEL[id], w = M && Math.max(M.w || 30, M.d || 30), z = Math.max(16.4, 17.6 - Math.log2(Math.max(w || 30, 26) / 36)), b = M ? -(M.angle || 0) - 18 : toward(me, a.h);      // 有模型的對着正面，大小剛好看得到外觀
    const k = .00006 * 2 ** (17 - z), c = [a.h.x - Math.sin(b * rad) * k / Math.cos(a.h.y * rad), a.h.y - Math.cos(b * rad) * k];      // 會所放在畫面中間偏上，底下留給卡片
    const jump = m.getZoom() < 8; if (jump) m.jumpTo({ center: c, zoom: 13.2, pitch: 30, bearing: b }); fly(c, z, 58, b, jump ? 2600 : 2200); draw_(); q('near').hidden = false; document.querySelector('main').classList.add('nearing');
  }
  function draw_() {
    q('near-list').innerHTML = list.map(({ h, d }) => { const [n, u] = say(d), img = MODEL[h.id] && MODEL[h.id].img, cur = h.id === on; return `<button type="button" data-id="${esc(h.id)}" aria-pressed="${cur}">${img ? `<img src="/lampstand/${esc(img)}" alt="" loading="lazy">` : '<img src="192.png" alt="" class="plain">'}<span><b>${esc(short(h))}</b><em>${n}<small>${u}・${DIR[Math.round((toward(me, h) + 360) % 360 / 45) % 8]}方</small></em></span></button>`; }).join('');
    const a = list.find(x => x.h.id === on); if (!a) return; const near = a.d < 400, open = hallActionAllowed(a.h.id); q('near-do').innerHTML = `${near && open ? '<button type="button" class="btn gold" data-do="here">在這裏打卡</button>' : ''}<button type="button" class="btn${near && open ? '' : ' gold'}" data-do="card">看這個會所</button><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${a.h.y},${a.h.x}">導航 ↗</a>`;
    const c = q('near-list').querySelector('[aria-pressed=true]'); if (c) q('near-list').scrollTo({ left: c.offsetLeft - 12, behavior: 'smooth' });
  }
  function close() { q('near').hidden = true; on = null; document.querySelector('main').classList.remove('nearing'); }
  q('near-list').onclick = e => { const b = e.target.closest('[data-id]'); if (!b) return; if (b.dataset.id === on) Social.open(on); else to(b.dataset.id); };
  q('near-do').onclick = e => { const b = e.target.closest('[data-do]'); if (!b) return; if (b.dataset.do === 'here') q('gps').click(); else Social.open(on); };
  q('near-x').onclick = close; q('here-me').onclick = start; q('v-here').onclick = start; q('seek-again').onclick = start; q('seek-all').onclick = () => { run++; quiet(); if (mode !== 1) show(1); else home(); };
  q('pilot').addEventListener('click', close); q('v-all').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !q('seek').hidden) { run++; quiet(); } });
  return { short, start, close, to, get on() { return on; }, get list() { return list; } };
})();
