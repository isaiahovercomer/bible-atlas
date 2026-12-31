/* 探索：導覽故事、小遊戲、每日五題、地點的歷代歸屬、分享。由 app.js 在第一次用到時載入。 */
window.BAPlay = async function (A) {
  'use strict';
  const { esc, nm, S, PL, EVENTS, ERAS, fmtY, refLink } = A;
  const $ = s => document.querySelector(s);
  const TOURS = await A.load('tours'), TM = new Map(TOURS.map(t => [t.id, t]));
  const W = {
    zh: { explore: '探索', scenes: '走進現場（3D 子關卡）', arena: '人物與擂台', arena_d: '點亮人物，和他們相處，請他們作隊友，一同上擂台', s_go: '接着走下一關 ›', s_start: '從這裏開始 ›', sdone: '已走過', snew: '試作', tours: '導覽故事', games: '小遊戲', passage: '從經文看地圖', passage_d: '選一章聖經，看那章提到的地方、人物和事件', close: '關閉', stops: n => `${n} 站`, prev: '上一站', next: '下一站', play: '自動播放', pause: '暫停', share: '分享', end: '結束導覽', done: '導覽到此結束', again: '從頭再看', more: '看別的導覽',
      daily: '每日五題', daily_d: '每天五題，大家的題目都一樣', gphoto: '看照片認地方', gphoto_d: '看遺址照片，選出是哪個地方', qphoto: '這是甚麼地方？', gera: '看圖猜時期', gera_d: '看疆域圖，猜是聖經的哪個時期', gdot: '紅點是哪裏', gdot_d: '看地圖上的紅點，選出地名', gtap: '點圖找地方', gtap_d: '在地圖上點出題目所說的地方', gev: '這是哪個時期的事', gev_d: '看事件，選出所屬的時期', gwhere: '這事發生在哪裏', gwhere_d: '看事件，選出發生的地點', gfirst: '哪一件最早', gfirst_d: '四件事裏，選出最早發生的',
      q: (i, n) => `第 ${i} 題，共 ${n} 題`, qera: '這張圖是哪個時期？', qdot: '紅點是甚麼地方？', qtap: n => `請點出「${n}」在哪裏`, qev: '這件事屬於哪個時期？', qwhere: '這件事發生在哪裏？', qfirst: '哪一件事最早發生？', ok: '答對了', no: '答錯了', ans: '答案', nextq: '下一題', result: '看成績', score: (a, n) => `答對 ${a} 題，共 ${n} 題`, best: b => `最好成績 ${b}`, retry: '再玩一次', back: '回到探索', played: '今天已經做過了，成績如下；可以再練習，但不會改變成績。', off: km => `差了約 ${km} 公里`, zoomin: '點地圖作答',
      s5: '全對，太棒了！', s3: '很好，再試一次看看能不能全對。', s0: '沒關係，回地圖上看看再來。',
      hist: '歷代歸屬', hist_d: '這個地方在各年代屬於哪一國（依一般史書，疆域為約略）。點一列，地圖就到那個年代。', nohist: '沒有這個地方的疆域資料。', free: '沒有列國記載',
      copy: '複製連結', copied: '已複製', nocopy: '請長按網址複製', line: '用 LINE 分享', other: '其他方式', share_d: '對方打開連結，會看到同樣的年代和位置。', site: '聖經之旅' },
    en: { explore: 'Explore', scenes: 'Walk into the scene (3D)', arena: 'People and Arena', arena_d: 'Light up the people you meet, win them as allies, and enter the arena together', s_go: 'On to the next scene ›', s_start: 'Begin here ›', sdone: 'Completed', snew: 'Preview', tours: 'Guided tours', games: 'Games', passage: 'From a passage to the map', passage_d: 'Choose a chapter and see its places, people and events', close: 'Close', stops: n => `${n} stops`, prev: 'Previous', next: 'Next', play: 'Play', pause: 'Pause', share: 'Share', end: 'End the tour', done: 'The tour ends here', again: 'Start again', more: 'Other tours',
      daily: 'Daily five', daily_d: 'Five questions a day, the same for everyone', gphoto: 'Name the photo', gphoto_d: 'Look at a photograph and choose the place', qphoto: 'Which place is this?', gera: 'Which period?', gera_d: 'Look at the borders and guess the period of the Bible', gdot: 'What is the red dot?', gdot_d: 'Name the place marked on the map', gtap: 'Find the place', gtap_d: 'Tap the place on the map', gev: 'When did it happen?', gev_d: 'Match an event with its period', gwhere: 'Where did it happen?', gwhere_d: 'Match an event with its place', gfirst: 'Which came first?', gfirst_d: 'Pick the earliest of four events',
      q: (i, n) => `Question ${i} of ${n}`, qera: 'Which period does this map show?', qdot: 'What is this place?', qtap: n => `Tap “${n}” on the map`, qev: 'Which period does this belong to?', qwhere: 'Where did this happen?', qfirst: 'Which of these came first?', ok: 'Correct', no: 'Not quite', ans: 'Answer', nextq: 'Next question', result: 'See the result', score: (a, n) => `${a} of ${n} correct`, best: b => `Best ${b}`, retry: 'Play again', back: 'Back to Explore', played: 'You have done today’s five already; this is your result. You can practise again, but it will not change.', off: km => `About ${km} km away`, zoomin: 'Tap the map to answer',
      s5: 'All correct, well done!', s3: 'Good. Try again for a perfect score.', s0: 'Have a look at the map and try again.',
      hist: 'Who ruled here', hist_d: 'The realms this place belonged to (from general histories; borders are approximate). Tap a row to go to that time.', nohist: 'No border data for this place.', free: 'No realm recorded',
      copy: 'Copy link', copied: 'Copied', nocopy: 'Press and hold the address to copy it', line: 'Share with LINE', other: 'Other ways', share_d: 'The link opens the map at the same time and place.', site: 'The Bible Journey' }
  };
  const t = k => W[A.lang][k], zh = () => A.lang === 'zh';
  const mem = { get(k) { try { return JSON.parse(localStorage.getItem('ba.' + k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('ba.' + k, JSON.stringify(v)); } catch (e) {} } };
  const dlg = $('#explore');
  const open = h => { dlg.innerHTML = `<div class="dlg">${h}</div>`; if (!dlg.open) dlg.showModal(); dlg.firstElementChild.scrollTop = 0; };
  const x = () => `<button class="close" data-a="close">${esc(t('close'))}</button>`;

  // ---------- menu ----------
  const GAMES = ['photo', 'era', 'dot', 'tap', 'ev', 'where', 'first'];
  let SCENES = []; fetch('scenes/index.json').then(r => r.json()).then(d => { SCENES = d; if (dlg.open && dlg.querySelector('[data-tour]') && !dlg.querySelector('[data-scene]')) menu(); }).catch(() => {});
  const sceneDone = () => { try { return (JSON.parse(localStorage.getItem('ba.scene.v1')) || {}).done || {}; } catch (e) { return {}; } };
  function menu() {
    const d = mem.get('daily'), done = d && d.d === today();
    const sd = sceneDone();
    const n = SCENES.filter(o => sd[o.id]).length, nx = SCENES.find(o => !sd[o.id]) || SCENES[0], pic = o => `scenes/thumb/${esc(o.id)}.webp`;
    open(`${x()}<h2>${esc(t('explore'))}</h2>
      ${nx ? `<button class="hero" data-scene="${esc(nx.id)}"><img src="${pic(nx)}" alt="" width="640" height="400"><span><small>${esc(t('scenes').replace(/\s*[（(].*/, ''))}　${n}/${SCENES.length}</small><b>${esc(nm(nx))}</b><em>${esc(zh() ? nx.dz : nx.de)}</em><i>${esc(t(n ? 's_go' : 's_start'))}</i></span></button>` : ''}
      <a class="arena" href="arena.html${zh() ? '' : '?l=en'}"><span class="fs">${['abram', 'cain', 'noah'].map(k => `<img src="people/${k}.webp" alt="">`).join('')}</span><span class="tx"><b>${esc(t('arena'))}</b><small>${esc(t('arena_d'))}</small></span></a>
      <a class="arena lives" href="lives.html${zh() ? '' : '?l=en'}"><span class="fs"><i class="nee">${zh() ? '倪' : 'N'}</i><i class="lee">${zh() ? '李' : 'L'}</i></span><span class="tx"><b>${zh() ? '倪柝聲與李常受' : 'Watchman Nee and Witness Lee'}</b><small>${zh() ? '兩人的軌跡、同在的日子、每一本信息的時間地點' : 'Their journeys, their days together, and when and where each message was given'}</small></span></a>
      <a class="arena books" href="books.html${zh() ? '' : '?l=en'}"><span class="tx"><b>${zh() ? '倪李文集書報' : 'The books of the ministry'}</b><small>${zh() ? '一千兩百多種書目，按年分翻閱，點開看時間、地點和篇題' : 'More than 1,200 titles by year, each with its date, place, and contents'}</small></span></a>
      <div class="offl" id="offl"></div>
      <nav class="jump">${[['scenes', 'scenes'], ['tours', 'tours'], ['games', 'games'], ['passage', 'passage']].filter(q => q[0] !== 'scenes' || SCENES.length).map(q => `<button data-jump="${q[0]}">${esc(t(q[1]).replace(/\s*[（(].*/, ''))}</button>`).join('')}</nav>
      ${SCENES.length ? `<h3 id="x-scenes">${esc(t('scenes'))}</h3><div class="cards pics">${SCENES.map((o, i) => `${i && o.book === SCENES[i - 1].book ? '' : `<h4>${o.book === 'Exod' ? (zh() ? '出埃及記' : 'Exodus') : (zh() ? '創世記' : 'Genesis')}</h4>`}<button data-scene="${esc(o.id)}"${sd[o.id] ? ' class="done"' : ''}><img src="${pic(o)}" alt="" loading="lazy" width="320" height="200"><b>${esc(nm(o))}</b><span>${esc(zh() ? o.dz : o.de)}</span><i>${esc(zh() ? o.rz : o.re)}　${esc(sd[o.id] ? t('sdone') : t('snew'))}</i></button>`).join('')}</div>` : ''}
      <h3 id="x-tours">${esc(t('tours'))}</h3><div class="cards">${TOURS.map(o => `<button data-tour="${o.id}"><b>${esc(nm(o))}</b><span>${esc(zh() ? o.dz : o.de)}</span><i>${esc(t('stops')(o.s.length))}</i></button>`).join('')}</div>
      <h3 id="x-games">${esc(t('games'))}</h3><div class="cards"><button data-game="daily" class="gold"><b>${esc(t('daily'))}</b><span>${esc(t('daily_d'))}</span><i>${done ? stars(d.s) : ''}</i></button>${GAMES.map(g => `<button data-game="${g}"><b>${esc(t('g' + g))}</b><span>${esc(t(`g${g}_d`))}</span><i>${mem.get('best.' + g) != null ? esc(t('best')(mem.get('best.' + g) + '/5')) : ''}</i></button>`).join('')}</div>
      <h3 id="x-passage">${esc(t('passage'))}</h3><div class="cards"><button data-a="books"><b>${esc(t('passage'))}</b><span>${esc(t('passage_d'))}</span></button></div>`); if (window.OFFLINE) OFFLINE.mount(dlg.querySelector('#offl'), zh());
  }
  dlg.addEventListener('click', e => {
    const sc = e.target.closest('[data-scene]'); if (sc) { location.href = `scene.html?s=${sc.dataset.scene}${zh() ? '' : '&l=en'}`; return; }
    if (e.target === dlg) return dlg.close();
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.jump) { const h = dlg.querySelector('#x-' + b.dataset.jump), w = dlg.querySelector('.dlg'); w.scrollTo({ top: h.offsetTop - dlg.querySelector('.jump').offsetHeight - 8, behavior: 'smooth' }); return; }
    const a = b.dataset.a;
    if (a === 'close') dlg.close();
    else if (a === 'menu') menu();
    else if (a === 'books') { dlg.close(); S.book = null; S.tab = 'books'; const p = $('#panel'); if (p.hidden) $('#btn-list').click(); else $('.tab[data-tab=books]').click(); $('#pbody').scrollTop = 0; }
    else if (b.dataset.tour) { dlg.close(); tour(b.dataset.tour, 0, false); }
    else if (b.dataset.game) game(b.dataset.game);
    else if (b.dataset.yr) { dlg.close(); A.cam.close(); A.setYear(+b.dataset.yr); const p = PL.get(b.dataset.at); A.cam.point(p.y, p.x, Math.min(A.cam.zoom(), 6)); }
    else if (b.dataset.o != null) answer(+b.dataset.o);
    else if (a === 'next') nextQ();
    else if (a === 'again') game(G.kind, true);
    else if (a === 'sharescore') share('g', 'daily', `${t('site')}　${t('daily')} ${G.day || today()}\n${stars(G.score)}`);
  });

  // ---------- guided tours ----------
  const bar = $('#tour');
  let timer = 0;
  function tour(id, i = 0, auto = false) {
    const o = TM.get(id); if (!o) return;
    A.play(false);
    S.tour = { id, i: A.clamp(i, 0, o.s.length - 1), auto };
    if (innerWidth < 760 && !$('#panel').hidden) $('#panel-x').click();
    go();
  }
  function go() {
    const T = S.tour, o = TM.get(T.id), s = o.s[T.i];
    A.cam.close();
    drawTour();
    A.setYear(s.y, { tour: true, event: null, hot: s.p, rts: s.rt || [] });
    // show the stop together with its neighbours, so that the direction of travel can be seen
    const near = [o.s[T.i - 1], s, o.s[T.i + 1]].filter(Boolean).flatMap(q => q.p).map(p => PL.get(p));
    const la = near.map(p => p.y), lo = near.map(p => p.x), c = PL.get(s.p[0]);
    const span = Math.max(Math.max(...lo) - Math.min(...lo), Math.max(...la) - Math.min(...la));
    if (span < .05) A.cam.point(c.y, c.x, 8.5, 1);
    else if (span > 25) A.cam.point(c.y, c.x, c.h ? 4 : 5, 1.2);
    else A.cam.bounds([[Math.min(...la), Math.min(...lo)], [Math.max(...la), Math.max(...lo)]], { pad: 70, max: 8.5, dur: 1.1 });
    clearTimeout(timer);
    if (T.auto) timer = setTimeout(() => { if (S.tour !== T) return; if (T.i < o.s.length - 1) { T.i++; go(); } else { T.auto = false; drawTour(); } }, 5200 + (zh() ? s.tz.length * 90 : s.te.length * 38));
  }
  function drawTour() {
    const T = S.tour; if (!T) return;
    const o = TM.get(T.id), s = o.s[T.i], n = o.s.length;
    bar.hidden = false;
    bar.innerHTML = `<div class="th"><span>${esc(nm(o))}</span><i>${T.i + 1} / ${n}</i><button data-t="x" aria-label="${esc(t('end'))}">×</button></div><div class="tp"><div style="width:${(T.i + 1) / n * 100}%"></div></div>
      <h2>${esc(nm(s))}</h2><p>${esc(zh() ? s.tz : s.te)}</p>
      <div class="tm">${fmtY(s.y)}${s.r ? A.t('gap') + s.r.map(refLink).join(A.t('sep')) : ''}</div>
      <div class="tc"><button data-t="p" ${T.i ? '' : 'disabled'}>‹ ${esc(t('prev'))}</button><button data-t="a" class="go">${T.auto ? '❚❚ ' + esc(t('pause')) : '▶ ' + esc(t('play'))}</button>${T.i < n - 1 ? `<button data-t="n">${esc(t('next'))} ›</button>` : `<button data-t="m">${esc(t('more'))}</button>`}<button data-t="s">${esc(t('share'))}</button></div>`;
  }
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'), T = S.tour; if (!b || !T) return;
    const k = b.dataset.t, n = TM.get(T.id).s.length;
    if (k === 'x') { S.tour = null; tourEnded(); bar.hidden = true; A.setYear(S.year); }
    else if (k === 'p' || k === 'n') { T.auto = false; T.i += k === 'n' ? 1 : -1; go(); }
    else if (k === 'a') { T.auto = !T.auto; if (T.auto && T.i === n - 1) T.i = 0; if (T.auto) go(); else { clearTimeout(timer); drawTour(); } }
    else if (k === 'm') { clearTimeout(timer); menu(); }
    else if (k === 's') { T.auto = false; clearTimeout(timer); drawTour(); share('t', `${T.id}.${T.i + 1}`); }
  });
  function tourEnded() { clearTimeout(timer); }

  // ---------- games ----------
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const stars = s => '★'.repeat(s) + '☆'.repeat(5 - s);
  let rnd = Math.random;
  const seeded = str => { let a = parseInt(A.hash(str), 36) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let r = Math.imul(a ^ a >>> 15, 1 | a); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296; }; };
  const pick = l => l[Math.floor(rnd() * l.length)];
  const mix = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  // well-known places with a fairly certain location
  const seen = new Set();
  const KNOWN = A.PLACES.filter(p => !p.h && p.zh && !p.q && p.n >= 9 && p.c >= 1 && 'smwi'.includes(p.t) && p.x > 11 && p.x < 49 && p.y > 27 && p.y < 42 && !/^(大海|大河)$/.test(p.zh)).sort((a, b) => b.n - a.n).filter(p => !seen.has(p.zh) && seen.add(p.zh));
  const NEAR = p => p.x > 34 && p.x < 36.7 && p.y > 30.7 && p.y < 33.6;
  const EV = EVENTS.filter(v => v.k === 'event' && v.r.length && v.y < 100);
  const EVP = EV.filter(v => v.p.length === 1 && KNOWN.includes(PL.get(v.p[0])) && !v.zh.includes(PL.get(v.p[0]).zh) && !v.en.includes(PL.get(v.p[0]).en));
  const eraOf = v => A.evEra(v), polsAt = y => A.pol.polities.filter(p => p.k === 'realm' && y >= p.y0 && y < p.y1), sig = y => polsAt(y).map(p => p.id).sort().join();
  const MAPERAS = ERAS.map((e, i) => i).filter(i => { const e = ERAS[i], m = Math.round((e.y0 + e.y1) / 2); return e.y1 <= 101 && polsAt(m).length >= 3; });
  // photographs that show something of the place itself, one place per picture
  await A.phReady;
  const used = new Set(), SHOT = A.PLACES.slice().sort((a, b) => b.n - a.n).filter(p => { const h = !p.h && p.zh && !p.q && p.n >= 8 && p.c >= 1 && A.photo(p); return h && /ruins|cityscape|gate|pyramid|theater|library|citadel|castle|church|waterfall|beehive|Sea|Mount |Jebel|Jabal|River|pool|coast|acropolis|dome/i.test(h.en) && !/artifact|recent|historical|region/.test(h.en) && !used.has(h.src) && used.add(h.src); }).filter((p, i, l) => l.findIndex(q => q.zh === p.zh) === i);
  const MAKE = {
    photo() {
      const p = pick(SHOT), h = A.photo(p), like = SHOT.filter(q => q.t === p.t), o = mix([p, ...mix((like.length > 7 ? like : SHOT).filter(q => q !== p && Math.hypot(q.x - p.x, q.y - p.y) > .3 && !(q.zh.includes(p.zh) || p.zh.includes(q.zh)))).slice(0, 3)]);
      return { kind: 'photo', ask: t('qphoto'), place: p, img: h.src, credit: A.phCredit(h), opts: o.map(nm), ok: o.indexOf(p), note: `${h.cap}\n${noteP(p)}` };
    },
    era() {
      for (let n = 0; n < 60; n++) {
        const i = pick(MAPERAS), e = ERAS[i], y = Math.round(e.y0 + (e.y1 - e.y0) * (.25 + rnd() * .5)) || 1, s = sig(y);
        const mid = j => Math.round((ERAS[j].y0 + ERAS[j].y1) / 2) || 1;
        const oth = mix(MAPERAS.filter(j => j !== i && sig(mid(j)) !== s)).slice(0, 3);
        if (oth.length < 3) continue;
        const o = [i, ...oth].sort((a, b) => a - b);
        return { kind: 'era', ask: t('qera'), y, box: [12, 21, 60, 43], opts: o.map(j => nm(ERAS[j])), ok: o.indexOf(i), note: `${fmtY(y)}　${polsAt(y).slice().sort((a, b) => b.a - a.a).slice(0, 4).map(nm).join(A.t('sep'))}` };
      }
    },
    dot() {
      const p = pick(KNOWN), pool = KNOWN.filter(q => q !== p && NEAR(q) === NEAR(p) && Math.hypot(q.x - p.x, q.y - p.y) > .25 && !(q.zh.includes(p.zh) || p.zh.includes(q.zh)));
      const o = mix([p, ...mix(pool.slice(0, 60)).slice(0, 3)]);
      return { kind: 'dot', ask: t('qdot'), place: p, dot: p, box: NEAR(p) ? [33.9, 30.6, 36.6, 33.7] : [Math.min(p.x - 9, 26), 26, Math.max(p.x + 9, 46), 43], opts: o.map(nm), ok: o.indexOf(p), note: noteP(p) };
    },
    tap() {
      const p = pick(KNOWN.slice(0, 90));
      return { kind: 'tap', ask: t('qtap')(nm(p)), place: p, box: NEAR(p) ? [33.9, 30.6, 36.6, 33.7] : p.x < 32 && p.y > 33 ? [10, 32, 38, 43] : [26, 25, 52, 42], note: noteP(p) };
    },
    ev() {
      const v = pick(EV), i = eraOf(v), al = [...new Set(EV.map(eraOf))].filter(j => j !== i).sort((a, b) => Math.abs(a - i) - Math.abs(b - i)).slice(0, 6), o = [i, ...mix(al).slice(0, 3)].sort((a, b) => a - b);
      return { kind: 'ev', ask: t('qev'), text: nm(v), ev: v, opts: o.map(j => nm(ERAS[j])), ok: o.indexOf(i), note: noteE(v) };
    },
    where() {
      const v = pick(EVP), p = PL.get(v.p[0]), o = mix([p, ...mix(KNOWN.slice(0, 60).filter(q => q !== p && Math.hypot(q.x - p.x, q.y - p.y) > .2)).slice(0, 3)]);
      return { kind: 'where', ask: t('qwhere'), text: nm(v), ev: v, opts: o.map(nm), ok: o.indexOf(p), note: noteE(v) };
    },
    first() {
      const l = []; for (let n = 0; n < 200 && l.length < 4; n++) { const v = pick(EV); if (l.every(q => Math.abs(q.y - v.y) >= 25)) l.push(v); }
      const f = l.reduce((a, b) => b.y < a.y ? b : a);
      return { kind: 'first', ask: t('qfirst'), ev: f, opts: l.map(nm), ok: l.indexOf(f), note: l.slice().sort((a, b) => a.y - b.y).map(v => `${fmtY(v.y)}　${nm(v)}`).join('\n') };
    }
  };
  const noteP = p => `${nm(p)}${p.m ? `${A.t('paren')(A.t('modern') + A.t('colon') + p.m)}` : ''}`;
  const noteE = v => `${v.x ? '' : A.t('approx')}${fmtY(v.y)}　${v.p.map(i => PL.get(i)).filter(Boolean).slice(0, 3).map(nm).join(A.t('sep'))}`;
  const G = { kind: '', n: 0, score: 0, qs: [], q: null, done: false };
  function game(kind, again) {
    if (kind !== 'daily' && !MAKE[kind]) return menu();
    const day = today(), had = kind === 'daily' && mem.get('daily');
    if (had && had.d === day && !again) { Object.assign(G, { kind, score: had.s, day }); return result(true); }
    rnd = kind === 'daily' ? seeded('ba' + day) : Math.random;
    const plan = kind === 'daily' ? ['era', 'dot', 'where', 'tap', 'first'] : Array(5).fill(kind), qs = [];
    for (const k of plan) { let q; for (let n = 0; n < 20; n++) { q = MAKE[k](); if (q && !qs.some(z => z.kind === q.kind && (q.ev ? z.ev === q.ev : q.place ? z.place === q.place : z.y === q.y))) break; } qs.push(q); }
    rnd = Math.random;
    Object.assign(G, { kind, n: 0, score: 0, qs, day, practice: !!(had && had.d === day) });
    ask();
  }
  function ask() {
    const q = G.q = G.qs[G.n]; G.done = false;
    open(`${x()}<h2>${esc(t(G.kind === 'daily' ? 'daily' : 'g' + G.kind))}</h2><div class="hint">${esc(t('q')(G.n + 1, G.qs.length))}</div>
      <div class="ask">${esc(q.ask)}</div>${q.text ? `<div class="qt">${esc(q.text)}</div>` : ''}${q.img ? `<img class="gp" src="${esc(q.img)}" alt="">` : ''}${q.box ? `<canvas class="gm" aria-label="${esc(q.ask)}"></canvas>` : ''}
      ${q.opts ? `<div class="opts">${q.opts.map((o, i) => `<button data-o="${i}">${esc(o)}</button>`).join('')}</div>` : ''}<div id="fb" role="status"></div>`);
    if (q.box) { drawMap(q); if (q.kind === 'tap') dlg.querySelector('canvas').onclick = e => tapped(e); }
  }
  const my = la => Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) * 180 / Math.PI;
  function drawMap(q, mark) {
    const cv = dlg.querySelector('canvas.gm'); if (!cv) return;
    let [w, s, e, n] = q.box; const W0 = cv.clientWidth, H = Math.round(Math.min(W0 * (q.box[2] - q.box[0] < 5 ? 1.05 : .62), innerHeight * .46)), d = devicePixelRatio || 1;
    cv.style.height = H + 'px'; cv.width = W0 * d; cv.height = H * d;
    // keep the shape of the land: widen whichever side is too narrow for the frame
    const cy = (my(s) + my(n)) / 2, cx = (w + e) / 2, k = Math.min(W0 / (e - w), H / (my(n) - my(s))); q.f = { k, cx, cy, W: W0, H };
    const X = lo => W0 / 2 + (lo - cx) * k, Y = la => H / 2 - (my(la) - cy) * k, g = cv.getContext('2d'); g.scale(d, d);
    const path = (geo) => { g.beginPath(); for (const po of geo.type === 'Polygon' ? [geo.coordinates] : geo.type === 'MultiPolygon' ? geo.coordinates : []) for (const r of po) { r.forEach((c, i) => i ? g.lineTo(X(c[0]), Y(c[1])) : g.moveTo(X(c[0]), Y(c[1]))); g.closePath(); } };
    g.fillStyle = '#b7ccd5'; g.fillRect(0, 0, W0, H);
    path(A.base.land); g.fillStyle = '#ece6da'; g.fill('evenodd'); g.strokeStyle = '#8d9aa0'; g.lineWidth = .8; g.stroke();
    if (q.kind === 'era') for (const p of polsAt(q.y).sort((a, b) => b.a - a.a)) { path(p.g); g.globalAlpha = .42; g.fillStyle = p.col; g.fill('evenodd'); g.globalAlpha = 1; g.strokeStyle = p.col; g.lineWidth = 1.2; g.stroke(); }
    for (const l of A.base.lakes) { path(l.g); g.fillStyle = '#b7ccd5'; g.fill('evenodd'); }
    g.strokeStyle = '#7f9fae'; g.lineWidth = 1; for (const r of A.base.rivers) if (r.k <= (e - w < 5 ? 99 : 5)) { g.beginPath(); for (const li of r.g.type === 'LineString' ? [r.g.coordinates] : r.g.coordinates) li.forEach((c, i) => i ? g.lineTo(X(c[0]), Y(c[1])) : g.moveTo(X(c[0]), Y(c[1]))); g.stroke(); }
    const dot = (p, c, name) => { g.beginPath(); g.arc(X(p.x), Y(p.y), 8, 0, 7); g.fillStyle = c; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.stroke(); if (name) { g.font = '700 15px serif'; g.lineWidth = 4; g.strokeStyle = '#ffffff'; const r = X(p.x) > W0 * .7; g.textAlign = r ? 'right' : 'left'; g.strokeText(name, X(p.x) + (r ? -13 : 13), Y(p.y) + 5); g.fillStyle = '#33261c'; g.fillText(name, X(p.x) + (r ? -13 : 13), Y(p.y) + 5); } };
    if (q.kind === 'tap') for (const p of KNOWN.slice(0, 5)) if (p !== q.place && p.x > w && p.x < e && p.y > s && p.y < n && !mark) { g.globalAlpha = .75; dot({ x: p.x, y: p.y }, '#7b878d', nm(p)); g.globalAlpha = 1; }
    if (q.kind === 'era') { g.textAlign = 'center'; g.font = '700 13px serif'; g.lineWidth = 3.5; g.strokeStyle = '#ffffff'; const used = []; for (const p of polsAt(q.y).sort((a, b) => b.a - a.a).slice(0, 9)) { const a = X(p.c[0]), b = Y(p.c[1]), l = nm(p).replace(/（.*）/, ''), m = g.measureText(l).width / 2; if (a - m < 2 || a + m > W0 - 2 || b < 12 || b > H - 6 || used.some(u => Math.abs(u[0] - a) < u[2] + m && Math.abs(u[1] - b) < 15)) continue; used.push([a, b, m]); g.strokeText(l, a, b + 4); g.fillStyle = '#33261c'; g.fillText(l, a, b + 4); } }
    if (q.dot) dot(q.dot, '#b2522e', mark ? nm(q.dot) : '');
    if (mark) { if (mark.x != null) dot(mark, '#575c5f'); dot(q.place, '#b2522e', nm(q.place)); }
  }
  function tapped(ev) {
    if (G.done) return;
    const q = G.q, r = ev.target.getBoundingClientRect(), f = q.f, px = ev.clientX - r.left, py = ev.clientY - r.top;
    const lo = f.cx + (px - f.W / 2) / f.k, m = f.cy - (py - f.H / 2) / f.k, la = (Math.atan(Math.exp(m * Math.PI / 180)) * 2 - Math.PI / 2) * 180 / Math.PI;
    const dpx = Math.hypot(lo - q.place.x, my(la) - my(q.place.y)) * f.k, km = Math.round(Math.hypot((lo - q.place.x) * Math.cos(la * Math.PI / 180), la - q.place.y) * 111);
    drawMap(q, { x: lo, y: la }); settle(dpx <= 26, t('off')(km));
  }
  function answer(i) {
    if (G.done) return;
    const q = G.q; dlg.querySelectorAll('.opts button').forEach((b, j) => { b.disabled = true; if (j === q.ok) b.classList.add('ok'); else if (j === i) b.classList.add('no'); });
    if (q.dot) drawMap(q, {});
    settle(i === q.ok);
  }
  function settle(ok, extra) {
    G.done = true; if (ok) G.score++;
    const q = G.q, last = G.n === G.qs.length - 1;
    $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✓ ' + esc(t('ok')) : '✗ ' + esc(t('no'))}</b>${extra ? ` <span>${esc(extra)}</span>` : ''}<div class="fn">${esc(q.note)}</div>${q.credit ? `<small>${q.credit}</small>` : ''}${q.ev && q.kind !== 'first' ? `<div>${q.ev.r.slice(0, 3).map(refLink).join(A.t('sep'))}</div>` : ''}<div class="tools"><button data-a="next" class="go">${esc(t(last ? 'result' : 'nextq'))}</button></div></div>`;
    $('#fb').scrollIntoView({ block: 'end', behavior: 'smooth' });
  }
  function nextQ() { if (G.n < G.qs.length - 1) { G.n++; ask(); } else { if (G.kind === 'daily') { if (!G.practice) mem.set('daily', { d: G.day, s: G.score }); } else if (G.score > (mem.get('best.' + G.kind) || 0)) mem.set('best.' + G.kind, G.score); result(false); } }
  function result(old) {
    open(`${x()}<h2>${esc(t(G.kind === 'daily' ? 'daily' : 'g' + G.kind))}</h2><div class="res"><div class="st">${stars(G.score)}</div><div>${esc(t('score')(G.score, 5))}</div><p>${esc(old ? t('played') : t(G.score === 5 ? 's5' : G.score >= 3 ? 's3' : 's0'))}</p></div>
      <div class="tools mid"><button data-a="again" class="go">${esc(t('retry'))}</button>${G.kind === 'daily' ? `<button data-a="sharescore">${esc(t('share'))}</button>` : ''}<button data-a="menu">${esc(t('back'))}</button></div>`);
  }

  // ---------- who ruled here ----------
  const inRing = (r, x0, y0) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y0) !== (r[j][1] > y0) && x0 < (r[j][0] - r[i][0]) * (y0 - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  const covers = (g, x0, y0) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).some(po => inRing(po[0], x0, y0) && !po.slice(1).some(h => inRing(h, x0, y0)));
  // towns on the coast can fall just outside a simplified border: look a little way around as well
  const nearBy = (g, p) => [[.06, 0], [-.06, 0], [0, .06], [0, -.06]].some(([a, b]) => covers(g, p.x + a, p.y + b));
  function reigns(p) {
    const out = [], sure = A.pol.polities.filter(q => covers(q.g, p.x, p.y));
    const maybe = A.pol.polities.filter(q => !sure.includes(q) && !sure.some(s => s.k === q.k && s.y0 < q.y1 && s.y1 > q.y0) && nearBy(q.g, p));
    for (const q of sure.concat(maybe).sort((a, b) => a.y0 - b.y0 || b.a - a.a)) {
      const l = out.slice().reverse().find(o => o.zh === q.zh && o.k === q.k);
      if (l && q.y0 <= l.y1 + 1) l.y1 = Math.max(l.y1, q.y1); else out.push({ id: q.id, k: q.k, zh: q.zh, en: q.en, col: q.col, y0: q.y0, y1: q.y1 });
    }
    return out;
  }
  function history(p) {
    if (!p) return;
    const l = reigns(p);
    open(`${x()}<h2>${esc(nm(p))}　<small>${esc(t('hist'))}</small></h2><p class="hint">${esc(l.length ? t('hist_d') : t('nohist'))}</p>
      <div class="hist">${l.map(o => `<button data-yr="${o.y0 + 1 || 1}" data-at="${esc(p.id)}" class="${o.k}${S.year >= o.y0 && S.year < o.y1 ? ' on' : ''}" style="--c:${o.col}"><span>${fmtY(o.y0)} — ${fmtY(o.y1)}</span><b>${esc(nm(o))}</b></button>`).join('')}</div>`);
    const on = dlg.querySelector('.hist .on'); if (on) on.scrollIntoView({ block: 'center' });
  }

  // ---------- sharing ----------
  const sh = $('#share');
  function share(kind, id, text) {
    const u = new URL(location.origin + location.pathname), q = u.searchParams; let name = '', y = S.year;
    if (kind === 'e') { const v = EVENTS.find(o => o.id == id); y = v.y; q.set('y', y); q.set('e', A.hash(v.zh)); name = `${fmtY(y)}　${nm(v)}`; }
    else if (kind === 'p') { q.set('y', y); q.set('p', id); name = nm(PL.get(id)); }
    else if (kind === 'w') { q.set('y', y); q.set('w', id); name = nm(A.PE.get(id)); }
    else if (kind === 'r') { q.set('r', id); name = nm(A.RT.get(id)); }
    else if (kind === 'c') { q.set('c', id); const [b, c] = id.split('.'); name = A.chapLabel(b, +c); }
    else if (kind === 't') { q.set('t', id); const o = TM.get(id.split('.')[0]); name = `${nm(o)}　${nm(o.s[id.split('.')[1] - 1])}`; }
    else if (kind === 'g') q.set('g', id);
    if (A.globe && A.globe.on && kind !== 'g') q.set('v', '3');
    if (A.lang === 'en') q.set('l', 'en');
    const url = u.href, msg = text || `${name}\n${t('site')}`;
    sh.innerHTML = `<div class="dlg"><button class="close" data-a="close">${esc(t('close'))}</button><h2>${esc(t('share'))}</h2><div class="qt">${esc(msg.split('\n')[0])}</div><p class="hint">${esc(kind === 'g' ? '' : t('share_d'))}</p><input id="surl" readonly aria-label="URL" value="${esc(url)}">
      <div class="tools"><button data-a="copy" class="go">${esc(t('copy'))}</button><a class="btn" href="https://line.me/R/share?text=${encodeURIComponent(msg + '\n' + url)}" target="_blank" rel="noopener">${esc(t('line'))}</a>${navigator.share ? `<button data-a="sys">${esc(t('other'))}</button>` : ''}</div></div>`;
    sh.onclick = async e => {
      const b = e.target.closest('button');
      if (e.target === sh || (b && b.dataset.a === 'close')) return sh.close();
      if (!b) return;
      if (b.dataset.a === 'copy') { const i = $('#surl'); try { await navigator.clipboard.writeText(url); b.textContent = '✓ ' + t('copied'); } catch (er) { i.focus(); i.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} b.textContent = ok ? '✓ ' + t('copied') : t('nocopy'); } }
      else if (b.dataset.a === 'sys') navigator.share({ title: t('site'), text: msg, url }).catch(() => {});
    };
    if (!sh.open) sh.showModal();
  }
  return { menu, tour, game, history, share, tourEnded, redraw: drawTour, reigns, _G: G, _MAKE: MAKE, _pools: { KNOWN, EV, EVP, MAPERAS } };
};
