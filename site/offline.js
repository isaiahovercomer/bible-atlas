/* 離線包：把全站（關卡、人物、擂台、經文）存進手機。清單 offline.json 由 scripts/offline_manifest.py 產生。設計見 docs/OFFLINE.md。 */
(() => {
  const PACK = 'ba-offline', KEY = 'ba.offline.v1', IL = 'https://cdn.jsdelivr.net/gh/isaiahovercomer/interlinear-bible@main/data/'; let run = null;
  const have = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }, put = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} };
  const list = async () => { const r = await fetch('offline.json', { cache: 'no-store' }); if (!r.ok) throw new Error('manifest'); return r.json(); };
  // 回 {total, need, files}；files 是還缺的或有變的
  async function check() { const m = await list(), h = have() || {}, box = await caches.open(PACK), held = new Set((await box.keys()).map(r => decodeURI(new URL(r.url).pathname))), at = p => new URL(p, location.href).pathname, l = m.files.filter(([p, v]) => h[p] !== v || !held.has(at(p))); return { v: m.v, all: m.files, total: m.files.reduce((a, f) => a + f[2], 0), need: l.reduce((a, f) => a + f[2], 0), files: l }; }
  async function get(p, tries = 3) { const u = p.startsWith('_rcv-') ? IL + p.slice(1) : p; for (let i = 0; ; i++) { try { const r = await fetch(u, p.startsWith('_') ? {} : { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status); return new Response(await r.blob(), { status: 200, headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream' } }); } catch (e) { if (i >= tries - 1) throw e; await new Promise(q => setTimeout(q, 700 * (i + 1))); } } }
  function start(tell) {
    if (run) return run; return run = (async () => {
      const c = await check(), box = await caches.open(PACK), h = have() || {}, q = c.files.slice(); let got = 0, bad = 0; try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
      const one = async () => { for (let f; (f = q.shift());) { try { await box.put(f[0], await get(f[0])); h[f[0]] = f[1]; } catch (e) { bad++; if (e && e.name === 'QuotaExceededError') { q.length = 0; } } got += f[2]; tell && tell(got, c.need); put(h); } }; await Promise.all([one(), one(), one(), one()]);
      const keep = new Set(c.all.map(f => f[0])); for (const p in h) if (!keep.has(p)) { await box.delete(p); delete h[p]; } h.v = c.v; put(h); return { bad, need: c.need };
    })().finally(() => { run = null; });
  }
  const drop = async () => { await caches.delete(PACK); try { localStorage.removeItem(KEY); } catch (e) {} };
  const mb = n => (n / 1048576).toFixed(n < 1048576 ? 1 : 0) + ' MB', ok = 'caches' in window && 'serviceWorker' in navigator;
  async function mount(el, zh) {
    if (!el) return; const T = (a, b) => zh ? a : b, show = (t, s, b, p) => { el.innerHTML = `<b>${T('預先下載', 'Download ahead')}</b><span>${t}</span>${p == null ? '' : `<div class="obar"><i style="width:${p}%"></i></div>`}<div class="obt">${b || ''}</div>`; };
    if (!ok) return show(T('這個瀏覽器不能存離線資料。', 'This browser cannot keep offline data.')); const h = have();
    const go = async () => { show(T('準備中……', 'Preparing…'), '', '', 0); try { const r = await start((a, b) => { if (el.isConnected) show(T(`下載中 ${mb(a)}／${mb(b)}，請不要關掉這一頁`, `Saving ${mb(a)} of ${mb(b)}; keep this page open`), '', '', a / b * 100); }); if (r.bad) show(T(`還有 ${r.bad} 個檔案沒存成，再按一次就會接着下載。`, `${r.bad} files did not save. Press again to go on.`), '', `<button data-off="go">${T('接着下載', 'Go on')}</button>`); else mount(el, zh); } catch (e) { show(T('連不上網路，請稍後再試。', 'No connection. Try again later.'), '', `<button data-off="go">${T('再試', 'Try again')}</button>`); } };
    el.onclick = e => { const b = e.target.closest('[data-off]'); if (!b) return; e.stopPropagation(); if (b.dataset.off === 'go') go(); else if (b.dataset.off === 'ask') show(T('清掉以後，沒有網路就不能玩。過關紀錄不會刪。', 'Without it you cannot play offline. Your progress is not touched.'), '', `<button data-off="drop">${T('清掉', 'Remove')}</button><button data-off="no">${T('留着', 'Keep')}</button>`); else if (b.dataset.off === 'drop') drop().then(() => mount(el, zh)); else mount(el, zh); };
    if (run) { return go(); } let c = null; try { c = await check(); } catch (e) {} const rm = `<button data-off="ask">${T('清掉', 'Remove')}</button>`;
    if (!c) return show(h ? T('已存好，現在沒有網路也可以玩；過關紀錄先存在手機，連上網再和帳號同步。', 'Saved. You can play without a connection; your progress is kept here and synced once you are online.') : T('要連上網才能下載。', 'Connect to the internet to download it.'));
    if (!h) return show(T(`約 ${mb(c.total)}。存好以後，全部關卡、人物、擂台沒有網路也能玩、能過關；連上網再和帳號同步。建議用 Wi-Fi。`, `About ${mb(c.total)}. Afterwards every scene, person and the arena work without a connection, and your progress syncs when you are back online. Wi-Fi is best.`), '', `<button data-off="go">${T('下載', 'Download')}</button>`);
    if (c.files.length) return show(T(`有新的內容，要補 ${mb(c.need)}。`, `New content: ${mb(c.need)} to add.`), '', `<button data-off="go">${T('補上', 'Update')}</button>${rm}`); show(T(`已存好（${mb(c.total)}），沒有網路也可以玩。`, `Saved (${mb(c.total)}). You can play without a connection.`), '', rm);
  }
  // 存過的人：每次打開網站，連得上網就在背後補有變的檔案
  if (ok && have()) addEventListener('load', () => setTimeout(() => { if (navigator.onLine) start().catch(() => {}); }, 6000));
  window.OFFLINE = { check, start, drop, mount, have };
})();
