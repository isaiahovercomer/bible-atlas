/* 走進現場．試煉：黑影和野獸來攔阻（全是想像）。設計與數值見 docs/BATTLE.md。
   對手只有影子和野獸，不是人；不見血，散成塵土。只在自由走動的空檔出現，經文進行時不出現。 */
import { DROP, earn, gather } from './heroes.js';
import * as THREE from 'three';
// 武器：傷害、每下耗的體力、間隔、夠得到多遠；加成 vs＝對哪一種特別有效
export const WEAPON = {
  fist: { zh: '赤手空拳', en: 'Bare hands', dmg: 9, sp: 8, cd: .4, reach: 1.7 },
  staff: { zh: '牧人的杖', en: 'Shepherd’s staff', dmg: 15, sp: 11, cd: .55, reach: 2.5, it: 'staff', vs: 'viper', dz: '夠得遠，專打蛇', de: 'Long reach; good against vipers' },
  torch: { zh: '火把', en: 'Torch', dmg: 17, sp: 11, cd: .55, reach: 2.1, it: 'torch', vs: 'shade', dz: '黑影最怕光', de: 'Shades cannot bear its light' },
  sling: { zh: '投石索', en: 'Sling', dmg: 17, sp: 13, cd: .85, reach: 12, it: 'sling', far: 1, vs: 'raven', dz: '遠遠就打得到，連天上的也行', de: 'Strikes from afar, even in the air' },
  sword: { zh: '短劍', en: 'Short sword', dmg: 25, sp: 13, cd: .5, reach: 2.1, it: 'sword', vs: 'wolf', dz: '又快又重', de: 'Quick and heavy' } };
export const GEAR = {
  coat: { zh: '皮衣', en: 'Leather coat', dz: '受到的傷害少一成五', de: 'Takes 15% off every blow' },
  bag: { zh: '皮袋', en: 'Waterskin', dz: '每一場可以喝一次，血量回四成', de: 'Drink once in each encounter to regain 40% health' },
  shield: { zh: '盾牌', en: 'Shield', dz: '受到的傷害少四分之一', de: 'Takes a quarter off every blow' } };
// 在哪一關得到：drop＝打完第一場在地上撿；end＝走完那一關得到
export const GIFT = { gen4: ['staff', 'drop'], gen6: ['coat', 'drop'], gen7: ['torch', 'drop'], gen12: ['sling', 'drop'], gen12b: ['bag', 'drop'], gen14: ['sword', 'drop'], gen15: ['shield', 'end'] };
// 在哪些段落之前出現（flow 的序號）；神說話、顯現的關卡不放
export const PLAN = { gen4: [1, 3], gen6: [3, 5], gen7: [1, 2], gen8: [1], gen11: [1, 4], gen12: [2, 6], gen12b: [3, 9], gen13: [2, 6], gen14: [6, 8], gen16: [4], gen18: [1] };
// 對手：血量、傷害、速度、出手距離、蓄力秒數、經驗；min＝從第幾關起
const FOE = {
  shade: { zh: '黑影', en: 'Shade', hp: 30, dmg: 7, v: 2.3, r: 1.5, wind: .75, xp: 6, min: 5, w: 3 },
  viper: { zh: '毒蛇', en: 'Viper', hp: 20, dmg: 10, v: 1.7, r: 1.7, wind: .9, xp: 7, min: 5, w: 2 },
  scorpion: { zh: '蠍子', en: 'Scorpion', hp: 26, dmg: 9, v: 2.1, r: 1.4, wind: .7, xp: 7, min: 6, w: 2 },
  raven: { zh: '黑鴉', en: 'Dark raven', hp: 17, dmg: 6, v: 3.6, r: 1.6, wind: .6, xp: 6, min: 8, w: 1, fly: 1.7 },
  wolf: { zh: '惡狼', en: 'Wolf', hp: 42, dmg: 10, v: 3.3, r: 1.8, wind: .65, xp: 11, min: 9, w: 2 },
  great: { zh: '巨大的黑影', en: 'Great shade', hp: 125, dmg: 15, v: 1.7, r: 2.6, wind: 1.15, xp: 40, min: 9, w: 0 } };
// 調平衡用的數（scripts/fight_sim.mjs 會讀）：被打中時停手的機會；同時出手的上限；出手的間隔（最少、再加隨機）；閃開用的體力；閃得準還回來的體力；閃得準以後下一擊的倍數
const TUNE = { breakup: .1, stun: .16, push: .4, atOnce: 2, cd: [.8, .7], dodge: 16, back: 22, sure: 1.6 };
// 每一關兩場的難度，由 scripts/fight_sim.mjs --set 算出來
const HARD = { 5: [1.45,2.73], 6: [2.8,3.29], 7: [3.18,3.82], 8: [3.14,3.67], 9: [2.99,3.36], 10: [3.03,2.61], 11: [2.48,2.71], 12: [2.48,2.74], 13: [2.55,4.15], 15: [4.86,4.86], 17: [4.86,4.86] };
// 不管抽到哪幾隻，一場的總難度都一樣：隻數多、來得兇，每一隻就弱一點
const even = (ks, n, j) => { const h = ks.reduce((a, k) => a + FOE[k].hp, 0), d = ks.reduce((a, k) => a + FOE[k].dmg, 0) / ks.length * Math.min(TUNE.atOnce, ks.length); return Math.sqrt(900 / (h * d)) * ((HARD[n] || HARD[17] || [1, 1])[Math.min(1, j)]); };
export const maxHp = lv => Math.min(220, 100 + 8 * (lv - 1));

export function makeFight(c) {
  const { scene, camera, P, ACT, ST, ground, glow, label, unlabel, W, zh, tick } = c, L = o => zh ? o.zh : o.en, V = (x, y, z) => new THREE.Vector3(x, y, z), $ = s => document.querySelector(s);
  const F = { on: false, foes: [], hp: 100, max: 100, sp: 100, w: 'fist', kills: 0, falls: 0, inv: 0, cd: 0, act: null, rest: 0, drink: 0, shots: [], t: 0 };
  const S = c.S, own = k => k === 'fist' || !!S.items['w_' + k], has = k => !!S.items['g_' + k], owned = () => Object.keys(WEAPON).filter(own);
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .7, ...o }), eye = new THREE.MeshBasicMaterial({ color: 0xffb35a });
  const ball = (r, m, x = 0, y = 0, z = 0, s = [1, 1, 1]) => { const q = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), m); q.position.set(x, y, z); q.scale.set(...s); q.castShadow = true; return q; };
  const smokeT = (() => { const k = document.createElement('canvas'); k.width = k.height = 64; const g = k.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(12,10,20,.95)'); q.addColorStop(.5, 'rgba(18,15,30,.6)'); q.addColorStop(1, 'rgba(18,15,30,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(k); })();
  const MAKE = {
    shade(big) { const g = new THREE.Group(), s = big ? 2.1 : 1, l = []; for (let i = 0; i < (big ? 11 : 7); i++) { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: .9 })); q.userData = { a: i * 2.4, y: .25 + i * .15, r: .28 - i * .025, k: 1.15 - i * .075 }; g.add(q); l.push(q); } const e = []; for (const x of [-.13, .13]) { const q = ball(.045, eye, x, 1.12, .3); q.castShadow = false; g.add(q); e.push(q); } g.scale.setScalar(s); return { g, h: 1.5 * s, step(t, d) { l.forEach(q => { const u = q.userData, b = t * 1.6 + u.a; q.position.set(Math.sin(b) * u.r, u.y + Math.sin(t * 2 + u.a) * .05 + d * .12, Math.cos(b) * u.r); q.scale.setScalar(u.k * (1 + d * .3)); }); } }; },
    great() { return MAKE.shade(true); },
    viper() { const g = new THREE.Group(), M = mat(0x7d8a3c, { roughness: .4 }), D = mat(0x4a3420), l = []; for (let i = 0; i < 15; i++) { const q = ball(.085 * (1 - i / 20), i % 3 ? M : D); g.add(q); l.push(q); } const hd = new THREE.Group(); hd.add(ball(.12, M, 0, 0, .04, [.85, .6, 1.35])); for (const x of [-.06, .06]) hd.add(ball(.02, eye, x, .04, .14)); g.add(hd); return { g, h: .8, step(t, d) { hd.position.set(Math.sin(t * 2.4) * .06, .5 + d * .2, .25 - d * .3); l.forEach((q, i) => { if (i < 5) { const k = i / 5; q.position.set(hd.position.x * (1 - k), (.5 + d * .2) * (1 - k) + .06, (.2 - d * .3) * (1 - k) - k * .1 + Math.sin(k * 3) * .1); } else q.position.set(Math.sin((i - 5) * .75 - t * 5) * .2, .07, -.1 - (i - 5) * .12); }); } }; },
    scorpion() { const g = new THREE.Group(), M = mat(0x7a4424, { roughness: .35 }), l = [], legs = []; for (let i = 0; i < 4; i++) g.add(ball(.2 - i * .018, M, 0, .2, .22 - i * .19, [1.05, .6, .85])); for (let i = 0; i < 7; i++) { const q = ball(i === 6 ? .07 : .085, M); g.add(q); l.push(q); } for (const s of [-1, 1]) { const a = ball(.07, M, s * .24, .2, .42, [.7, .7, 2.2]); a.rotation.y = s * .5; g.add(a, ball(.12, M, s * .33, .22, .66, [.8, .55, 1.4])); for (let i = 0; i < 3; i++) { const q = new THREE.Mesh(new THREE.CylinderGeometry(.018, .012, .42, 5), M); q.position.set(s * .27, .13, .12 - i * .18); q.rotation.z = s * 1.05; g.add(q); legs.push(q); } } return { g, h: .85, step(t, d) { l.forEach((q, i) => { const a = i * .42 + d * .35; q.position.set(0, .24 + Math.sin(a) * .52, -.42 - Math.sin(a * .9) * .16 + (1 - Math.cos(a)) * .32); }); legs.forEach((q, i) => { q.rotation.x = Math.sin(t * 14 + i * 1.7) * .25; }); } }; },
    raven() { const g = new THREE.Group(), M = mat(0x17171c, { side: THREE.DoubleSide, roughness: .5 }), G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -.2, 0, 0, .18, .75, .02, -.12, .75, .02, -.12, 0, 0, .18, .4, 0, .2], 3)); G.computeVertexNormals(); const a = new THREE.Mesh(G, M), b = new THREE.Mesh(G, M); b.scale.x = -1; g.add(ball(.13, M, 0, 0, 0, [.8, .8, 1.9]), ball(.09, M, 0, .06, .26), ball(.015, eye, .05, .09, .32), ball(.015, eye, -.05, .09, .32), a, b); const bk = new THREE.Mesh(new THREE.ConeGeometry(.03, .13, 5), mat(0x3a3428)); bk.rotation.x = 1.57; bk.position.set(0, .05, .39); g.add(bk); return { g, h: .5, step(t) { a.rotation.z = Math.sin(t * 13) * .75; b.rotation.z = -a.rotation.z; } }; } };
  async function make(k) {
    if (k !== 'wolf') return MAKE[k]();
    const w = await c.load('Wolf', .98), an = c.animated(w, w.userData.clips); w.traverse(m => { if (m.isMesh) for (const q of [].concat(m.material)) { q.color.multiplyScalar(.42); q.needsUpdate = true; } }); an.play('Idle'); return { g: w, h: 1.1, an, step(t, d, dt, mv) { an.play(d > .3 ? 'Idle_2' : mv ? 'Gallop' : 'Idle', .15); an.mixer.update(dt); } };
  }
  const ringG = new THREE.RingGeometry(.82, 1, 40); ringG.rotateX(-Math.PI / 2);
  async function spawn(k, a, d, f) {
    const T = FOE[k], m = await make(k), hp = Math.round(T.hp * f ** 1.2 * (1 - .12 * Math.min(3, F.falls))), x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d; scene.add(m.g);
    const ring = new THREE.Mesh(ringG, new THREE.MeshBasicMaterial({ color: 0xe4572e, transparent: true, opacity: 0, depthWrite: false })); scene.add(ring);
    const o = { k, T, m, x, z, hp, max: hp, dmg: T.dmg * f ** .8 * (1 - .2 * Math.min(3, F.falls)), st: 'in', t: 0, cd: .8 + Math.random() * 1.2, stun: 0, ring, side: Math.random() < .5 ? -1 : 1, ph: Math.random() * 9, d: 0 };
    o.lab = label(m.g, (T.fly ? .7 : m.h + .25), `<i class="fb"><u></u></i>`); o.lab.el.classList.add('foe'); m.g.position.set(x, ground(x, z), z); ST.FX.dust(m.g.position, 26, .7); F.foes.push(o); return o;
  }
  const num = (o, t, cl = '') => { const h = new THREE.Object3D(); h.position.copy(o.m ? o.m.g.position : V(P.x, ground(P.x, P.z), P.z)); scene.add(h); const l = label(h, o.m ? o.m.h + .5 : 2.1, `<b class="hit ${cl}">${t}</b>`); let k = 0; const f = dt => { k += dt; h.position.y += dt * 1.1; if (k > .75) { tick().splice(tick().indexOf(f), 1); unlabel(l); h.removeFromParent(); } }; tick().push(f); };
  function drop(o) { o.dead = 1; F.foes.splice(F.foes.indexOf(o), 1); o.ring.removeFromParent(); unlabel(o.lab); const p = o.m.g.position.clone(); ST.FX.dust(p, 46, .7); if (o.k === 'shade' || o.k === 'great') ST.FX.light(p, 24, .5); ST.snd('gust', .7); let k = 0; const f = dt => { k += dt * 2.6; o.m.g.scale.multiplyScalar(Math.max(.01, 1 - dt * 5)); if (k > 1) { tick().splice(tick().indexOf(f), 1); o.m.g.removeFromParent(); } }; tick().push(f);
    F.kills++; S.items['k_' + o.k] = (S.items['k_' + o.k] || 0) + 1; const xp = Math.round(o.T.xp * (1 + .06 * (c.n - 5)) * (c.again() ? .5 : 1)); F.xp += xp; earn(S, o.k === 'great' ? 30 : 8); if (o.k === 'great' || Math.random() < .5) gather(S, DROP[o.k]); num(o, `+${xp}`, 'xp');
    if (Math.random() < .3) { F.hp = Math.min(F.max, F.hp + 12); } hud(); }
  function strike(o, w) { let d = w.dmg * (1 + .03 * (c.lv() - 1)) * (F.w === 'fist' ? 1 + .07 * (c.n - 5) : 1) * (.88 + Math.random() * .24); const good = w.vs === o.k || (w.vs === 'shade' && o.k === 'great'), crit = Math.random() < .1; if (good) d *= 1.45; if (crit) d *= 1.6; const sure = F.sure; if (sure) { d *= TUNE.sure; F.sure = 0; } d = Math.round(d); o.hp -= d; o.stun = o.k === 'great' ? .06 : TUNE.stun; if (o.k !== 'great' && Math.random() < TUNE.breakup) { o.st = 'chase'; o.t = 0; } const a = Math.atan2(o.x - P.x, o.z - P.z), kb = o.k === 'great' ? .1 : TUNE.push; o.x += Math.sin(a) * kb; o.z += Math.cos(a) * kb; num(o, d, crit || good || sure ? 'big' : ''); ST.snd('thud', .5); ST.FX.dust(o.m.g.position.clone().add(V(0, o.m.h * .5, 0)), 9, .25); o.lab.el.querySelector('u').style.width = Math.max(0, o.hp / o.max * 100) + '%'; if (navigator.vibrate) navigator.vibrate(12); if (o.hp <= 0) drop(o); }
  const near = r => { let b = null; for (const o of F.foes) { const d = Math.hypot(o.x - P.x, o.z - P.z); if (d < r && (!b || d < b.d)) b = { o, d }; } return b; };
  function attack() {
    if (!F.on || F.cd > 0 || F.down) return; const w = WEAPON[F.w]; if (F.sp < w.sp) { bar('tired'); return; }
    F.sp -= w.sp; F.rest = .5; F.cd = w.cd; const q = near(w.reach + (w.far ? 0 : 1.1)); if (q) { P.aim = Math.atan2(q.o.x - P.x, q.o.z - P.z); if (!w.far && q.d > w.reach * .75) { const s = Math.min(.9, q.d - w.reach * .6); P.x += Math.sin(P.aim) * s; P.z += Math.cos(P.aim) * s; } } else P.aim = P.face != null && P.moving2 ? P.face : P.yaw + Math.PI;
    F.act = { k: w.far ? 'throw' : F.w === 'fist' ? 'fist' : 'swing', t: 0, d: w.cd * .85, hit: 0, side: (F.side = -(F.side || 1)) }; ST.snd('rustle', .35); hud();
  }
  function land() { const w = WEAPON[F.w]; if (w.far) { const m = ball(.07, mat(0x9a9184)); m.position.set(P.x, ground(P.x, P.z) + 1.5, P.z); scene.add(m); const q = near(w.reach); F.shots.push({ m, o: q && q.o, a: P.aim, t: 0 }); return; }
    let n = 0; for (const o of F.foes.slice()) { const d = Math.hypot(o.x - P.x, o.z - P.z), a = Math.atan2(o.x - P.x, o.z - P.z) - P.aim; if (d < w.reach + (o.k === 'great' ? .8 : .25) && Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 1.05 && n < (F.w === 'fist' ? 1 : 3)) { n++; strike(o, w); } } }
  function dodge() { if (!F.on || F.act && F.act.k === 'dodge' || F.down) return; if (F.sp < TUNE.dodge) { bar('tired'); return; } F.sp -= TUNE.dodge; F.rest = .5; F.inv = .45; F.hitAt = 0; const q = near(9), a = P.moving2 ? P.face : q ? Math.atan2(P.x - q.o.x, P.z - q.o.z) : P.yaw; F.act = { k: 'dodge', t: 0, d: .34, a, hit: 1 }; ST.FX.dust(V(P.x, ground(P.x, P.z), P.z), 12, .4); ST.snd('rustle', .6); hud(); }
  function hurt(o) { if (F.inv > 0 || F.down) { if (F.act && F.act.k === 'dodge' || F.inv > .05 && !F.hitAt) { F.sure = 1; F.sp = Math.min(100, F.sp + TUNE.back); num({}, zh ? '閃過！下一擊加重' : 'Dodged! Next blow is heavier', 'xp'); bars(); } return; } let d = o.dmg * (.85 + Math.random() * .3) * (has('coat') ? .85 : 1) * (has('shield') ? .75 : 1); d = Math.max(1, Math.round(d)); F.hp -= d; F.inv = .5; F.hitAt = 1; num({}, '−' + d, 'hurt'); ST.snd('thud', .9); bar('ouch'); if (navigator.vibrate) navigator.vibrate(40); hud(); if (F.hp <= 0) F.down = 1; }
  function quaff() { if (!F.on || !has('bag') || F.drink || F.hp >= F.max) return; F.drink = 1; F.hp = Math.min(F.max, F.hp + F.max * .4); num({}, '+' + Math.round(F.max * .4), 'xp'); ST.snd('water'); hud(); }
  function swap() { const l = owned(); F.w = l[(l.indexOf(F.w) + 1) % l.length]; arm(); try { localStorage.setItem('ba.scene.weapon', F.w); } catch (e) {} hud(); }
  const arm = () => ST.hold(ACT.adam, WEAPON[F.w].it || null);
  // the player's body: the arm is moved over whatever the walking clip does
  const bones = {}; const bone = (n, re) => bones[n] || (bones[n] = ACT.adam.an.bone(re)), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), ax = V(0, 0, 0);
  function turn(b, x, y, z, a) { if (!b || !a) return; ax.set(x, y, z).applyQuaternion(ACT.adam.g.getWorldQuaternion(qa)).normalize(); b.parent.getWorldQuaternion(qa); qb.copy(qa).invert(); ax.applyQuaternion(qb); qa.setFromAxisAngle(ax, a); b.quaternion.premultiply(qa); }
  function pose() { if (!F.on) return; const u = bone('u', /DEF-?upper.?arm.?R$/i), f = bone('f', /DEF-?fore.?arm.?R$/i), ul = bone('ul', /DEF-?upper.?arm.?L$/i), fl = bone('fl', /DEF-?fore.?arm.?L$/i), s = bone('s', /DEF-?spine.?002$/i), A = F.act, e = k => k * k * (3 - 2 * k); ACT.adam.g.updateMatrixWorld(true);
    if (!A) { turn(u, 1, 0, 0, -.45); turn(f, 1, 0, 0, -.8); turn(ul, 1, 0, 0, -.5); turn(fl, 1, 0, 0, -.9); return; } const k = Math.min(1, A.t / A.d);
    if (A.k === 'fist') { const p = k < .3 ? e(k / .3) * -.2 : k < .5 ? e((k - .3) / .2) : 1 - e((k - .5) / .5), L1 = A.side > 0; turn(s, 0, 1, 0, (L1 ? 1 : -1) * p * .55); turn(L1 ? u : ul, 1, 0, 0, -.45 - p * 1.1); turn(L1 ? f : fl, 1, 0, 0, -.8 + p * .75); turn(L1 ? ul : u, 1, 0, 0, -.6); turn(L1 ? fl : f, 1, 0, 0, -1.3); }
    else if (A.k === 'dodge') turn(s, 1, 0, 0, Math.sin(k * Math.PI) * .7);
    else { const p = k < .35 ? e(k / .35) * -2.5 : k < .6 ? -2.5 + e((k - .35) / .25) * 2 : -.5; turn(s, 0, 1, 0, k < .35 ? -.4 * e(k / .35) : -.4 + .85 * e(Math.min(1, (k - .35) / .25)) * (1 - Math.max(0, k - .6))); turn(u, 1, 0, 0, p); turn(f, 1, 0, 0, k < .35 ? -.7 : -.15); turn(ul, 1, 0, 0, -.4); } }
  function step(dt, t) {
    if (!F.on || c.busy()) return; F.t += dt; F.cd -= dt; F.inv -= dt; F.rest -= dt; if (F.rest <= 0 && F.sp < 100) { F.sp = Math.min(100, F.sp + 21 * dt); bars(); }
    if (F.act) { const A = F.act; A.t += dt; if (A.k === 'dodge') { const v = 9 * dt; P.x += Math.sin(A.a) * v; P.z += Math.cos(A.a) * v; } else if (!A.hit && A.t > A.d * .45) { A.hit = 1; land(); } if (A.t >= A.d) { F.act = null; P.aim = null; } }
    for (const s of F.shots.slice()) { s.t += dt; const p = s.m.position; if (s.o && !s.o.dead) { const g = s.o.m.g.position, dx = g.x - p.x, dy = g.y + s.o.m.h * .5 - p.y, dz = g.z - p.z, d = Math.hypot(dx, dy, dz), v = 21 * dt; if (d < v + .25) { strike(s.o, WEAPON.sling); s.t = 9; } else p.set(p.x + dx / d * v, p.y + dy / d * v, p.z + dz / d * v); } else { p.x += Math.sin(s.a) * 21 * dt; p.z += Math.cos(s.a) * 21 * dt; p.y -= 2 * dt; } if (s.t > 1.4) { s.m.removeFromParent(); F.shots.splice(F.shots.indexOf(s), 1); } }
    let busy = F.foes.filter(o => o.st === 'wind').length; const q = near(30);
    if (q && !c.drag()) { const want = Math.atan2(P.x - q.o.x, P.z - q.o.z); let e = want - P.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(e) > .5) P.yaw += e * Math.min(1, dt * 1.5); }
    for (const o of F.foes.slice()) {
      o.t += dt; o.cd -= dt; o.stun -= dt; const dx = P.x - o.x, dz = P.z - o.z, d = Math.hypot(dx, dz) || .01, T = o.T; let mv = false;
      if (o.stun <= 0) {
        if (o.st === 'in' && o.t > .5) o.st = 'chase';
        if (o.st === 'chase') { const stop = T.r * .85; if (d > stop) { const v = T.v * (1 + .012 * (c.n - 5)) * dt, wv = Math.sin(t * 1.3 + o.ph) * .45; o.x += (dx / d + -dz / d * wv * o.side * .6) * v; o.z += (dz / d + dx / d * wv * o.side * .6) * v; mv = true; } else if (o.cd <= 0 && busy < TUNE.atOnce) { o.st = 'wind'; o.t = 0; busy++; } else { o.x += -dz / d * o.side * T.v * .35 * dt; o.z += dx / d * o.side * T.v * .35 * dt; mv = true; } }
        else if (o.st === 'wind') { o.d = Math.min(1, o.t / T.wind); if (o.t >= T.wind) { if (d < T.r + .5) hurt(o); o.st = 'back'; o.t = 0; o.cd = TUNE.cd[0] + Math.random() * TUNE.cd[1]; } }
        else if (o.st === 'back') { o.d = Math.max(0, 1 - o.t * 5); if (o.t > .45) { o.st = 'chase'; o.d = 0; } }
      }
      for (const p of F.foes) if (p !== o) { const ex = o.x - p.x, ez = o.z - p.z, ed = Math.hypot(ex, ez); if (ed < 1 && ed > .001) { o.x += ex / ed * dt * 1.4; o.z += ez / ed * dt * 1.4; } }
      const g = o.m.g, lunge = o.st === 'back' ? Math.sin(Math.min(1, o.t / .3) * Math.PI) * .5 : 0; g.position.set(o.x + dx / d * lunge, ground(o.x, o.z) + (T.fly ? T.fly - (o.st === 'back' ? Math.sin(Math.min(1, o.t / .4) * Math.PI) * .6 : 0) + Math.sin(t * 3 + o.ph) * .12 : 0), o.z + dz / d * lunge); g.rotation.y = Math.atan2(dx, dz); o.m.step(t + o.ph, o.d, dt, mv);
      o.ring.visible = o.st === 'wind'; if (o.ring.visible) { o.ring.position.set(o.x, ground(o.x, o.z) + .12, o.z); o.ring.scale.setScalar((T.r + .5) * (.35 + .65 * o.d)); o.ring.material.opacity = .25 + .65 * o.d; }
    }
  }
  // ---------- what is shown ----------
  const ui = $('#fight');
  function hud() { ui.hidden = !F.on; if (!F.on) return; const w = WEAPON[F.w]; ui.querySelector('.wn').textContent = L(w); ui.querySelector('[data-f=skip]').textContent = zh ? '繞過去' : 'Go round'; ui.querySelector('[data-f=swap]').disabled = owned().length < 2; const b = ui.querySelector('[data-f=drink]'); b.hidden = !has('bag'); b.disabled = !!F.drink; ui.querySelector('.left').textContent = zh ? `還有 ${F.foes.length}` : `${F.foes.length} left`; bars(); }
  function bars() { ui.querySelector('.hp u').style.width = Math.max(0, F.hp / F.max * 100) + '%'; ui.querySelector('.hp b').textContent = `${Math.max(0, Math.ceil(F.hp))} / ${F.max}`; ui.querySelector('.sp u').style.width = F.sp + '%'; ui.classList.toggle('low', F.hp < F.max * .3); }
  const bar = k => { ui.classList.remove(k); void ui.offsetWidth; ui.classList.add(k); };
  ui.addEventListener('pointerdown', e => { const b = e.target.closest('[data-f]'); if (!b) return; e.preventDefault(); e.stopPropagation(); ({ hit: attack, dodge, swap, drink: quaff, skip() { F.skip = 1; } })[b.dataset.f](); });
  addEventListener('keydown', e => { if (!F.on) return; if (e.code === 'KeyJ' || e.code === 'Space') { e.preventDefault(); attack(); } else if (e.code === 'KeyK' || e.code === 'ShiftLeft') dodge(); else if (e.code === 'KeyL' || e.code === 'KeyQ') swap(); else if (e.code === 'KeyH') quaff(); });
  // which ones come: by the number of the scene, at random; the second time in a scene there are more, or one great one
  function wave(j) { const n = c.n, l = [], ks = Object.keys(FOE).filter(k => FOE[k].w && FOE[k].min <= n), pick = () => { let r = Math.random() * ks.reduce((a, k) => a + FOE[k].w, 0); for (const k of ks) if ((r -= FOE[k].w) < 0) return k; return ks[0]; }; let m = Math.min(c.low ? 4 : 5, 2 + (j ? 1 : 0) + (n > 9 ? 1 : 0) + (Math.random() < .4 ? 1 : 0)); if (n === 5 && !j) return ['shade', 'viper']; if (j && n >= 9 && Math.random() < .6) { l.push('great'); m -= 2; } while (m-- > 0) l.push(pick()); return l; }
  async function run(j, gift) {
    const mode = P.mode, hero = c.hero; F.max = maxHp(c.lv()); F.hp = F.max; F.sp = 100; F.drink = 0; F.skip = 0; F.xp = 0; F.foes = []; F.shots = []; F.act = null; F.falls = 0; F.sure = 0; let k0 = F.kills;
    let w0 = 'fist'; try { w0 = localStorage.getItem('ba.scene.weapon') || 'fist'; } catch (e) {} F.w = own(w0) ? w0 : 'fist'; const best = owned(); if (F.w === 'fist' && best.length > 1) F.w = best[best.length - 1];
    if (!hero) { ACT.adam.g.visible = true; ST.wear(ACT.adam, 'robe', 0x7f8a8f); } arm(); P.mode = 'chase'; P.free = true; P.pitch = -.03; F.on = true; F.down = 0; document.body.classList.add('fighting'); const list = wave(j), hard = even(list, c.n, j);
    for (;;) {
      hud(); for (let i = 0; i < list.length; i++) { const a = P.yaw + Math.PI + (i - (list.length - 1) / 2) * .62 + (Math.random() - .5) * .3; await spawn(list[i], a, 8.5 + Math.random() * 3, hard); } hud();
      if (c.test) c.test(F, { attack, dodge });
      await c.until(() => !F.foes.length || F.down || F.skip); if (!F.down) break;
      P.free = false; F.falls++; F.xp = 0; k0 = F.kills; await c.fade(true); clear(); await c.cap(zh ? '你倒下了。站起來，再試一次。' : 'You have fallen. Rise, and try again.', 1700); F.hp = F.max; F.sp = 100; F.drink = 0; F.down = 0; F.act = null; P.aim = null; await c.fade(false); P.free = true;
    }
    const won = !F.skip; clear(); if (won && F.xp) c.gain(F.xp, zh ? `擊退 ${F.kills - k0} 個` : `${F.kills - k0} driven off`); 
    if (won && gift && !own(gift) && !has(gift)) await pick(gift);
    F.on = false; F.act = null; P.aim = null; document.body.classList.remove('fighting'); ST.hold(ACT.adam, null); P.mode = mode; hud(); ui.hidden = true; return won;
  }
  function clear() { for (const o of F.foes) { o.m.g.removeFromParent(); o.ring.removeFromParent(); unlabel(o.lab); } F.foes = []; for (const s of F.shots) s.m.removeFromParent(); F.shots = []; }
  // something lies on the ground ahead
  async function pick(k) { const x = P.x - Math.sin(P.yaw) * 3.4, z = P.z - Math.cos(P.yaw) * 3.4, g = new THREE.Group(), T = WEAPON[k] || GEAR[k], th = c.thing(T.it || { coat: 'coatskin', bag: 'bag', shield: 'shield' }[k]); th.position.y = .9; g.add(th, glow(2.6, .7, .9)); g.children[1].position.y = .9; g.position.set(x, ground(x, z), z); scene.add(g); const l = label(g, 1.9, `<em>${L(T)}</em>`), spin = dt => { th.rotation.y += dt * 1.6; }; tick().push(spin); c.prompt(zh ? `地上有一件東西：${T.zh}` : `Something lies on the ground: ${T.en}`); ui.querySelector('.left').textContent = '';
    await c.until(() => Math.hypot(P.x - x, P.z - z) < 1.5); tick().splice(tick().indexOf(spin), 1); unlabel(l); g.removeFromParent(); c.prompt(''); give(k); }
  function give(k) { const T = WEAPON[k] || GEAR[k]; S.items[(WEAPON[k] ? 'w_' : 'g_') + k] = 1; if (WEAPON[k]) { F.w = k; try { localStorage.setItem('ba.scene.weapon', k); } catch (e) {} if (F.on) arm(); } c.gain(15, (zh ? '得到 ' : 'Gained: ') + L(T)); if (F.on) hud(); }
  const bagHtml = esc => { const kills = Object.keys(FOE).filter(k => S.items['k_' + k]), l = owned().filter(k => k !== 'fist'), g = Object.keys(GEAR).filter(has); return `<h3>${zh ? '試煉' : 'Trials'}<small>${zh ? '血量' : 'Health'} ${maxHp(c.lv())}　${zh ? '體力' : 'Stamina'} 100</small></h3><ul>${l.map(k => `<li><i style="background:#b2522e"></i>${esc(L(WEAPON[k]))}<small>${esc(zh ? WEAPON[k].dz : WEAPON[k].de)}</small></li>`).join('')}${g.map(k => `<li><i style="background:#6d8b9b"></i>${esc(L(GEAR[k]))}<small>${esc(zh ? GEAR[k].dz : GEAR[k].de)}</small></li>`).join('')}${!l.length && !g.length ? `<li class="no"><i></i>${zh ? '還是赤手空拳' : 'Bare hands so far'}</li>` : ''}</ul>${kills.length ? `<p class="kl">${zh ? '擊退過：' : 'Driven off: '}${kills.map(k => `${esc(L(FOE[k]))} ${S.items['k_' + k]}`).join(zh ? '、' : ', ')}</p>` : ''}`; };
  return { F, run, step, pose, give, bagHtml, owned, has, own };
}
