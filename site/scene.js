/* 走進現場：3D 子關卡的共用引擎。劇本在 scenes/<id>.json；經文執行時取自原文聖經的資料（恢復本），不放在本站。
   原則見 docs/SCENES.md。網址：scene.html?s=gen2&l=zh|en&q=low|mid|high&auto=1&b=<從第幾幕開始> */
import * as THREE from 'three';
import { makeArt } from './scene-art.js';
import { makeStage } from './scene-act.js';
import { makeProps, makeThing } from './scene-props.js';
import { makeRoads } from './scene-road.js';
import { makeClock } from './scene-time.js';
import { makePost } from './scene-post.js';
import { makeScore } from './scene-score.js';
import { bodyOf, dressUp, AIR } from './rules/paint.js';
import { MeshoptDecoder } from 'three/addons/meshopt_decoder.module.js';
import { isNew, isEden, castOf, BONE } from './cast.js';
import { makeSocial } from './scene-people.js';
import { makeFight, PLAN, GIFT, GEAR } from './scene-fight.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as skinClone } from 'three/addons/utils/SkeletonUtils.js';

const VERSION = '0.26.0 試作';
const qs = new URLSearchParams(location.search);
const lang = qs.get('l') === 'en' || (!qs.get('l') && !/^zh/i.test(navigator.language || 'zh')) ? 'en' : 'zh';
const zh = lang === 'zh';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const L = o => o ? o[lang] : '';
const SPD = clamp0(+qs.get('spd') || 1);          // tests run the scenes faster
function clamp0(v) { return Math.max(.5, Math.min(12, v)); }
const TIME = makeClock({ spd: SPD, cut: () => started && (!P.free || !!P.lock) }), wait = TIME.wait;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const UI = zh ? { well: '作得好', hold: '按住，到了記號就放開', map: '‹ 地圖', fp: '第一人稱', top: '頭頂視角', story: '只看故事', start: '開始', retry: '重新選擇', hint: '看提示', next: '繼續', imagine: '想像支線 · 聖經不是這樣記載', bible: '經文', scene: '場景為想像還原', again: '再走一次', read: '讀這一章', free: '自由走走', free_d: '點一個人，可以和他相處', fin: '回到結束', arena: '人物與擂台', trial: '試煉', on: '開', off: '關', trial_d: '走動的時候，會有黑影和野獸來攔阻（想像）。點一下可以開或關。', tr_h: '有甚麼來攔阻你', tr_p: '從這一關起，走動的時候會有黑影和野獸跑出來。右下的大按鈕是出手，旁邊是閃開；紅圈亮滿以前走開，就打不到你。出手和閃開都會用體力，停一下就回來。', tr_v: '對手不是人。「我們並不是與血肉之人摔跤」（弗6:12）「抵擋魔鬼，魔鬼就必離開你們逃跑了」（雅4:7）', tr_s: '這些是想像，經文沒有這樣記載。不想打，隨時可以按「繞過去」。', tr_go: '好，站住', tr_ask: '站住，抵擋牠們', tomap: '回首頁', nextL: '下一關', suggest: '建議', loading: '載入中…', fail: '載入失敗，請檢查網路後重新整理。', typ: '豫表', named: n => `已起名 ${n}`, nolink: '（經文暫時取不到，請點「讀這一章」）',
  bag: '背包', sound: '聲音', warning: '經上的警告', close: '關閉', level: '等級', xp: '經驗', items: '物品', seen: '見聞', puzzle: '拼圖', levels: '關卡圖鑑', pieces: (a, b) => `${BOOKS[SC.book][2]} ${a}/${b} 片`, local: '記錄存在這個裝置上。', acct: '登入後記錄跟着帳號，換手機也在。', login: 'LINE 登入', glogin: 'Google 登入', go: n => `➤ 帶我去（${n} 公尺）`, logout: '登出', signed: n => `已登入：${n}`, loginFail: '登入沒有成功，請再試一次。', got: n => `${n} 放進背包`, found: n => `發現：${n}`, piece: '得到一片拼圖', where: '在河邊', later: '以後的關卡會用到', reward: '這一關的收穫', firstTry: '一次選對', noHint: '沒看提示', done: '完成關卡', ending: '這一趟的結局', endings: '結局', other: '看別的結局', unseen: '還沒有走到', roads: '走過的路', newEnd: n => `新的結局：${n}`, went: '這一趟', now: '這一刻', unasked: '故事還沒有停在這裏……', hidden: '隱藏的結局', text: '這一段經文' }
  : { well: 'Well done', hold: 'Hold, and let go at the mark', map: '‹ Map', fp: 'First person', top: 'From above', story: 'Story only', start: 'Begin', retry: 'Choose again', hint: 'Hint', next: 'Continue', imagine: 'Imagined · the Bible does not record this', bible: 'Scripture', scene: 'The scenery is imagined', again: 'Walk it again', read: 'Read the chapter', free: 'Walk freely', free_d: 'Tap a person to approach him', fin: 'Back to the end', arena: 'People and Arena', trial: 'Trials', on: 'on', off: 'off', trial_d: 'Shades and wild beasts bar the way while you walk about (imagined). Tap to turn this on or off.', tr_h: 'Something bars your way', tr_p: 'From this scene on, shades and wild beasts come out while you walk about. The large button strikes; the one beside it dodges. Step away before the red ring fills and the blow will miss. Striking and dodging use stamina, which returns when you pause.', tr_v: 'They are not people. “our wrestling is not against blood and flesh” (Eph. 6:12) “withstand the devil, and he will flee from you” (James 4:7)', tr_s: 'This is imagined; the Bible does not record it. If you would rather not fight, tap “Go round” at any time.', tr_go: 'Stand firm', tr_ask: 'Stand, and withstand them', tomap: 'Home', nextL: 'Next scene', suggest: 'Suggested', loading: 'Loading…', fail: 'Could not load. Check the connection and reload.', typ: 'Type', named: n => `${n} named`, nolink: '(The text could not be loaded; tap “Read the chapter”.)',
    bag: 'Bag', sound: 'Sound', warning: 'The warning in the Scripture', close: 'Close', level: 'Level', xp: 'XP', items: 'Items', seen: 'Discoveries', puzzle: 'Puzzle', levels: 'Scenes', pieces: (a, b) => `${BOOKS[SC.book][3]} ${a}/${b} pieces`, local: 'Your record is kept on this device.', acct: 'Sign in and your record follows your account to any phone.', login: 'LINE sign-in', glogin: 'Google sign-in', go: n => `➤ Take me there (${n} m)`, logout: 'Sign out', signed: n => `Signed in: ${n}`, loginFail: 'Could not sign in. Please try again.', got: n => `${n} added to the bag`, found: n => `Found: ${n}`, piece: 'A puzzle piece', where: 'by the river', later: 'Later scenes will use these', reward: 'Gained in this scene', firstTry: 'Right the first time', noHint: 'No hints', done: 'Scene completed', ending: 'How this walk ended', endings: 'Endings', other: 'See another ending', unseen: 'Not reached yet', roads: 'Roads walked', newEnd: n => `A new ending: ${n}`, went: 'On this walk', now: 'At this moment', unasked: 'The story does not stop here …', hidden: 'A hidden ending', text: 'The passage' };
const IL = 'https://isaiahovercomer.github.io/interlinear-bible/';
const RCV = 'https://cdn.jsdelivr.net/gh/isaiahovercomer/interlinear-bible@main/data/';
const ASSET = 'https://cdn.jsdelivr.net/gh/isaiahovercomer/bible-atlas@c1af9d0bec/scene-assets/';   // models are served from the open repository
const BT = window.BOOT; if (BT) { BT.plan([['s', '這一關的劇本', 'the story of this scene', 1], ['m', '人物和動物的模型', 'the people and creatures', 3], ['w', '山和天空', 'the hills and sky', 1]]); BT.tick('app'); }
$('#ver').textContent = 'v' + VERSION;

// ---------- quality ----------
const mobile = matchMedia('(pointer:coarse)').matches;
let tier = qs.get('q') || ((navigator.deviceMemory || 4) <= 2 || (navigator.hardwareConcurrency || 4) <= 4 ? 'low' : mobile ? 'mid' : 'high');
const Q = { low: { pr: 1, grass: 2500, trees: 40, shadow: 0, aa: false }, mid: { pr: 1.5, grass: 7000, trees: 80, shadow: 1024, aa: false }, high: { pr: 2, grass: 16000, trees: 130, shadow: 2048, aa: true } }[tier] || {};

// ---------- script, scripture, saved progress ----------
const SC = await fetch(`scenes/${(qs.get('s') || 'gen2').replace(/\W/g, '')}.json`).then(r => r.json());
if (BT) BT.tick('s');
const VERSES = {};
// each chapter is asked for from the CDN, then from the original site; one that fails does not spoil the others
const chapter = async (c, own) => { for (const base of [RCV, IL + 'data/', RCV]) { try { const r = await fetch(`${base}rcv-${lang}/${SC.book}/${c}.json`); if (!r.ok) continue; for (const v of (await r.json()).verses) { if (own) VERSES[v.n] = v.text; VERSES[`${c}:${v.n}`] = v.text; } return; } catch (e) {} } };
const verseReady = Promise.all([SC.ch, ...(SC.also || [])].map((c, i) => chapter(c, !i)));
const BOOKS = { Gen: ['創', 'Gen.', '創世記', 'Genesis'], Exod: ['出', 'Exod.', '出埃及記', 'Exodus'] };
const spanRef = () => SC.ref ? L(SC.ref) : `${refOf(SC.from)}–${SC.to}`, allVerses = () => { const a = []; for (let n = SC.from; n <= SC.to; n++) a.push(n); return (SC.lead || []).concat(a, SC.more || []); };
const refOf = n => `${BOOKS[SC.book][zh ? 0 : 1]}${zh ? '' : ' '}${typeof n === 'string' ? n : SC.ch + ':' + n}`;
const TX = k => L(SC.text[k]);
// progress: { xp, items:{gold:1}, seen:{'gen2.river':1}, done:{gen2:{n,wrong,hints,t,b:'Gen',i:2}} } — kept on this device; when signed in the same object is merged with the account's copy.
// A finished scene is one piece (number i) of its book's picture.
const SAVE = 'ba.scene.v1', blank = () => ({ xp: 0, items: {}, seen: {}, done: {} });
const S = (() => { try { return Object.assign(blank(), JSON.parse(localStorage.getItem(SAVE) || '{}')); } catch (e) { return blank(); } })();
delete S.pieces; if (S.done[SC.id]) Object.assign(S.done[SC.id], { b: SC.book, i: SC.piece.i });
const save = () => { try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} sync(); };
let LEVELS = []; fetch('scenes/index.json').then(r => r.json()).then(d => { LEVELS = d; d.forEach(o => { if (S.done[o.id]) S.done[o.id].i = o.n - 1; }); }).catch(() => {});
const piecesOf = b => Object.values(S.done).filter(d => d.b === b).map(d => d.i);
const levelOf = xp => Math.floor(Math.sqrt(xp / 50)) + 1, xpAt = lv => (lv - 1) ** 2 * 50;
const RUN = { wrong: 0, hints: 0, xp: 0, flags: {}, went: [], end: -1, moments: 0, acted: 0 };
// every road taken at a choice, and every ending reached, is remembered (in `seen`), so that a scene is worth walking again
const road = k => { const key = `${SC.id}.r.${k}`; RUN.flags[k] = 1; if (!S.seen[key]) { S.seen[key] = 1; save(); } };
const countSeen = (id, t) => Object.keys(S.seen).filter(k => k.startsWith(`${id}.${t}.`)).length;
let muted = false, actx = null;
function ding(notes = [660, 880], vol = .07) {
  if (muted) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
    notes.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * .13; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .9); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 1); });
  } catch (e) {}
}
let toastT = 0;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600); }
function gain(xp, msg, notes) { S.xp += xp; RUN.xp += xp; save(); toast(`${msg}　+${xp} ${UI.xp}`); ding(notes); if (navigator.vibrate) navigator.vibrate(18); }

// ---------- account (optional): the site's own sign-in (LINE or Google); the record follows the person ----------
let ACCT = null, CFG = null;
const jf = (path, method = 'GET', body) => fetch(path, { method, credentials: 'same-origin', headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined }).then(r => { if (r.status === 401) ACCT = null; if (!r.ok) throw new Error(r.status); return r.json(); });
const cfgReady = fetch('api/auth/me', { credentials: 'same-origin' }).then(r => r.json()).then(d => { const p = d.providers || {}; CFG = p.line || p.google ? p : null; ACCT = d.authenticated && d.user ? { name: d.user.displayName || '', pic: d.user.avatarUrl || '' } : null; }).catch(() => {});
// this device's record and the account's become one; nothing gained is lost (the server merges the same way)
function adopt(d) {
  d = d || {}; S.xp = Math.max(S.xp, +d.xp || 0);
  for (const k in d.items || {}) S.items[k] = Math.max(S.items[k] || 0, d.items[k]);
  for (const k in d.seen || {}) S.seen[k] = 1;
  for (const k in d.done || {}) { const a = S.done[k], b = d.done[k]; S.done[k] = a ? { ...a, ...b, n: Math.max(a.n || 0, b.n || 0), wrong: Math.min(a.wrong ?? 99, b.wrong ?? 99), hints: Math.min(a.hints ?? 99, b.hints ?? 99) } : b; }
  if (d.kit && d.kit.t > ((S.kit || {}).t || 0)) S.kit = d.kit;
  try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {}
}
let syncT = 0;
function sync(ms = 1500) { if (!ACCT) return; clearTimeout(syncT); syncT = setTimeout(() => jf('api/scene/save', 'PUT', { save: S }).then(d => adopt(d.save)).catch(() => {}), ms); }
addEventListener('online', () => cfgReady.then(() => { if (ACCT) return jf('api/scene/save').then(d => { adopt(d.save); sync(0); }); return jf('api/auth/me').then(d => { if (d.authenticated && d.user) { ACCT = { name: d.user.displayName || '', pic: d.user.avatarUrl || '' }; return jf('api/scene/save').then(q => { adopt(q.save); sync(0); }); } }); }).catch(() => {}));                         // 離線時的進度，連上網就和帳號比對，留比較高的
const acctRow = () => {
  if (!CFG) return ''; const next = encodeURIComponent(location.pathname + location.search);
  return ACCT ? `<div class="acct in">${ACCT.pic ? `<img src="${esc(ACCT.pic)}" alt="" referrerpolicy="no-referrer">` : ''}<span>${esc(ACCT.name)}</span><button data-a="logout">${esc(UI.logout)}</button></div>`
    : `<div class="acct out"><span>${esc(UI.acct)}</span><div>${CFG.line ? `<a class="line" href="api/auth/line/start?next=${next}">${esc(UI.login)}</a>` : ''}${CFG.google ? `<a class="goog" href="api/auth/google/start?next=${next}">${esc(UI.glogin)}</a>` : ''}</div></div>`;
};
// true when the card's button was about the account, so the card is shown again
async function acctAct(a) { if (a !== 'logout') return false; await jf('api/auth/logout', 'POST', {}).catch(() => {}); ACCT = null; return true; }

// ---------- renderer and world ----------
const renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: Q.aa, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, Q.pr));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .95;
renderer.shadowMap.enabled = !!Q.shadow; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xd3e2e4, .0045);
const LAYER = { trees: [], eden: [], river: [], grass: [], deep: [], hills: [], sun: [], moon: [], stars: [], fish: [] };      // parts of the world a scene's beats can show or hide (`world`)
const camera = new THREE.PerspectiveCamera(68, 1, .1, 900);
let WIDE = 0; function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.fov = innerWidth < innerHeight ? 72 + WIDE : 62 + Math.min(0, WIDE); camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize(); const POST = makePost({ renderer, scene, camera, skip: (qs.get('no') || '').split(','), tier: qs.get('post') === '0' ? 'low' : tier });

const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 21), THREE.MathUtils.degToRad(148));
const hemi = new THREE.HemisphereLight(0xcfe0f5, 0x77803f, 1.05); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1d6, 2.6); scene.add(sun, sun.target);
if (Q.shadow) { sun.castShadow = true; sun.shadow.mapSize.setScalar(Q.shadow); const c = sun.shadow.camera; c.left = c.bottom = -34; c.right = c.top = 34; c.near = 1; c.far = 190; sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; }

// ground: gentle hills, a level clearing in the middle, a river to the east (Gen. 2:10)
const HOME = new THREE.Vector2(0, 6), STAND = HOME.y + 5.5;
const riverX = z => 36 + 8 * Math.sin(z * .04);
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function ground(x, z) {
  let h = (1.3 * Math.sin(x * .05) * Math.cos(z * .045) + .6 * Math.sin(x * .11 + 1.3) * Math.sin(z * .09 + .7)) * sstep(13, 42, Math.hypot(x - HOME.x, z - HOME.y));
  const d = Math.abs(x - riverX(z)); h *= sstep(7, 26, d); if (d < 9.5) h -= sstep(0, 9.5, 9.5 - d) * 2.5;      // the same formula is written in GLSL in scene-art.js (gnd)
  return h;
}
const ART = makeArt({ tier, scene, renderer, sunDir, ground, riverX, home: HOME });
let grass = null;

// ---------- models ----------
const T_ = (a, b) => zh ? a : b; const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
// a model stands on the ground and is `h` metres tall; skinned models are measured in their pose
const fit = (o, h) => {
  o.updateMatrixWorld(true); let b = new THREE.Box3().setFromObject(o, true);
  if (h) { o.scale.multiplyScalar(h / (b.max.y - b.min.y)); o.updateMatrixWorld(true); b = new THREE.Box3().setFromObject(o, true); }
  o.position.y -= b.min.y; const w = new THREE.Group(); w.add(o); w.userData.h = b.max.y - b.min.y; return w;
};
const load = (f, h) => loader.loadAsync(`${ASSET}${f}.glb`).then(g => {
  g.scene.traverse(m => { if (m.isMesh) { m.castShadow = true; if (m.isSkinnedMesh) m.frustumCulled = false; for (const k of [].concat(m.material)) { k.metalness = 0; k.roughness = .88; if (h && f !== 'Man' && !k.userData.grain) { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; k.userData.grain = 1; if (f === 'Donkey') k.color.multiply(new THREE.Color(1.12, .96, .78)); ART.grain(k, 'fur', null, Math.max(.01, b.max.y - b.min.y, b.max.z - b.min.z)); } } } });
  const w = fit(g.scene, h); w.userData.clips = g.animations; return w;
});
const asOf = k => ((k === 'hero' ? SC.hero : (SC.actors || []).find(a => a.k === k)) || {}).as || castOf(SC.id, k);      // an actor may name whom he is (`as`)
let ANIMALS, MAN; const NEO = isNew(SC.id), FOLKS = {}, EDEN = isEden(SC.id), PPL = [...new Set(NEO ? ['hero', ...(EDEN ? ['bride'] : []), ...(SC.actors || []).filter(a => a.kind === 'person').map(a => a.k)].map(k => bodyOf(asOf(k))) : [])];
{ const n = SC.animals.length + 1 + PPL.length, add = loader.loadAsync.bind(loader); let k = 0; loader.loadAsync = u => add(u).then(g => { if (BT) { k++; BT.tick('m', 3 / n); BT.say(k < n ? T_(`正在載入人物和動物的模型（${k}／${n}）`, `Loading the people and creatures (${k}/${n})`) : T_('正在鋪設山和天空', 'Laying out the hills and sky')); } return g; }); }
try {
  [ANIMALS, MAN] = await Promise.all([Promise.all(SC.animals.map(a => load(a.f, a.h))), loader.loadAsync(NEO ? 'people/scene.glb' : `${ASSET}People.glb`), ...PPL.map(id => loader.loadAsync(`people/${id}.glb`).then(g => { g.scene.traverse(m => { if (m.isMesh && /skin/i.test(m.material.name) && !m.material.userData.lit) { m.material.userData.lit = 1; m.material.color.multiplyScalar(1); } }); FOLKS[id] = g; }))]);
} catch (e) { if (BT) BT.fail(UI.fail); throw e; }
const treeOf = {};
{
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, wood = [];
  for (let n = 0, k = 0; n < Q.trees && k < 4000; k++) {
    const r = 17 + 118 * rnd() ** .72, a = rnd() * 6.283, x = HOME.x + r * Math.cos(a), z = HOME.y + r * Math.sin(a);
    if (Math.abs(x - riverX(z)) < 12 || (Math.abs(x) < 7 && z > 0 && z < 44) || Math.hypot(x, z + 23) < 17 || SC.spots.some(p => p.tree && Math.hypot(x - p.x, z - p.z) < 7) || (SC.keep || []).some(p => Math.hypot(x - p[0], z - p[1]) < (p[2] || 4.5)) || (SC.clear || []).some(p => x > p[0] && x < p[1] && z > p[2] && z < p[3]) || wood.some(t => Math.hypot(x - t.x, z - t.z) < 4.2)) continue;
    const q = rnd(), kind = q < .5 ? 'broad' : q < .8 ? 'olive' : 'slim', s = .8 + rnd() * .55; wood.push({ x, z, kind, v: rnd() < .5 ? 0 : 1, s, sy: .92 + rnd() * .2, ry: rnd() * 6.283, r: kind === 'slim' ? 2 : 3.6 * s }); n++;
  }
  const eden = !SC.world || SC.world.eden !== 0, big = eden ? [{ x: -9, z: -22, r: 6 }, { x: 9, z: -24, r: 5.5 }] : [];
  ART.buildGround([...wood, ...big, ...SC.spots.filter(p => p.tree).map(p => ({ x: p.x, z: p.z, r: 4 }))]);
  // 再遠的地方一叢一叢地長，只用圖卡：每棵兩個三角形
  const far = []; for (let n = 0, k = 0; n < Q.trees * 3.2 && k < 6000; k++) { const r = 62 + 88 * rnd(), a = rnd() * 6.283, x = HOME.x + r * Math.cos(a), z = HOME.y + r * Math.sin(a); if (Math.sin(x * .061 + 1.7) * Math.cos(z * .053) + rnd() * .5 < .28 || Math.abs(x - riverX(z)) < 12 || (SC.keep || []).some(p => Math.hypot(x - p[0], z - p[1]) < (p[2] || 4.5)) || (SC.clear || []).some(p => x > p[0] && x < p[1] && z > p[2] && z < p[3])) continue; const q = rnd(); far.push({ x, z, kind: q < .5 ? 'broad' : q < .8 ? 'olive' : 'slim', v: rnd() < .5 ? 0 : 1, s: .8 + rnd() * .6, sy: .9 + rnd() * .2, ry: rnd() * 6.283 }); n++; }
  LAYER.trees.push(...ART.forest([...wood, ...far]));
  // in the middle of the garden: the tree of life and the tree of the knowledge of good and evil (Gen. 2:9)
  if (eden) {
    treeOf.life = ART.tree('broad', 11.5, 501, 0xf0b429); treeOf.life.position.set(-9, 0, -22); treeOf.know = ART.tree('know', 10, 733, 0xb8402a); treeOf.know.position.set(9, 0, -24);
    scene.add(treeOf.life, treeOf.know); LAYER.eden.push(treeOf.life, treeOf.know);
  }
  const hills = ART.buildHills(); LAYER.hills.push(hills);
  LAYER.river.push(ART.water(true)); grass = ART.meadow(); LAYER.grass.push(...grass.meshes);
  ART.shafts([[-15, -14, 1.5], [-6, -30, 2.2], [3, -20, 1.1], [15, -32, 2.4], [22, -10, 1.3], [-20, 2, 1.2], [12, -8, .9], [-3, -44, 3], [24, 16, 1.4]]); ART.air();
}
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,250,225,1)'); r.addColorStop(.35, 'rgba(255,240,190,.55)'); r.addColorStop(1, 'rgba(255,235,170,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const glowCut = {}; const glowAt = r => { const k = Math.round(r * 20); return glowCut[k] = glowCut[k] || (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.drawImage(glowTex.image, 0, 0); g.globalCompositeOperation = 'destination-in'; const y = 64 + Math.max(.04, k / 20) * 128, l = g.createLinearGradient(0, Math.min(64, y - 40), 0, y); l.addColorStop(0, '#000'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })(); };
const glow = (s, op = 1, h = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: h && h / s < .5 ? glowAt(h / s) : glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op, fog: false })); sp.scale.setScalar(s); return sp; };
// the light that stands for God's speaking (God is given no form)
const pillar = new THREE.Group();
{
  const c = document.createElement('canvas'); c.width = 4; c.height = 128; const g = c.getContext('2d'), r = g.createLinearGradient(0, 0, 0, 128); r.addColorStop(0, 'rgba(255,246,214,0)'); r.addColorStop(.75, 'rgba(255,246,214,.32)'); r.addColorStop(1, 'rgba(255,246,214,.0)'); g.fillStyle = r; g.fillRect(0, 0, 4, 128);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.6, 60, 24, 1, true), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false }));
  m.material.onBeforeCompile = q => { q.vertexShader = 'varying float vEdge;\n' + q.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec3 en = normalize(normalMatrix*normal), ev = normalize(mvPosition.xyz); vEdge = abs(dot(normalize(en.xz+1e-5), normalize(ev.xz+1e-5)));'); q.fragmentShader = 'varying float vEdge;\n' + q.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a *= smoothstep(.05,1.,vEdge);\n#include <opaque_fragment>'); };
  m.position.y = 30; const s = glow(7, .45, 2.6); s.position.y = 2.6; pillar.add(m, s);
}
pillar.position.set(HOME.x, 0, HOME.y); pillar.visible = false; scene.add(pillar);

// ---------- the guide: a floating arrow that always points to where the story goes on ----------
let GOAL = null;                                    // { x, z, r }: shown while the player is farther than r from it
const guide = new THREE.Group(), guideIn = new THREE.Group();      // outer: leans toward the eye; inner: turns to the goal
{
  const sh = new THREE.Shape(); [[0, .58], [.4, .08], [.16, .08], [.16, -.46], [-.16, -.46], [-.16, .08], [-.4, .08]].forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y));
  const geo = new THREE.ExtrudeGeometry(sh, { depth: .07, bevelEnabled: false }); geo.rotateX(Math.PI / 2);      // flat on the ground plane, pointing +Z
  const top = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffd24a, fog: false, depthTest: false, transparent: true, opacity: .96 }));
  const rim = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x6b3d0c, fog: false, depthTest: false, transparent: true, opacity: .9 }));
  rim.scale.set(1.16, 1, 1.1); rim.position.y = -.05; rim.renderOrder = 998; top.renderOrder = 999;
  guideIn.add(rim, top); guide.add(guideIn); guide.visible = false; scene.add(guide);
}
const go2 = document.createElement('button'); go2.id = 'go2'; go2.hidden = true; document.body.append(go2);
go2.onclick = async () => { if (!GOAL || !P.free || P.lock || cardOpen) return; const g = GOAL; P.free = false; go2.hidden = true; await walkTo(g.x, g.z, g.r * .5); P.free = true; };
function stepGuide(t) {
  const d = GOAL && P.free && !P.lock && !cardOpen ? Math.hypot(GOAL.x - P.x, GOAL.z - P.z) : 0, on = !!GOAL && d > GOAL.r;
  guide.visible = on; if (go2.hidden === on) go2.hidden = !on;
  if (!on) return;
  const txt = UI.go(Math.round(d)); if (go2.textContent !== txt) go2.textContent = txt;
  const a = Math.atan2(GOAL.x - P.x, GOAL.z - P.z), bob = .16 * Math.sin(t * 4), fp = P.mode === 'fp';
  const x = P.x + (fp ? -Math.sin(P.yaw) * 3.2 : 0) + Math.sin(a) * bob, z = P.z + (fp ? -Math.cos(P.yaw) * 3.2 : 0) + Math.cos(a) * bob;
  guide.position.set(x, ground(P.x, P.z) + (fp ? .85 : 2.4), z); guide.rotation.set(fp ? .5 : 0, P.yaw, 0, 'YXZ'); guideIn.rotation.y = a - P.yaw; guide.scale.setScalar(fp ? .7 : 1.7);
}

// ---------- the deep, the lights of heaven and the living things of the waters (used by scenes that set `world`) ----------
const W0 = { lum: 1, fog: .0045, deep: -9, lift: 0, sun: 1, clouds: 1, green: 1, grow: 1, hills: 1 }, W = { ...W0, to: { ...W0 } };       // current values ease toward `to`
{
  const deep = ART.water(false); deep.position.y = -9; LAYER.deep.push(deep);
  const mp = new THREE.Vector3(-.45, .5, -.74).normalize().multiplyScalar(560), moon = new THREE.Mesh(new THREE.SphereGeometry(17, 24, 16), new THREE.MeshBasicMaterial({ color: 0xe9eefc, fog: false })), mg = glow(110, .5); moon.position.copy(mp); mg.position.copy(mp); scene.add(moon, mg); LAYER.moon.push(moon, mg);
  const sp = []; let seed = 99; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 700; i++) { const u = rnd() * 6.283, v = Math.acos(rnd() * .95 + .03); sp.push(Math.cos(u) * Math.sin(v) * 620, Math.cos(v) * 620, Math.sin(u) * Math.sin(v) * 620); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, fog: false, transparent: true, opacity: .95 })); scene.add(stars); LAYER.stars.push(stars);
  const fm = new THREE.MeshStandardMaterial({ color: 0x9fc4d6, roughness: .35, metalness: .3 });
  for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(.3, 10, 8), fm); f.scale.set(.5, .7, i === 0 ? 4.2 : 1.9 + (i % 3) * .4); if (i === 0) f.scale.multiplyScalar(2.4); f.userData = { z: -4 + i * 4.5, ph: i * 1.37, big: i === 0 }; scene.add(f); LAYER.fish.push(f); }
  for (const k of ['deep', 'moon', 'stars', 'fish']) for (const o of LAYER[k]) o.visible = false;
}
// a beat's `world` says which parts are there and how light it is: { lum, fog, deep (height of the waters), trees, grass, river, eden, sun, moon, stars, fish, animals:[file names]|'all'|0 }
function setWorld(w, now) {
  if (!w) return;
  for (const k in LAYER) if (w[k] != null && k !== 'deep' && k !== 'hills') for (const o of LAYER[k]) o.visible = !!w[k];
  if (w.deep != null) { for (const o of LAYER.deep) o.visible = true; W.to.deep = w.deep; }
  for (const k of ['sun', 'clouds', 'hills']) if (w[k] != null) W.to[k] = +w[k]; if (w.grass != null) W.to.green = +!!w.grass; if (w.trees != null) W.to.grow = +!!w.trees;
  if (w.lum != null) W.to.lum = w.lum; if (w.fog != null) W.to.fog = w.fog; if (w.lift != null) W.to.lift = w.lift;
  if (w.animals != null) for (const b of beasts) { const on = w.animals === 'all' || (Array.isArray(w.animals) && w.animals.includes(b.a.f)); if (on && !b.g.visible) { b.g.position.set(b.home.x, 0, b.home.y); b.face = new THREE.Vector2(HOME.x, STAND); } b.g.visible = on; }
  if (now) Object.assign(W, W.to);          // (lift: how far above the ground the onlooker stands, e.g. over the waters)
}
function stepWorld(dt, t) {
  const k = Math.min(1, dt * .9); W.lum += (W.to.lum - W.lum) * k; W.fog += (W.to.fog - W.fog) * k; W.deep += (W.to.deep - W.deep) * Math.min(1, dt * .5); W.lift += (W.to.lift - W.lift) * Math.min(1, dt * .5);
  for (const q of ['sun', 'clouds', 'hills']) W[q] += (W.to[q] - W[q]) * Math.min(1, dt * .8);
  for (const q of ['green', 'grow']) W[q] += clamp(W.to[q] - W[q], -dt * .5, dt * .13);
  for (const o of LAYER.hills) { o.visible = W.hills > .02; o.scale.y = Math.max(.01, W.hills); }
  ART.step(dt, t, W, scene.fog, sun, hemi, P.x, P.z);
  for (const o of LAYER.deep) o.position.y = W.deep + Math.sin(t * .7) * .04;
  for (const f of LAYER.fish) if (f.visible) { const u = f.userData, a = (t * (u.big ? .55 : 1.1) + u.ph) % 6.283, x = riverX(u.z) + Math.cos(a) * (u.big ? 3.4 : 2.2); f.position.set(x, -1.05 + Math.sin(a) * (u.big ? 2.1 : 1.3), u.z + Math.sin(a * .5) * 1.5); f.rotation.set(-Math.cos(a) * .9, 0, 0); }
}

// ---------- animated figures ----------
// one animated thing: a mixer and its named clips, cross-faded
function animated(group, clips) {
  const mixer = new THREE.AnimationMixer(group), act = {}; for (const c of clips || []) act[c.name] = mixer.clipAction(c);
  const a = { mixer, act, cur: null, play(n, fadeT = .3) { if (a.cur === n || !act[n]) return; act[n].reset().fadeIn(fadeT).play(); if (a.cur) act[a.cur].fadeOut(fadeT); a.cur = n; } };
  return a;
}
function person(mat) {
  const o = skinClone(MAN.scene); o.traverse(m => { if (m.isMesh) { m.material = mat; m.castShadow = true; m.frustumCulled = false; } });
  const w = fit(o, 1.74), a = animated(o, MAN.animations); a.root = w; a.bone = re => { let f = null; o.traverse(n => { if (!f && n.isBone && re.test(n.name)) f = n; }); return f; }; a.play('Idle'); return a;
}
// the finer people (people/*.glb): their own faces and clothes, moved by the same clips on their own bones
let hip0 = 0, BODYMAN = NEO ? MAN : null; const useMan = m => { BODYMAN = m; m.scene.traverse(n => { if (n.name === 'Hips') hip0 = n.position.y || 1; }); }; if (NEO) useMan(MAN);
function folk(id) {
  const o = skinClone(FOLKS[id].scene), bones = {}, w = new THREE.Group(); o.traverse(m => { if (m.isMesh) { m.castShadow = !!Q.shadow; m.receiveShadow = false; m.frustumCulled = false; m.material.envMapIntensity = .8; } if (m.isBone) bones[m.name] = m; }); w.add(o); w.userData.h = 1.74;
  const r = (bones.Hips.position.y || hip0) / hip0, clips = BODYMAN.animations.map(c => { const q = c.clone(); for (const t of q.tracks) if (t.name === 'Hips.position') t.values = t.values.map(v => v * r); return q; }), a = animated(o, clips); a.root = w; a.eye = n => bones[n]; a.neo = id; a.ratio = r; a.bone = re => { for (const k in BONE) if (re.test(k) || re.test(k.replace('.', ''))) return bones[BONE[k]] || null; return null; }; a.play('Idle'); return a;
}
const skin = c => new THREE.MeshStandardMaterial({ color: c, roughness: .62, envMapIntensity: .9 });
const adamA = NEO ? folk(bodyOf(asOf('hero'))) : person(skin(SC.hero && SC.hero.color ? +SC.hero.color : 0xb98a64)), adam = adamA.root; adam.visible = false; if (SC.hero && SC.hero.s) adam.scale.multiplyScalar(SC.hero.s); scene.add(adam);
const womanA = NEO ? folk(bodyOf(asOf(EDEN ? 'bride' : 'hero'))) : person(skin(0xcfa283)), woman = womanA.root; if (NEO) { dressUp(THREE, asOf('hero'), adam, EDEN && { wear: 'veil' }); if (EDEN) dressUp(THREE, 'eve', woman, { wear: 'veil' }); } woman.scale.setScalar(.94); const halo = glow(4.6, .8, 1.1), halo2 = glow(2.4, .55, 1.2); halo.position.y = 1.1; halo2.position.y = 1.2; woman.add(halo, halo2, ART.contact(1.1, 1.1)); woman.visible = false; scene.add(woman);
adam.add(ART.contact(1.1, 1.1));

// ---------- other figures and things a scene's script can place (`actors`), shown and moved by its beats ----------
const PROPS = makeProps({ tier, ART, ground, glow, W, LOW: tier === 'low', camera, scene, renderer, thing: makeThing, over: (...a) => ST.over(...a), FX: () => ST.FX });
const DECK = { f: null };          // a raised way (the ramp and door of the ark): height above the ground at x, z
const ACT = { adam: { k: 'adam', a: SC.hero || {}, g: adam, an: adamA }, bride: { k: 'bride', a: {}, g: woman, an: womanA } };
for (const a of SC.actors || []) {
  let g, an = null, spin = null, pr = null;
  if (a.kind === 'person') { an = NEO ? folk(bodyOf(asOf(a.k))) : person(skin(a.color ? +a.color : 0xb98a64)); g = an.root; if (NEO) dressUp(THREE, asOf(a.k), g, EDEN && { wear: 'veil' }); g.add(ART.contact(1.1, 1.1)); if (a.s && (!NEO || a.s < .8)) g.scale.setScalar(a.s); }
  else if (a.kind === 'serpent') {
    // coiled about a trunk: a tube wound upward, with a head
    const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60, ang = -t * Math.PI * 6 + 3.6; pts.push(new THREE.Vector3(Math.cos(ang) * (.95 - t * .28), .1 + t * 2.3, Math.sin(ang) * (.95 - t * .28))); }
    const m = new THREE.MeshStandardMaterial({ color: 0x4a6430, roughness: .4 }); g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 130, .1, 8), m)); g.userData.h = 3.4; g.userData.neck = pts[60];
  } else if (a.kind === 'bush') { g = ART.tree('olive', a.h || 2.3, 900); g.userData.h = 2;
  } else if (a.kind === 'sword') {
    // the cherubim are given no form: two tall lights; between them the flaming sword turning every way
    g = new THREE.Group(); spin = new THREE.Group();
    const blade = new THREE.Mesh(new THREE.OctahedronGeometry(.5, 0), new THREE.MeshBasicMaterial({ color: 0xffb040, fog: false })); blade.scale.set(.22, 3.2, .22);
    const f1 = glow(3.4, .5), f2 = glow(1.6, .8); f2.position.y = .9; spin.add(blade, f1, f2, ART.flame()); spin.position.y = 2.1; spin.rotation.z = .5; g.add(spin);
    for (const dx of [-3.2, 3.2]) { const c1 = glow(4.6, .5), c2 = glow(2.2, .8); c1.scale.y = 8; c2.scale.y = 5; c1.position.set(dx, 2.6, 0); c2.position.set(dx, 3.4, 0); g.add(c1, c2); }
  } else { pr = PROPS.build(a); if (!pr) continue; g = pr.g; g.rotation.order = 'YXZ'; }
  g.position.set(a.x, ground(a.x, a.z), a.z); g.rotation.y = a.ry || 0; g.visible = !!a.vis; if (a.kind === 'bush') g.visible = true; scene.add(g); ACT[a.k] = { k: a.k, a, g, an, spin, op: pr && pr.op, step: pr && pr.step, pr };
  if (a.kind === 'ark') { const s = a.s || 1; DECK.f = (x, z) => { if (!g.visible || !a.ramp) return 0; const dx = x - g.position.x, dz = z - g.position.z, c = Math.cos(g.rotation.y), q = Math.sin(g.rotation.y), lx = (dx * c - dz * q) / s, lz = (dx * q + dz * c) / s; return Math.abs(lx) > 3.6 || lz > 27.2 || lz < 2 ? 0 : 4.3 * s * Math.min(1, (27.2 - lz) / 15.5); }; }
}

// ---------- player and camera ----------
const P = { x: 0, z: 36, yaw: 0, pitch: -.03, mode: 'fp', free: true, lock: null, moving: false, face: null };
const keys = new Set(); let joy = [0, 0];
addEventListener('keydown', e => { if (e.target.tagName !== 'INPUT') keys.add(e.code); }); addEventListener('keyup', e => keys.delete(e.code));
{
  const st = $('#stick'), nub = st.firstElementChild; let id = null;
  const set = e => { const r = st.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / 42, y = (e.clientY - r.top - r.height / 2) / 42; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } joy = [x, y]; nub.style.transform = `translate(${x * 34}px,${y * 34}px)`; };
  st.addEventListener('pointerdown', e => { id = e.pointerId; try { st.setPointerCapture(id); } catch (x) {} set(e); e.stopPropagation(); });
  st.addEventListener('pointermove', e => { if (e.pointerId === id) set(e); });
  const end = e => { if (e.pointerId === id) { id = null; joy = [0, 0]; nub.style.transform = ''; } };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
}
let tapHandler = null;
{
  const cv = $('#gl'); let d = null;
  cv.addEventListener('pointerdown', e => { P.drag = 1; d = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', e => { if (!d || e.pointerId !== d.id) return; if (P.free) { P.yaw -= (e.clientX - d.x) * .0046; if (P.mode === 'fp') P.pitch = clamp(P.pitch - (e.clientY - d.y) * .0036, -1.1, 1.0); } d.x = e.clientX; d.y = e.clientY; });
  const up = e => { P.drag = 0; if (!d || e.pointerId !== d.id) return; const moved = Math.hypot(e.clientX - d.sx, e.clientY - d.sy), dt = performance.now() - d.t; d = null; if (moved < 9 && dt < 600 && !(!tapHandler && FOLK.tap(e.clientX, e.clientY))) (tapHandler || tapItems)(e.clientX, e.clientY); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', () => { d = null; });
}
const ray = new THREE.Raycaster(), v3 = new THREE.Vector3();
// the thing whose middle the tap passes closest to
function hit(cx, cy, list) {
  ray.setFromCamera(new THREE.Vector2(cx / innerWidth * 2 - 1, -(cy / innerHeight * 2 - 1)), camera);
  let best = null;
  for (const o of list) { const h = o.g.userData.h; v3.copy(o.g.position); v3.y += h * .5; const d = Math.sqrt(ray.ray.distanceSqToPoint(v3)), r = Math.max(.55, h * .62); if (d < r && (!best || d / r < best.k)) best = { o, k: d / r }; }
  return best && best.o;
}

// ---------- overlay UI ----------
const labels = [];
function label(obj, y, html, btn) { const el = document.createElement(btn ? 'button' : 'span'); el.innerHTML = html; $('#labels').append(el); const l = { obj, y, el }; labels.push(l); return l; }
function unlabel(l) { l.el.remove(); const i = labels.indexOf(l); if (i >= 0) labels.splice(i, 1); }
function drawLabels() {
  const put = [];
  for (const l of labels) {
    l.obj.getWorldPosition(v3); v3.y += l.y; const dist = v3.distanceTo(camera.position); v3.project(camera);
    const on = (!P.cine || l.cine) && v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1 && dist < (l.far || 60);
    l.el.style.display = on ? '' : 'none'; if (!on) continue; let X = (v3.x + 1) / 2 * innerWidth, Y = (1 - v3.y) / 2 * innerHeight;
    if (l.el.tagName === 'BUTTON') { const w = (l.w = l.w || l.el.offsetWidth) + 6, h = 50; for (let i = 0; i < 4; i++) { const o = put.find(p => Math.abs(p[0] - X) < (p[2] + w) / 2 && Math.abs(p[1] - Y) < h); if (!o) break; X = o[0] + (X >= o[0] ? 1 : -1) * ((o[2] + w) / 2 + 1); } X = clamp(X, w / 2 + 4, innerWidth - w / 2 - 4); put.push([X, Y, w]); }
    else { const w = (l.w = l.w || l.el.offsetWidth) - 14; for (let i = 0; i < 6; i++) { const o = put.find(p => Math.abs(p[0] - X) < (p[2] + w) / 2 && Math.abs(p[1] - Y) < 27); if (!o) break; Y = o[1] - 28; } put.push([X, Y, w]); }
    if (l.el.classList.contains('talk')) { const h = l.el.offsetWidth / 2 + 6; X = innerWidth > h * 2 ? clamp(X, h, innerWidth - h) : innerWidth / 2; }      // what someone says stays whole on a narrow screen
    l.el.style.transform = `translate(-50%,-100%) translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;
  }
}
// the Scripture panel shows for a few seconds, then folds up into a small pill; tap it to open it again
const vp = $('#vp'); let vpT = 0;
const vpFold = (min, later) => { clearTimeout(vpT); if (later) vpT = setTimeout(() => vp.classList.add('min'), later); else vp.classList.toggle('min', min); };
vp.addEventListener('click', e => { if (e.target.closest('.vh')) { const open = vp.classList.contains('min'); vpFold(!open); if (open) vpFold(true, 9000); } else if (e.target.closest('.vb') && (!P.free || P.lock)) TIME.next(); });
// 快進 plays the passage faster, 略過 goes straight to the next place where there is something to do
const pace = document.createElement('div'); pace.id = 'pace'; pace.innerHTML = `<button data-p="fast" aria-pressed="false">${zh ? '快進' : 'Faster'} <b>▸▸</b></button><button data-p="skip">${zh ? '略過' : 'Skip'} <b>▸|</b></button>`; document.body.append(pace);
pace.onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; e.stopPropagation(); if (b.dataset.p === 'fast') { TIME.setFast(!TIME.fast); try { localStorage.setItem('ba.scene.fast', TIME.fast ? '1' : '0'); } catch (x) {} } else TIME.skip(); };
TIME.on(() => { pace.querySelector('[data-p=fast]').setAttribute('aria-pressed', TIME.fast); document.body.classList.toggle('skip', TIME.lv === 2); });
try { TIME.setFast(localStorage.getItem('ba.scene.fast') === '1'); } catch (e) {}
function paceAt() { const box = !vp.hidden && !document.body.classList.contains('lost') && vp.querySelector('.vx') || document.body; if (pace.parentNode !== box) box.append(pace); pace.classList.toggle('on', started && (!P.free || !!P.lock) && !cardOpen && $('#moment').hidden); }
async function verses(ns, hold = 4200) {
  TIME.step(); await verseReady; if (!ns.length) { vp.hidden = true; return; }
  vp.innerHTML = `<div class="vr"><button class="vh"><span class="tag">${esc(UI.bible)}</span><b>${esc(refOf(ns[0]))}${ns.length > 1 ? '–' + String(ns[ns.length - 1]).split(':').pop() : ''}</b><i>▴</i></button><span class="vx"></span></div><div class="vb">` + ns.map(n => `<p class="new"><sup>${esc(refOf(n))}</sup>${esc(VERSES[n] || UI.nolink)}</p>`).join('') + '</div>';
  vp.hidden = false; vpFold(false); vpFold(true, hold + (ns.length - 1) * 1500); ding([523, 784], .04);
}
const readMs = n => clamp(1500 + (VERSES[n] || '').length * (zh ? 72 : 33), 3000, 9000) * (AUTO ? .5 : 1);
const prompt = (t, btn) => { $('#prompt').innerHTML = t ? esc(t) + (btn ? `<button>${esc(btn)}</button>` : '') : ''; return $('#prompt button'); };
const hint = t => { if ($('#hint').textContent !== (t || '')) $('#hint').textContent = t || ''; };
const cap = async (t, ms = 2600) => { const el = $('#cap'); el.textContent = t; el.classList.add('on'); await wait(ms); el.classList.remove('on'); await wait(260); };
const dusk = on => { $('#dusk').style.opacity = on ? .62 : 0; };
// the tap that opened a card must not also press a button under the finger, so buttons wait a moment
let cardOpen = 0;
function card(html) { TIME.stop(); const c = $('#card'); c.innerHTML = `<div class="c">${html}</div>`; c.hidden = false; cardOpen++; const t0 = performance.now(); return new Promise(res => { c.onclick = e => { const b = e.target.closest('[data-a]'); if (b && performance.now() - t0 > 380) { c.hidden = true; cardOpen--; res(b.dataset.a); } }; }); }
const srcLine = s => s ? `<small><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(L(s))}</a></small>` : '';
const vBlock = n => `<div class="v"><sup>${esc(refOf(n))}</sup>${esc(VERSES[n] || '')}</div>`;
const fade = async on => { $('#fade').style.opacity = on ? 1 : 0; await wait(860); };
let AUTO = qs.get('auto') === '1';
function hud() {
  $('#hud').innerHTML = `<a href="index.html?y=${SC.year}${zh ? '' : '&l=en'}">${esc(UI.map)}</a><button data-h="view">${esc(P.mode === 'fp' ? UI.top : UI.fp)}</button><button data-h="auto" aria-pressed="${AUTO}">${esc(UI.story)}</button><button data-h="bag">${esc(UI.bag)}</button><button data-h="snd" aria-pressed="${!muted}">${esc(UI.sound)}</button>`;
}
$('#hud').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const h = b.dataset.h; if (h === 'view') { if (P.lock || FIGHT.F.on) return; P.mode = P.mode === 'fp' ? 'top' : 'fp'; } else if (h === 'auto') { AUTO = !AUTO; if (AUTO) FIGHT.F.skip = 1; } else if (h === 'snd') { muted = !muted; if (!muted) ding(); } else if (h === 'bag') { if (!cardOpen) bag(); return; } hud(); });

// ---------- bag, puzzle, experience ----------
function puzzle() {
  // the whole picture is always there: finished scenes show their piece in colour, the rest in grey
  const n = SC.piece.of, cols = SC.piece.cols || 4, rows = n / cols, w = 400, h = 300, cw = w / cols, ch = h / rows, got = piecesOf(SC.book);
  let clip = '', grid = '';
  for (let i = 0; i < n; i++) { const x = i % cols * cw, y = Math.floor(i / cols) * ch, on = got.includes(i); if (on) clip += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}"/>`; grid += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${on ? '#fff' : '#8d8d8d'}" stroke-opacity="${on ? .8 : .45}" stroke-width="${on ? 1.6 : 1}"/>${on ? '' : `<text x="${x + cw / 2}" y="${y + ch / 2 + 5}" text-anchor="middle" font-size="13" fill="#fff" fill-opacity=".75">${i + 1}</text>`}`; }
  const art = `<rect width="${w}" height="${h}" fill="url(#pz)"/><circle cx="300" cy="70" r="34" fill="#fff3c4"/><circle cx="300" cy="70" r="60" fill="#fff3c4" opacity=".3"/>
  <path d="M0 190 Q90 150 190 180 T400 165 V300 H0Z" fill="#6f9b52"/><path d="M400 180 C330 200 300 230 250 250 S150 280 120 300 H190 C230 280 290 262 330 240 S390 215 400 210Z" fill="#5fa8c4"/>
  <rect x="96" y="120" width="16" height="80" rx="5" fill="#7a5a3a"/><circle cx="104" cy="104" r="46" fill="#3f7a3a"/><circle cx="78" cy="122" r="26" fill="#4a8a42"/><circle cx="132" cy="120" r="28" fill="#4a8a42"/>
  <g fill="#e2b33c"><circle cx="92" cy="96" r="5"/><circle cx="118" cy="110" r="5"/><circle cx="104" cy="80" r="5"/></g>`;
  // 出埃及記的一幅：曠野裏立起來的帳幕，上頭有雲柱（出40:34–38）
  const art2 = `<rect width="${w}" height="${h}" fill="#1d2f57"/><rect y="150" width="${w}" height="60" fill="#c98a5a" opacity=".55"/><path d="M0 170 L70 110 L130 160 L200 96 L270 158 L330 118 L400 172 V300 H0Z" fill="#5a4a5c"/><rect y="196" width="${w}" height="104" fill="#b58a5a"/>
  <g fill="#f4e6c4"><circle cx="40" cy="40" r="1.6"/><circle cx="96" cy="66" r="1.2"/><circle cx="330" cy="34" r="1.8"/><circle cx="372" cy="78" r="1.2"/><circle cx="290" cy="62" r="1.2"/></g>
  <path d="M186 168 C170 120 178 60 160 0 H252 C236 60 240 120 226 168Z" fill="#fff0cc" opacity=".82"/><path d="M196 168 C188 120 194 60 184 0 H226 C220 60 222 120 214 168Z" fill="#fffaf0"/>
  <path d="M60 268 V222 H340 V268" fill="none" stroke="#f1ead8" stroke-width="16" opacity=".92"/><g stroke="#c9a25a" stroke-width="3"><path d="M60 214V276M107 214V240M153 214V240M247 214V240M293 214V240M340 214V276"/></g>
  <path d="M146 232 V176 L206 162 L266 176 V232Z" fill="#6a2f3a"/><path d="M146 232 V182 H172 V232Z" fill="#3a4f8a"/><path d="M240 232 V182 H266 V232Z" fill="#3a4f8a"/><rect x="184" y="186" width="44" height="46" fill="#d8a84a"/><rect x="60" y="262" width="280" height="8" fill="#e8dfc8"/><rect x="188" y="244" width="36" height="16" fill="#a8693a"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(UI.puzzle)}"><defs><linearGradient id="pz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b90c8"/><stop offset=".55" stop-color="#e8e4c4"/><stop offset=".56" stop-color="#8fb36a"/><stop offset="1" stop-color="#4f7d3c"/></linearGradient>
  <filter id="pzg"><feColorMatrix type="saturate" values="0"/></filter><clipPath id="pzc">${clip}</clipPath></defs>
  <g filter="url(#pzg)" opacity=".8">${SC.book === 'Exod' ? art2 : art}</g><g clip-path="url(#pzc)" class="pzon">${SC.book === 'Exod' ? art2 : art}</g>${grid}</svg>`;
}
async function bag() {
  for (;;) { if (!await acctAct(await bagCard())) return; }
}
function bagCard() {
  const lv = levelOf(S.xp), a = xpAt(lv), b = xpAt(lv + 1), got = piecesOf(SC.book).length;
  const its = SC.items.map(i => S.items[i.k] ? `<li><i style="background:${esc(i.c)}"></i>${esc(L(i))}<small>${esc(refOf(i.v))}</small></li>` : `<li class="no"><i></i>？<small>${esc(UI.where)}</small></li>`).join('');
  const seen = SC.spots.map(s => S.seen[`${SC.id}.${s.k}`] ? `<li>${esc(L(s))}<small>${esc(refOf(s.v[0]))}</small></li>` : `<li class="no">？</li>`).join('');
  return card(`<div class="bag"><h2>${esc(UI.bag)}</h2><div class="meta">${esc(UI.level)} ${lv}　${esc(UI.xp)} ${S.xp} / ${b}</div><div class="xp"><i style="width:${Math.round((S.xp - a) / (b - a) * 100)}%"></i></div>
  <h3>${esc(UI.items)}　<small style="display:inline">${esc(UI.later)}</small></h3><ul>${its}</ul>${FIGHT.bagHtml(esc)}<h3>${esc(UI.seen)}</h3><ul>${seen}</ul>${LEVELS.length ? `<h3>${esc(UI.levels)}</h3><div class="lv">${LEVELS.map((o, i) => `${i && o.book === LEVELS[i - 1].book ? '' : `<h4>${esc(BOOKS[o.book || 'Gen'][zh ? 2 : 3])}</h4>`}<a href="scene.html?s=${esc(o.id)}${zh ? '' : '&l=en'}" class="${S.done[o.id] ? 'on' : ''}"><b>${esc(zh ? o.zh : o.en)}</b><small>${esc(zh ? o.rz : o.re)}</small>${o.ends ? `<small class="st">${esc(UI.endings)} ${countSeen(o.id, 'end')}/${o.ends}${zh ? '・路 ' : ' · Roads '}${countSeen(o.id, 'r')}/${o.roads}${o.lost ? `${zh ? '・歧路 ' : ' · Lost '}${countSeen(o.id, 'f')}/${o.lost}` : ''}</small>` : ''}</a>`).join('')}</div>` : ''}<h3>${esc(UI.puzzle)}　${esc(UI.pieces(got, SC.piece.of))}</h3>${puzzle()}${acctRow() || `<small>${esc(UI.local)}</small>`}
  <div class="tools"><button class="go" data-a="x">${esc(UI.close)}</button></div></div>`);
}

let tick, started = false, cineOn = false; addEventListener('pointerdown', () => { started = true; }, { capture: true });
// ---------- creatures ----------
const beasts = SC.animals.map((a, i) => {
  const g = ANIMALS[i]; scene.add(g);
  const ang = THREE.MathUtils.degToRad(-25 + i * 7.1), R = i % 2 ? 9.6 : 6.6;      // narrow enough to be seen at once on an upright phone
  const b = { a, g, i, name: null, home: new THREE.Vector2(HOME.x + R * Math.sin(ang), HOME.y - R * Math.cos(ang)), to: null, run: false, lab: null, face: null, ph: i * 1.7, mood: 0, idle: 'Idle', an: a.static ? null : animated(g.children[0], g.userData.clips) };
  if (a.spots) g.traverse(m => {      // speckled and spotted: dark patches over the coat, a different pattern on each
    if (!m.isMesh) return; const q = m.geometry = m.geometry.clone(), p = q.attributes.position, c = new Float32Array(p.count * 3); q.computeBoundingBox(); const z = 9 / (q.boundingBox.max.distanceTo(q.boundingBox.min) || 1), o = i * 2.3;
    for (let j = 0; j < p.count; j++) { const X = p.getX(j) * z + o, Y = p.getY(j) * z, Z = p.getZ(j) * z, v = Math.sin(X * 2.1 + Y) + Math.sin(Y * 2.7 - Z * 1.3) + Math.sin(Z * 2.4 + X * .8), d = v > .7 ? .22 : 1; c[j * 3] = d; c[j * 3 + 1] = d * .86; c[j * 3 + 2] = d * .74; }
    q.setAttribute('color', new THREE.BufferAttribute(c, 3)); m.material = [].concat(m.material).map(k => { k = k.clone(); k.vertexColors = true; return k; }); if (m.material.length === 1) m.material = m.material[0];
  });
  if (!a.fly) g.add(ART.contact(a.h * 1.1, a.h * 1.7));
  g.position.set(HOME.x + 30 * Math.sin(ang * 1.3), 0, HOME.y - 30 * Math.cos(ang * 1.3)); g.visible = false; if (b.an) b.an.play('Idle'); if (a.at) { b.home.set(a.at[0], a.at[1]); g.position.set(a.at[0], 0, a.at[1]); g.rotation.y = i * 2; b.roam = 1; b.next = 2 + i * 2; g.visible = !SC.world || SC.world.animals !== 0; } return b;
});
const lerpAng = (a, b, k) => { let d = (b - a + Math.PI) % (2 * Math.PI) - Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return a + d * Math.min(1, k); };
function stepBeasts(dt, t) {
  for (const b of beasts) {
    if (!b.g.visible) continue; const p = b.g.position; let moving = false, fast = false;
    if (b.roam && !b.to && t > b.next) { b.next = t + 6 + Math.random() * 9; const q = Math.random() * 6.283, r = 1.5 + Math.random() * 4; b.to = new THREE.Vector2(b.home.x + Math.sin(q) * r, b.home.y + Math.cos(q) * r); }
    if (b.to) {
      const dx = b.to.x - p.x, dz = b.to.y - p.z, d = Math.hypot(dx, dz); fast = b.run || (d > 7 && !b.roam);
      if (d < .15) { b.to = null; b.run = false; } else { const s = Math.min(d, (fast ? 5.2 : 1.5) * dt); p.x += dx / d * s; p.z += dz / d * s; b.g.rotation.y = lerpAng(b.g.rotation.y, Math.atan2(dx, dz), 6 * dt); moving = true; }
    } else if (b.face) b.g.rotation.y = lerpAng(b.g.rotation.y, Math.atan2(b.face.x - p.x, b.face.y - p.z), 3 * dt);
    b.fy = (b.fy ?? (b.a.fly || 0)) + ((b.low ? 1.15 : b.a.fly || 0) - (b.fy ?? (b.a.fly || 0))) * Math.min(1, dt * 2.2); const fly = b.a.fly ? b.fy : 0;
    if (b.an) {
      // a standing creature changes what it does every few seconds: looks about, or lowers its head to eat
      if (!moving && t > b.mood) { b.idle = ['Idle', 'Idle_2', 'Eating', 'Idle'][Math.floor(Math.random() * 4)]; b.mood = t + 3 + Math.random() * 5; }
      b.an.play(moving ? (fast ? 'Gallop' : 'Walk') : b.idle); b.an.mixer.update(dt);
      p.y = ground(p.x, p.z) + (DECK.f ? DECK.f(p.x, p.z) : 0);
    } else {
      p.y = ground(p.x, p.z) + (DECK.f ? DECK.f(p.x, p.z) : 0) + fly + (moving ? Math.abs(Math.sin(t * 9 + b.ph)) * .09 : b.hop ? Math.abs(Math.sin(t * 7)) * .22 : Math.max(0, Math.sin(t * 1.1 + b.ph) - .93) * .9) + (fly ? Math.sin(t * 2.2 + b.ph) * .16 : 0);
      b.g.children[0].rotation.x = moving ? Math.sin(t * 9 + b.ph) * .06 : Math.sin(t * 1.3 + b.ph) * .02;
    }
  }
}
const allHome = () => beasts.every(b => !b.to);

const BLACK = {}, ST = makeStage({ black: BLACK, dress: (id, g) => { if (NEO) dressUp(THREE, id, g); }, outfit: (o, it) => { if (EDEN && it) dressUp(THREE, o.k === 'adam' || o.k === 'man' ? 'adam' : 'eve', o.g, { wear: it }); }, setSpd: v => TIME.boost(v), now: TIME.now, rate: () => TIME.rate, DECK, thing: makeThing, flags: RUN.flags, scene, camera, P, W, ART, ACT, beasts, ground, riverX, tick: (() => { tick = []; return tick; })(), wait, cap, setWorld, dusk, fade, glow, treeOf, pillar, label, unlabel, L, LOW: tier === 'low', onlooker: !!SC.onlooker, isMuted: () => muted, started: () => started, px: () => renderer.getPixelRatio() * innerHeight / 760, audio: () => { if (!started) return null; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); return actx; } catch (e) { return null; } } });
const SCORE = makeScore({ audio: () => started ? (ding([], 0), actx) : null, isMuted: () => muted, rate: () => TIME.rate });
for (const k in ACT) if (ACT[k].an) { ACT[k].an.mixer.update(.01); ACT[k].g.updateMatrixWorld(true); ST.hair(ACT[k], k === 'woman' || k === 'bride' || ACT[k].a.sex === 'f'); ACT[k].an.mixer.update(.7); ACT[k].g.updateMatrixWorld(true); ST.wear(ACT[k], ACT[k].a.wear || 'veil', ACT[k].a.cloth); }
if (ACT.serpent) ST.serpent(ACT.serpent);

// ---------- things to find while walking about ----------
const items = SC.items.map(it => {
  const g = new THREE.Group(), x = it.x != null ? it.x : riverX(it.z) - 8.8, m = new THREE.Mesh(it.k === 'pearl' ? new THREE.SphereGeometry(.2, 20, 14) : it.k === 'gold' ? new THREE.IcosahedronGeometry(.24, 0) : new THREE.OctahedronGeometry(.25, 0), new THREE.MeshStandardMaterial({ color: it.c, emissive: it.c, emissiveIntensity: .35, roughness: .3, flatShading: it.k !== 'pearl' }));
  g.add(m, glow(2.2, .7)); g.position.set(x, ground(x, it.z) + .55, it.z); g.userData.h = .9; scene.add(g);
  const o = { it, g, m, got: false }; o.lab = label(g, .5, esc(L(it))); o.lab.far = 26; return o;
});
for (const s of SC.spots) if (treeOf[s.k]) { const l = label(treeOf[s.k], 9, esc(L(s))); l.far = 34; }
for (const sp of SC.spots) if (sp.tree) {
  const t = ART.tree('broad', 7.4, 611, 0xe8862a); t.position.set(sp.x, ground(sp.x, sp.z), sp.z); scene.add(t); treeOf[sp.k] = t;
  const l = label(t, 6.2, esc(L(sp))); l.far = 34;
}
let knowAsked = false, exploring = true;
function collect(o) {
  if (o.got) return; o.got = true; o.g.visible = false; unlabel(o.lab);
  const first = !S.items[o.it.k]; S.items[o.it.k] = (S.items[o.it.k] || 0) + 1;
  if (first) gain(10, UI.got(L(o.it)), [784, 988, 1319]); else { save(); toast(UI.got(L(o.it))); ding(); }
  verses(o.it.k === 'gold' ? [11] : [11, 12]);
}
const tapItems = (x, y) => { if (!exploring || !P.free || cardOpen) return; const o = hit(x, y, items.filter(o => !o.got && o.g.position.distanceTo(camera.position) < 8)); if (o) collect(o); };
async function explore() {
  if (!exploring || !P.free || P.lock || cardOpen) return;
  let h = Math.hypot(P.x - HOME.x, P.z - HOME.y) > 52 ? TX('far') : '';
  for (const o of items) if (!o.got && Math.hypot(P.x - o.g.position.x, P.z - o.g.position.z) < 1.7) collect(o);
  for (const s of SC.spots) {
    const d = s.river ? Math.abs(P.x - riverX(P.z)) : Math.hypot(P.x - s.x, P.z - s.z), key = `${SC.id}.${s.k}`;
    if (d < s.d && !s.on) { s.on = true; if (s.v && s.v.length) verses(s.v); if (!S.seen[key]) { S.seen[key] = 1; gain(10, UI.found(L(s)), [659, 880]); } }
    if (d > s.d + 4) s.on = false;
    if (!s.warn) continue;
    if (d < s.d) h = TX('warn');
    if (d > 6) knowAsked = false;
    if (d < 3.6 && !knowAsked) {
      knowAsked = true; keys.clear(); joy = [0, 0];
      const a = AUTO ? 'no' : await card(`<span class="tag warn">${esc(UI.warning)}</span>${s.v.map(vBlock).join('')}<p>${esc(TX('fruit'))}</p><div class="tools"><button class="go" data-a="no">${esc(TX('fruitNo'))}</button><button data-a="yes">${esc(TX('fruitYes'))}</button></div>`);
      if (a === 'yes') {
        RUN.wrong++; P.free = false; await fade(true); ding([220, 196, 165], .09);
        await card(`<span class="tag warn">${esc(UI.warning)}</span>${vBlock(17)}<p>${esc(TX('fruitEnd'))}</p><div class="tools"><button class="go" data-a="back">${esc(TX('fruitBack'))}</button></div>`);
        P.x = HOME.x; P.z = STAND + 6; P.yaw = 0; P.pitch = -.03; await fade(false); P.free = true;
      } else P.yaw += Math.PI;
    }
  }
  hint(h);
}

// ---------- frame loop ----------
const clock = new THREE.Clock(); let T = 0, frames = 0, since = performance.now(), step = 0, exT = 0;
function frame() {
  if (P.free && !P.lock) TIME.stop(); TIME.tick(); const dt = Math.min(clock.getDelta(), .06) * TIME.rate; T += dt; let moving = false;
  if (P.free && !P.lock && !cardOpen) {
    let f = -joy[1], s = joy[0];
    if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1; if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1; if (keys.has('KeyD')) s += 1; if (keys.has('KeyA')) s -= 1;
    if (keys.has('ArrowLeft')) P.yaw += 1.8 * dt; if (keys.has('ArrowRight')) P.yaw -= 1.8 * dt;
    const m = Math.hypot(f, s); if (m > 1) { f /= m; s /= m; } moving = m > .12;
    const sin = Math.sin(P.yaw), cos = Math.cos(P.yaw), dx = -sin * f + cos * s, dz = -cos * f - sin * s, nx = P.x + dx * 4.4 * dt, nz = P.z + dz * 4.4 * dt;
    if (moving) P.face = Math.atan2(dx, dz); P.moving2 = moving;
    if (Math.hypot(nx - HOME.x, nz - HOME.y) < 70 && (Math.abs(nx - riverX(nz)) > 6.5 || W.deep > -3 || SC.dry) && !(SC.walls || []).some(q => nx > q[0] && nx < q[1] && nz > q[2] && nz < q[3])) { P.x = nx; P.z = nz; }
    if (T > exT) { exT = T + .25; explore(); }
  }
  for (const f of tick.slice()) f(dt, T);
  stepBeasts(dt, T); stepGuide(T); stepWorld(dt, T); FIGHT.step(dt, T); FOLK.step(dt);
  ART.clear(P.lock ? P.lock.pos : camera.position, P.lock && P.lock.at);
  const gy = ground(P.x, P.z), walking = moving || P.moving;
  if (P.lock) { camera.position.copy(P.lock.pos); camera.lookAt(P.lock.at); }
  else if (P.mode === 'fp') { camera.position.set(P.x, gy + 1.66 + W.lift + (walking ? Math.sin(T * 7) * .025 : 0), P.z); camera.rotation.set(P.pitch, P.yaw, 0, 'YXZ'); }
  else if (P.mode === 'chase') { const s = Math.sin(P.yaw), k = Math.cos(P.yaw), cx = P.x + s * 5 + k * .5, cz = P.z + k * 5 - s * .5; v3.set(cx, Math.max(gy + 2.7, ground(cx, cz) + 1.2), cz); camera.position.lerp(v3, P.snap ? 1 : Math.min(1, dt * 9)); P.snap = 0; camera.lookAt(P.x - s * 2.6, gy + .9, P.z - k * 2.6); }
  else { camera.position.set(P.x + Math.sin(P.yaw) * 6.5, gy + 7.2, P.z + Math.cos(P.yaw) * 6.5); camera.lookAt(P.x, gy + 1.1, P.z); }
  adam.visible = P.mode === 'chase' || ((!!P.lock || P.mode === 'top') && !ACT.adam.hid && !SC.onlooker); if (adam.visible && Math.hypot(camera.position.x - adam.position.x, camera.position.z - adam.position.z) < .5 && Math.abs(camera.position.y - adam.position.y - 1.55) < .7) adam.visible = false; if (cineOn !== !!P.lock) { cineOn = !!P.lock; document.body.classList.toggle('cine', cineOn); }      // 鏡頭還在他眼睛裏的時候不畫他
  if (!P.lock) { adam.position.set(P.x, gy, P.z); adam.rotation.set(0, lerpAng(adam.rotation.y, P.aim != null ? P.aim : moving && P.face != null ? P.face : P.yaw + Math.PI, (P.aim != null ? 26 : 10) * dt), 0); if (!adamA.hold) adamA.play(walking ? 'Walk' : 'Idle', .2); }
  if (!adamA.hold) adamA.mixer.update(dt * (adamA.cur === 'Walk' && !P.cine ? 1.6 : 1));
  for (const k in ACT) { const o = ACT[k]; if (!o.g.visible) continue; if (o.an) o.an.mixer.update(dt); if (o.spin) o.spin.rotation.y = T * 2.6; if (o.step) o.step(dt, T); }
  for (const o of items) if (!o.got) { o.m.rotation.y = T * .9; o.g.position.y = ground(o.g.position.x, o.g.position.z) + .55 + Math.sin(T * 2 + o.it.z) * .08; }
  sun.target.position.set(P.x, 0, P.z); sun.position.copy(sun.target.position).addScaledVector(sunDir, 80);
  AIR.uT.value = T; { const l = W.lum, s = W.sun, h = hemi.color, c = sun.color; AIR.uFill.value = [h.r * .5 * l + .03, h.g * .47 * l + .03, h.b * .46 * l + .04]; AIR.uRim.value = [c.r * (.35 + .5 * s) * l + .05, c.g * (.35 + .5 * s) * l + .06, c.b * (.35 + .5 * s) * l + .09]; } SCORE.step(); paceAt(); ART.lod(camera.position.x, camera.position.z); feetAt(); ST.step(dt, T); FIGHT.pose(); POST.render({ focus: P.lock && P.cine ? camera.position.distanceTo(P.lock.at) : 0, sunDir, sun: W.sun * W.lum, warm: W.sun * .5, dread: document.body.classList.contains('lost') ? .55 : 0 }); drawLabels();
  // step the quality down when the phone cannot keep up: first sharpness and shadows, then the grass
  frames++; const now = performance.now();
  if (now - since > 3000) {
    const fps = frames * 1000 / (now - since); frames = 0; since = now;
    if (fps < 26 && !qs.get('q') && T > 4 && POST.rich) POST.lite();
    else if (fps < 24 && !qs.get('q') && T > 4 && step < 3 && document.visibilityState === 'visible') {
      step++; if (step === 1 && POST.on && tier !== 'high') POST.off();
      if (step === 1) { renderer.setPixelRatio(Math.min(renderer.getPixelRatio(), 1.25)); renderer.shadowMap.enabled = false; sun.castShadow = false; scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { m.needsUpdate = true; }); }); }
      else if (step === 2) { renderer.setPixelRatio(1); if (grass) grass.count = Math.floor(grass.count / 2); }
      else if (grass) grass.count = Math.floor(grass.count / 3);
    }
  }
}
// 草記得誰走過：在場的人腳下的草倒着，自己走過的地方六秒之內慢慢站起來
const TRAIL = []; let feetAt = () => {}; if (tier !== 'low') feetAt = () => { const F = ART.U.feet.value; let n = 0; const add = (x, z, r, w) => { if (n < 10) F[n++].set(x, z, r, w); }; add(P.x, P.z, .75, P.mode === 'top' || P.mode === 'chase' || !SC.onlooker ? 1 : 0); for (const k in ACT) { const g = ACT[k].g; if (n < 6 && g && g.visible && ACT[k].an && Math.hypot(g.position.x - camera.position.x, g.position.z - camera.position.z) < 26) add(g.position.x, g.position.z, .7, 1); } const l = TRAIL[0]; if (!l || Math.hypot(l[0] - P.x, l[1] - P.z) > .8) TRAIL.unshift([P.x, P.z, T]); TRAIL.length = Math.min(TRAIL.length, 4); for (const t of TRAIL) add(t[0], t[1], .62, Math.max(0, 1 - (T - t[2]) / 6)); while (n < 10) F[n++].set(0, 0, .1, 0); };
const walkTo = (x, z, stop = 0) => new Promise(res => { P.moving = true; const f = dt => { const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz); P.yaw = lerpAng(P.yaw, Math.atan2(-dx, -dz), 3 * dt); P.pitch += (-.03 - P.pitch) * 2 * dt; if (d <= stop + .1) { tick.splice(tick.indexOf(f), 1); P.moving = false; res(); } else { const s = Math.min(d - stop, 4.2 * dt); P.x += dx / d * s; P.z += dz / d * s; } }; tick.push(f); });
const until = fn => new Promise(res => { const f = () => { if (fn()) { tick.splice(tick.indexOf(f), 1); res(); } }; tick.push(f); });
const turnTo = (x, z, ms = 900) => new Promise(res => { const t1 = T + ms / 1000, f = dt => { P.yaw = lerpAng(P.yaw, Math.atan2(-(x - P.x), -(z - P.z)), 4 * dt); P.pitch += (-.05 - P.pitch) * 3 * dt; if (T > t1) { tick.splice(tick.indexOf(f), 1); res(); } }; tick.push(f); });

// ---------- trials: shades and beasts that bar the way, only while one walks about, never while the verses go on ----------
let TRIAL = (() => { try { return localStorage.getItem('ba.scene.trial') !== '0'; } catch (e) { return true; } })();
const setTrial = v => { TRIAL = v; try { localStorage.setItem('ba.scene.trial', v ? '1' : '0'); } catch (e) {} return true; };
const FIGHT = makeFight({ scene, camera, P, ACT, ST, ground, glow, label, unlabel, W, zh, S, save, gain, load, animated, fade, cap, until, prompt, thing: makeThing, tick: () => tick, lv: () => levelOf(S.xp), n: SC.piece.i + 1, low: tier === 'low', hero: !SC.onlooker, again: () => !!S.done[SC.id], busy: () => !!cardOpen, drag: () => !!P.drag, test: window.FIGHT_TEST });
const FOLK = makeSocial({ ACT, P, ST, S, sc: SC, zh, label, unlabel, save, toast, camera, THREE, ground, hit, ready: () => P.free && !P.lock && !cardOpen && !FIGHT.F.on && !AUTO && !tapHandler });
// after the end one may stay and walk among them
function freeWalk() { return new Promise(res => { ST.release(); P.free = true; vp.hidden = true; GOAL = null; const b = document.createElement('button'); b.id = 'backend'; b.textContent = UI.fin; $('#hud').after(b); hint(UI.free_d); b.onclick = () => { b.remove(); hint(''); FOLK.close(); res(); }; }); }
async function trial(i) {
  const pl = PLAN[SC.id] || [], j = pl.indexOf(i); if (j < 0 || !TRIAL || AUTO) return;
  await ST.release(); vp.hidden = true; GOAL = null; const th = tapHandler; let first = false; try { first = !localStorage.getItem('ba.scene.trial.told'); } catch (e) {}
  if (first) { await card(`<span class="tag warn">${esc(UI.trial)}</span><h2>${esc(UI.tr_h)}</h2><p>${esc(UI.tr_p)}</p><p class="v">${esc(UI.tr_v)}</p><small>${esc(UI.tr_s)}</small><div class="tools"><button class="go" data-a="x">${esc(UI.tr_go)}</button></div>`); try { localStorage.setItem('ba.scene.trial.told', '1'); } catch (e) {} }
  tapHandler = () => {}; prompt(UI.tr_ask); setTimeout(() => { if (FIGHT.F.on) prompt(''); }, 3500); const g = GIFT[SC.id]; P.snap = 1; await FIGHT.run(j, g && g[1] === 'drop' && j === 0 ? g[0] : null); tapHandler = th; prompt('');
}

// ---------- the beats ----------
const B = SC.beats;
async function intro() {
  await verseReady;
  await cfgReady;
  if (ACCT) jf('api/scene/save').then(d => { adopt(d.save); sync(0); }).catch(() => {});
  if (/[?&]auth_error=/.test(location.search)) toast(UI.loginFail);
  let a; do a = await card(`<div class="hd" style="background-image:url(scenes/thumb/${SC.id}.webp)"></div><div class="meta">${esc(spanRef())}　${esc(L(SC.place))}</div><h1>${esc(L(SC.title))}</h1><p>${esc(L(SC.intro))}</p>${PLAN[SC.id] ? `<button class="trial" data-a="trial" aria-pressed="${TRIAL}"><b>${esc(UI.trial)}　${esc(TRIAL ? UI.on : UI.off)}</b><small>${esc(UI.trial_d)}</small></button>` : ''}${acctRow()}<div class="tools"><button data-a="auto">${esc(UI.story)}</button><button class="go" data-a="go">${esc(UI.start)}</button></div>`); while (await acctAct(a) || (a === 'trial' && setTrial(!TRIAL)));
  AUTO = AUTO || a === 'auto'; hud(); ding([523, 659, 784]);
}
async function beatGo() {
  pillar.visible = true; GOAL = { x: HOME.x, z: STAND, r: 2.5 }; await verses(B.go.v); prompt(L(B.go.ask));
  if (!AUTO) await until(() => AUTO || Math.hypot(P.x - HOME.x, P.z - STAND) < 3);
  if (AUTO) await walkTo(HOME.x, STAND);
}
async function beatName() {
  prompt(''); GOAL = { x: HOME.x, z: STAND, r: 11 }; await verses(B.name.v);
  for (const b of beasts) { b.g.visible = true; b.to = b.home.clone(); b.face = new THREE.Vector2(HOME.x, STAND); await wait(450); }
  await until(allHome); pillar.visible = false;
  const count = () => beasts.filter(b => b.name).length;
  const give = (b, n) => { b.name = n; if (b.lab) unlabel(b.lab); b.lab = label(b.g, b.g.userData.h + .35, esc(n)); ding([880], .05); if (!AUTO) ST.answer(b); prompt(count() < beasts.length ? `${L(B.name.ask)}　${UI.named(count() + '/' + beasts.length)}` : ''); };
  prompt(L(B.name.ask));
  let busy = false, nextAuto = 0;
  tapHandler = async (x, y) => {
    if (busy) return; const b = hit(x, y, beasts.filter(q => !q.name)); if (!b) return tapItems(x, y); busy = true;
    const c = $('#card'); const p = card(`<h2>${esc(L(B.name.dlg))}</h2><input id="nm" maxlength="12" placeholder="${esc(L(b.a))}" enterkeyhint="done"><small>${esc(refOf(19))}</small><div class="tools"><button data-a="sug">${esc(UI.suggest)}：${esc(L(b.a))}</button><button class="go" data-a="ok">${esc(L(B.name.ok))}</button></div>`);
    c.querySelector('#nm').addEventListener('keydown', e => { if (e.key === 'Enter') c.querySelector('[data-a=ok]').click(); });
    const a = await p, v = c.querySelector('#nm').value.trim(); give(b, a === 'sug' || !v ? L(b.a) : v); busy = false;
  };
  await until(() => { if (AUTO && !busy && T > nextAuto) { const b = beasts.find(q => !q.name); if (b) { give(b, L(b.a)); nextAuto = T + .6; } } return count() === beasts.length; });
  tapHandler = null; await wait(900);
}
// a wrong road is played out as a short imagined scene; then the player is asked to choose again
async function imagined(text, hintText, src) {
  const a = await card(`<span class="tag">${esc(UI.imagine)}</span><p>${esc(text)}</p>${srcLine(src)}<div class="tools"><button data-a="hint">${esc(UI.hint)}</button><button class="go" data-a="retry">${esc(UI.retry)}</button></div>`);
  if (a === 'hint') { RUN.hints++; await card(`<p>${esc(hintText)}</p><div class="tools"><button class="go" data-a="retry">${esc(UI.retry)}</button></div>`); }
}
async function beatSeek() {
  let tried = 0, done = false, busy = false; const ask = () => { const b = prompt(L(B.seek.ask), tried >= B.seek.need ? L(B.seek.none) : ''); if (b) b.onclick = () => { done = true; }; };
  ask(); exploring = true;
  const tryOne = async b => {
    busy = true; exploring = false; P.free = false; prompt(''); hint(''); vpFold(true); RUN.wrong++; road('s.' + b.i);
    const px = P.x, pz = P.z, g = b.g.position, d0 = Math.hypot(g.x - px, g.z - pz), k = Math.min(1, 2.3 / d0), at = new THREE.Vector2(px + (g.x - px) * k, pz + (g.z - pz) * k), side = b.i < 4 ? 1 : -1, far = innerWidth < innerHeight ? 6.4 : 4.4, mx = (px + at.x) / 2, mz = (pz + at.y) / 2, dx = (at.x - px) / 2.3, dz = (at.y - pz) / 2.3;
    b.hop = b.low = 0; b.face = new THREE.Vector2(px, pz); b.to = at; ST.cam({ to: [mx - dz * side * far - dx * 2.2, 1.9, mz + dx * side * far - dz * 2.2], at: [mx, .95, mz], s: 2 }); await ST.face(ACT.adam, at.x, at.y);      // it comes up close; we look on from the side
    await ST.until(() => !b.to); b.idle = 'Idle_2'; b.mood = T + 20; ST.doClip(ACT.adam, 'Interact', {}); await wait(700);
    if (!AUTO) await cap(TX('talk').replace('{n}', b.name), 2000);
    const show = ST.SHOW[b.a.f] ? ST.SHOW[b.a.f](b, { x: px, z: pz }) : wait(800); if (!AUTO) await Promise.all([show, cap(L(b.a.end), 3000)]); else await wait(1200);
    dusk(true); const ang = Math.atan2(b.home.x - HOME.x, b.home.y - HOME.y) + (b.i % 2 ? .5 : -.5); b.low = b.hop = 0; b.face = null; b.run = b.a.f !== 'Cow' && b.a.f !== 'Donkey'; b.to = new THREE.Vector2(b.home.x + Math.sin(ang) * 17, b.home.y + Math.cos(ang) * 17);
    if (!AUTO) { ST.cam({ to: [px + 1.5, 6.2, pz + 7.5], at: 'adam', s: 4 }); await cap(TX('alone'), 3000); await imagined(L(B.seek.no).replace('{n}', b.name), L(B.seek.hint), B.seek.src); } await ST.release();
    dusk(false); b.mood = 0; b.lab.el.classList.add('dim'); b.tried = true; tried++; busy = false; P.free = true; exploring = true; ask();
  };
  tapHandler = (x, y) => { if (busy) return; const b = hit(x, y, beasts.filter(q => !q.tried)); if (b) tryOne(b); else tapItems(x, y); };
  if (AUTO) { await tryOne(beasts[1]); done = true; }
  await until(() => { if (AUTO && !busy) done = true; return (done || tried >= beasts.length) && !busy; });
  tapHandler = null; prompt(''); exploring = false; hint(''); await verses(B.seek.v, 6000); await wait(AUTO ? 3500 : 3000);
}
async function beatPick() {
  P.free = false; exploring = false; GOAL = null; hint(''); await fade(true);
  for (const b of beasts) { if (b.lab) b.lab.el.style.visibility = 'hidden'; const ang = Math.atan2(b.home.x - HOME.x, b.home.y - HOME.y); b.to = new THREE.Vector2(HOME.x + Math.sin(ang) * 22, HOME.y + Math.cos(ang) * 22); b.face = null; }
  const ax = HOME.x, az = STAND, gy = ground(ax, az);
  const lie = () => { adamA.hold = true; adam.position.set(ax, gy + .17, az - .85); adam.rotation.set(-Math.PI / 2, 0, 0); P.lock = { pos: new THREE.Vector3(ax, gy + 3.15, az - .25), at: new THREE.Vector3(ax, gy + .2, az - 1.75) }; P.x = ax; P.z = az; P.yaw = 0; P.pitch = -.1; hud(); };
  adamA.play('Idle', 0); adamA.mixer.update(.6); lie(); const g2 = glow(6, .22, .6); g2.position.set(ax, gy + .6, az - 1.2); scene.add(g2);
  vp.hidden = true; ST.FX.light(new THREE.Vector3(ax, gy + .3, az - 1.4), 30, 1); await fade(false);
  const bone = { head: adamA.bone(/head$/i), rib: adamA.bone(/spine.?002$/i), hand: adamA.bone(/hand.?L$/i), foot: adamA.bone(/foot.?L$/i) };
  let ok = false, busy = false; const ls = [];
  const wrong = async pt => {
    busy = true; RUN.wrong++; road('p.' + pt.k); prompt(''); ls.forEach(l => { l.el.style.visibility = 'hidden'; });
    const g = glow(1.8, 1); bone[pt.k].add(g); ding([392, 330], .06);
    await cap(TX('light').replace('{n}', zh ? L(pt) : L(pt).toLowerCase()), 2400); await fade(true); g.removeFromParent();
    // imagined: he wakes, and no one is there; what he does then differs with the part that was chosen
    adamA.hold = false; P.lock = null; g2.visible = false; dusk(true); hud(); adam.rotation.x = 0; for (const b of beasts) b.g.visible = false; await ST.play([{ cam: { from: [ax + 3.4, 1.7, az + 2.6], at: 'adam', s: .1 } }, ...(pt.play || [])]).catch(e => console.error(e)); for (const b of beasts) b.g.visible = true;
    if (pt.road) await ROADS.lost(pt, 'p.' + pt.k, L(B.pick.no).replace('{n}', zh ? L(pt) : L(pt).toLowerCase()), null, B.pick); else await imagined(L(B.pick.no).replace('{n}', zh ? L(pt) : L(pt).toLowerCase()), L(B.pick.hint));
    await fade(true); ST.hold(ACT.adam, null); P.cine = false; ST.cam(0); dusk(false); adamA.play('Idle', 0); adamA.mixer.update(.6); lie(); g2.visible = true; await fade(false);
    ls.forEach(l => { l.el.style.visibility = ''; }); prompt(L(B.pick.ask)); busy = false;
  };
  prompt(L(B.pick.ask));
  for (const pt of B.pick.parts) {
    const l = label(bone[pt.k], .04, esc(L(pt)), true); ls.push(l);
    l.el.onclick = () => { if (busy || ok) return; if (pt.ok) ok = true; else { l.el.classList.add('dim'); wrong(pt); } };
  }
  if (AUTO) { await wait(2600); ok = true; }
  await until(() => { if (AUTO && !busy) ok = true; return ok && !busy; });
  ls.forEach(unlabel); prompt('');
  const g3 = glow(1.5, .45); g3.material.depthTest = false; bone.rib.add(g3); ding([523, 659, 784, 1047]); const ribAt = new THREE.Vector3(); bone.rib.getWorldPosition(ribAt); ST.FX.light(ribAt, 46, .22); const lift = glow(1, .7); lift.material.depthTest = false; lift.position.copy(ribAt); scene.add(lift); ST.over(5, k => { lift.position.y = ribAt.y + k * 1.5; lift.scale.setScalar(1.1 + k); }).then(() => ST.over(3, k => { lift.position.z = ribAt.z - k * 6; lift.position.y = ribAt.y + 1.5; lift.material.opacity = 1 - k; })).then(() => lift.removeFromParent()); await verses(B.pick.v, 7000);
  await wait(1200);
  if (!AUTO) await card(`<span class="tag ok">${esc(UI.typ)}</span>${vBlock(21)}<p>${esc(L(B.pick.yes))}</p>${srcLine(B.pick.src)}<div class="tools"><button class="go" data-a="next">${esc(UI.next)}</button></div>`); else await wait(4200);
  g3.removeFromParent(); return g2;
}
async function beatBuilt(g2) {
  // the light gathers beside the man and is built into a woman (Gen. 2:22)
  const ax = HOME.x, az = STAND, wz = az - 15;
  const rise = dt => { g2.position.z += (wz - g2.position.z) * .9 * dt; g2.scale.setScalar(Math.max(3, g2.scale.x - 1.2 * dt)); }; tick.push(rise);
  await verses(B.built.v, 7000); await wait(2600); tick.splice(tick.indexOf(rise), 1);
  await fade(true); g2.removeFromParent(); adamA.hold = false; P.lock = null; P.mode = 'fp'; P.x = ax; P.z = az; P.yaw = 0; P.pitch = 0; hud(); vp.hidden = true; for (const b of beasts) { b.home0 = null; b.g.visible = true; }
  const wo = ACT.bride; woman.position.set(ax, ground(ax, wz), wz); woman.rotation.y = Math.PI; halo.material.opacity = halo2.material.opacity = 0;
  adam.rotation.set(0, Math.PI, 0); ST.cam({ from: [ax + 3.6, 1.5, wz + 5], to: [ax + 1.2, 1.5, wz + 4.2], at: [ax, 1.1, wz], s: 6 }); await fade(false);
  for (let i = 0; i < 4; i++) { ST.FX.gather(new THREE.Vector3(ax, ground(ax, wz) + .5, wz), 60, 2.4, [1, .86, .5], 2.4); await wait(650); }
  woman.visible = true; woman.scale.setScalar(.02); await ST.over(1.8, k => { woman.scale.setScalar(.94 * Math.max(.05, k)); halo.material.opacity = halo2.material.opacity = Math.sin(k * Math.PI * .5); }); ST.over(4, k => { halo.material.opacity = halo2.material.opacity = 1 - k; }); ding([523, 659, 784, 1047]);
  prompt(L(B.built.ask)); await ST.play([{ turn: 'bride', at: 'adam' }, { beasts: 'gather', at: [ax, wz + 8], r: 7 }, { birds: 'circle', at: [ax, wz + 6], h: 6, r: 9 }, { cam: { from: [ax - 5.5, 1.8, az - 3], at: [ax, 1.1, az - 7], s: 7 } }, { go: 'bride', to: [ax, az - 6.4], a: 'Walk_Formal', sp: 1.35 }, { par: [[{ go: 'adam', to: [ax, az - 4.75] }], [{ go: 'bride', to: [ax, az - 5.75], a: 'Walk_Formal', sp: .7 }]] }, { cam: { to: [ax - 2.6, 1.55, az - 4.6], at: [ax, 1.2, az - 5.25], s: 3 } }, { par: [[{ do: 'adam', a: 'Interact' }], [{ w: 350 }, { do: 'bride', a: 'Interact' }], [{ fx: 'petals', at: [ax, 1.2, az - 5.25], n: 40, r: 1 }]] }]);
  prompt(''); ST.cam({ to: [ax + 3.2, 1.7, az - 3.2], at: [ax, 1.15, az - 5.25], s: 14 }); ST.doClip(ACT.adam, 'Idle_Talking', { loop: 1 });
}
// how the walk ends: after the last verse the one who has looked on chooses where to stay, and each choice closes the scene in its own way
// a choice within the verses: the scene stays in view, and it passes by if one lets it (which is also a choice)
async function moment(m, n) {
  TIME.stop();
  const el = $('#moment'), ms = m.ms || 12000; vpFold(true); RUN.moments++; let a = null;
  el.innerHTML = `<small>${esc(UI.now)}</small><p>${esc(L(m.ask))}</p><div>${m.opts.map((o, i) => `<button data-m="${i}">${esc(L(o))}</button>`).join('')}</div><i></i>`; el.hidden = false; ding([523, 784], .04); const bar = el.querySelector('i'), key = i => `m${n}.${i < 0 ? 'x' : i}`;
  if (AUTO) { await wait(1500); a = m.opts.findIndex((o, i) => !S.seen[`${SC.id}.r.${key(i)}`]); } else { el.onclick = e => { const q = e.target.closest('[data-m]'); if (q) a = +q.dataset.m; }; let left = ms, t = performance.now(); await until(() => { const d = performance.now() - t; t = performance.now(); if (!cardOpen && !document.hidden && !document.getElementById('shot')) left -= d * SPD; bar.style.transform = `scaleX(${Math.max(0, left / ms)})`; if (a === null && left <= 0) a = -1; return a !== null; }); }
  el.hidden = true; road(key(a)); const o = a < 0 ? m.idle : m.opts[a]; if (a >= 0) { RUN.acted++; RUN.went.push(L(o)); ding([659, 988], .05); } if (!o) return; if (o.flag) RUN.flags[o.flag] = 1; if (o.play) await ST.play(o.play);
}
// how the walk ends (2): some endings are not offered. They come of themselves to one who has done certain things on the way
// the close of the main line: three or four shots after the last verse, the Scripture's own words over them, and only then the question
async function climax(b) {
  if (!b.climax) return; vp.hidden = true; P.free = false; TIME.stop(); document.body.classList.add('epic'); WIDE = innerWidth < innerHeight ? -20 : -14; resize(); SCORE.set(b.mood || 'hope', SC.piece.i + 3); if (NEO) await ROADS.ready(); await ST.play(b.climax); await fade(true); SCORE.set('calm', SC.piece.i + 1); document.body.classList.remove('epic'); WIDE = 0; resize(); $('#cap').classList.remove('qt'); if (b.undo) await ST.play(b.undo); fade(false);
}
async function finale(b, again) {
  if (!again) await climax(b);
  const all = b.opts.concat(b.hidden || []); RUN.flags.still = RUN.moments > 0 && !RUN.acted; RUN.flags.erred = RUN.wrong >= 3;
  const key = i => `${SC.id}.end.${i}`; P.free = false; vpFold(true);
  let i = again ? -1 : all.findIndex((o, j) => j >= b.opts.length && !S.seen[key(j)] && o.need.every(k => RUN.flags[k])); const own = i >= 0; if (own) { await cap(UI.unasked, 2400); } else { if (b.pre) await ST.play(b.pre); if (AUTO) i = Math.max(0, b.opts.findIndex((o, j) => !S.seen[key(j)])); else i = +await card(`<span class="tag">${esc(UI.imagine)}</span><h2>${esc(L(b.ask))}</h2><div class="tools col">${all.map((o, j) => j >= b.opts.length && !S.seen[key(j)] ? '' : `<button data-a="${j}">${esc(L(o))}${S.seen[key(j)] ? '　✓' : ''}</button>`).join('')}</div>`); }
  const o = all[i]; RUN.end = i; vp.hidden = true; if (o.play) await ST.play(o.play); RUN.say = Object.keys(o.sayIf || {}).filter(k => RUN.flags[k]).map(k => o.sayIf[k])[0] || o.say; await tell(L(RUN.say));
  const first = !S.seen[key(i)]; S.seen[key(i)] = 1; if (first) gain(own ? 30 : 15, (own ? UI.hidden + '：' + L(o.title) : UI.newEnd(L(o.title))), [523, 659, 784, 1047]); else save(); await wait(900);
}
// what became of it is told line by line over the picture, while the camera draws slowly back
async function tell(t) {
  const ls = (zh ? t.split(/(?<=[。！？])(?![」』）])/) : t.split(/(?<=[.!?])\s+(?=[A-Z“])/)).map(q => q.trim()).filter(Boolean), out = []; for (const q of ls) { if (out.length && (out[out.length - 1] + q).length < (zh ? 26 : 70)) out[out.length - 1] += (zh ? '' : ' ') + q; else out.push(q); }
  if (P.lock) { const d = P.lock.pos.clone().sub(P.lock.at), n = out.length * 3.2 + 2; ST.camTo(P.lock.at.clone().add(d.multiplyScalar(1.42)).add(new THREE.Vector3(0, .9, 0)), n); }
  for (const q of out) await cap(q, AUTO ? 900 : clamp(1300 + q.length * (zh ? 105 : 48), 2200, 5600));
}
const endBlock = () => { if (!SC.finale) return ''; const all = SC.finale.opts.concat(SC.finale.hidden || []), nOpen = SC.finale.opts.length, o = all[RUN.end], went = [...new Set(RUN.went)];
  return `<div class="fin"><small>${esc(RUN.end >= nOpen ? UI.hidden : UI.ending)}</small><b>${esc(L(o.title))}</b><p>${esc(L(RUN.say))}</p>${went.length ? `<p class="went">${esc(UI.went)}：${went.map(esc).join(zh ? '；' : '; ')}</p>` : ''}<ul>${all.map((q, j) => j >= nOpen && !S.seen[`${SC.id}.end.${j}`] ? `<li class="hid">◇ ${zh ? '隱藏：' : 'Hidden: '}${esc(L(q.riddle))}</li>` : S.seen[`${SC.id}.end.${j}`] ? `<li class="on">◆ ${esc(L(q.title))}</li>` : `<li>◇ ${esc(UI.unseen)}</li>`).join('')}</ul>${SC.roads ? `<small>${esc(UI.roads)} ${countSeen(SC.id, 'r')}/${SC.roads}${SC.lost ? `　${zh ? '歧路' : 'Lost roads'} ${countSeen(SC.id, 'f')}/${SC.lost}` : ''}</small>` : ''}</div>`; };
async function beatSay(vs = B.say.v) {
  for (const n of vs) { await verses([n], 60000); if (n === 24) ST.play([{ cam: { to: [1.6, 2.3, 10.5], at: 'bride', s: 7 } }, { par: [[{ go: 'adam', to: [-.45, 1], sp: 1.1 }], [{ go: 'bride', to: [.45, 1], sp: 1.1 }]] }]); await wait(n === 23 ? 6000 : readMs(n)); if (B.say.moments && B.say.moments[n]) await moment(B.say.moments[n], n); }
  await wait(1000);
  if (SC.finale) await finale(SC.finale);
  // what this scene gave: experience, and a piece of the book's picture
  const old = S.done[SC.id], lines = [];
  let xp = old ? 20 : 100; if (!RUN.wrong) { xp += 30; lines.push(UI.firstTry); } if (!RUN.hints) { xp += 20; lines.push(UI.noHint); }
  S.done[SC.id] = { n: (old ? old.n : 0) + 1, wrong: Math.min(RUN.wrong, old ? old.wrong : 99), hints: Math.min(RUN.hints, old ? old.hints : 99), t: Date.now(), b: SC.book, i: SC.piece.i };
  const ps = piecesOf(SC.book), newPiece = !old;
  S.xp += xp; RUN.xp += xp; save(); ding([523, 659, 784, 1047, 1319], .08);
  const gf = GIFT[SC.id]; if (gf && gf[1] === 'end' && !FIGHT.has(gf[0]) && !FIGHT.own(gf[0])) { FIGHT.give(gf[0]); lines.push(L(GEAR[gf[0]])); }
  const all = allVerses().map(vBlock), here = LEVELS.findIndex(o => o.id === SC.id), nextUp = LEVELS[here + 1] || LEVELS.find(o => !S.done[o.id]) || null;      // straight on to the next scene, or home
  for (;;) {
    const a = await card(`<div class="meta">${esc(L(SC.end))}</div><h1>${esc(spanRef())}</h1>${endBlock()}<details${all.length < 13 ? ' open' : ''}><summary>${esc(UI.text)}</summary>${all.join('')}</details><div class="bag"><h3>${esc(UI.reward)}</h3><ul><li>${esc(UI.done)}${lines.length ? '（' + lines.map(esc).join(zh ? '、' : ', ') + '）' : ''}<small>+${RUN.xp} ${esc(UI.xp)}</small></li>${newPiece ? `<li>${esc(UI.piece)}<small>${esc(UI.pieces(ps.length, SC.piece.of))}</small></li>` : ''}</ul>${ps.length >= SC.piece.of ? `<p class="whole">${zh ? '五十片都齊了。你走完了創世記。' : 'All fifty pieces are in place. You have walked through Genesis.'}</p>` : ''}</div>${acctRow()}<small>${SC.end.links.map(k => `<a href="${esc(k.u)}" target="_blank" rel="noopener">${esc(L(k))}</a>`).join('　')}</small><div class="tools end">${nextUp ? `<a class="go" href="scene.html?s=${nextUp.id}${zh ? '' : '&l=en'}"><small>${esc(UI.nextL)}</small>${esc(L(nextUp))} ›</a>` : ''}<a class="home" href="index.html?y=${SC.year}${zh ? '' : '&l=en'}">${esc(UI.tomap)}</a></div><div class="tools"><a href="${IL}#${SC.book}.${SC.ch}" target="_blank" rel="noopener">${esc(UI.read)}</a><button data-a="bag">${esc(UI.bag)}</button>${SC.finale ? `<button data-a="other">${esc(UI.other)}</button>` : ''}${FOLK.people().length ? `<button data-a="free">${esc(UI.free)}</button>` : ''}<a href="arena.html${zh ? '' : '?l=en'}">${esc(UI.arena)}</a><button data-a="again">${esc(UI.again)}</button></div>`);
    if (a === 'bag') await bag(); else if (a === 'free') await freeWalk(); else if (a === 'other') { AUTO = false; hud(); await fade(true); if (SC.finale.undo) await ST.play(SC.finale.undo); fade(false); await finale(SC.finale, true); } else if (!await acctAct(a)) { if (a === 'again') location.reload(); break; }
  }
}
// a deer is nibbling the young plant: how it is led off makes a difference
async function guard(o, b) {
  const d = ST.beast('Deer'); if (!d) return; const a = Math.atan2(o.x - P.x, o.z - P.z), dx = Math.sin(a), dz = Math.cos(a);
  P.x = o.x - dx * 2.6; P.z = o.z - dz * 2.6; P.yaw = a + Math.PI; d.roam = 0; d.g.position.set(o.x + dx * 1.1, 0, o.z + dz * 1.1); d.to = null; d.face = new THREE.Vector2(o.x, o.z); d.idle = 'Eating'; d.mood = 1e9;
  await ST.play([{ cam: { to: [o.x + dz * 4.4 - dx, 1.7, o.z - dx * 4.4 - dz], at: [o.x, .7, o.z], s: 1.6 } }]);
  const k = AUTO ? '0' : await card(`<h2>${esc(L(b.guardAsk))}</h2><div class="tools col">${b.guardOpts.map((q, i) => `<button data-a="${i}">${esc(L(q))}</button>`).join('')}</div>`);
  road('g.' + k); RUN.flags[k === '0' ? 'gentle' : 'chased'] = 1; RUN.went.push(L(b.guardOpts[+k].echo)); if (k === '0') { await ST.play([{ go: 'adam', to: [o.x + dz * 1.0, o.z - dx * 1.0], sp: 1.1 }, { turn: 'adam', at: 'f:Deer' }, { do: 'adam', a: 'Interact' }]); d.face = null; d.to = new THREE.Vector2(o.x + dx * 5, o.z + dz * 5); await cap(L(b.guardOpts[0].end), 2600); d.to = new THREE.Vector2(o.x - dz * 2.2 + dx, o.z + dx * 2.2 + dz); d.face = new THREE.Vector2(o.x, o.z); await ST.until(() => !d.to); d.idle = 'Idle'; }
  else { await ST.play([{ go: 'adam', to: [o.x - dx * .8, o.z - dz * .8], run: 1 }, { do: 'adam', a: 'Hit_Chest' }, { snd: 'thud', v: .5 }, { beasts: 'flee', at: [o.x, o.z] }, { birds: 'flee', at: [o.x, o.z], h: 4, dir: [.6, .5, -.6] }, { fx: 'dust', at: [o.x + dx, 0, o.z + dz], n: 24 }]); await cap(L(b.guardOpts[1].end), 3000); setTimeout(() => ST.play([{ beasts: 'back' }]), 14000 / SPD); }
}

// the lost roads: what a wrong choice would have come to (scene-road.js)
BLACK.f0 = async t => { await fade(true); const c = $('#cap'); c.classList.add('over'); await cap(t, 1500); c.classList.remove('over'); }; BLACK.off0 = () => fade(false); BLACK.f = BLACK.f0; BLACK.off = BLACK.off0;
let hintNow = null; const ROADS = makeRoads({ wide: on => { WIDE = on ? 11 : 0; resize(); }, SC, S, ST: Object.assign(ST, { waitFor: ms => wait(ms), until2: until }), ACT, P, W, LAYER, PROPS, scene, ART, ground, folk, FOLKS, loader, load, animated, L, esc, UI, zh, gain, card, save, beasts, pillar, vBlock, ding, black: BLACK, setWorld, bodyOf, dressUp, neo: NEO, useMan, stop: () => TIME.stop(), auto: () => AUTO, total: () => SC.lost || 0, tell, mood: (m, k) => SCORE.set(m, k), calm: () => SCORE.set('calm', SC.piece.i + 1), hint: async () => { RUN.hints++; if (hintNow) await card(`<p>${esc(hintNow)}</p><div class="tools"><button class="go" data-a="retry">${esc(UI.retry)}</button></div>`); } });
{ const go = ROADS.lost; ROADS.lost = (o, id, no, force, b) => { hintNow = b && b.hint ? L(b.hint) : ''; return go(o, id, no, force); }; }

// ---------- beats any scene can use (a scene's script lists them in `flow`) ----------
const FLOW = {
  // the scene opens in the dark; the verse is read, then the eyes open
  async wake(b) { P.free = false; await fade(true); await verses(b.v, 7000); if (!AUTO && b.cap) await cap(L(b.cap), 2600); else await wait(1800); await fade(false); P.free = true; },
  // go to a place (the arrow shows the way); the verse appears on arriving
  async goto(b) {
    const sp = b.spot ? SC.spots.find(q => q.k === b.spot) : b, x = sp.river ? riverX(b.z ?? 10) - 9.5 : sp.x, z = sp.river ? (b.z ?? 10) : sp.z, r = b.r || 4.5;
    GOAL = { x, z, r }; if (b.light) { pillar.position.set(x, 0, z); pillar.visible = true; } prompt(L(b.ask));
    if (b.pre) { P.free = false; await ST.play(b.pre); await ST.release(); P.free = true; } const near = () => Math.hypot(P.x - x, P.z - z) < r;
    await until(() => AUTO || near()); if (!near()) { P.free = false; await walkTo(x, z, r * .6); P.free = true; }
    GOAL = null; prompt(''); pillar.visible = false; pillar.position.set(HOME.x, 0, HOME.y);
    if (b.v) { await verses(b.v, 6000); await wait(AUTO ? 2200 : 900); }
  },
  // running for one's life with the city behind: whoever turns to look back has to begin again (only a way to feel Gen. 19:17)
  async flee(b) {
    await verseReady; if (b.pre) { P.free = false; await ST.play(b.pre); await ST.release(); } const [sx, sz] = b.start, back = b.away, ang = Math.atan2(-(back[0] - sx), -(back[1] - sz)); P.free = true; GOAL = { x: b.x, z: b.z, r: b.r || 2.5 }; prompt(L(b.ask)); P.mode = 'fp'; hud(); let bad = 0, n = 0, nx = T + 5, i = 0; const near = () => Math.hypot(P.x - b.x, P.z - b.z) < (b.r || 2.5), salt = $('#salt');
    if (AUTO) { await walkTo(b.x, b.z, 1.4); } else await until(() => {
      const now = performance.now(), dt = Math.min(.1, (now - (n || now)) / 1000); n = now; if (!P.free) return AUTO; let d = P.yaw - ang; d = Math.abs(Math.atan2(Math.sin(d), Math.cos(d))); bad = Math.max(0, bad + (d < 1 ? dt * 1.5 : -dt * 1.2)); salt.style.opacity = Math.min(1, bad * 1.1); if (T > nx && b.calls) { const q = b.calls[i++ % b.calls.length]; nx = T + 7; toast(L(q)); ST.snd('rumble', .7); }
      if (bad > .9) { bad = 0; RUN.flags.looked = (RUN.flags.looked || 0) + 1; P.free = false; cap(L(b.fail), 2600); ST.snd('gust', .9); setTimeout(() => { P.x = sx; P.z = sz; P.yaw = ang + Math.PI; salt.style.opacity = 0; P.free = true; }, 2300 / SPD); } return near() || AUTO; }); if (!near()) await walkTo(b.x, b.z, 1.4);
    salt.style.opacity = 0; GOAL = null; prompt(''); if (!RUN.flags.looked) RUN.flags.ahead = 1; if (b.done) await cap(L(b.done), 2600);
  },
  // a question the passage itself answers; a wrong answer is shown as not what the Scripture records, then asked again
  async choose(b) {
    await verseReady; P.free = false; if (b.pre) await ST.play(b.pre);
    for (;;) {
      const a = AUTO ? b.opts.findIndex(o => o.ok || b.any) : +await card(`<h2>${esc(L(b.ask))}</h2><div class="tools col">${b.opts.map((o, i) => `<button data-a="${i}">${esc(L(o))}</button>`).join('')}</div>`), o = b.opts[a];
      const before = o.road && !o.undo && !b.undo ? ROADS.snap() : null; vpFold(true); road(`${SC.flow.indexOf(b)}.${a}`); if (o.flag) RUN.flags[o.flag] = 1; if (o.echo) RUN.went.push(L(o.echo)); if (o.play) await ST.play(o.play);
      if (o.ok || b.any) { if (o.item && !S.items[o.item.k]) { S.items[o.item.k] = 1; gain(10, UI.got(L(o.item)), [784, 988, 1319]); } break; }
      RUN.wrong++;
      if (o.road) await ROADS.lost(o, `${SC.flow.indexOf(b)}.${a}`, o.no || b.no ? L(o.no || b.no) : '', null, b); else if (o.warn) { if (!o.play) await fade(true); ding([220, 196, 165], .09); await card(`<span class="tag warn">${esc(UI.warning)}</span>${vBlock(o.warn)}<p>${esc(TX('fruitEnd'))}</p><div class="tools"><button class="go" data-a="back">${esc(UI.retry)}</button></div>`); if (!o.play) await fade(false); }
      else if (!o.road) await imagined(L(o.no || b.no), L(b.hint));
      if (before) ROADS.back(before); else if (o.undo || b.undo) await ST.play(o.undo || b.undo);
    }
    if (b.v) { await verses(b.v, 8000); await wait(AUTO ? 2400 : 1100); }
    if (b.post) await ST.play(b.post); if (!b.keep) { await ST.release(); pillar.visible = false; } P.free = true;
  },
  // something to do with a tap: call up a leap from the water, or see what a creature does
  async touch(b) {
    vpFold(true); if (b.pre) await ST.play(b.pre); let n = 0, busy = 0, done = false; const faced = new Set(), QN = zh ? ['北', '東', '南', '西'] : ['North', 'East', 'South', 'West']; if (b.what === 'look' || b.what === 'sky') { await ST.release(); if (b.what === 'sky') P.pitch = .62; } const show = () => { const q = prompt(b.what === 'sky' ? `${L(b.ask)}　${n}` : `${L(b.ask)}　${Math.min(n, b.n)}/${b.n}`, UI.next); if (q) q.onclick = () => { done = true; }; }; show(); const pf = P.free; P.free = !P.cine;
    TIME.stop(); const act = async (x, y) => {
      if (b.what === 'look') return; if (b.what === 'sky') { ray.setFromCamera(new THREE.Vector2(x / innerWidth * 2 - 1, -(y / innerHeight * 2 - 1)), camera); if (ray.ray.direction.y < .08) return; n++; show(); ding([660 + (n % 8) * 70], .035); for (let i = 0; i < 1 + n; i++) { const s = glow(i ? 3.4 + Math.random() * 3 : 9, i ? .8 : 1); s.position.copy(camera.position).addScaledVector(ray.ray.direction.clone().add(new THREE.Vector3((Math.random() - .5) * (i ? .8 : 0), Math.random() * (i ? .5 : 0), (Math.random() - .5) * (i ? .8 : 0))).normalize(), 260); scene.add(s); } return; }
      if (b.what === 'thing') { const q = hit(x, y, b.k.map(k => ACT[k]).filter(o => o.g.visible && !o.told)); if (!q || busy) return; busy = 1; n++; show(); if (b.told) q.told = 1; ding([784], .05); if (b.each) await ST.play(b.each[q.k] || b.each.any || []); busy = 0; } else if (b.what === 'board') { const q = hit(x, y, beasts.filter(q => q.g.visible && !q.inn)); if (!q) return; const pr = beasts.filter(o => o.a.f === q.a.f && !o.inn); n++; show(); ding([659, 784], .05); toast(L(q.a)); ST.board(pr.map(o => o.a.id), b); } else if (b.what === 'water') { ray.setFromCamera(new THREE.Vector2(x / innerWidth * 2 - 1, -(y / innerHeight * 2 - 1)), camera); const p = ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.05), new THREE.Vector3()); if (!p || p.distanceTo(camera.position) > 60) return; p.x = clamp(p.x, riverX(p.z) - 3.4, riverX(p.z) + 3.4); n++; show(); ST.leap(p, [.7, 1.1, 2.6][n % 3], Math.random() < .5 ? 1 : -1, [0x9fc4d6, 0xe0a060, 0x6f8894][n % 3]); }
      else { const q = hit(x, y, beasts.filter(q => q.g.visible)); if (!q || busy) return; busy = 1; n++; show(); toast(L(q.a)); await ST.answer(q); busy = 0; }
    };
    tapHandler = act; let nx = 0; await until(() => { if (b.what === 'look') { if (AUTO) P.yaw -= .012 * SPD; const q = Math.round(((-P.yaw / (Math.PI / 2)) % 4 + 4) % 4) % 4; if (!faced.has(q)) { faced.add(q); n++; show(); toast(QN[q]); ding([523 + q * 90], .05); } } else if (AUTO && T > nx && n < b.n) { nx = T + 1.4; if (b.what === 'water') act(innerWidth * (.35 + n * .15), innerHeight * .55); else if (b.what === 'sky') act(innerWidth * (.2 + (n * .37) % .6), innerHeight * (.2 + (n * .23) % .3)); else if (b.what === 'thing' && b.each) { if (!busy) { const k = b.k.find(k => !ACT[k].told) || b.k[0]; busy = 1; n++; if (b.told) ACT[k].told = 1; ST.play(b.each[k] || b.each.any || []).then(() => { busy = 0; }); } } else if (b.what === 'board') { const q = beasts.find(o => !o.inn); n++; if (q) ST.board(beasts.filter(o => o.a.f === q.a.f).map(o => o.a.id), b); } else n++; } return (done || n >= b.n) && !(b.what === 'thing' && busy); });
    tapHandler = null; prompt(''); await wait(b.what === 'water' ? 2200 : 900); if (b.post) await ST.play(b.post); if (!b.keep) await ST.release(); P.free = pf; P.free = true;
  },
  // a thing to be done under strain (press the button hard, or hold still); how it goes is remembered, and the passage goes on either way
  async press(b) { vpFold(true); P.free = false; if (b.pre) await ST.play(b.pre); const n = AUTO ? 1 : await ROADS.crisis(b.q); RUN.acted++; road(`${SC.flow.indexOf(b)}.${n}`); const r = n ? b.win : b.lose; if (r.flag) RUN.flags[r.flag] = 1; if (r.echo) RUN.went.push(L(r.echo)); await ST.play(r.play); if (n) gain(8, UI.well, [659, 880]); if (b.v) { await verses(b.v, 7000); await wait(AUTO ? 2200 : 1000); } if (b.post) await ST.play(b.post); if (!b.keep) await ST.release(); P.free = true; },
  // put things in the order the passage gives
  async order(b) {
    await verseReady; P.free = false; vpFold(true); if (b.pre) await ST.play(b.pre); TIME.stop(); const n = b.items.length; let got = 0, bad = 0; const mix = b.items.map((q, i) => [Math.sin((i + 1) * 12.9898 + (b.seed || 3)) * 43758 % 1, i]).sort((p, q) => p[0] - q[0]).map(q => q[1]); if (mix.every((v, i) => v === i)) mix.reverse();
    if (AUTO) { for (const q of b.items) if (q.play) await ST.play(q.play); } else await new Promise(res => {
      const c = $('#card'), draw = no => { c.innerHTML = `<div class="c ord"><h2>${esc(L(b.ask))}</h2><ol>${b.items.slice(0, got).map(q => `<li>${esc(L(q))}</li>`).join('')}</ol>${no ? `<p class="no">${esc(no)}</p>` : ''}<div class="tools col">${mix.filter(i => i >= got).map(i => `<button data-o="${i}">${esc(L(b.items[i]))}</button>`).join('')}</div></div>`; };
      draw(''); c.hidden = false; cardOpen++; const t0 = performance.now(); c.onclick = async e => { const q = e.target.closest('[data-o]'); if (!q || performance.now() - t0 < 380) return; const i = +q.dataset.o; if (i === got) { got++; ding([523 + got * 60, 659 + got * 60], .05); if (b.items[i].play) { c.hidden = true; await ST.play(b.items[i].play); c.hidden = false; } if (got >= n) { c.hidden = true; cardOpen--; res(); } else draw(''); } else { bad++; RUN.wrong++; got = 0; ding([220, 196], .07); if (navigator.vibrate) navigator.vibrate(60); draw(bad > 1 ? L(b.hint) : L(b.no)); } };
    });
    if (!bad) { gain(12, UI.well, [659, 784, 988]); if (b.flag) RUN.flags[b.flag] = 1; } if (b.v) { await verses(b.v, 8000); await wait(AUTO ? 2200 : 1100); } if (b.post) await ST.play(b.post); if (!b.keep) await ST.release(); P.free = true;
  },
  // pour, weigh or pull by holding the button down, and let go at the mark
  async gauge(b) {
    await verseReady; P.free = false; vpFold(true); if (b.pre) await ST.play(b.pre); TIME.stop(); let bad = 0;
    for (;;) {
      let v = 0; if (AUTO) v = b.at; else { const el = $('#moment'), tol = b.tol || 6; el.classList.add('cr', 'gau'); el.innerHTML = `<small>${esc(UI.hold)}</small><p>${esc(L(b.ask))}</p><b class="gg"><u></u><s style="left:${b.at - tol}%;width:${tol * 2}%"></s></b><div><button class="mash">${esc(L(b.btn))}</button></div>`; el.hidden = false; const m = el.querySelector('.mash'), g = el.querySelector('.gg u'); let on = 0, done = 0, t = performance.now(), k = 0; m.addEventListener('pointerdown', e => { e.preventDefault(); on = 1; try { m.setPointerCapture(e.pointerId); } catch (x) {} }); const off = () => { if (on) done = 1; }; m.addEventListener('pointerup', off); m.addEventListener('pointercancel', off); await until(() => { const d = (performance.now() - t) / 1000; t = performance.now(); if (on && !done) { v = Math.min(100, v + d * (b.rate || 26)); g.style.width = v + '%'; if (T > k) { k = T + .22; ST.snd('crunch', .22); } if (v >= 100) done = 1; } return done; }); el.hidden = true; el.classList.remove('cr', 'gau'); if (Math.abs(v - b.at) <= tol) v = b.at; }
      if (v === b.at) break; bad++; RUN.wrong++; ding([220, 196], .07); await ST.play(v < b.at ? b.under : b.over);
    }
    if (b.good) await ST.play(b.good); if (!bad) gain(12, UI.well, [659, 784, 988]); if (b.v) { await verses(b.v, 8000); await wait(AUTO ? 2200 : 1100); } if (b.post) await ST.play(b.post); if (!b.keep) await ST.release(); P.free = true;
  },
  async play(b) { P.free = false; await ST.play(b.do); if (!b.keep) await ST.release(); P.free = true; },
  // carry things from where they lie to where the work goes on; the work grows with every load
  async work(b) {
    vpFold(true); if (b.pre) await ST.play(b.pre).then(() => ST.release()); let n = 0;
    for (const [x, z] of b.at) {
      prompt(`${L(b.ask)}　${n}/${b.at.length}`); GOAL = { x, z, r: 1.8 }; const near = () => Math.hypot(P.x - x, P.z - z) < 1.8; await until(() => AUTO || near()); if (!near()) { P.free = false; await walkTo(x, z, 1.3); } P.free = false; GOAL = null; prompt('');
      const a = Math.atan2(x - P.x, z - P.z), [dx, dz] = b.drop, e = Math.atan2(dx - x, dz - z), sx = Math.cos(e), sz = -Math.sin(e); P.yaw = a + Math.PI;
      await ST.play([{ cam: { to: [x + sx * 4 + Math.sin(e) * 1.5, 1.8, z + sz * 4 + Math.cos(e) * 1.5], at: 'adam', s: 1.2 } }, { do: 'adam', a: 'PickUp_Table', s: 1.1 }, { hold: 'adam', it: b.it }, { snd: b.snd || 'rustle' }, { par: [[{ go: 'adam', to: b.drop, sp: 3 }], [{ w: 500 }, { cam: { to: b.eye || [dx + sx * 5, 2.4, dz + sz * 5], at: b.see || b.drop, s: 3 } }]] }, { do: 'adam', a: 'Interact', s: 1 }, { hold: 'adam', it: null }, { snd: 'thud', v: .5 }, ...(b.each[n] || [])]);
      n++; ding([659, 784], .05); await ST.release(); P.free = true;
    }
    prompt(''); if (b.xp) gain(b.xp, L(b.done), [659, 880, 1047]); if (b.v) { await verses(b.v, 6000); await wait(AUTO ? 2000 : 900); } await wait(700);
  },
  // work to do with the hands: go to each marked place in turn
  async tend(b) {
    if (b.v) { await verses(b.v, 6000); await wait(1200); }
    let tn = 0; const todo = b.at.map(([x, z]) => { const g = new THREE.Group(), m = new THREE.Group(); m.add(ART.tree('olive', .42, 40 + Math.round(x * 3 + z))); { const q = glow(1.4, .5, .3); q.position.y = .3; g.add(m, q); } g.position.set(x, ground(x, z), z); scene.add(g); return { x, z, g, m, done: false, i: tn++ }; });
    const left = () => todo.filter(o => !o.done), show = () => prompt(`${L(b.ask)}　${todo.length - left().length}/${todo.length}`);
    show();
    while (left().length) {
      const o = left().sort((p, q) => Math.hypot(p.x - P.x, p.z - P.z) - Math.hypot(q.x - P.x, q.z - P.z))[0]; GOAL = { x: o.x, z: o.z, r: 1.7 };
      const near = () => Math.hypot(P.x - o.x, P.z - o.z) < 1.7;
      await until(() => AUTO || near()); if (!near()) { P.free = false; await walkTo(o.x, o.z, 1.2); P.free = true; }
      P.free = false; GOAL = null; prompt(''); if (o.i === b.guard) await guard(o, b); else { const a = Math.atan2(o.x - P.x, o.z - P.z), dx = Math.sin(a), dz = Math.cos(a); P.x = o.x - dx * .75; P.z = o.z - dz * .75; P.yaw = a + Math.PI; await ST.play([{ cam: { to: [o.x + dz * 2.6 - dx * .4, 1.15, o.z - dx * 2.6 - dz * .4], at: [o.x - dx * .3, .55, o.z - dz * .3], s: 1.4 } }, { snd: 'rustle' }, { par: [[{ do: 'adam', a: 'Fixing_Kneeling', s: 4.2 }], [{ w: 700 }, { fx: 'dust', at: [o.x, .05, o.z], n: 12, r: .25, rep: 4, ev: 750 }]] }]); }
      o.done = true; o.g.children[1].visible = false; ding([659, 784], .05); ST.FX.petals(new THREE.Vector3(o.x, ground(o.x, o.z) + .5, o.z), 24, .4); if (o.i !== b.guard) { const fl = new THREE.Group(), pm = new THREE.MeshStandardMaterial({ color: [0xf3ead8, 0xf0b040, 0xb07ad0][o.i % 3], roughness: .7, side: THREE.DoubleSide }); for (let q = 0; q < 7; q++) { const h = new THREE.Group(); for (let e = 0; e < 5; e++) { const m = new THREE.Mesh(new THREE.CircleGeometry(.045, 6), pm); m.position.set(Math.cos(e * 1.257) * .045, 0, Math.sin(e * 1.257) * .045); m.rotation.x = -Math.PI / 2 + .3; h.add(m); } h.position.set(Math.sin(q * 2.4) * .2, .45 + (q % 3) * .16, Math.cos(q * 2.4) * .2); fl.add(h); } o.g.add(fl); fl.scale.setScalar(.01); ST.over(2.2, k => fl.scale.setScalar(Math.max(.01, k))); }
      const t0 = T, grow = () => { const k = Math.min(1, (T - t0) / 1.2); o.m.scale.set(1 + k * 1.6, 1 + k * 2.2, 1 + k * 1.6); if (k >= 1) tick.splice(tick.indexOf(grow), 1); }; tick.push(grow);
      await wait(1500); await ST.release(); P.free = true; show();
    }
    GOAL = null; prompt(''); if (b.xp) gain(b.xp, L(b.done), [659, 880, 1047]); await wait(1400);
  },
  // the passage is read verse by verse while the scene is watched; with `light`, God speaks (the light stands before the man; God is given no form)
  async read(b) {
    await verseReady; P.free = false;
    if (b.pre) await ST.play(b.pre);
    if (b.look) await turnTo(b.look[0], b.look[1], 1300);
    if (b.light) { if (!b.pre) { pillar.position.set(P.x - Math.sin(P.yaw) * 7, 0, P.z - Math.cos(P.yaw) * 7); pillar.visible = true; } ding([392, 523, 659], .06); }
    for (const n of b.v) { await verses([n], 60000); await Promise.all([wait(readMs(n)), ST.play(b.acts && b.acts[n])]); if (b.moments && b.moments[n]) await moment(b.moments[n], n); }
    if (b.item && !S.items[b.item.k]) { S.items[b.item.k] = 1; gain(10, UI.got(L(b.item)), [784, 988, 1319]); }
    if (!b.keep) { await ST.release(); pillar.visible = false; pillar.position.set(HOME.x, 0, HOME.y); } P.free = true;
  },
  hear(b) { return FLOW.read({ ...b, light: 1 }); },
  async end(b) { exploring = false; GOAL = null; hint(''); await beatSay(b.v || []); },
};

// what a beat changes on the stage before it plays: who is seen, where they stand, the light of day
function stage(b) {
  for (const k of b.show || []) ACT[k].g.visible = true;
  for (const k of b.hide || []) ACT[k].g.visible = false;
  for (const k in b.move || {}) { const [x, z, ry] = b.move[k], g = ACT[k].g; g.position.set(x, ground(x, z), z); if (ry != null) g.rotation.y = ry; }
  if (b.dusk != null) dusk(!!b.dusk);
  if (b.stand) { P.x = b.stand[0]; P.z = b.stand[1]; if (b.stand[2] != null) P.yaw = b.stand[2]; P.pitch = b.stand[3] ?? -.03; }
  setWorld(b.world);
}

async function run(from = 0) {
  SCORE.set('calm', SC.piece.i + 1);
  hud(); P.free = true;
  if (SC.flow) { setWorld(SC.world, true); for (const b of SC.flow.slice(0, from)) stage(b); if (from > 0) Object.assign(W, W.to); if (SC.start) { P.x = SC.start[0]; P.z = SC.start[1]; } if (from <= 0) await intro(); for (let i = from; i < SC.flow.length; i++) { const b = SC.flow[i]; await trial(i); stage(b); await FLOW[b.t](b); } return; }
  if (from <= 0) await intro();
  if (from <= 1) await beatGo();
  if (from <= 2) await beatName(); else { pillar.visible = false; for (const b of beasts) { b.g.visible = true; b.g.position.set(b.home.x, 0, b.home.y); b.face = new THREE.Vector2(HOME.x, STAND); b.name = L(b.a); b.lab = label(b.g, b.g.userData.h + .35, esc(b.name)); } P.x = HOME.x; P.z = STAND; }
  if (from <= 3) await beatSeek();
  const g2 = await beatPick();
  await beatBuilt(g2); await beatSay();
}
ART.bakeSky();
renderer.setAnimationLoop(frame);
$('#load').remove(); if (BT) { BT.tick('w'); BT.say(T_('正在載入經文', 'Loading the verses')); await Promise.race([Promise.all([verseReady, cfgReady]), new Promise(f => setTimeout(f, 9000))]); BT.done(); }
window.SCENE = { ready: () => NEO && ROADS.ready(), lens: v => { WIDE = v; resize(); }, ROADS, SC, ST, ACT, P, beasts, items, tier, S, RUN, get acct() { return ACCT; }, get cfg() { return CFG; }, get goal() { return GOAL; }, guide, world: W, layers: LAYER, cam: camera, get step() { return step; }, get auto() { return AUTO; }, set auto(v) { AUTO = v; }, renderer };
if (SC.birds) ST.flock.set('circle', SC.birds); if (SC.moves) await ROADS.armAll();
run(+qs.get('b') || 0).catch(e => { console.error(e); });
if (window.SHOT) { const b = SHOT.button('fl'); document.body.append(b); SHOT.set({ title: () => `${zh ? '聖經之旅' : 'The Bible Journey'}　${zh ? SC.title?.zh || SC.zh || '' : SC.title?.en || SC.en || ''}`, before: () => TIME.hold(true), after: () => TIME.hold(false), bare: 'body>*:not(canvas):not(#dusk):not(#tint)' }); }
