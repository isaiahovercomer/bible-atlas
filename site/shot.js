/* 一鍵截圖：各頁共用。SHOT.button(放在哪裏) 做出相機按鈕；SHOT.set({title, bare, before, after}) 設定這一頁。
   版面用 modern-screenshot（MIT）畫成圖；3D 畫面在同一幀先抄一份，否則會是空白。設計見 docs/SHOT.md。 */
(() => {
  'use strict';
  const here = document.currentScript.src.replace(/shot\.js.*$/, ''); let cfg = {}, busy = false, lib = null;
  const zh = () => { try { const q = new URLSearchParams(location.search).get('l') || localStorage.getItem('ba.lang') || navigator.language; return !document.documentElement.lang.startsWith('en') && (document.documentElement.lang.startsWith('zh') || /^zh/i.test(q)); } catch (e) { return true; } }, T = (a, b) => zh() ? a : b;
  const CAM = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3.200l1.600-2.500h6.400L16.800 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.200" r="3.600"/></svg>'.replace(/(\d\.\d)00/g, '$1');
  const css = document.createElement('style'); css.textContent = `.shotb{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;padding:0!important;border:1px solid rgba(255,255,255,.9);border-radius:50%!important;background:rgba(251,253,254,.95);color:#2b3135;box-shadow:0 2px 10px rgba(30,42,50,.28);cursor:pointer;touch-action:manipulation;flex:none}.shotb:disabled{opacity:.5}.shotb:focus-visible{outline:3px solid #1b5e9b;outline-offset:2px}
  #shot{position:fixed;inset:0;margin:0;padding:0;border:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:rgba(20,26,30,.94);color:#fff;font:16px/1.5 system-ui,-apple-system,"PingFang TC","Noto Sans TC",sans-serif}#shot[open]{display:flex;flex-direction:column}
  #shot .pv{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:calc(14px + env(safe-area-inset-top)) 14px 10px}#shot img{max-width:100%;max-height:100%;border-radius:10px;box-shadow:0 8px 34px rgba(0,0,0,.6);background:#fff}
  #shot .md{display:flex;justify-content:center;gap:4px;margin:0 14px 10px;background:#39434a;border-radius:14px;padding:3px;align-self:center}#shot .md button{min-height:44px;padding:0 18px;border:0;border-radius:11px;background:none;color:#e8eef1;font:600 15.5px/1.2 inherit;font-family:inherit}#shot .md button[aria-pressed=true]{background:#fff;color:#22292d}
  #shot .bt{display:flex;gap:10px;padding:0 14px calc(16px + env(safe-area-inset-bottom));max-width:560px;width:100%;margin:0 auto}#shot .bt button{flex:1;min-height:52px;border:0;border-radius:26px;font:600 17px/1.2 inherit;font-family:inherit;background:#4a565e;color:#fff}#shot .bt .go{background:#b2522e;flex:1.5}#shot button{cursor:pointer;touch-action:manipulation}#shot button:focus-visible{outline:3px solid #ffd24a;outline-offset:2px}
  #shotw{position:fixed;left:50%;top:40%;transform:translate(-50%,-50%);z-index:9000;background:rgba(20,26,30,.92);color:#fff;border-radius:24px;padding:12px 24px;font:600 16px/1.4 system-ui,sans-serif;pointer-events:none}`; document.head.append(css);
  const load = () => lib || (lib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = here + 'vendor/modern-screenshot.js'; s.onload = () => ok(window.modernScreenshot); s.onerror = () => { lib = null; no(new Error('lib')); }; document.head.append(s); }));
  const frame = () => new Promise(f => requestAnimationFrame(f));
  // 3D 的畫布：等網頁自己畫完那一幀，立刻抄下來
  async function copies() {
    const l = [...document.querySelectorAll('canvas')].filter(c => { if (!c.width || !c.offsetWidth || c.closest('[hidden]')) return false; try { return !c.getContext('2d'); } catch (e) { return true; } }), out = []; if (!l.length) return out;
    if (cfg.repaint) cfg.repaint(); await frame(); if (cfg.repaint) cfg.repaint(); await frame();
    for (const c of l) { const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d').drawImage(c, 0, 0); out.push([c, k]); } return out;
  }
  async function make(bare) {
    const L = await load(), W = innerWidth, H = innerHeight, sc = Math.min(3, Math.max(2, devicePixelRatio || 1)), gl = await copies(), put = [];
    for (const [c, k] of gl) { k.className = c.className; k.style.cssText = c.style.cssText + `;width:${c.offsetWidth}px;height:${c.offsetHeight}px`; k.id = c.id; c.after(k); put.push([c, k, c.style.display, c.id]); c.style.display = 'none'; }
    const hide = bare && cfg.bare ? cfg.bare : null, skip = n => { if (n.nodeType !== 1) return true; if (n.id === 'shot' || n.id === 'shotw' || n.id === 'toast' || n.id === 'boot' || n.classList.contains('shotb') || n.tagName === 'SCRIPT') return false; return !(hide && n.matches(hide)); };
    let cv; try { cv = await L.domToCanvas(document.body, { width: W, height: H, scale: sc, filter: skip, timeout: 12000, backgroundColor: getComputedStyle(document.body).backgroundColor, fetch: { requestInit: { cache: 'force-cache' } }, style: { margin: '0' } }); } finally { for (const [c, k, d] of put) { k.remove(); c.style.display = d; } }
    const f = Math.round(30 * sc), o = document.createElement('canvas'), title = (typeof cfg.title === 'function' ? cfg.title() : cfg.title) || document.title; o.width = cv.width; o.height = cv.height + f; const g = o.getContext('2d'); g.fillStyle = '#22292d'; g.fillRect(0, 0, o.width, o.height); g.drawImage(cv, 0, 0);
    g.fillStyle = '#fff'; g.textBaseline = 'middle'; const F = 'system-ui,-apple-system,"PingFang TC","Noto Sans TC",sans-serif'; g.font = `${12.5 * sc}px ${F}`; const u = 'bible-timemap.pages.dev'; g.textAlign = 'right'; g.fillText(u, o.width - 12 * sc, cv.height + f / 2); const uw = g.measureText(u).width; g.textAlign = 'left'; g.font = `600 ${13.5 * sc}px ${F}`; let s = title; const room = o.width - uw - 34 * sc; while (s.length > 2 && g.measureText(s).width > room) s = s.slice(0, -2) + '…'; g.fillText(s, 12 * sc, cv.height + f / 2);
    return new Promise((ok, no) => o.toBlob(b => b ? ok(b) : no(new Error('png')), 'image/png'));
  }
  const wait = t => { let w = document.getElementById('shotw'); if (!t) { if (w) w.remove(); return; } if (!w) { w = document.createElement('div'); w.id = 'shotw'; w.setAttribute('role', 'status'); document.body.append(w); } w.textContent = t; };
  async function take() {
    if (busy) return; busy = true; document.querySelectorAll('.shotb').forEach(b => { b.disabled = true; }); const kept = {}; let mode = 0, url = null;
    try { wait(T('正在截圖⋯', 'Taking the picture…')); if (cfg.before) await cfg.before(); kept[0] = await make(false); }
    catch (e) { console.error(e); wait(T('截圖沒有成功，請再試一次。', 'It did not work. Please try again.')); setTimeout(() => wait(null), 2600); if (cfg.after) cfg.after(); return; }
    finally { busy = false; document.querySelectorAll('.shotb').forEach(b => { b.disabled = false; }); }
    wait(null); const d = document.createElement('dialog'); d.id = 'shot'; d.setAttribute('aria-label', T('截圖', 'Picture')); const t = new Date(), nm = `bible-timemap-${t.getFullYear()}${String(t.getMonth() + 1).padStart(2, '0')}${String(t.getDate()).padStart(2, '0')}-${String(t.getHours()).padStart(2, '0')}${String(t.getMinutes()).padStart(2, '0')}${String(t.getSeconds()).padStart(2, '0')}.png`, file = () => new File([kept[mode]], nm, { type: 'image/png' }), can = () => { try { return navigator.canShare && navigator.canShare({ files: [file()] }); } catch (e) { return false; } };
    d.innerHTML = `<div class="pv"><img alt="${T('截圖預覽', 'Preview')}"></div>${cfg.bare ? `<div class="md" role="group"><button data-m="0">${T('整個畫面', 'Everything')}</button><button data-m="1">${T('只要畫面', 'Picture only')}</button></div>` : ''}<div class="bt"><button data-k="x">${T('關閉', 'Close')}</button>${can() ? `<button data-k="share">${T('分享', 'Share')}</button>` : ''}<button class="go" data-k="save">${T('存成圖片', 'Save')}</button></div>`;
    const show = () => { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(kept[mode]); d.querySelector('img').src = url; d.querySelectorAll('.md button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.m === mode))); };
    d.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.m) { const m = +b.dataset.m; if (!kept[m]) { b.disabled = true; try { kept[m] = await make(true); } catch (x) { console.error(x); b.disabled = false; return; } b.disabled = false; } mode = m; show(); }
      else if (b.dataset.k === 'x') d.close(); else if (b.dataset.k === 'save') { const a = document.createElement('a'); a.href = url; a.download = nm; a.click(); b.textContent = T('已存到下載', 'Saved'); } else if (b.dataset.k === 'share') { try { await navigator.share({ files: [file()] }); } catch (x) { if (x.name !== 'AbortError') console.error(x); } }
    };
    d.onclose = () => { URL.revokeObjectURL(url); d.remove(); if (cfg.after) cfg.after(); }; document.body.append(d); show(); d.showModal();
  }
  window.SHOT = { take, make, set(o) { cfg = { ...cfg, ...o }; }, CAM, button(cls) { const b = document.createElement('button'); b.type = 'button'; b.className = 'shotb ' + (cls || ''); b.innerHTML = CAM; b.setAttribute('aria-label', T('截圖', 'Take a picture')); b.title = T('截圖', 'Take a picture'); return b; } };
  document.addEventListener('click', e => { if (e.target.closest('.shotb')) { e.preventDefault(); e.stopPropagation(); take(); } }, true);
})();
