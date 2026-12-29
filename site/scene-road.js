/* 歧路：選錯以後，那條路真的走下去會怎樣。有起頭、有危機（要選、要拚、要忍）、有兩種下場；全是想像，標明不是聖經的記載。
   寫法見 docs/ROADS.md；內容在 scripts/scene_roads.py。演完把場景原樣放回，再回到選擇的那一刻。 */
import * as THREE from 'three';
const KEYS = ['to', 'from', 'at', 'fa', 'pillar', 'glow', 'thorns', 'leap', 'rocks', 'bolt', 'wave'];
// a road's places are written from its own middle point; here they are moved to where the scene has room
export function shift(q, ox, oz) {
  if (Array.isArray(q)) return q.map(x => shift(x, ox, oz)); if (!q || typeof q !== 'object') return q; const r = {}, mv = v => v.length === 2 ? [v[0] + ox, v[1] + oz] : [v[0] + ox, v[1], v[2] + oz];
  for (const k in q) { const v = q[k]; if (q.prop && Array.isArray(v) && (k === 'put' || k === 'round')) { r[k] = mv(v); continue; } if (q.prop && k === 'fly') { r[k] = v.map(mv); continue; } if (KEYS.includes(k) && Array.isArray(v) && typeof v[0] === 'number') r[k] = mv(v); else if (k === 'put') { r.put = {}; for (const a in v) r.put[a] = [v[a][0] + ox, v[a][1] + oz, v[a][2]]; } else if (k === 'cam' || k === 'par' || k === 'then' || k === 'else') r[k] = shift(v, ox, oz); else r[k] = v; } return r;
}
export function makeRoads(c) {
  const { SC, S, ST, ACT, P, W, LAYER, PROPS, scene, ART, ground, folk, FOLKS, loader, load, animated, L, esc, UI, zh, gain, card, save, beasts, pillar, vBlock, ding, tick } = c, $ = s => document.querySelector(s), T = (a, b) => zh ? a : b;
  const box = $('#road'); let moves = null, on = false; const made = {}, wolves = {}; window.__roads = made;
  const gl = id => FOLKS[id] ? Promise.resolve() : loader.loadAsync(`people/${id}.glb`).then(g => { g.scene.traverse(m => { if (m.isMesh && /skin/i.test(m.material.name) && !m.material.userData.lit) { m.material.userData.lit = 1; m.material.color.multiplyScalar(1); } }); FOLKS[id] = g; });
  const body = id => c.bodyOf(id);
  const getMoves = () => moves || (moves = Promise.all([loader.loadAsync('people/moves.glb'), c.neo ? null : loader.loadAsync('people/scene.glb')]).then(([m, s]) => { if (s) c.useMan(s); return m.animations; }));
  const arm = (an, mv) => { if (an.neo) for (const m of mv) an.act['_' + m.name] = an.mixer.clipAction(m); };
  async function armAll() { const mv = await getMoves(); for (const k in ACT) if (ACT[k].an) arm(ACT[k].an, mv); }
  async function cast(q) {
    const mv = await getMoves(); await Promise.all(Object.values(q).filter(v => typeof v === 'string' && !/^[*#]/.test(v)).map(v => gl(body(v.split('*')[0]))));
    for (const k in q) {
      const v = q[k], id = JSON.stringify(v); if (made[k] && made[k].src === id && made[k].an) { ACT[k] = made[k]; if (made[k].dressed) { c.dressUp(THREE, v.split('*')[0], made[k].g); made[k].dressed = 0; } continue; } if (made[k]) { made[k].g.removeFromParent(); delete made[k]; } let o;
      if (typeof v === 'object' || v[0] === '#') { const a = { k, x: 0, z: 20, ...(typeof v === 'object' ? v : { kind: v.slice(1) }) }, pr = PROPS.build(a); pr.g.rotation.order = 'YXZ'; o = { k, a, g: pr.g, an: null, op: pr.op, step: pr.step, pr }; }
      else if (v[0] === '*') { const w = await load(v.slice(1), v === '*Wolf' ? 1 : v === '*woolly-sheep' ? .85 : v === '*Horse_White' || v === '*Cow' ? 1.6 : 1.3), clip = w.userData.clips || [], an = clip.length ? animated(w.children[0] || w, clip) : { mixer: { update() {} }, act: {} }, base = an.play || (() => {}); if (v === '*Wolf') w.traverse(m => { if (m.isMesh) for (const q of [].concat(m.material)) q.color.multiplyScalar(.5); });
        an.play = (n, f) => base({ Walk: 'Walk', Jog_Fwd: 'Gallop', Eating: 'Eating', Crouch_Idle: 'Idle_2' }[n] || 'Idle', f); an.play('Idle'); an.bone = () => null; an.root = w; o = { k, a: {}, g: w, an, wild: 1 }; }
      else { const [who, size] = v.split('*'), an = folk(body(who)); c.dressUp(THREE, who, an.root); if (size) an.root.scale.setScalar(+size); arm(an, mv); an.root.add(ART.contact(1.1, 1.1)); if (!size && /^boy$|^child/.test(v)) an.root.scale.setScalar(v === 'boy' ? .72 : .8); o = { k, a: {}, g: an.root, an, hurt: 1 }; }
      o.src = id; o.g.visible = false; scene.add(o.g); made[k] = ACT[k] = o;
    }
  }
  function snap() {
    const s = { hid: ACT.adam.hid, P: { x: P.x, z: P.z, yaw: P.yaw, pitch: P.pitch, mode: P.mode, cine: P.cine, free: P.free, lock: P.lock && { pos: P.lock.pos.clone(), at: P.lock.at.clone() } }, W: { ...W, to: { ...W.to } }, lay: {}, act: {}, be: beasts.map(b => [b.g.visible, b.g.position.clone(), b.roam, b.to, b.lab && b.lab.el.style.visibility]), pil: [pillar.visible, pillar.position.clone()], birds: ST.flock.mode, dusk: $('#dusk').style.opacity };
    s.br = ST.brambles.length; for (const k in LAYER) s.lay[k] = LAYER[k].map(o => o.visible); for (const k in ACT) { const o = ACT[k]; if (made[k] === o) continue; s.act[k] = [o.g.visible, o.g.position.clone(), o.g.rotation.clone(), o.bow, o.an && o.an.cur, o.an && o.an.hold, o.an && !o.an.neo ? o.g.children.filter(q => q.isSprite).map(q => [q, q.visible]) : []]; } return s;
  }
  function back(s) {
    ST.halt(); ST.tint(0); ACT.adam.hid = s.hid; for (const k in made) { made[k].g.visible = false; if (ACT[k] === made[k]) delete ACT[k]; } for (const k in s.shadow) ACT[k] = s.shadow[k];
    for (const k in s.act) { const o = ACT[k], [v, p, r, b, cur, hd, sp] = s.act[k]; if (o.an) o.an.hold = hd; for (const [q, v] of sp || []) q.visible = v; o.g.visible = v; o.g.position.copy(p); o.g.rotation.copy(r); o.bow = b; if (o.an && cur && o.an.cur !== cur) o.an.play(cur, .05); }
    ST.brambles.splice(s.br).forEach(g => g.removeFromParent()); for (const k in LAYER) LAYER[k].forEach((o, i) => { o.visible = s.lay[k][i]; }); const to = s.W.to; Object.assign(W, s.W); W.to = Object.assign(s.keep, to); beasts.forEach((b, i) => { const q = s.be[i]; b.g.visible = q[0]; b.g.position.copy(q[1]); b.roam = q[2]; b.to = q[3]; if (b.lab) b.lab.el.style.visibility = q[4] || ''; });
    pillar.visible = s.pil[0]; pillar.position.copy(s.pil[1]); ST.flock.set(s.birds); $('#dusk').style.opacity = s.dusk; Object.assign(P, s.P); ST.clearRocks();
  }
  // strip the stage: everyone of the scene steps aside, and the road brings its own
  function clear(use = []) { ST.halt(); ACT.adam.hid = !use.includes('adam'); for (const k in ACT) { const o = ACT[k]; if (made[k] !== o) { o.g.visible = false; if (o.an) { o.g.rotation.x = o.g.rotation.z = 0; o.bow = 0; o.an.hold = false; if (!o.an.neo) for (const q of o.g.children) if (q.isSprite) q.visible = false; if (use.includes(k) || !c.neo) { for (const n in o.an.act) o.an.act[n].stop(); o.an.cur = null; o.an.play('Idle', 0); } } } } for (const k in made) { const o = made[k]; o.g.visible = false; o.g.rotation.set(0, 0, 0); o.bow = 0; o.down = 0; if (o.an) { for (const n in o.an.act) o.an.act[n].stop(); o.an.cur = null; o.an.play('Idle', 0); } ST.hold(o, null); } for (const b of beasts) { b.g.visible = false; b.to = null; b.roam = 0; if (b.lab) b.lab.el.style.visibility = 'hidden'; } pillar.visible = false; $('#dusk').style.opacity = 0; ST.flock.set('off'); ST.clearRocks(); }
  // the crisis: choose under pressure, strain with all one's might, or hold still
  function crisis(q, n) {
    if (c.auto()) return ST.waitFor(900).then(() => Math.max(0, q.n0 ?? 0));
    c.stop(); const el = $('#moment'), ms = (q.s || 9) * 1000, kind = q.kind || 'pick'; el.classList.add('cr'); let a = null, taps = 0;
    el.innerHTML = `<small>${esc(kind === 'pick' ? T('危急', 'Peril') : kind === 'tap' ? T('用力', 'Strain') : T('忍住', 'Hold still'))}</small><p>${esc(L(q.ask))}</p>` + (kind === 'pick' ? `<div>${q.opts.map((o, i) => `<button data-m="${i}">${esc(L(o))}</button>`).join('')}</div>` : kind === 'tap' ? `<b class="gg"><u></u></b><div><button class="mash" data-m="t">${esc(L(q.btn))}</button></div>` : '<b class="st2"></b>') + '<i></i>';
    el.hidden = false; if (navigator.vibrate) navigator.vibrate([60, 60, 60]); const bar = el.querySelector('i'), g = el.querySelector('.gg u'); let left = ms, t = performance.now(), hold = 0, lastBeat = 0; const need = q.need || 16;
    const moved = () => { if (left < ms - 700) a = 0; }; if (kind === 'still') addEventListener('pointerdown', moved, true); if (kind === 'tap') el.querySelector('.mash').addEventListener('pointerdown', e => { e.preventDefault(); taps++; hold += 1; ST.snd('thud', .25); if (navigator.vibrate) navigator.vibrate(12); }); else el.onclick = e => { const b = e.target.closest('[data-m]'); if (b) a = +b.dataset.m; };
    return ST.until2(() => { const d = performance.now() - t; t = performance.now(); if (!document.hidden && !document.getElementById('shot')) left -= d; bar.style.transform = `scaleX(${Math.max(0, left / ms)})`; if (t - lastBeat > 420 + 500 * left / ms) { lastBeat = t; ST.snd('heart', .8); } if (kind === 'tap') { hold = Math.max(0, hold - d / 1000 * 1.6); g.style.width = Math.min(100, hold / need * 100) + '%'; if (hold >= need) a = 1; } if (a === null && left <= 0) a = kind === 'still' ? 1 : kind === 'tap' ? 0 : (q.idle ?? 0); return a !== null; }).then(() => { removeEventListener('pointerdown', moved, true); el.onclick = null; el.hidden = true; el.classList.remove('cr'); ding(a ? [392, 494] : [294, 233], .06); return a; });
  }
  const key = (id, k) => `${SC.id}.f.${id}.${k}`, all = () => Object.keys(S.seen).filter(k => k.startsWith(`${SC.id}.f.`)).length;
  async function lost(o, id, no, force) {
    const r = o.road, sh = q => shift(q, r.o[0], r.o[1]), s = snap(); s.keep = W.to; W.to = { ...W.to }; s.shadow = {}; for (const k in r.cast) if (ACT[k] && ACT[k] !== made[k]) s.shadow[k] = ACT[k]; on = true; let n = 0; c.mood('dread', id.length + r.o[0] + 5);
    document.body.classList.add('lost'); c.wide(true); box.hidden = false; box.innerHTML = `<div class="tg">${esc(UI.imagine)}</div><button class="sk" hidden>${esc(T('整段跳過 ›', 'Skip all ›'))}</button><div class="bk"></div>`; const sk = box.querySelector('.sk'); sk.onclick = () => { ST.speed(14); box.classList.add('cut'); };
    const black = async t => { const b = box.querySelector('.bk'); b.innerHTML = `<span>${esc(t)}</span>`; b.classList.add('on'); await ST.waitFor(420); }; c.black.f = black;
    await black(L(r.title)); const ready = cast(r.cast || {}).catch(e => { console.error(e); return 'x'; }); await Promise.all([ready, ST.waitFor(1300)]); const bad = await ready === 'x';
    let again = null;
    for (;;) {
      if (again !== null) await cast(r.cast || {});
      if (!bad) { clear(r.use); c.setWorld({ deep: -9, grass: 1, river: 0, stars: 0, moon: 0, sun: 1, lum: 1, fog: .0045, lift: 0, clouds: 1, trees: SC.world && SC.world.trees === 0 ? 0 : 1, ...(r.world || {}) }, true); for (const o2 of LAYER.deep) o2.visible = false; P.free = false; P.mode = 'fp';
        if (S.seen[key(id, 0)] || S.seen[key(id, 1)]) sk.hidden = false; const un = box.querySelector('.bk'); if (r.act[0] && !r.act[0].black) un.classList.remove('on'); c.black.off = () => un.classList.remove('on');
        if (again === null) await ST.play(sh(r.act)); else { ST.speed(10); await ST.play(sh(r.act)); if (!box.classList.contains('cut')) ST.speed(0); }
        if (r.q) { if (box.classList.contains('cut')) n = S.seen[key(id, 0)] && !S.seen[key(id, 1)] ? 1 : 0; else if (force != null) n = force; else n = again !== null ? again : await crisis({ ...r.q, n0: S.seen[key(id, 0)] ? 1 : 0 }); }
        const f0 = r.fates[n] || r.fates[0], cut = box.classList.contains('cut'); await ST.play(sh(f0.play)); if (!cut && force == null) { c.mood('sorrow', n + 11); if (c.auto()) await ST.waitFor(600); else await c.tell(L(f0.say)); } ST.speed(0); }
      const f = r.fates[n] || r.fates[0], first = !S.seen[key(id, n)]; S.seen[key(id, n)] = 1; box.classList.remove('cut'); sk.hidden = true; if (force == null) ST.snd('toll', .9); ding([196, 185, 147], .07);
      if (first && force == null) gain(12, T('走進一條歧路', 'A lost road found'), [220, 196, 165]); else save(); if (force != null) break;
      const other = r.fates.length > 1 && !S.seen[key(id, 1 - n)], b = c.auto() ? 'x' : await card(`<div class="fate"><span class="tag">${esc(UI.imagine)}</span><h2>${esc(L(f.title))}</h2><p>${esc(L(f.say))}</p>${o.warn ? vBlock(o.warn) : ''}${no ? `<small class="why">${esc(no)}</small>` : ''}<div class="cnt">${esc(T('這一關的歧路', 'Lost roads in this scene'))}　${all()}/${c.total()}</div><div class="tools col">${other ? `<button data-a="o">${esc(T('那時若不這樣作，會怎樣？', 'And if you had done otherwise then?'))}</button>` : ''}</div><div class="tools"><button data-a="hint">${esc(UI.hint)}</button><button class="go" data-a="x">${esc(T('回到那一刻', 'Back to that moment'))}</button></div></div>`);
      if (b === 'o') { again = 1 - n; n = again; await black(''); continue; } if (b === 'hint') await c.hint(); break;
    }
    await black(''); c.black.f = c.black.f0; c.black.off = c.black.off0; back(s); c.calm(); box.classList.remove('cut'); on = false; await ST.waitFor(250); box.querySelector('.bk').classList.remove('on'); document.body.classList.remove('lost'); c.wide(false); ST.waitFor(700).then(() => { if (!on) box.hidden = true; });
  }
  return { armAll, ready: armAll, snap() { const s = snap(); s.keep = W.to; W.to = { ...W.to }; s.shadow = {}; return s; }, back, lost, crisis, get on() { return on; }, made };
}
