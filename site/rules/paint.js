/* 人物的樣子：身形共用（people/<身形>.glb），衣服、頭巾、頭髮、膚色在這裏換。這樣一百多位只要四十幾個模型。
   id 身形 袍 邊 腰帶 條紋 頭巾 髮鬚 膚色深淺（- 是不換；膚色 1 是原樣） */
const RAW = `enoch elder cfd6c4 6b7a52 6b7a52 - - 8a7f70 1
nimrod chedor 4a5a34 b98f3e 2a2016 38452a - - .94
abram abram - - - - - - 1
isaac elder 8fa07a e6dcc0 5c6b48 7c8d68 - 4a3829 1
rebekah maiden b8642e f0e0b8 7a3418 - f4e6cc - 1
jacob abram 7a6a8a d8c8a8 4c3e5c 685878 e2dac8 6b5b4b 1
jacobo abram 7a6a8a d8c8a8 4c3e5c 685878 e2dac8 d8d4cc 1
isaaco noah 8fa07a e6dcc0 5c6b48 7c8d68 - - 1
adamo noah 7c6a4c b8a888 4e3e2a 6a5a40 - - .96
rachel wifes c65a5a f2dcb0 7a2a30 - - 2a1810 1
leah maiden 6a7a5a dcd6b8 3f4c34 - d8d4bc 5a4030 .98
esau locks 9a3f1e 4a2412 33180c - - 8a3a18 .92
laban elder 7a5a34 d8b45a 4a321a 654824 - 3a2a1c .95
joseph king d8b060 3f6fa0 b03a3a a84a3a d9ae48 - 1
reuben shem 5a6a7a c8b890 38444e 4c5a68 - - 1
simeon cain 7a2e2a 2c1512 1f0f0c - - - 1
levi priest e8e0cc 7a8a9a 5a6a7a - ece6d6 5a4a3a 1
judah king 8a2a26 d9b24a d9b24a 6e1e1c - - 1
dan japheth 4a4a5e b0a27a 2c2c3c 3c3c4e - - .97
naphtali youth 8a9a4a e8dcb0 4c5a28 - - 4a2c18 1
gad ham 5a4a3a a8804a 2a1f16 - - - 1
asher lot 8a7a2e e8d480 5c4e18 746624 - - 1
issachar elder 6a5a4a d2c2a0 3f3428 584a3c - 40301f .96
zebulun fisher 3a6a7a e4dcc4 2a3f4a - - 2f2018 1
benjamin youth 5a6a8a d8cda8 2f3a50 - - 2a1a10 1
moses moses - - - - - - 1
aaron priest - - - - - - 1
miriam sarai 3f6a7a f0d890 b8862e - e8e0cc 8a8078 .97
hur noah 7a7a6a c8bfa0 4c4c40 686858 - - 1
bezalel elder 9a5a2a e8c878 3a2a5a - - 3a2818 .97
jethro abram 5a5a3a d8b86a 7a3a20 4a4a2e d8b98a d0c8b8 .9
taskmaster egypt - - - - - - .96
pharaoh2 pharaoh e8e0c8 c09028 7a1f22 - - - .95
amalek ham 3a2a20 8a3a20 1c130e - - - .86
balaam seer 5a2f5a c09a48 2f1830 462446 - 8a8276 .95
joshua mamre 7a3a26 d2b070 3a2016 - - - 1
caleb noah 6a7a3a d8c88a 3a441f - - b8b0a2 1
rahab queen 9a2a30 e8c890 5a141a - - 2a140c .97
ehud japheth 5a3a4a b89a6a 2f1c26 - - - 1
deborah sarai 5a6a3a e8d8a0 a87a2a - e8dcc0 5a4a3e .96
barak mamre 3f4f6a c0b084 232c3c - - 33241a 1
jael hagar a86a3a 4a2a1a 2f1a10 - d8b888 - .97
gideon abel 8a7a5a d8ceb0 4a3f2c - - 33241a 1
samson locks - - - - - - 1
sisera tyrant 4a2a2a b88a3a 1c1010 341c1c - - .93
midian chedor 5a2a6a d8b04a 2a1434 421e50 - - .88
ruth maiden 8a5a3a ead8b0 4c2e1c - e6d2ac 3a2418 .93
naomi crone - - - - - - 1
boaz elder 4a6a4a e4d49a 7a5a2a 3a563a - 4a3828 1
hannah maiden 7a6a9a ece2cc 4a3f66 - ece6da 40281a 1
samuel seer dcd2ba 6a5236 6a5236 - - c8c0b2 1
saul king 7a2222 caa04a 2a1414 5c1818 - 1c120c 1
jonathan youth 3f5f8a e0d2a0 7a5a2a - - 3a2414 1
david youth - - - - - - 1
abigail queen 4a6a8a ecd9a0 8a6a2e - - 3a2216 1
solomon king 3a2f7a e8c65a e8c65a 2c235e - 241710 1
goliath giant - - - - - - 1
philistine soldier 8a6a3a b84a2a 3a2414 - - - .93
elijah seer - - - - - - .97
elisha noah 7a6048 d8cba8 3f2f20 66503a - 6a5c4c 1
naaman tyrant 3a5a5a d0a84c 5a2a20 2c4646 - 2a1c12 1
jonah fisher 6a7a5a d4caa8 3c4630 - - 6b5a48 1
isaiah abram d8d0c0 7a2f2a 7a2f2a b8aa94 ece4d2 9a9084 1
jeremiah seer 5a5a5a a89c86 2c2c2c 4a4a4a - 9a9288 1
hezekiah king 2f5a5a dcb450 dcb450 244646 - 4a3424 1
ahab king 5a3a1a c89a38 7a1f1f 462c12 - 0f0a08 .95
sennacherib tyrant - - - - - - 1
daniel elder 4f6f9a e8dcb4 2c3f5c 3f5a80 - 4a3a2a 1
shadrach youth a83a2a e8cf8a 3a2a5a - - 1f130c 1
meshach shem 2f6a5a e8cf8a 5a2a20 26574a - 1f130c .97
abednego japheth 4a3f8a e8cf8a 7a4a1a 3b326e - 1f130c .98
esther queen 5a3a9a f0cf6a f0cf6a - - - 1
mordecai priest 3a4a7a e8d8a8 7a2f5a - d8dcea 7a7064 1
ezra abram e4dcc8 3a4a6a 3a4a6a c0b8a4 f2ecdc 6a6054 1
nehemiah mamre 6a5a3a d8c488 3a6a7a - - 4a3626 1
nebuchad tyrant 7a5a1a f0ce6a 5a1a1a 5e4412 - 1a100a .97
belshazzar chedor 7a3a6a e8c05a 3a1a34 5c2a50 - - 1
haman tyrant 2a2a2a c89a40 7a1a1a 1a1a1a - 1a100a 1
john_b seer 8a6a44 5a3c20 3a2412 74562f - 3a2416 .93
mary maiden 5f86b4 f4efe2 e4dcc8 - f6f2ea - 1
joseph_n elder 8a5a34 dccba4 4a2e18 704626 - 3a2a1c 1
peter fisher 3a5a7a e4dabc 5a3a20 - - 6a5a48 1
andrew fisher 7a4a2a dccba0 3a2414 - - 3a2618 1
james shem 6a2a2a d8c088 2f1412 541f1f - 2a1a10 1
john abel 5a7a4a ece2c2 34482a - - 4a2f1c 1
philip lot 4a5a7a dcd2ac 2a3446 3a4862 - - 1
bartholomew elder 9a8a6a 5a4a30 5a4a30 84745a - 2f2116 1
matthew eliezer 6a3a5a e0c070 3a1e32 - - - 1
thomas japheth 7a7a4a d8cfa4 42422a 66663c - 3a281a 1
james_a servant 7a8a8a dcd6c4 465050 - - - 1
thaddaeus elder a86a4a ecd8b0 5a3422 8e563a - 5a4030 1
simon_z ham a03a1a e0b860 3a140a - - - 1
mary_m wifes 7a2a5a ecd2b8 4a1636 - - 5a2414 1
martha wifes 9a7a3a ece0ba 5a441c - - 3a2618 1
lazarus abel e6e0d0 b0a890 a09880 - - 2f2116 1
zacchaeus lot 8a6a1a f0d070 7a2a2a 6f5414 - 2a1c12 1
herod tyrant 6a1a4a e8bf50 e8bf50 501238 - 3a2a20 1
matthias shem 5a6a4a d8cfaa 343f2a 4a583c - 5a4632 1
stephen youth e8e2d2 5a7a9a 5a7a9a - - 3a2818 1
philip_e japheth b07a3a ecdcb0 5a3c1c 966630 - 2f2014 1
dorcas crone 7a5a6a ece0cc 4a3440 - ece2d4 7a6a5c 1
barnabas noah 4a6a7a e4d8b4 2c3f4a 3c5866 - 7a6a58 1
paul elder 6a4a6a d8ccae 3a2a3a 583c58 - 6a6058 1
silas mamre 5a4a6a d0c4a0 30283c - - 2f2116 1
timothy youth 5a7a6a ece2c4 30463c - - 5a3a22 1
luke lot e0d8c4 3a6a6a 3a6a6a b8b09c - 4a3626 1
lydia queen 6a2a8a f0d8b0 d8a8d8 - d8b8e0 4a2a1c 1
aquila mamre 8a5a3a d8c698 4a2e1c - - 5a4030 1
priscilla wifes 5a8a7a ece4c8 30504a - - 4a2e1e 1
apollos egypt 4a6a9a f0e0a8 2a3c5a - - - 1
titus soldier 6a7a8a d8d0b4 3a444e - - 4a3220 1
joseph17 youth c8584a e8c860 3a5a8a e0a848 - 2a1a10 1
josephg shem d8b060 3f6fa0 b03a3a a84a3a - 2a1a10 1
josephs shem 9a8a70 c8bca0 5a4a38 - - 2a1a10 1
potiphar egypt e6dcc0 a03a2a 3a2a5a - - - .97
baker egypt efe6d0 b0a080 8a7a5a - - - 1
butler egypt d8cce0 7a3a6a 7a3a6a - - - .96
ephron eliezer 8a5a34 dcc088 4a2a1a 74481f - 5a4a38 .97
heth herder 6a5a48 b8a27a 3a2f24 - - 4a3a2a .95
abimelech chedor 3f5a6a d0b060 7a2f22 34495a - 2a1c12 .97
shiphrah wifen 8a5a4a e0c89a 4a3a2a - e6dcc4 3a2416 .97
puah wifes 5a7a6a dcd2ac 3a4a3a - d8d0b4 2a1a10 .96
jochebed wifen 6a5a7a d8c4a0 3a2e4a - dccfb4 2a1a10 .97
princess queen f0e8d4 3f7480 c09028 - - 1a120c 1
maid maiden ece0c4 9c4a34 c09028 - - 1a120c .97
moses40 shem e8e0c8 3f7480 c09028 - - 1a120c 1
zipporah maiden 9a4a34 e8c890 4a2a3a - ecd8b0 2a1810 .95
bilhah wifen 7a8a6a dcd2ac 4a5a3a - d8d0b4 3a2416 .97
zilpah daughter 8a6a7a dcccc0 5a3a4a - e0d4cc 3a2416 .97`;
const BARE = 'rahab abigail lydia judah naaman joseph'.split(' ');                     // 身形有冠，這幾位不戴
const soft = c => { const n = parseInt(c.slice(1), 16), q = [n >> 16, n >> 8 & 255, n & 255], g = q[0] * .3 + q[1] * .59 + q[2] * .11; return '#' + q.map((v, i) => Math.round(v * .76 + (g * .8 + [150, 132, 104][i] * .2) * .24).toString(16).padStart(2, '0')).join(''); };        // 古時的染料沒有那麼鮮
export const LOOK = Object.fromEntries(RAW.split('\n').map(l => { const [id, body, robe, trim, sash, stripe, head, hair, tone] = l.split(' '), h = v => v === '-' ? null : soft('#' + v); return [id, { body, robe: h(robe), trim: h(trim), sash: h(sash), stripe: h(stripe), head: h(head), hair: h(hair), tone: +tone }]; }));
export const bodyOf = id => (LOOK[id] || { body: id }).body;
// 布：明暗和布紋大家共用（cloth.webp、cloth_n.webp），顏色、條紋、鑲邊各人不同，在這裏畫。貼圖的分區見 docs/PEOPLE.md
const K = .68; let shade = null, shadeN = null; const redo = [];
function shared(THREE) {
  if (shade) return; shade = new Image(); shade.src = 'people/cloth.webp'; shade.onload = () => { shade.ok = 1; redo.splice(0).forEach(f => f()); };
  shadeN = new THREE.TextureLoader().load('people/cloth_n.webp'); shadeN.wrapS = shadeN.wrapT = THREE.RepeatWrapping; shadeN.flipY = false; shadeN.anisotropy = 4;
}
export function robeCanvas(l, N = 1024) {
  const k = document.createElement('canvas'); k.width = k.height = N; const g = k.getContext('2d'), R = (col, x, y, w, h, a = 1) => { if (!col) return; g.globalAlpha = a; g.fillStyle = col; g.fillRect(x * N, y * N, w * N, h * N); g.globalAlpha = 1; };
  const { robe, sash, trim } = l, cape = l.cape || robe, hood = l.hood || cape, own = !!l.cape;
  const draw = () => {
    g.globalCompositeOperation = 'source-over'; R(robe, 0, 0, 1, 1);
    if (l.stripe) { for (let x = 0; x < .53; x += .0405) { R(l.stripe, x, .2, .012, .8, .85); R(l.stripe, x + .017, .2, .003, .8, .6); } for (let y = .39; y < .64; y += .036) { R(l.stripe, .51, y, .49, .0105, .85); R(l.stripe, .51, y + .015, .49, .003, .6); } }
    if (l.panels) { const P = l.panels; for (let y = .24, i = 0; y < .87; y += .05, i++) for (let x = 0, j = 0; x < .53; x += .05, j++) R(P[(i * 3 + j * 2) % P.length], x, y, .051, .051, .94); for (let x = .51, j = 0; x < .8; x += .04, j++) for (let y = .39, i = 0; y < .64; y += .05, i++) R(P[(i * 2 + j) % P.length], x, y, .041, .051, .94); }
    R(trim, 0, .812, .53, .034); R(robe, 0, .826, .53, .003, .8); R(trim, 0, .797, .53, .005); if (l.rich) for (let x = 0; x < .53; x += .018) R(l.rich, x, .819, .008, .016); R(trim, .712, .385, .045, .255); R(trim, .695, .385, .006, .255);      // 下襬、袖口
    R(cape, .505, .64, .495, .36); R(hood, .475, 0, .525, .385); if (!own && l.stripe) for (let x = .51; x < 1; x += .034) R(l.stripe, x, .64, .01, .36, .8); if (own) { R(trim, .505, .645, .495, .02); R(trim, .505, .672, .495, .004); } R(trim, .505, .806, .495, .014);
    if (l.belt !== 'rope') { R(sash, 0, .425, .53, .05); for (let i = 0; i < 6; i++) R(i % 2 ? '#fff' : '#000', 0, .428 + i * .008, .53, .002, .28); } R(sash, 0, 0, .475, .066); R(sash, 0, .1, .2, .1);
    if (shade.ok) { g.globalCompositeOperation = 'multiply'; g.drawImage(shade, 0, 0, N, N); g.globalCompositeOperation = 'source-over'; } else R('#000', 0, 0, 1, 1, 1 - K);
  }; draw(); return { k, draw };
}
function headCanvas(l, N = 256) {
  const k = document.createElement('canvas'); k.width = k.height = N; const g = k.getContext('2d'), R = (c, x, y, w, h, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fillRect(x * N, y * N, w * N, h * N); g.globalAlpha = 1; };
  R(l.hc, 0, 0, 1, 1); if (l.hs) for (let i = 0; i < 12; i++) R(l.hs, i / 12, 0, .028, 1, .8); const t = l.ht || l.trim; R(t, 0, 0, .03, 1); R(t, .97, 0, .03, 1); R(t, 0, .96, 1, .04); R(t, 0, 0, 1, .014); R(t, .045, 0, .006, 1); R(t, .949, 0, .006, 1); R(t, 0, .945, 1, .006);
  const d = g.getImageData(0, 0, N, N), q = d.data; for (let i = 0; i < q.length; i += 4) { const x = i / 4 % N, y = i / 4 / N | 0, n = ((x + y) % 2 ? 5 : -5) + (Math.random() - .5) * 12; q[i] += n; q[i + 1] += n; q[i + 2] += n; } g.putImageData(d, 0, 0); return k;
}
const texOf = new Map();
function tex(THREE, key, make) { if (texOf.has(key)) return texOf.get(key); const r = make(), k = r.k || r, t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; t.anisotropy = 4; if (r.draw && !shade.ok) redo.push(() => { r.draw(); t.needsUpdate = true; }); texOf.set(key, t); return t; }
// 人身上共用的光和風：補光、輪廓光（跟着場景的天色），衣襬和頭巾隨風輕輕動
export const AIR = { uT: { value: 0 }, uWind: { value: 1 }, uFill: { value: [.1, .11, .13] }, uRim: { value: [.5, .42, .3] } };
const KIND = { Skin: 1, 'Skin details': 1, Cloth: 2, Headcloth: 3, Hair: 4, Beard: 4 };
function alive(m) {
  const k = KIND[m.name]; if (!k) return; if (k === 1) { m.bumpMap = m.map; m.bumpScale = 1.1; m.roughness = .52; }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, AIR); if (k === 2 || k === 3) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT, uWind;').replace('#include <skinning_vertex>', `#include <skinning_vertex>
{ float w = ${k === 3 ? 'uv.y*uv.y*1.7' : 'step(uv.x,.53)*smoothstep(.55,.86,uv.y)+step(.51,uv.x)*step(.385,uv.y)*step(uv.y,.64)*smoothstep(.6,.76,uv.x)*.6'}; vec3 q = transformed; float a = uT*1.9 + q.y*6. + q.x*4., b = uT*1.3 - q.y*3. + q.z*5.; transformed += vec3(sin(a)+.6*sin(b*1.7), .25*sin(b), cos(b)+.5*sin(a*1.6)) * .0085 * w * uWind; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uFill, uRim;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{ float nv = clamp(dot(normal, geometryViewDir), 0., 1.); vec3 upV = normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); reflectedLight.indirectDiffuse += diffuseColor.rgb * uFill * (.35 + .65*nv); float rim = pow(1.-nv, ${k === 1 ? '3.' : '2.6'}); reflectedLight.directSpecular += uRim * rim * (.35 + .65*clamp(dot(normal, upV)*.5+.5, 0., 1.)) * ${k === 1 ? 'vec3(.42,.32,.26)' : k === 4 ? '.32' : '(.06 + .4*diffuseColor.rgb)'};
${k === 1 ? `#if NUM_DIR_LIGHTS > 0
float w = dot(normal, directionalLights[0].direction); vec3 wrap = pow(clamp((w + vec3(.42,.20,.12)) / (1. + vec3(.42,.20,.12)), 0., 1.), vec3(1.5)) - clamp(w, 0., 1.); reflectedLight.directDiffuse += max(wrap, 0.) * directionalLights[0].color * diffuseColor.rgb * vec3(.34,.20,.16);
#endif` : k === 2 || k === 3 ? `#if NUM_DIR_LIGHTS > 0
{ vec3 L = directionalLights[0].direction; float th = pow(clamp(dot(-geometryViewDir, L)*.5+.5, 0., 1.), 3.) * clamp(.35 - dot(normal, L), 0., 1.); reflectedLight.directDiffuse += th * directionalLights[0].color * diffuseColor.rgb * vec3(.40,.31,.22); }
#endif` : ''}
}`);
  }; m.customProgramCacheKey = () => 'alive' + k;
}
// 換上這個人的衣服；沒有列在上面的，照模型自己帶的樣子
// 創世記二、三章：先是一層光（只為了畫得端莊），再是無花果樹葉，再是神作的皮衣
const WEAR = { veil: { robe: '#e6dcc6', trim: '#efe2c0', sash: '#e8d8b0', cape: null, belt: 'none', light: 1 }, apron: { robe: '#4f6a30', trim: '#3d5526', sash: '#5a4426', cape: null, panels: ['#4d6b2a', '#5f7a30', '#6d8238', '#46602a', '#58702c'] } };
export function dressUp(THREE, id, root, opt = {}) {
  shared(THREE); const l = LOOK[id] || {}, own = new Map(), N = opt.size || (typeof innerWidth !== 'undefined' && (opt.low || new URLSearchParams(location.search).get('q') === 'low') ? 512 : 1024); let base = null; root.traverse(o => { if (o.isMesh && o.material.name === 'Cloth' && o.material.userData.look) base = o.material.userData.look; }); if (!base) return;
  const w = { ...base, ...(WEAR[opt.wear] || {}) }; for (const k of ['robe', 'trim', 'sash', 'stripe', 'cape', 'rich', 'hc', 'hs', 'ht', 'hood']) if (/^#/.test(w[k])) w[k] = dye(w[k]); for (const k of ['robe', 'trim', 'sash', 'stripe']) if (l[k]) w[k] = l[k]; if (l.robe) { if (!l.stripe) w.stripe = null; w.rich = l.trim && base.rich ? l.sash : null; w.cape = base.cape ? l.stripe || mix(l.robe, '#241a12', .3) : null; w.hood = l.head || w.cape; } if (l.head) { w.hc = l.head; w.hs = base.hs ? mix(l.head, l.robe || '#806040', .45) : null; w.ht = l.trim; } if (id === 'joseph17') w.stripe = '#c9a24c', w.panels = ['#a8473c', '#c9a24c', '#3f6284', '#7d8a4c', '#d9cba6', '#6f4668', '#b5713a'];
  root.traverse(o => {
    if (!o.isMesh) return; const m = o.material, n = m.name; if (n === 'Crown' && BARE.includes(id)) { o.visible = false; return; } let c = own.get(m.uuid); if (!c) { if (opt.wear && m.userData.tuned && n !== 'Cloth') return;
      c = m.clone(); own.set(m.uuid, c);
      if (n === 'Cloth') { c.map = tex(THREE, `r${N}${JSON.stringify([w.robe, w.trim, w.sash, w.stripe, w.cape, w.hood, w.rich, w.belt, w.panels])}`, () => robeCanvas(w, N)); c.color.setScalar(1 / K); c.normalMap = shadeN; c.normalScale = new THREE.Vector2(1, 1); c.roughness = .94; if (w.light) { c.emissive = new THREE.Color('#fff1cf'); c.emissiveIntensity = .16; } else if (c.emissiveIntensity) c.emissive = new THREE.Color(0); }
      else if (n === 'Headcloth') { c.map = tex(THREE, `h${JSON.stringify([w.hc, w.hs, w.ht, w.trim])}`, () => headCanvas(w)); c.color.setScalar(1); }
      else if (/^(Hair|Beard|Eyebrows)$/.test(n) && l.hair) c.color.set(l.hair); else if (/^Skin/.test(n)) { if (l.tone && l.tone !== 1) c.color.multiplyScalar(l.tone); } else if (n === 'Band' && l.sash && c.metalness < .5) c.color.set(l.sash); alive(c);
      c.userData.tuned = 1; } o.material = c;
  });
}
const dye = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), g = c[0] * .3 + c[1] * .59 + c[2] * .11; return '#' + c.map((v, i) => Math.round((v * .58 + g * .3 + [150, 128, 98][i] * .12) * .93).toString(16).padStart(2, '0')).join(''); };
const mix = (a, b, k) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
