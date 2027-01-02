// 預先下載：把模型、臺灣的底圖和現在這一帶的街道先存進手機，用的時候不必再等。存在 seen-pack，網站改版也不會清掉。
// 圖磚用自己的名字存（/lamp/_t/…），sw.js 照同一個名字找。
const Pack = (() => {
  const q = id => document.getElementById(id), BOX = 'seen-pack', KEY = 'lampstand.tw.pack', DEM = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/', MB = n => n < 1048576 ? '不到 1 MB' : `約 ${Math.round(n / 1048576)} MB`, can = 'caches' in window && 'serviceWorker' in navigator;
  // 一張圖磚大約多大（KB）：[街道, 地形]
  const KB = { 5: [90, 70], 6: [95, 70], 7: [100, 65], 8: [90, 80], 9: [81, 92], 10: [85, 74], 11: [82, 43], 12: [82, 37], 13: [64, 24], 14: [331, 90] };
  const at = (x, y, z) => { const n = 2 ** z, r = y * Math.PI / 180; return [Math.floor((x + 180) / 360 * n), Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n)]; };
  let list = null, run = null; const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, save = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* 下次再問一次而已 */ } };
  const ofm = () => { try { const t = m.getSource('ofm').serialize().tiles[0]; return t.includes('/none/') ? null : t; } catch { return null; } };
  function tiles(set) { const T = ofm(), out = []; for (const k of set) { const [z, x, y] = k.split('/'), s = KB[z] || [90, 70]; if (T) out.push([T.replace('{z}', z).replace('{x}', x).replace('{y}', y), s[0] * 1024, `/lamp/_t/ofm/${k}`]); out.push([`${DEM}${k}.png`, s[1] * 1024, `/lamp/_t/dem/${k}`]); } return out; }
  const around = () => { const c = m.getCenter(), S = new Set(), dx = 4 / 101, dy = 4 / 111; for (const z of [13, 14]) { const [x0, y0] = at(c.lng - dx, c.lat + dy, z), [x1, y1] = at(c.lng + dx, c.lat - dy, z); for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) S.add(`${z}/${x}/${y}`); } return S; };
  async function plan(want) {
    list = list || await (await fetch('pack.json', { cache: 'no-cache' })).json(); const A = { models: list.models, map: [], here: [] };
    if (m && ready) { const S = new Set(list.land); for (const h of activeHalls) for (const z of [10, 11, 12]) S.add(`${z}/${at(h.x, h.y, z).join('/')}`); A.map = [...list.map, ...tiles(S)]; if (mode === 1 && m.getZoom() > 9) A.here = tiles(around()); } else A.map = list.map;
    const have = new Set((await (await caches.open(BOX)).keys()).map(r => { const u = new URL(r.url); return decodeURI(u.pathname) + u.search; })), R = {}; for (const k in A) { const L = A[k].map(([u, s, n]) => [u, s, n || u]), need = L.filter(f => !have.has(f[2])); R[k] = { all: L.reduce((a, f) => a + f[1], 0), need: need.reduce((a, f) => a + f[1], 0), files: need }; }
    return want ? want.flatMap(k => R[k].files) : R;
  }
  // 六條線同時下載；先讓正在看的畫面用網路。停下來或斷線，下次從缺的接着下載
  async function start(want, tell) {
    if (run) return run.end; const job = { stop: false }; run = job; let lock = null; try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); lock = await navigator.wakeLock.request('screen'); } catch { /* 沒有就算了 */ }
    job.end = (async () => { const files = await plan(want), box = await caches.open(BOX), all = files.reduce((a, f) => a + f[1], 0); let i = 0, done = 0, bad = 0, full = false;
      const line = async () => { while (i < files.length && !job.stop && !full) { const [u, s, n] = files[i++]; try { const r = await fetch(u, { priority: 'low' }); const none = r.status === 404 && /\/ofm\//.test(n); if (!r.ok && !none) throw Error(r.status); if (r.ok) await box.put(n, r.redirected ? new Response(await r.blob(), { headers: r.headers }) : r); else await box.put(n, new Response(null, { status: 204 })); } catch (e) { bad++; if (e && e.name === 'QuotaExceededError') full = true; else if (!navigator.onLine) job.stop = true; } done += s; tell && tell(done, all); } };
      await Promise.all(Array.from({ length: 6 }, line)); return { bad, full, stopped: job.stop }; })().finally(() => { run = null; try { lock && lock.release(); } catch { /* 沒關係 */ } });
    return job.end;
  }
  const NAME = { models: ['會所 3D 模型', '每一座打開就看得到，分享影片也更快'], map: ['全臺地圖', '山、海岸、道路，拉近拉遠不用等'], here: ['現在這一帶的街道', '地圖中間四公里，房子和巷弄'] };
  async function draw(msg = '') {
    const el = q('pack-in'); if (!can) { el.innerHTML = '<p>這個瀏覽器不能先存起來，請用 Chrome、Safari 打開。</p>'; return; }
    el.innerHTML = '<p>正在算要下載多少…</p>'; let R; try { R = await plan(); } catch { el.innerHTML = '<p>要連上網路才能下載，連好再試一次。</p>'; return; }
    const keys = ['models', 'map', 'here'].filter(k => R[k].all), left = keys.filter(k => R[k].need), any = keys.some(k => R[k].need < R[k].all);
    el.innerHTML = `${msg ? `<p class="msg">${msg}</p>` : ''}${keys.map(k => `<label class="pk"><input type="checkbox" value="${k}" ${R[k].need ? 'checked' : 'checked disabled'}><span><b>${NAME[k][0]}</b><small>${NAME[k][1]}</small></span><i>${R[k].need ? MB(R[k].need) : '存好了'}</i></label>`).join('')}${R.here.all ? '' : '<p class="note">想先存某一帶的街道，先把地圖移到那裏、拉近，再回來這裏下載。</p>'}${left.length ? '<button class="btn gold wide" id="pk-go"></button>' : '<p class="note">這些都存好了，打開就能用。</p>'}${any ? '<button class="btn" id="pk-del">清掉存下來的</button>' : ''}<p class="note">建議用 Wi-Fi。下載的時候可以照常看地圖，只要不關掉這一頁。</p>`;
    const pick = () => [...el.querySelectorAll('input:checked:not(:disabled)')].map(i => i.value), sum = () => { if (!q('pk-go')) return; const n = pick().reduce((a, k) => a + R[k].need, 0); q('pk-go').disabled = !n; q('pk-go').textContent = n ? `開始下載（${MB(n)}）` : '請先選一項'; }; sum(); el.onchange = sum;
    if (q('pk-go')) q('pk-go').onclick = () => go(pick()); if (q('pk-del')) q('pk-del').onclick = async e => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = '確定清掉？打卡和圖鑑不受影響'; return; } await caches.delete(BOX); save({}); draw('清掉了。'); };
  }
  async function go(want) {
    if (!want.length) return; save({ want }); const el = q('pack-in'); el.innerHTML = '<p class="msg" role="status" id="pk-t">正在下載…</p><progress id="pk-p" max="1" value="0"></progress><button class="btn" id="pk-stop">先停下來</button><p class="note">可以關掉這個視窗，繼續看地圖；不要關掉這一頁。</p>'; q('pk-stop').onclick = () => { if (run) run.stop = true; };
    const pill = q('pack-pill'); pill.hidden = false; const say = (a, b) => { const p = b ? a / b : 1; pill.textContent = `下載中 ${Math.floor(p * 100)}%`; if (q('pk-p')) { q('pk-p').value = p; q('pk-t').textContent = `下載中 ${Math.floor(p * 100)}%（${MB(b - a)}還沒好）`; } };
    let r; try { r = await start(want, say); } catch { r = { bad: 1 }; } pill.hidden = true; if (!r.stopped && !r.full && !r.bad) save({ want, done: 1 });
    const t = r.full ? '手機的空間不夠，存到一半停下來了。' : r.stopped ? '先停在這裏，下次會接着下載。' : r.bad ? `有 ${r.bad} 個檔案沒下載到，再按一次會補上。` : '都下載好了。'; if (q('pack').open) draw(t); else tip(t);
  }
  const open = () => { q('pack').showModal(); if (!run) draw(); };
  // 上次下載到一半的：打開地圖以後自動接着下載；用行動網路或省流量的時候不動
  function resume() { const s = saved(), c = navigator.connection; if (!can || !s.want || s.done || run || !navigator.onLine || c && (c.saveData || c.type === 'cellular')) return; const w = s.want.filter(k => k !== 'here'); if (w.length) go(w); }
  q('m-pack').onclick = () => { q('menu').close(); open(); }; q('w-pack').onclick = open; q('pack-pill').onclick = open; q('w-pack').hidden = !can;
  setTimeout(() => { if (ready) resume(); }, 12000);
  return { open, plan, start, resume, get busy() { return Boolean(run); } };
})();
