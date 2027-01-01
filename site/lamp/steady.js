// 圖資卡住、手機收走圖形記憶體時，讓地圖自己恢復；也給人按的「重新載入」
const Steady = (() => {
  const KEEP = 'lampstand.tw.view', q = s => document.getElementById(s); let since = 0, tries = 0, tapped = 0, lost = 0, held = false;
  // 整頁重開，回到原來看的地方
  function restart() {
    try { if (m && ready && mode === 1) { const c = m.getCenter(); sessionStorage.setItem(KEEP, JSON.stringify({ c: [c.lng, c.lat], z: m.getZoom(), p: m.getPitch(), b: m.getBearing(), t: Date.now() })); } } catch { /* 回不到原地也沒關係 */ }
    location.reload();
  }
  // 只把圖資丟掉重抓；卡住的連線會一起取消
  function again() { if (!m || !m.style) return; const S = m.style.sourceCaches || {}; for (const k in S) if (S[k].getSource().type !== 'geojson') S[k].clearTiles(); since = Date.now(); m.triggerRepaint(); for (const k in S) try { S[k].update(m.transform, m.terrain); } catch { /* 下一次畫面會補 */ } }
  function tap() { if (fresh) return restart(); if (!navigator.onLine) return tip('現在沒有網路，連上以後會自己載入'); if (!m || !ready || bad() || Date.now() - tapped < 20000) return restart(); tapped = Date.now(); tries = 0; again(); tip('正在重新載入圖資…'); }
  const bad = () => { try { return m.painter.context.gl.isContextLost(); } catch { return false; } };
  const waiting = () => { const S = m.style && m.style.sourceCaches; if (!S) return false; for (const k in S) for (const t of Object.values(S[k]._tiles)) if (t.state === 'loading' || t.state === 'errored' && t.aborted !== true && k === 'relief') return true; return false; };
  // 圖形記憶體被收走：先等系統自己還回來，還回來或三秒還沒有，都重開，因為貼圖和立體模型都要重新放進去
  function gone() { if (held) return; held = true; const go_ = () => { if (document.hidden) return document.addEventListener('visibilitychange', go_, { once: true }); let n = []; try { n = JSON.parse(sessionStorage.getItem('lampstand.tw.again') || '[]').filter(t => Date.now() - t < 120000); } catch { /* 沒關係 */ } if (n.length >= 2) { held = false; lost = 1; return show_('地圖畫面中斷了'); } try { sessionStorage.setItem('lampstand.tw.again', JSON.stringify([...n, Date.now()])); } catch { /* 沒關係 */ } restart(); }; setTimeout(go_, 600); }
  const show_ = t => { q('slow').hidden = !t; if (t && q('slow-t').textContent !== t) q('slow-t').textContent = t; };
  // 出了新版：放一顆按鈕，不打斷正在看的人
  let fresh = false; if (navigator.serviceWorker) { const had = Boolean(navigator.serviceWorker.controller), on = async () => { if (fresh) return; try { const t = await (await fetch('./')).text(); if (t.includes('id=ver>' + q('ver').textContent + '<')) return; } catch { return; } if (fresh) return; fresh = true; show_('有新版本'); q('slow-b').textContent = '更新'; }; navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'fresh') on(); }); navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) on(); }); }
  setInterval(() => {
    if (document.hidden) { since = 0; return; } if (lost || fresh) return; if (!m) return; if (!m._steady) { m._steady = true; m.getCanvas().addEventListener('webglcontextlost', gone); } if (bad()) return gone();
    if (mode !== 1 || typeof Cruise === 'object' && Cruise.S.open) return show_(''); if (!navigator.onLine) return show_('');
    if (!waiting()) { since = 0; tries = 0; return show_(''); } since ||= Date.now(); const s = Date.now() - since; if (s > 6000) show_('圖資載入比較慢'); if (s > 15000 && tries < 3) { tries++; again(); }
  }, 1000);
  addEventListener('online', () => { if (m && ready) again(); }); document.addEventListener('visibilitychange', () => { since = 0; });
  // 重開以後回到原地
  let back = null; try { back = JSON.parse(sessionStorage.getItem(KEEP)); sessionStorage.removeItem(KEEP); } catch { /* 從頭開始 */ }
  if (back && Date.now() - back.t < 60000) { const t = setInterval(() => { if (!ready) return; clearInterval(t); show(1); cancel(); m.jumpTo({ center: back.c, zoom: back.z, pitch: back.p, bearing: back.b }); }, 120); }
  // 從地圖點去看模型（或圖庫），記住看到哪裏；回來時接着看，不要從地球重新開始
  const FROM = 'lampstand.tw.from';
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="/lampstand/"]'); if (!a || !m || !ready || mode !== 1) return; try { const c = m.getCenter(); sessionStorage.setItem(FROM, JSON.stringify({ c: [c.lng, c.lat], z: m.getZoom(), p: m.getPitch(), b: m.getBearing(), hall: Social.now, t: Date.now() })); } catch { /* 沒記到就從會所的位置看 */ } });
  const here = new URL(location.href), page = here.searchParams.get('model'), again_ = here.searchParams.has('back'), nav = performance.getEntriesByType('navigation')[0];
  if (page !== null || again_ || nav && nav.type === 'back_forward') {
    let from = null; try { from = JSON.parse(sessionStorage.getItem(FROM)); sessionStorage.removeItem(FROM); } catch { /* 沒有記錄 */ } if (from && Date.now() - from.t > 216e5) from = null;
    const id = page !== null ? (from && from.hall && MODEL[from.hall] && MODEL[from.hall].page === page ? from.hall : Object.keys(MODEL).find(k => MODEL[k].page === page)) : from && from.hall, a = id && halls.find(h => h.id === id), view = from && (page === null || from.hall === id) ? from : null;
    if (page !== null || again_) { here.searchParams.delete('model'); here.searchParams.delete('back'); history.replaceState(null, '', here); }
    if (a || view || again_) { q('welcome').style.visibility = 'hidden'; const t = setInterval(() => { if (!ready) return; clearInterval(t); q('welcome').style.visibility = ''; show(1); cancel(); if (view) m.jumpTo({ center: view.c, zoom: view.z, pitch: view.p, bearing: view.b }); else if (a && !(MODEL[a.id] && MODEL[a.id].noLocation)) m.jumpTo({ center: [a.x, a.y], zoom: 16.2, pitch: 50, bearing: 0 }); if (a) { Social.open(a.id); Social.load().then(Social.refresh, () => {}); } }, 120); }
  }
  addEventListener('pageshow', e => { if (e.persisted) try { sessionStorage.removeItem(FROM); } catch { /* 沒關係 */ } });
  // 左上角的圖示和名字：回到首頁（地球），不用整頁重載
  q('brand').onclick = e => { if (e.ctrlKey || e.metaKey || e.shiftKey || !ready) return; e.preventDefault(); document.querySelectorAll('dialog[open]').forEach(d => d.close()); if (mode !== 0) show(0); };
  q('slow-b').onclick = tap; q('m-again').onclick = () => { q('menu').close(); tap(); };
  return { tap, again, restart, waiting };
})();
