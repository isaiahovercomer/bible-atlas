// 設定飛行路線：選起點、中途、終點和高度，照真的街道低空飛一趟
const Route = (() => {
  const q = s => document.getElementById(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';'), KEY = 'lampstand.tw.flight', norm = s => s.replaceAll('臺', '台').replaceAll('巿', '市');
  let P = [null, null], how = 'foot', bar = 43, at = 0, pickMap = false, busy = false; try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { how = s.how === 'car' ? 'car' : 'foot'; if (s.bar >= 0 && s.bar <= 100) bar = s.bar; } } catch {}
  const metres = b => { const v = 10 * 60 ** (b / 100); return v < 30 ? Math.round(v) : v < 100 ? Math.round(v / 5) * 5 : Math.round(v / 10) * 10; }, save = () => { try { localStorage.setItem(KEY, JSON.stringify({ how, bar })); } catch {} }, hall = a => ({ x: a.x, y: a.y, name: a.names[0] });
  const setHigh = b => { bar = +b; q('r-high').value = q('high-r').value = bar; q('r-h').textContent = metres(bar) + ' 公尺'; Cruise.height(metres(bar)); save(); };
  function draw(msg = '') {
    q('r-list').innerHTML = P.map((p, i) => `<div class="wp"><i>${i ? i === P.length - 1 ? '終點' : '第 ' + i + ' 站' : '起點'}</i><button class="btn" data-i="${i}">${p ? esc(p.name) : '選地點'}</button>${P.length > 2 ? `<button class="btn x" data-x="${i}" aria-label="拿掉這一站">×</button>` : ''}</div>`).join(''); q('r-add').hidden = P.length >= 8; q('r-msg').textContent = msg; q('r-go').disabled = busy; q('r-go').textContent = busy ? '正在規劃路線…' : '開始飛';
    q('r-how').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.how === how)); q('r-list').querySelectorAll('[data-i]').forEach(b => b.onclick = () => choose(+b.dataset.i)); q('r-list').querySelectorAll('[data-x]').forEach(b => b.onclick = () => { P.splice(+b.dataset.x, 1); draw(); });
  }
  function open() { if (typeof m === 'undefined' || !m || !ready) return tip('地圖準備中'); if (mode !== 1) show(1); if (Cruise.S.auto) { cancel(); Cruise.manual(); } setHigh(bar); draw(); if (!q('route').open) q('route').showModal(); }
  function choose(i) { at = i; q('pick-t').textContent = i ? i === P.length - 1 ? '選終點' : '選中途的地點' : '選起點'; q('pick-q').value = ''; list(); q('pick').showModal(); }
  function list() { const k = norm(q('pick-q').value.trim()), c = m.getCenter(), o = { x: c.lng, y: c.lat }, L = mappedHalls.filter(a => !k || norm([...a.names, ...a.addr, ...Catalog.words(a)].join(' ')).includes(k)).map(a => [distance(o, a), a]).sort((a, b) => a[0] - b[0]).slice(0, 40); q('pick-list').innerHTML = (k ? '' : '<p class="grp">離畫面中央最近的會所</p>') + L.map(([, a]) => `<button class="rk" data-h="${a.id}"><span>${esc(a.names[0])}<small>${esc(a.addr[0])}</small></span></button>`).join('') || '<p>沒有符合的，換個字找找看。</p>'; q('pick-list').querySelectorAll('[data-h]').forEach(b => b.onclick = () => put(hall(mappedHalls.find(h => h.id === b.dataset.h)))); }
  function put(p) { P[at] = p; q('pick').close(); draw(); if (!q('route').open) q('route').showModal(); }
  // 在地圖上點：先收起視窗，點到了再打開
  function take(l) { if (!pickMap) return false; pickMap = false; const p = { x: l.lng, y: l.lat }, near = mappedHalls.map(a => [distance(p, a), a]).sort((a, b) => a[0] - b[0])[0]; put(near[0] < 60 ? hall(near[1]) : { ...p, name: `地圖上的點（${near[1].names[0]}附近）` }); return true; }
  async function go_() {
    if (P.some(p => !p)) return draw('先把每一站都選好'); let km = 0; for (let i = 1; i < P.length; i++) { const d = distance(P[i - 1], P[i]); if (d < 15) return draw('有兩站在同一個地方，換一個看看'); km += d / 1000; } if (km > 450) return draw('這條路線太長了，請短一點'); busy = true; draw();
    let d = null; try { const r = await fetch(`/api/lamp/route?how=${how}&p=${P.map(p => p.x.toFixed(5) + ',' + p.y.toFixed(5)).join(';')}`); d = await r.json(); if (!r.ok) throw d; } catch (e) { busy = false; return draw(e && e.error === 'no_route' ? '這幾個地點之間找不到路，換一個看看' : e && e.error === 'too_many' ? e.wait > 120 ? '今天規劃的路線很多了，明天再試' : '規劃得太快了，等一分鐘再試' : navigator.onLine ? '現在規劃不了路線，過一會兒再試' : '要連上網路才能規劃路線'); }
    busy = false; if (d.line.length < 2) return draw('這幾個地點之間找不到路，換一個看看'); q('route').close(); const e = P[P.length - 1]; Cruise.fly(d.line, `飛往 ${e.name}`, e.name); return d;
  }
  // 附近走一圈：離畫面中央最近的四處，照順時針排，繞回第一處
  function round() { const c = m.getCenter(), o = { x: c.lng, y: c.lat }, L = []; for (const [, a] of mappedHalls.map(a => [distance(o, a), a]).sort((a, b) => a[0] - b[0])) { if (L.every(b => distance(a, b) > 150)) L.push(a); if (L.length === 4) break; } const X = L.reduce((s, a) => s + a.x, 0) / 4, Y = L.reduce((s, a) => s + a.y, 0) / 4; L.sort((a, b) => Math.atan2(a.x - X, a.y - Y) - Math.atan2(b.x - X, b.y - Y)); P = [...L, L[0]].map(hall); draw('排好了，按「開始飛」'); }
  q('way').onclick = open; q('r-add').onclick = () => { P.splice(P.length - 1, 0, null); draw(); choose(P.length - 2); }; q('r-round').onclick = round; q('r-how').onclick = e => { const b = e.target.closest('[data-how]'); if (b) { how = b.dataset.how; save(); draw(); } }; q('r-go').onclick = go_; q('r-high').oninput = q('high-r').oninput = e => setHigh(e.target.value); q('stop-r').onclick = () => Cruise.drop(); q('pick-q').oninput = list;
  q('pick-map').onclick = () => { q('pick').close(); q('route').close(); pickMap = true; tip('點一下地圖，選這一站'); };
  q('pick-me').onclick = e => { const b = e.target; b.disabled = true; navigator.geolocation ? navigator.geolocation.getCurrentPosition(p => { b.disabled = false; put({ x: p.coords.longitude, y: p.coords.latitude, name: '我的位置' }); }, x => { b.disabled = false; tip(x.code === 1 ? '沒有允許定位，可以在瀏覽器設定打開' : '現在定位不到，請再試一次'); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }) : tip('這個瀏覽器不能定位'); };
  setHigh(bar);
  // 從會所卡直接設成終點
  return { open, take, to(id) { if(MODEL[id]?.noLocation)return tip('場址待核');P = [P[0], hall(mappedHalls.find(h => h.id === canonicalHallId(id)))]; open(); }, get S() { return { P, how, bar, metres: metres(bar) }; } };
})();
