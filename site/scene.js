/* 走進現場：3D 子關卡的共用引擎。劇本在 scenes/<id>.json；經文執行時取自原文聖經的資料（恢復本），不放在本站。
   原則見 docs/SCENES.md。網址：scene.html?s=gen2&l=zh|en&q=low|mid|high&auto=1 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const VERSION = '0.1.0 試作';
const qs = new URLSearchParams(location.search);
const lang = qs.get('l') === 'en' || (!qs.get('l') && !/^zh/i.test(navigator.language || 'zh')) ? 'en' : 'zh';
const zh = lang === 'zh';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const L = o => o ? o[lang] : '';
const wait = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const UI = zh ? { map: '‹ 地圖', fp: '第一人稱', top: '頭頂視角', story: '只看故事', start: '開始', back: '回到選擇', next: '繼續', notso: '聖經不是這樣記載', bible: '經文 · 恢復本', scene: '場景為想像還原', again: '再走一次', read: '讀這一章', tomap: '回地圖', suggest: '建議', loading: '載入中…', fail: '載入失敗，請檢查網路後重新整理。', notes: '說明', typ: '豫表', named: n => `已起名 ${n}`, nolink: '（經文暫時取不到，請點「讀這一章」）' }
  : { map: '‹ Map', fp: 'First person', top: 'From above', story: 'Story only', start: 'Begin', back: 'Back to the choice', next: 'Continue', notso: 'The Bible does not record this', bible: 'Scripture · Recovery Version', scene: 'The scenery is imagined', again: 'Walk it again', read: 'Read the chapter', tomap: 'Back to the map', suggest: 'Suggested', loading: 'Loading…', fail: 'Could not load. Check the connection and reload.', notes: 'Note', typ: 'Type', named: n => `${n} named`, nolink: '(The text could not be loaded; tap “Read the chapter”.)' };
const IL = 'https://isaiahovercomer.github.io/interlinear-bible/';
const RCV = 'https://cdn.jsdelivr.net/gh/isaiahovercomer/interlinear-bible@main/data/';
$('#load').textContent = UI.loading;
$('#ver').textContent = 'v' + VERSION;

// ---------- quality ----------
const mobile = matchMedia('(pointer:coarse)').matches;
let tier = qs.get('q') || ((navigator.deviceMemory || 4) <= 2 || (navigator.hardwareConcurrency || 4) <= 4 ? 'low' : mobile ? 'mid' : 'high');
const Q = { low: { pr: 1, grass: 2500, trees: 34, shadow: 0, aa: false }, mid: { pr: 1.5, grass: 7000, trees: 54, shadow: 1024, aa: false }, high: { pr: 2, grass: 16000, trees: 80, shadow: 2048, aa: true } }[tier] || {};

// ---------- script and scripture ----------
const SC = await fetch(`scenes/${(qs.get('s') || 'gen2').replace(/\W/g, '')}.json`).then(r => r.json());
const VERSES = {};
const verseReady = fetch(`${RCV}rcv-${lang}/${SC.book}/${SC.ch}.json`).then(r => r.json()).then(d => { for (const v of d.verses) VERSES[v.n] = v.text; }).catch(() => {});
const BOOKS = { Gen: ['創', 'Gen.'] };
const refOf = n => `${BOOKS[SC.book][zh ? 0 : 1]}${zh ? '' : ' '}${SC.ch}:${n}`;

// ---------- renderer and world ----------
const renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: Q.aa, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, Q.pr));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .95;
renderer.shadowMap.enabled = !!Q.shadow; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xd3e2e4, .0085);
const camera = new THREE.PerspectiveCamera(68, 1, .1, 900);
function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.fov = innerWidth < innerHeight ? 72 : 62; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 31), THREE.MathUtils.degToRad(148));
{ // sky: a soft gradient dome with the sun's glow
  const c = document.createElement('canvas'); c.width = 8; c.height = 256; const g = c.getContext('2d'), r = g.createLinearGradient(0, 0, 0, 256);
  r.addColorStop(0, '#3f78b8'); r.addColorStop(.38, '#7fb0d8'); r.addColorStop(.5, '#d6e6ea'); r.addColorStop(.52, '#cfdcc8'); r.addColorStop(1, '#8fa27a'); g.fillStyle = r; g.fillRect(0, 0, 8, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(700, 24, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false })));
}
scene.add(new THREE.HemisphereLight(0xdfeeff, 0x7f8f5f, 1.25));
const sun = new THREE.DirectionalLight(0xfff1d6, 2.6); scene.add(sun, sun.target);
if (Q.shadow) { sun.castShadow = true; sun.shadow.mapSize.setScalar(Q.shadow); const c = sun.shadow.camera; c.left = c.bottom = -34; c.right = c.top = 34; c.near = 1; c.far = 160; sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; }

// ground: gentle hills, a level clearing in the middle, a river to the east (Gen. 2:10)
const HOME = new THREE.Vector2(0, 6);
const riverX = z => 36 + 8 * Math.sin(z * .04);
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function ground(x, z) {
  let h = (1.3 * Math.sin(x * .05) * Math.cos(z * .045) + .6 * Math.sin(x * .11 + 1.3) * Math.sin(z * .09 + .7)) * sstep(13, 42, Math.hypot(x - HOME.x, z - HOME.y));
  const d = Math.abs(x - riverX(z)); if (d < 8) h -= (1 - d / 8) ** 2 * 2.4;
  return h;
}
{
  const g = new THREE.PlaneGeometry(320, 320, 150, 150); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), h = ground(x, z); p.setY(i, h);
    const n = .5 + .5 * Math.sin(x * .31 + Math.sin(z * .27) * 2) * Math.cos(z * .23);
    c.setHSL(.26 + .04 * n, .5, .2 + .07 * n); if (h < -1) c.lerp(new THREE.Color(0x8d7a55), clamp((-1 - h) * 1.2, 0, 1));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.receiveShadow = true; scene.add(m);
  // river
  const pts = [], idx = []; const N = 80;
  for (let i = 0; i <= N; i++) { const z = -160 + i * 4, x = riverX(z); pts.push(x - 6.4, -1.05, z, x + 6.4, -1.05, z); if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); rg.setIndex(idx); rg.computeVertexNormals();
  scene.add(new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ color: 0x3f8fa8, roughness: .12, metalness: .1, transparent: true, opacity: .86 })));
}
// grass blades that sway
const uTime = { value: 0 }; let grass = null;
if (Q.grass) {
  const g = new THREE.PlaneGeometry(.05, .3, 1, 3); g.translate(0, .15, 0);
  const mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, color: 0xffffff });
  mat.onBeforeCompile = s => { s.uniforms.uT = uTime; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.x += sin(uT*1.7 + instanceMatrix[3].x*.6 + instanceMatrix[3].z*.5) * .06 * uv.y * uv.y;'); };
  const im = new THREE.InstancedMesh(g, mat, Q.grass), o = new THREE.Object3D(), c = new THREE.Color();
  let n = 0, seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  while (n < Q.grass) {
    const r = 30 * rnd() ** .7, a = rnd() * 6.283, x = HOME.x + r * Math.cos(a), z = HOME.y + 8 + r * Math.sin(a), h = ground(x, z);
    if (h < -.5) continue;
    o.position.set(x, h, z); o.rotation.set(0, rnd() * 3.14, 0); o.scale.set(.6 + rnd() * .7, .5 + rnd() * .9, 1); o.updateMatrix(); im.setMatrixAt(n, o.matrix);
    im.setColorAt(n++, c.setHSL(.24 + rnd() * .07, .5, .3 + rnd() * .16));
  }
  im.frustumCulled = false; scene.add(im); grass = im;
}

// ---------- models ----------
const loader = new GLTFLoader();
const load = f => loader.loadAsync(`scenes/a/${f}.glb`).then(g => {
  const o = g.scene, b = new THREE.Box3().setFromObject(o);
  o.position.y -= b.min.y; o.traverse(m => { if (m.isMesh) { m.castShadow = true; for (const k of [].concat(m.material)) { k.metalness = 0; k.roughness = .88; } } });
  const w = new THREE.Group(); w.add(o); return w;
});
let TREES, ANIMALS;
try {
  TREES = await Promise.all(['game-oak-tree', 'savanna-acacia-tree', 'tall-palm-tree', 'autumn-forest-tree'].map(load));
  ANIMALS = await Promise.all(SC.animals.map(a => load(a.f)));
} catch (e) { $('#load').textContent = UI.fail; throw e; }
{
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let n = 0; n < Q.trees;) {
    const r = 16 + 95 * Math.sqrt(rnd()), a = rnd() * 6.283, x = HOME.x + r * Math.cos(a), z = HOME.y + r * Math.sin(a);
    if (Math.abs(x - riverX(z)) < 9 || (Math.abs(x) < 7 && z > 0 && z < 44)) continue;
    const t = TREES[rnd() < .5 ? 0 : rnd() < .5 ? 1 : rnd() < .6 ? 3 : 2].clone(); t.position.set(x, ground(x, z) - .1, z); t.scale.setScalar(4.5 + rnd() * 4); t.rotation.y = rnd() * 6.283; scene.add(t); n++;
  }
  // in the middle of the garden: the tree of life and the tree of the knowledge of good and evil (Gen. 2:9)
  const a = TREES[0].clone(); a.position.set(-9, 0, -22); a.scale.setScalar(11); scene.add(a);
  const b = TREES[3].clone(); b.position.set(9, 0, -24); b.scale.setScalar(9); scene.add(b);
}
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,250,225,1)'); r.addColorStop(.35, 'rgba(255,240,190,.55)'); r.addColorStop(1, 'rgba(255,235,170,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const glow = (s, op = 1) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op, fog: false })); sp.scale.setScalar(s); return sp; };
// the light that stands for God's speaking (God is given no form)
const pillar = new THREE.Group();
{
  const c = document.createElement('canvas'); c.width = 4; c.height = 128; const g = c.getContext('2d'), r = g.createLinearGradient(0, 0, 0, 128); r.addColorStop(0, 'rgba(255,246,214,0)'); r.addColorStop(.75, 'rgba(255,246,214,.32)'); r.addColorStop(1, 'rgba(255,246,214,.0)'); g.fillStyle = r; g.fillRect(0, 0, 4, 128);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.6, 60, 24, 1, true), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false }));
  m.position.y = 30; const s = glow(7, .45); s.position.y = 2.6; pillar.add(m, s);
}
pillar.position.set(HOME.x, 0, HOME.y); pillar.visible = false; scene.add(pillar);
// simple figures: seen only from above or far off in the light
function figure(mat) {
  const g = new THREE.Group(), cap = (r, l) => new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 12), mat);
  const body = cap(.19, .46); body.position.y = 1.12; const head = new THREE.Mesh(new THREE.SphereGeometry(.125, 16, 12), mat); head.position.y = 1.62;
  const part = (x, y, l, rz) => { const m = cap(.065, l); m.position.set(x, y, 0); m.rotation.z = rz; return m; };
  g.add(body, head, part(-.3, 1.08, .5, .12), part(.3, 1.08, .5, -.12), part(-.1, .42, .68, 0), part(.1, .42, .68, 0));
  g.traverse(m => { if (m.isMesh) m.castShadow = true; }); return g;
}
const adam = figure(new THREE.MeshStandardMaterial({ color: 0xc9a27e, roughness: .9 })); adam.visible = false; scene.add(adam);
const woman = figure(new THREE.MeshBasicMaterial({ color: 0xfff4d2, fog: false })); woman.scale.set(.93, .95, .93); { const s = glow(6.5, 1); s.position.y = 1.1; woman.add(s); const k = glow(3, 1); k.position.y = 1.2; woman.add(k); } woman.visible = false; scene.add(woman);

// ---------- player and camera ----------
const P = { x: 0, z: 36, yaw: 0, pitch: -.03, mode: 'fp', free: true, lock: null };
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
  cv.addEventListener('pointerdown', e => { d = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', e => { if (!d || e.pointerId !== d.id) return; if (P.free) { P.yaw -= (e.clientX - d.x) * .0046; if (P.mode === 'fp') P.pitch = clamp(P.pitch - (e.clientY - d.y) * .0036, -1.1, 1.0); } d.x = e.clientX; d.y = e.clientY; });
  const up = e => { if (!d || e.pointerId !== d.id) return; const moved = Math.hypot(e.clientX - d.sx, e.clientY - d.sy), dt = performance.now() - d.t; d = null; if (moved < 9 && dt < 600 && tapHandler) tapHandler(e.clientX, e.clientY); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', () => { d = null; });
}
const ray = new THREE.Raycaster();
function hit(cx, cy, list) {
  ray.setFromCamera(new THREE.Vector2(cx / innerWidth * 2 - 1, -(cy / innerHeight * 2 - 1)), camera);
  let best = null;
  for (const o of list) { const b = new THREE.Box3().setFromObject(o.g).expandByScalar(.35), p = ray.ray.intersectBox(b, new THREE.Vector3()); if (p) { const dd = p.distanceTo(camera.position); if (!best || dd < best.d) best = { o, d: dd }; } }
  return best && best.o;
}

// ---------- overlay UI ----------
const labels = [];
function label(obj, y, html, btn) { const el = document.createElement(btn ? 'button' : 'span'); el.innerHTML = html; $('#labels').append(el); const l = { obj, y, el }; labels.push(l); return l; }
function unlabel(l) { l.el.remove(); labels.splice(labels.indexOf(l), 1); }
const v3 = new THREE.Vector3();
function drawLabels() {
  for (const l of labels) {
    l.obj.getWorldPosition(v3); v3.y += l.y; const dist = v3.distanceTo(camera.position); v3.project(camera);
    const on = v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1 && dist < 60;
    l.el.style.display = on ? '' : 'none'; if (on) l.el.style.transform = `translate(-50%,-100%) translate(${((v3.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - v3.y) / 2 * innerHeight).toFixed(1)}px)`;
  }
}
const vp = $('#vp'); let shown = [];
async function verses(ns, replace) {
  await verseReady; if (replace) shown = [];
  const add = ns.filter(n => !shown.includes(n)); shown.push(...add);
  vp.innerHTML = `<span class="tag">${esc(UI.bible)}</span>` + shown.map(n => `<p class="${add.includes(n) ? 'new' : ''}"><sup>${esc(refOf(n))}</sup>${esc(VERSES[n] || UI.nolink)}</p>`).join('');
  vp.hidden = false; vp.scrollTop = vp.scrollHeight;
}
const prompt = (t, btn) => { $('#prompt').innerHTML = t ? esc(t) + (btn ? `<button>${esc(btn)}</button>` : '') : ''; return $('#prompt button'); };
// the tap that opened a card must not also press a button under the finger, so buttons wait a moment
function card(html) { const c = $('#card'); c.innerHTML = `<div class="c">${html}</div>`; c.hidden = false; const t0 = performance.now(); return new Promise(res => { c.onclick = e => { const b = e.target.closest('[data-a]'); if (b && performance.now() - t0 > 380) { c.hidden = true; res(b.dataset.a); } }; }); }
const srcLine = s => s ? `<small><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(L(s))}</a></small>` : '';
const fade = async on => { $('#fade').style.opacity = on ? 1 : 0; await wait(1450); };
let AUTO = qs.get('auto') === '1';
function hud() {
  $('#hud').innerHTML = `<a href="index.html?y=${SC.year}${zh ? '' : '&l=en'}">${esc(UI.map)}</a><button data-h="view">${esc(P.mode === 'fp' ? UI.top : UI.fp)}</button><button data-h="auto" aria-pressed="${AUTO}">${esc(UI.story)}</button>`;
}
$('#hud').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.h === 'view') { if (P.lock) return; P.mode = P.mode === 'fp' ? 'top' : 'fp'; } else AUTO = !AUTO; hud(); });

// ---------- creatures ----------
const beasts = SC.animals.map((a, i) => {
  const g = ANIMALS[i]; g.scale.setScalar(a.s * 1.05); scene.add(g);
  const ang = THREE.MathUtils.degToRad(-25 + i * 7.1), R = i % 2 ? 9.6 : 6.6;      // narrow enough to be seen at once on an upright phone
  const b = { a, g, i, name: null, home: new THREE.Vector2(HOME.x + R * Math.sin(ang), HOME.y - R * Math.cos(ang)), to: null, speed: 2.3 + (i % 3) * .5, lab: null, face: null, ph: i * 1.7 };
  g.position.set(HOME.x + 46 * Math.sin(ang * 1.25), 0, HOME.y - 46 * Math.cos(ang * 1.25)); g.visible = false; return b;
});
function stepBeasts(dt, t) {
  for (const b of beasts) {
    if (!b.g.visible) continue; const p = b.g.position; let moving = false;
    if (b.to) { const dx = b.to.x - p.x, dz = b.to.y - p.z, d = Math.hypot(dx, dz); if (d < .15) b.to = null; else { const s = Math.min(d, b.speed * dt); p.x += dx / d * s; p.z += dz / d * s; b.g.rotation.y = lerpAng(b.g.rotation.y, Math.atan2(dx, dz), 6 * dt); moving = true; } }
    else if (b.face) b.g.rotation.y = lerpAng(b.g.rotation.y, Math.atan2(b.face.x - p.x, b.face.y - p.z), 3 * dt);
    const fly = b.a.fly || 0;
    p.y = ground(p.x, p.z) + fly + (moving ? Math.abs(Math.sin(t * 9 + b.ph)) * .05 * b.a.s : 0) + (fly ? Math.sin(t * 2.2 + b.ph) * .16 : 0);
    b.g.children[0].rotation.x = moving ? Math.sin(t * 9 + b.ph) * .035 : Math.sin(t * 1.3 + b.ph) * .012;
  }
}
const lerpAng = (a, b, k) => { let d = (b - a + Math.PI) % (2 * Math.PI) - Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return a + d * Math.min(1, k); };
const allHome = () => beasts.every(b => !b.to);

// ---------- frame loop ----------
const clock = new THREE.Clock(); let T = 0, frames = 0, since = performance.now(), step = 0;
const tick = [];
function frame() {
  const dt = Math.min(clock.getDelta(), .05); T += dt; uTime.value = T;
  if (P.free && !P.lock) {
    let f = -joy[1], s = joy[0];
    if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1; if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1; if (keys.has('KeyD')) s += 1; if (keys.has('KeyA')) s -= 1;
    if (keys.has('ArrowLeft')) P.yaw += 1.8 * dt; if (keys.has('ArrowRight')) P.yaw -= 1.8 * dt;
    const m = Math.hypot(f, s); if (m > 1) { f /= m; s /= m; }
    const sp = 4.4, sin = Math.sin(P.yaw), cos = Math.cos(P.yaw);
    let nx = P.x + (-sin * f + cos * s) * sp * dt, nz = P.z + (-cos * f - sin * s) * sp * dt;
    if (Math.hypot(nx - HOME.x, nz - HOME.y) < 70 && Math.abs(nx - riverX(nz)) > 6.5) { P.x = nx; P.z = nz; }
  }
  for (const f of tick) f(dt, T);
  stepBeasts(dt, T);
  const gy = ground(P.x, P.z);
  if (P.lock) { camera.position.copy(P.lock.pos); camera.lookAt(P.lock.at); }
  else if (P.mode === 'fp') { camera.position.set(P.x, gy + 1.66 + Math.sin(T * 7) * (Math.hypot(...joy) > .1 ? .025 : 0), P.z); camera.rotation.set(P.pitch, P.yaw, 0, 'YXZ'); }
  else { camera.position.set(P.x + Math.sin(P.yaw) * 7.5, gy + 12.5, P.z + Math.cos(P.yaw) * 7.5); camera.lookAt(P.x, gy + 1, P.z); }
  adam.visible = !!P.lock || P.mode === 'top';
  if (!P.lock) { adam.position.set(P.x, gy, P.z); adam.rotation.set(0, P.yaw + Math.PI, 0); }
  sun.target.position.set(P.x, 0, P.z); sun.position.copy(sun.target.position).addScaledVector(sunDir, 80);
  renderer.render(scene, camera); drawLabels();
  // step the quality down when the phone cannot keep up: first sharpness and shadows, then the grass
  frames++; const now = performance.now();
  if (now - since > 3000) {
    const fps = frames * 1000 / (now - since); frames = 0; since = now;
    if (fps < 24 && T > 4 && step < 3 && document.visibilityState === 'visible') {
      step++;
      if (step === 1) { renderer.setPixelRatio(Math.min(renderer.getPixelRatio(), 1.25)); renderer.shadowMap.enabled = false; sun.castShadow = false; scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { m.needsUpdate = true; }); }); }
      else if (step === 2) { renderer.setPixelRatio(1); if (grass) grass.count = Math.floor(grass.count / 2); }
      else if (grass) grass.count = Math.floor(grass.count / 3);
    }
  }
}
const walkTo = (x, z, stop = 0) => new Promise(res => { const f = dt => { const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz); P.yaw = lerpAng(P.yaw, Math.atan2(-dx, -dz), 3 * dt); P.pitch += (-.03 - P.pitch) * 2 * dt; if (d <= stop + .1) { tick.splice(tick.indexOf(f), 1); res(); } else { const s = Math.min(d - stop, 4.2 * dt); P.x += dx / d * s; P.z += dz / d * s; } }; tick.push(f); });
const until = fn => new Promise(res => { const f = () => { if (fn()) { tick.splice(tick.indexOf(f), 1); res(); } }; tick.push(f); });

// ---------- the beats ----------
const B = SC.beats;
async function intro() {
  await verseReady;
  const a = await card(`<div class="meta">${esc(refOf(SC.from))}–${SC.to}　${esc(L(SC.place))}</div><h1>${esc(L(SC.title))}</h1><p>${esc(L(SC.intro))}</p><small>${esc(UI.scene)}。${esc(L(SC.credits))}</small><div class="tools"><button data-a="auto">${esc(UI.story)}</button><button class="go" data-a="go">${esc(UI.start)}</button></div>`);
  AUTO = AUTO || a === 'auto'; hud();
}
async function beatGo() {
  pillar.visible = true; await verses(B.go.v, true); prompt(L(B.go.ask));
  if (AUTO) await walkTo(HOME.x, HOME.y + 5.5); else await until(() => AUTO || Math.hypot(P.x - HOME.x, P.z - (HOME.y + 5.5)) < 3);
  if (AUTO) await walkTo(HOME.x, HOME.y + 5.5);
}
async function beatName() {
  prompt(''); await verses(B.name.v);
  for (const b of beasts) { b.g.visible = true; b.to = b.home.clone(); b.face = new THREE.Vector2(HOME.x, HOME.y + 5.5); await wait(350); }
  await until(allHome); pillar.visible = false;
  const count = () => beasts.filter(b => b.name).length;
  const give = (b, n) => { b.name = n; if (b.lab) unlabel(b.lab); b.lab = label(b.g, (b.a.fly ? .9 : 1.25 * b.a.s + .55) , esc(n)); prompt(count() < beasts.length ? `${L(B.name.ask)}　${UI.named(count() + '/' + beasts.length)}` : ''); };
  prompt(L(B.name.ask));
  let busy = false;
  tapHandler = async (x, y) => {
    if (busy) return; const b = hit(x, y, beasts.filter(q => !q.name)); if (!b) return; busy = true;
    const c = $('#card'); const p = card(`<h2>${esc(L(B.name.dlg))}</h2><input id="nm" maxlength="12" placeholder="${esc(L(b.a))}" enterkeyhint="done"><small>${esc(refOf(19))}</small><div class="tools"><button data-a="sug">${esc(UI.suggest)}：${esc(L(b.a))}</button><button class="go" data-a="ok">${esc(L(B.name.ok))}</button></div>`);
    c.querySelector('#nm').addEventListener('keydown', e => { if (e.key === 'Enter') c.querySelector('[data-a=ok]').click(); });
    const a = await p, v = c.querySelector('#nm').value.trim(); give(b, a === 'sug' || !v ? L(b.a) : v); busy = false;
  };
  if (AUTO) for (const b of beasts) { if (!b.name) { await wait(700); give(b, L(b.a)); } }
  await until(() => { if (AUTO && !busy) for (const b of beasts) if (!b.name) give(b, L(b.a)); return count() === beasts.length; });
  tapHandler = null; await wait(900);
}
async function beatSeek() {
  let tried = 0, done = false, busy = false; const ask = () => { const b = prompt(L(B.seek.ask), tried >= B.seek.need ? L(B.seek.none) : ''); if (b) b.onclick = () => { done = true; }; };
  ask();
  const tryOne = async b => {
    busy = true; b.face = new THREE.Vector2(P.x, P.z); await wait(900);
    const ang = Math.atan2(b.home.x - HOME.x, b.home.y - HOME.y); b.to = new THREE.Vector2(b.home.x + Math.sin(ang) * 7, b.home.y + Math.cos(ang) * 7); b.face = null; b.lab.el.classList.add('dim'); b.tried = true;
    if (!AUTO) await card(`<span class="tag">${esc(UI.notso)}</span><p>${esc(L(B.seek.no).replace('{n}', b.name))}</p>${srcLine(B.seek.src)}<div class="tools"><button class="go" data-a="back">${esc(UI.back)}</button></div>`); else await wait(1300);
    tried++; busy = false; ask();
  };
  tapHandler = (x, y) => { if (busy) return; const b = hit(x, y, beasts.filter(q => !q.tried)); if (b) tryOne(b); };
  if (AUTO) { await tryOne(beasts[1]); await tryOne(beasts[4]); done = true; }
  await until(() => (done || tried >= beasts.length || (AUTO && !busy && (done = true))) && !busy);
  tapHandler = null; prompt(''); await verses(B.seek.v); await wait(AUTO ? 3500 : 2600);
}
async function beatPick() {
  P.free = false; await fade(true);
  for (const b of beasts) { if (b.lab) b.lab.el.style.visibility = 'hidden'; const ang = Math.atan2(b.home.x - HOME.x, b.home.y - HOME.y); b.to = new THREE.Vector2(HOME.x + Math.sin(ang) * 20, HOME.y + Math.cos(ang) * 20); b.face = null; }
  const ax = HOME.x, az = HOME.y + 5.5, gy = ground(ax, az);
  adam.position.set(ax + .85, gy + .2, az); adam.rotation.set(-Math.PI / 2, 0, Math.PI / 2, 'YXZ');
  P.lock = { pos: new THREE.Vector3(ax, gy + 3.5, az + 1.5), at: new THREE.Vector3(ax, gy + .2, az - .1) }; P.x = ax; P.z = az + 2.6; P.yaw = 0; P.pitch = -.1; hud();
  const g2 = glow(6, .22); g2.position.set(ax, gy + .6, az - 1.2); scene.add(g2);
  await verses([], true); vp.hidden = true; await fade(false);
  // where the parts are on the sleeping figure (it lies along the x axis, head toward +x... measured from the figure itself)
  const mark = {}; const anchor = (k, lx, ly) => { const o = new THREE.Object3D(); o.position.set(lx, ly, 0); adam.add(o); mark[k] = o; };
  anchor('head', 0, 1.72); anchor('rib', .2, 1.16); anchor('hand', -.4, .78); anchor('foot', .1, .0);
  prompt(L(B.pick.ask));
  let ok = false, busy = false; const ls = [];
  for (const pt of B.pick.parts) {
    const l = label(mark[pt.k], 0, esc(L(pt)), true); ls.push(l);
    l.el.onclick = async () => {
      if (busy || ok) return; busy = true;
      if (pt.ok) ok = true;
      else { l.el.classList.add('dim'); await card(`<span class="tag">${esc(UI.notso)}</span><p>${esc(L(B.pick.no).replace('{n}', zh ? L(pt) : L(pt).toLowerCase()))}</p><div class="tools"><button class="go" data-a="back">${esc(UI.back)}</button></div>`); }
      busy = false;
    };
  }
  if (AUTO) { await wait(2600); ok = true; }
  await until(() => ok || (AUTO && (ok = true)));
  ls.forEach(unlabel); prompt('');
  const g3 = glow(2.2, 1); mark.rib.add(g3); await verses(B.pick.v, true);
  await wait(1200);
  if (!AUTO) await card(`<span class="tag ok">${esc(UI.typ)}</span><div class="v"><sup>${esc(refOf(21))}</sup>${esc(VERSES[21] || '')}</div><p>${esc(L(B.pick.yes))}</p>${srcLine(B.pick.src)}<div class="tools"><button class="go" data-a="next">${esc(UI.next)}</button></div>`); else await wait(4200);
  g3.removeFromParent(); return g2;
}
async function beatBuilt(g2) {
  // the light gathers beside the man and is built into a woman (Gen. 2:22)
  const ax = HOME.x, az = HOME.y + 5.5; const wz = az - 15;
  const rise = dt => { g2.position.x += (ax + 0 - g2.position.x) * dt; g2.position.z += (wz - g2.position.z) * .9 * dt; g2.scale.setScalar(Math.max(3, g2.scale.x - 1.2 * dt)); }; tick.push(rise);
  await verses(B.built.v); await wait(2600); tick.splice(tick.indexOf(rise), 1);
  await fade(true); g2.removeFromParent(); P.lock = null; P.mode = 'fp'; P.x = ax; P.z = az; P.yaw = 0; P.pitch = 0; hud();
  woman.position.set(ax, ground(ax, wz), wz); woman.rotation.y = 0; woman.visible = true;
  await fade(false); prompt(L(B.built.ask));
  await new Promise(res => { const f = dt => { woman.position.z += 1.15 * dt; woman.position.y = ground(woman.position.x, woman.position.z); woman.children[0].position.y = 1.12 + Math.sin(T * 5) * .012; if (woman.position.z >= az - 5.5) { tick.splice(tick.indexOf(f), 1); res(); } }; tick.push(f); });
  prompt('');
}
async function beatSay() {
  for (const n of B.say.v) { await verses([n]); await wait(n === 23 ? 6500 : 4200); }
  await wait(1200);
  const all = []; for (let n = SC.from; n <= SC.to; n++) all.push(`<div class="v"><sup>${esc(refOf(n))}</sup>${esc(VERSES[n] || '')}</div>`);
  const a = await card(`<div class="meta">${esc(L(SC.end))}</div><h1>${esc(refOf(SC.from))}–${SC.to}</h1>${all.join('')}<small>${SC.end.links.map(k => `<a href="${esc(k.u)}" target="_blank" rel="noopener">${esc(L(k))}</a>`).join('　')}</small><div class="tools"><a href="${IL}#${SC.book}.${SC.ch}" target="_blank" rel="noopener">${esc(UI.read)}</a><button data-a="again">${esc(UI.again)}</button><a class="go" href="index.html?y=${SC.year}${zh ? '' : '&l=en'}">${esc(UI.tomap)}</a></div>`);
  if (a === 'again') location.reload();
}
async function run(from = 0) {
  hud(); P.free = true;
  if (from <= 0) await intro();
  if (from <= 1) await beatGo();
  if (from <= 2) await beatName(); else { pillar.visible = false; for (const b of beasts) { b.g.visible = true; b.g.position.set(b.home.x, 0, b.home.y); b.face = new THREE.Vector2(HOME.x, HOME.y + 5.5); b.name = L(b.a); b.lab = label(b.g, b.a.fly ? .9 : 1.25 * b.a.s + .55, esc(b.name)); } P.x = HOME.x; P.z = HOME.y + 5.5; }
  if (from <= 3) await beatSeek();
  const g2 = await beatPick();
  await beatBuilt(g2); await beatSay();
}
renderer.setAnimationLoop(frame);
$('#load').remove();
window.SCENE = { P, beasts, tier, cam: camera, get step() { return step; }, get auto() { return AUTO; }, set auto(v) { AUTO = v; }, renderer };
run(+qs.get('b') || 0).catch(e => { console.error(e); });
