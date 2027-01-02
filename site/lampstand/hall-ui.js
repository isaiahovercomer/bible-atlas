/* 會所模型頁共用的外框：每一頁都載這一支（放在 </footer> 後面），按鈕照用處分開，放在固定的地方。
   回去：左上角；看哪裏：底下一排；怎麼看（縮放、平移、光線）：右邊；街景、佐證、別的模型、說明：收在「資料」。
   模型程式用 'footer button' 的次序認按鈕，所以底下的按鈕不可以換次序，也不可以多放或少放。 */
(() => {
  const d = document, $ = s => d.querySelector(s), make = (t, a = {}, ...k) => { const e = Object.assign(d.createElement(t), a); e.append(...k); return e; };
  const slug = location.pathname.split('/').pop().replace(/\.html$/, ''), home = '/lamp/?model=' + encodeURIComponent(d.body.dataset.mapModel || slug);
  const css = t => d.head.append(make('style', { textContent: t }));
  // 從地圖點進來的，直接退回去，地圖還停在原處；別處來的（分享的連結、圖庫），開地圖並找到這一處
  let came = false; try { const r = new URL(d.referrer); came = r.origin === location.origin && /^\/lamp\/?(index\.html)?$/.test(r.pathname) && history.length > 1; } catch { /* 直接打開的 */ }
  const back = make('a', { className: 'h-back', href: home, innerHTML: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>回地圖' });
  back.onclick = e => { if (!came || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const t = setTimeout(() => location.replace(home), 900); addEventListener('pagehide', () => clearTimeout(t), { once: true }); history.back(); };
  const BACK = '.h-back{display:inline-flex!important;align-items:center;gap:2px;float:none!important;min-height:44px;margin:0;padding:0 16px 0 9px!important;border:1px solid #d3dfe4!important;border-radius:22px!important;background:#fff!important;color:#1f3b4d!important;font:700 15px system-ui!important;text-decoration:none!important;white-space:nowrap;pointer-events:auto;box-shadow:0 2px 8px #1d4a6218}.h-back svg{width:20px;height:20px;fill:none;stroke:#b67a00;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}:focus-visible{outline:3px solid #d99a1d!important;outline-offset:2px}';
  const header = $('body>header'), footer = $('body>footer');

  if (!header || !footer) {      // 場址還在查核、沒有模型的頁：只有文字
    let nav = $('main>nav'); if (!nav) { const g = $('a[href*="gallery"]'); if (!g) return; nav = make('nav'); g.before(nav); nav.append(g); } nav.querySelectorAll('a').forEach(a => { if (new URL(a.href).pathname.startsWith('/lamp/')) a.remove(); else { a.className = 'h-else'; a.textContent = '其他會所模型'; } }); nav.prepend(back);
    css(BACK + 'html{background:#eef6f9}body{background:linear-gradient(#dff0f7,#eef6f9 340px)!important;color:#20394a!important}a{color:#0b5f86!important}h1,h2{color:#16384c!important}main>nav,nav{display:flex;align-items:center;justify-content:space-between}nav .h-else{border:0!important;padding:10px 4px!important;text-decoration:underline!important;text-underline-offset:3px}small{color:#4c6575!important}.notice,.note,.card,main>section,main>div{background:#fff!important;color:#20394a!important;border-left-color:#d99a1d!important}figure img{border-color:#cfe0e8!important}'); return;
  }

  // ---- 分類搬移 ----
  const title = $('header h1'), addr = $('header b'), proof = $('#showEvidence'), tools = $('#shareTools'), status = $('#status'), note = $('footer small');
  const out = [], own = [], related = []; header.querySelectorAll('a').forEach(a => { if (a.closest('dialog')) return; const u = new URL(a.href); if (u.origin === location.origin) { if (a.hasAttribute('data-related-model')) related.push(a); else if (/gallery/.test(u.pathname)) own.push(a); else a.remove(); } else out.push(a); });
  const sheet = make('dialog', { id: 'hallInfo' }); sheet.setAttribute('aria-label', '這個模型的資料');
  const close = make('button', { type: 'button', className: 'h-close', textContent: '關閉', onclick: () => sheet.close() }), part = (name, ...k) => k.length ? sheet.append(make('h3', { textContent: name }), make('div', { className: 'h-list' }, ...k)) : 0;
  const row = (e, t, s) => { e.removeAttribute('style'); e.className = 'h-row'; e.replaceChildren(make('span', { textContent: t }), make('i', { textContent: s })); return e; };
  sheet.append(close, make('h2', { textContent: '這個模型的資料' })); const say = make('p', { className: 'h-note' }); sheet.append(say);
  const WHAT = t => /街景/.test(t) ? '在 Google 地圖看實地的街道' : /照片/.test(t) ? '在 Google 地圖看這裏的照片' : '在 Google 地圖看這個位置';
  if (proof) { const was = proof.onclick; proof.onclick = e => { sheet.close(); was && was.call(proof, e); }; part('根據甚麼作的', row(proof, '實景佐證', '哪些核對過，哪些是推估')); }
  part('到外面看實地', ...out.map(a => { const t = a.textContent.replace('↗', '').trim(); return row(a, (t === '地圖' ? '地圖位置' : t) + ' ↗', WHAT(t)); }));
  part('同會所的其他會址', ...related.map(a => row(a, a.textContent.replace('↗','').trim(), '獨立街面3D及地圖位置')));
  part('看別座', row(own[0] || make('a', { href: './gallery.html' }), '其他會所模型', '建築對照簿，一座一座看'));
  const url = ($('link[rel=canonical]') || {}).href || location.href, name = ($('meta[property="og:title"]') || {}).content || d.title;
  const toast = make('output', { className: 'h-toast' }); toast.setAttribute('role', 'status'); let timer; const pop = t => { toast.textContent = t; clearTimeout(timer); timer = setTimeout(() => { toast.textContent = ''; }, 1900); };
  const copy = async () => { const v = name + '\n' + url; try { await navigator.clipboard.writeText(v); } catch { const a = make('textarea', { value: v }); d.body.append(a); a.select(); let ok = false; try { ok = d.execCommand('copy'); } catch { /* 下面會問 */ } a.remove(); if (!ok) return void prompt('請複製標題與網址', v); } pop('已複製標題與網址'); };
  const icon = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
  // 分享：LINE、Facebook 直接開；十秒環景影片在本機作好，再交給手機的分享選單
  const ua = navigator.userAgent, inLine = /\bLine\//i.test(ua), inFb = /FBAN|FBAV|FB_IAB|Instagram/i.test(ua), sh = make('dialog', { id: 'hallShare' }); sh.setAttribute('aria-label', '分享這個模型');
  const big = (t, s2, on) => make('button', { type: 'button', className: 'h-row', onclick: on }, make('span', { textContent: t }), make('i', { textContent: s2 })), out2 = (t, s2, href) => make('a', { className: 'h-row', href, target: '_blank', rel: 'noopener' }, make('span', { textContent: t + ' ↗' }), make('i', { textContent: s2 }));
  const box = make('div', { className: 'h-film' }); let job = 0;
  const fileName = () => name.split('｜')[0].replace(/[^\p{L}\p{N}]+/gu, '') + '環景影片';
  const made = blob => {
    const mp4 = blob.type === 'video/mp4', file = new File([blob], fileName() + (mp4 ? '.mp4' : '.webm'), { type: blob.type }), src = URL.createObjectURL(blob), can = navigator.canShare && navigator.canShare({ files: [file] });
    const v = make('video', { src, muted: true, loop: true, autoplay: true, playsInline: true, controls: true }); v.setAttribute('aria-label', '作好的環景影片');
    const save = make('a', { className: 'h-act', href: src, download: file.name, textContent: '存影片' }), go = make('button', { type: 'button', className: 'h-gold', textContent: '分享影片', onclick: async () => { const c = navigator.clipboard && navigator.clipboard.writeText(name + '\n' + url).then(() => 1, () => 0); try { await navigator.share({ files: [file], title: name, text: name + '\n' + url }); } catch (e) { if (e.name !== 'AbortError') pop('這裏不能直接分享，請先存影片'); } if (await c) pop('標題和網址也複製好了，可以貼上'); } });
    box.replaceChildren(make('p', { className: 'h-note', textContent: can ? '按「分享影片」，再選 Facebook 或 LINE。Facebook 不會自動帶文字，標題和網址已經替你複製，貼上就可以。' : '先存影片，再到 Facebook 或 LINE 上傳。' + (mp4 ? '' : '這個瀏覽器只能作 WebM 檔，Facebook 不一定收；用新版的 Chrome 或 Safari 可以作 MP4。') }), make('div', { className: 'h-do' }, ...(can ? [go] : []), save, ...(can ? [] : [make('a', { className: 'h-act', href: 'https://www.facebook.com/', target: '_blank', rel: 'noopener', textContent: '打開 Facebook ↗' })])), v); box.scrollIntoView({ block: 'start' });
  };
  async function film() {
    if (inLine || inFb) { box.replaceChildren(make('p', { className: 'h-note', textContent: (inLine ? 'LINE' : 'Facebook') + ' 裏面的瀏覽器不能存影片，請改用手機的瀏覽器打開這一頁。' }), ...(inLine ? [make('a', { className: 'h-gold', href: location.pathname + '?openExternalBrowser=1&share=1', textContent: '用手機的瀏覽器打開' })] : [])); return; }
    const me = ++job, bar = make('progress', { max: 1, value: 0 }), t = make('p', { className: 'h-note', textContent: '正在轉一圈，作成影片…' }); t.setAttribute('role', 'status'); box.replaceChildren(t, bar, make('button', { type: 'button', className: 'h-act', textContent: '取消', onclick: () => { job++; } })); box.scrollIntoView({ block: 'nearest' });
    try { const { film } = await import('./hall-film.js'), blob = await film({ name: name.split('｜')[0], place: addr ? addr.textContent : '', say: p => { bar.value = p; t.textContent = `正在作影片… ${Math.round(p * 100)}%`; }, stopped: () => me !== job }); if (me !== job) return; if (blob) made(blob); else start(); } catch (e) { console.warn(e); if (me === job) box.replaceChildren(make('p', { className: 'h-note', textContent: '這個瀏覽器作不出影片，請更新瀏覽器，或改用新版的 Chrome、Safari。' })); }
    if (me !== job) start();
  }
  const start = () => box.replaceChildren(big('作成 10 秒環景影片', '繞建築一圈，可以發在 Facebook 或 LINE', film));
  sh.append(make('button', { type: 'button', className: 'h-close', textContent: '關閉', onclick: () => sh.close() }), make('h2', { textContent: '分享這個模型' }), make('h3', { textContent: '分享網頁' }), make('div', { className: 'h-list' }, out2('傳到 LINE', '選好友或群組', 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(url)), out2('發到 Facebook', '帶圖片和標題', 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url)), big('複製標題和網址', '貼在哪裏都可以', () => { sh.close(); copy(); }), ...(navigator.share ? [big('其他 App', '打開手機的分享選單', async () => { try { await navigator.share({ title: name, text: name, url }); } catch (e) { if (e.name !== 'AbortError') copy(); } })] : [])), make('h3', { textContent: '分享影片', className: 'h-filmh' }), box);
  sh.onclick = e => { if (e.target === sh) sh.close(); }; sh.addEventListener('close', () => { job++; });
  const openShare = () => { const ok = Boolean(window.hallFilm); sh.querySelector('.h-filmh').hidden = box.hidden = !ok; if (!box.querySelector('video')) start(); sh.showModal(); };
  const share = make('button', { type: 'button', className: 'h-act', innerHTML: icon('M12 15V4M8 8l4-4 4 4M5 12v7h14v-7') + '<span>分享</span>', onclick: openShare });
  if (new URLSearchParams(location.search).has('share')) { const t = setInterval(() => { if (!window.hallFilm) return; clearInterval(t); history.replaceState(null, '', location.pathname); openShare(); }, 200); setTimeout(() => clearInterval(t), 30000); }
  const info = make('button', { type: 'button', className: 'h-act', innerHTML: icon('M12 11v6M12 7.2v.1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18') + '<span>資料</span>', onclick: () => { say.textContent = note ? note.textContent : ''; sheet.showModal(); } });
  if (tools) tools.remove(); header.querySelectorAll('header>div').forEach(e => { if (e !== status && !e.querySelector('dialog') && !e.textContent.trim()) e.remove(); });
  [...header.childNodes].forEach(n => { if (n.nodeType === 3 || n.nodeName === 'BR') n.remove(); });
  header.prepend(make('div', { className: 'h-bar' }, back, make('div', { className: 'h-side' }, share, info)));
  sheet.onclick = e => { if (e.target === sheet) sheet.close(); };
  // 底下：看哪裏。換光線的那一顆不是位置，靠右分開
  const strip = make('div', { className: 'h-views' }); strip.setAttribute('role', 'group'); strip.setAttribute('aria-label', '看哪裏'); const B = [...footer.querySelectorAll('button')]; footer.prepend(strip); strip.append(...B);
  B.forEach(b => { if (/^(夜景|日景|暮色)$/.test(b.textContent.trim())) b.classList.add('h-light'); else b.addEventListener('click', () => b.scrollIntoView({ inline: 'center', block: 'nearest' })); });
  // 有的頁不會標出現在看的是哪一個，這裏補上
  const views = B.filter(b => !b.classList.contains('h-light')); if (views.length && !views.some(b => b.hasAttribute('aria-pressed'))) { const on = b => views.forEach(v => v.setAttribute('aria-pressed', String(v === b))); on(views[0]); views.forEach(b => b.addEventListener('click', () => on(b))); }
  if (note) { note.title = '看全部說明'; note.addEventListener('click', () => info.click()); }
  d.body.append(sheet, sh, toast);
  css(BACK + `
body>header{background:#fffffff2!important;color:#1f3b4d;padding:10px 12px 9px!important;border-bottom:1px solid #d3dfe4;text-shadow:none}
.h-bar{display:flex;justify-content:space-between;align-items:center;gap:10px}.h-side{display:flex;gap:6px}
body>header h1{display:block;margin:8px 2px 0!important;font:700 clamp(19px,5.2vw,26px)/1.3 "Noto Serif TC","Songti TC",serif!important;letter-spacing:.04em!important;color:#8a5b00!important;text-shadow:none!important}
body>header>b{display:block;order:2;margin:0 2px;color:#4c6575!important;font:500 13px/1.45 system-ui!important;letter-spacing:0!important}body>header{display:flex;flex-direction:column}
body>header>#status{order:3;position:fixed;left:50%;bottom:calc(var(--h-foot,120px) + 10px);transform:translateX(-50%);margin:0;padding:7px 14px;border-radius:18px;background:#fffffff0;color:#33505f;font:14px system-ui;white-space:nowrap;box-shadow:0 3px 12px #1d4a6230}
body.ready>header>#status{animation:h-go .5s 4.5s forwards}@keyframes h-go{to{opacity:0;visibility:hidden}}
.h-act{display:inline-flex!important;align-items:center;gap:5px;min-height:44px;padding:0 13px!important;border:1px solid transparent!important;border-radius:22px!important;background:#eaf3f7!important;color:#1f3b4d!important;font:600 14px system-ui!important;cursor:pointer;pointer-events:auto}.h-act svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
body>footer{background:#fffffff2!important;color:#33505f;padding:9px 0 max(9px,env(safe-area-inset-bottom))!important;border-top:1px solid #d3dfe4;text-align:left!important;pointer-events:auto!important}
.h-views{display:flex;gap:4px;overflow-x:auto;padding:0 12px;scrollbar-width:none;overscroll-behavior-x:contain}.h-views::-webkit-scrollbar{display:none}
.h-views button{flex:none;min-height:44px;margin:0!important;padding:0 14px!important;border:0!important;border-radius:14px!important;background:#eef5f7!important;color:#1f3b4d!important;font:600 15px system-ui!important}.h-views button[aria-pressed=true]{background:#ffcf5e!important;color:#3a2600!important}
.h-views .h-light{position:sticky;right:0;margin-left:auto!important;background:#21435a!important;color:#fff!important;box-shadow:-10px 0 12px 2px #fff}.h-views .h-light::before{content:"☾ "}
body>footer small{display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;max-width:none!important;margin:7px 14px 0!important;font:13px/1.5 system-ui!important;color:#4c6575!important;text-shadow:none!important;cursor:pointer;pointer-events:auto}
body>aside{display:flex!important;flex-direction:column;gap:0!important;overflow:hidden;border:1px solid #d3dfe4;border-radius:18px;background:#fffffff2;box-shadow:0 4px 16px #1d4a6226}body>aside button{width:52px!important;height:48px!important;border:0!important;border-radius:0!important;background:none!important;color:#1f3b4d!important;border-top:1px solid #e1ebef!important;font-weight:600!important}body>aside button:first-child{border-top:0!important}body>aside button:nth-child(3){border-top:6px solid #e4eef2!important;height:54px!important}body>aside button[aria-pressed=true]{background:#ffcf5e!important;color:#3a2600!important}
#hallInfo,#hallShare{color:#1f3b4d;background:#fffdf8;border:1px solid #d3dfe4;border-radius:24px;padding:20px;width:min(440px,94vw);max-height:86vh;overflow:auto;font:16px/1.6 system-ui;text-align:left}#hallInfo::backdrop,#hallShare::backdrop{background:#2a4a5a66}#hallInfo h2,#hallShare h2{margin:6px 0 4px;color:#8a5b00;font-size:21px}#hallInfo h3,#hallShare h3{margin:18px 0 2px;color:#8a5b00;font-size:14px}.h-note{margin:4px 0;font-size:14px;color:#4c6575}
.h-close{float:right;min-height:44px;padding:0 12px!important;border:0!important;background:none!important;color:#1f3b4d!important;font:600 15px system-ui!important;cursor:pointer}
.h-row{display:block!important;float:none!important;width:100%;margin:0!important;padding:11px 4px!important;border:0!important;border-top:1px solid #e1ebef!important;border-radius:0!important;background:none!important;color:#1f3b4d!important;text-align:left;text-decoration:none!important;font:600 16px/1.5 system-ui!important;cursor:pointer}.h-row span,.h-row i{display:block}.h-row i{font:400 13px/1.5 system-ui;color:#4c6575}
#evidenceDialog{color:#1f3b4d!important;background:#fffdf8!important;border-color:#d3dfe4!important;text-align:left}#evidenceDialog::backdrop{background:#2a4a5a66!important}#evidenceDialog h2{color:#8a5b00!important}#evidenceDialog a{color:#0b5f86!important}.evidence-ok{color:#21695a!important}#closeEvidence{background:#eaf3f7!important;color:#1f3b4d!important;border:0!important;min-height:44px}
.h-film video{display:block;width:100%;max-height:46vh;margin:6px 0;border-radius:14px;background:#1f3b4d}.h-film progress{width:100%;height:12px;accent-color:#e9a92a}.h-do{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.h-do a,.h-film a{text-decoration:none!important}.h-gold{display:inline-flex;align-items:center;min-height:46px;padding:0 20px!important;border:0!important;border-radius:23px!important;background:#ffcf5e!important;color:#3a2600!important;font:700 16px system-ui!important;cursor:pointer}[hidden]{display:none!important}
.h-toast{position:fixed;z-index:9;top:45%;left:50%;transform:translate(-50%,-50%);padding:13px 20px;border-radius:16px;background:#1f3b4df2;color:#fff;font:15px system-ui;white-space:nowrap}.h-toast:empty{display:none}
@media(min-width:760px){body>header{padding:12px 20px!important}.h-views{justify-content:center}.h-views .h-light{position:static;margin-left:14px!important;box-shadow:none}body>footer small{text-align:center;-webkit-line-clamp:1}}
@media(min-width:700px){body>header h1{align-self:center;margin:-44px 0 0!important;max-width:56vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}body>header>b{align-self:center;max-width:56vw}.h-bar{pointer-events:none}}
@media(max-height:520px){body>footer small{display:none!important}}
@media(prefers-reduced-motion:reduce){body.ready>header>#status{animation-duration:0s}}`);
  const size = () => d.documentElement.style.setProperty('--h-foot', footer.offsetHeight + 'px'); new ResizeObserver(size).observe(footer); size();
})();
