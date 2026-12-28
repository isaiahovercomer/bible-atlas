/* 人物的樣子：身形共用（people/<身形>.glb），衣服、頭巾、頭髮、膚色在這裏換。這樣一百多位只要四十幾個模型。
   id 身形 袍 邊 腰帶 條紋 頭巾 髮鬚 膚色深淺（- 是不換；膚色 1 是原樣） */
const RAW = `enoch elder cfd6c4 6b7a52 6b7a52 - - 8a7f70 1
nimrod chedor 4a5a34 b98f3e 2a2016 38452a - - .94
abram abram - - - - - - 1
isaac elder 8fa07a e6dcc0 5c6b48 7c8d68 - 4a3829 1
rebekah maiden b8642e f0e0b8 7a3418 - f4e6cc - 1
jacob abram 7a6a8a d8c8a8 4c3e5c 685878 e2dac8 6b5b4b 1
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
bilhah wifen 7a8a6a dcd2ac 4a5a3a - d8d0b4 3a2416 .97
zilpah daughter 8a6a7a dcccc0 5a3a4a - e0d4cc 3a2416 .97`;
const BARE = 'rahab abigail lydia judah naaman joseph'.split(' ');                     // 身形有冠，這幾位不戴
const soft = c => { const n = parseInt(c.slice(1), 16), q = [n >> 16, n >> 8 & 255, n & 255], g = q[0] * .3 + q[1] * .59 + q[2] * .11; return '#' + q.map((v, i) => Math.round(v * .76 + (g * .8 + [150, 132, 104][i] * .2) * .24).toString(16).padStart(2, '0')).join(''); };        // 古時的染料沒有那麼鮮
export const LOOK = Object.fromEntries(RAW.split('\n').map(l => { const [id, body, robe, trim, sash, stripe, head, hair, tone] = l.split(' '), h = v => v === '-' ? null : soft('#' + v); return [id, { body, robe: h(robe), trim: h(trim), sash: h(sash), stripe: h(stripe), head: h(head), hair: h(hair), tone: +tone }]; }));
export const bodyOf = id => (LOOK[id] || { body: id }).body;
// 和 scripts/people/robe.js 的布一樣：左半是身體（由下往上是高度），右半是袖子
function cloth(THREE, l) {
  const N = 256, k = document.createElement('canvas'); k.width = k.height = N; const g = k.getContext('2d'); g.fillStyle = l.robe; g.fillRect(0, 0, N, N);
  if (l.stripe) for (let x = 0; x < N; x += 16) { g.fillStyle = l.stripe; g.globalAlpha = .75; g.fillRect(x, 0, 4.5, N); g.globalAlpha = .4; g.fillRect(x + 7, 0, 1.5, N); g.globalAlpha = 1; }
  const H = N / 2, band = (x, a, b, c) => { g.fillStyle = c; g.fillRect(x, N - b * N, H, (b - a) * N); }; band(0, .012, .035, l.trim); band(0, .045, .052, l.trim); band(H, .02, .1, l.trim); band(0, .585, .655, l.sash); g.globalAlpha = .3; for (let i = 0; i < 4; i++) band(0, .594 + i * .016, .598 + i * .016, '#000'); g.globalAlpha = 1;
  const d = g.getImageData(0, 0, N, N), q = d.data; for (let i = 0; i < q.length; i += 4) { const x = i / 4 % N, y = i / 4 / N | 0, n = ((x + y) % 3 === 0 ? -8 : 4) + (Math.random() - .5) * 14 + Math.sin(x * 1.7 + Math.sin(y * .1) * 2) * 3; q[i] += n; q[i + 1] += n; q[i + 2] += n; } g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; return t;
}
export function dressUp(THREE, id, root) {
  const l = LOOK[id]; if (!l || !l.robe && !l.hair && l.tone === 1) return; const own = new Map();
  root.traverse(o => { if (!o.isMesh) return; const m = o.material, n = m.name; if (!n && m.metalness > .5 && BARE.includes(id)) { o.visible = false; return; } let c = own.get(m); if (!c) { c = m.clone(); own.set(m, c); if (n === 'Cloth' && l.robe) { c.map = cloth(THREE, l); c.needsUpdate = true; } else if ((n === 'Hair' || n === 'Beard') && l.hair) c.color.set(l.hair); else if (n === 'Skin' && l.tone !== 1) c.color.multiplyScalar(l.tone); else if (!n && m.vertexColors && l.head) { c.color.set(l.head); c.vertexColors = false; } else if (!n && !m.vertexColors && l.head && l.trim && m.metalness < .5) c.color.set(l.sash); } o.material = c; });
}
