/* 把 ara3d 的束腰外衣改成到腳踝的寬袍，並加上頭巾、冠。只在烘焙人物時用（scripts/people/bake.py），網站不載入。 */
import * as THREE from 'three';
const S = THREE.MathUtils.smoothstep;
// 衣服的圖：左半是身體（由下往上是高度），右半是袖子
function clothTex(l) {
  const k = document.createElement('canvas'); k.width = k.height = 512; const g = k.getContext('2d'), c = n => '#' + new THREE.Color(n).getHexString(); g.fillStyle = c(l.robe); g.fillRect(0, 0, 512, 512);
  if (l.stripe) for (let x = 0; x < 512; x += 32) { g.fillStyle = c(l.stripe); g.globalAlpha = .75; g.fillRect(x, 0, 9, 512); g.globalAlpha = .4; g.fillRect(x + 14, 0, 3, 512); g.globalAlpha = 1; }
  const y = v => 512 - v * 512, band = (x, w, a, b, col) => { g.fillStyle = c(col); g.fillRect(x, y(b), w, (b - a) * 512); };
  band(0, 256, .012, .035, l.trim); band(0, 256, .045, .052, l.trim); band(256, 256, .02, .1, l.trim);          // 下襬和袖口的邊
  band(0, 256, .585, .655, l.sash); g.globalAlpha = .35; for (let i = 0; i < 5; i++) band(0, 256, .592 + i * .013, .596 + i * .013, 0x000000); g.globalAlpha = 1;
  const d = g.getImageData(0, 0, 512, 512); for (let i = 0; i < d.data.length; i += 4) { const x = i / 4 % 512, yy = i / 4 / 512 | 0, n = ((x + yy) % 3 === 0 ? -9 : 4) + (Math.random() - .5) * 16 + Math.sin(x * .9 + Math.sin(yy * .05) * 2) * 3; for (let q = 0; q < 3; q++) d.data[i + q] = Math.max(0, Math.min(255, d.data[i + q] + n)); } g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; return t;
}
export function robe(root, l) {
  let m = null, best = 0; root.updateMatrixWorld(true); const named = []; root.traverse(o => { if (o.isSkinnedMesh) named.push(o); if (o.isSkinnedMesh && /outfit|tunic|dress|mycen/i.test(o.name + ' ' + o.material.name)) m = o; });
  if (!m) for (const o of named) { const n = o.geometry.index.count; if (!o.material.name && n > best) { best = n; m = o; } }                       // 衣服的材質沒有名字
  if (!m) throw new Error('no outfit: ' + named.map(o => o.name + '/' + o.material.name)); const G = m.geometry = m.geometry.clone(), p = G.attributes.position, B = m.skeleton.bones, inv = m.skeleton.boneInverses, ix = n => B.findIndex(b => b.name === n), at = n => new THREE.Vector3().setFromMatrixPosition(inv[ix(n)].clone().invert());
  const J = G.attributes.skinIndex, Q = G.attributes.skinWeight, J2 = new Uint16Array(p.count * 4), Q2 = new Float32Array(p.count * 4), uv = new Float32Array(p.count * 2), v = new THREE.Vector3(); G.computeBoundingBox();
  const hip = at('Hips'), foot = at('LeftFoot'), neck = at('Neck'), hem = G.boundingBox.min.y, top = hip.y + .03, to = foot.y + .02, long = l.long ?? 1, arms = ['Left', 'Right'].map(s => ({ s, a: at(s + 'Arm'), e: at(s + 'ForeArm'), h: at(s + 'Hand') })), W = l.wide ?? 1;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); let w = [0, 1, 2, 3].map(k => [J.getComponent(i, k), Q.getComponent(i, k)]); const armW = w.reduce((a, z) => a + (/(Left|Right)(Arm|ForeArm|Hand)/.test(B[z[0]].name) ? z[1] : 0), 0), A = arms[(v.x > 0) === (arms[0].a.x > 0) ? 0 : 1]; let u = 0, h = 0;
    if (armW > .5) {
      const d = A.h.clone().sub(A.a), Ln = d.length(); d.normalize(); const t = v.clone().sub(A.a).dot(d) / Ln, k = Math.max(0, Math.min(1, (t - .06) / .3)), bl = S(armW, .5, .95), nt = t + (Math.max(t, .06 + k * (l.sleeve ?? .84)) - t) * bl, c = A.a.clone().addScaledVector(d, t * Ln), off = v.clone().sub(c).multiplyScalar(1 + bl * (.12 + .75 * k * k * W));
      v.copy(A.a).addScaledVector(d, nt * Ln).add(off); const el = A.e.clone().sub(A.a).dot(d) / Ln, f = S(nt, el - .1, el + .1); if (nt > .22) w = [[ix(A.s + 'Arm'), 1 - f], [ix(A.s + 'ForeArm'), f], [0, 0], [0, 0]]; u = .75; h = 1 - k * bl;
    } else {
      if (v.y < top) {
        const t = (top - v.y) / (top - hem), a = Math.atan2(v.z - hip.z, v.x - hip.x), fold = 1 + .055 * t * Math.sin(a * 13) + .035 * t * Math.sin(a * 23 + 1); v.x = hip.x + (v.x - hip.x) * (1 + .42 * t * W) * fold; v.z = hip.z + (v.z - hip.z) * (1 + .62 * t * W) * fold; v.y = top - t * (top - to) * long;
        const side = S(v.x, -.13, .13), leg = .84 * S(t, 0, .42), low = S(t, .42, .75), L1 = arms[0].a.x > 0 ? side : 1 - side, lo = leg * L1, r = leg * (1 - L1); w = [[ix('Hips'), 1 - leg], [ix('LeftUpLeg'), lo * (1 - low * .55)], [ix('RightUpLeg'), r * (1 - low * .55)], [ix(L1 > .5 ? 'LeftLeg' : 'RightLeg'), Math.max(lo, r) * low * .55]];
      } else { const t = S(v.y, top, top + .35); v.z = hip.z + (v.z - hip.z) * (1.12 - .06 * t); v.x *= 1.04; }
      u = .5 * ((Math.atan2(v.z - hip.z, v.x - hip.x) + Math.PI) / 6.2832); h = (v.y - to) / (neck.y - to);
    }
    p.setXYZ(i, v.x, v.y, v.z); uv[i * 2] = u; uv[i * 2 + 1] = 1 - Math.max(.014, Math.min(.98, h)); const sm = w.reduce((a, b) => a + b[1], 0) || 1; w.forEach((q, k) => { J2[i * 4 + k] = Math.max(0, q[0]); Q2[i * 4 + k] = q[1] / sm; });
  }
  G.setAttribute('skinIndex', new THREE.BufferAttribute(J2, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(Q2, 4)); G.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); for (const k of ['uv1', 'tangent', 'color']) G.deleteAttribute(k); G.computeVertexNormals(); G.computeBoundingSphere();
  for (const o of named) if (o !== m && /skin/i.test(o.material.name)) {                                    // 袍子裏的腿收細，走路時才不會穿出來
    const g2 = o.geometry = o.geometry.clone(), q = g2.attributes.position, end = top - (top - to) * long; for (const s of ['Left', 'Right']) { const a = at(s + 'UpLeg'), k = at(s + 'Leg'), f = at(s + 'Foot'); for (let i = 0; i < q.count; i++) { const y = q.getY(i), x = q.getX(i); if (y > a.y || y < end || (x > 0) !== (a.x > 0) || Math.abs(x) > .3) continue; const c = y > k.y ? a.clone().lerp(k, (a.y - y) / (a.y - k.y)) : k.clone().lerp(f, (k.y - y) / (k.y - f.y)), z = 1 - .42 * S(y, end, end + .1) * S(a.y - y, 0, .12); q.setX(i, c.x + (x - c.x) * z); q.setZ(i, c.z + (q.getZ(i) - c.z) * z); } }
    const k = at('LeftLeg').y - .1, lo = Math.max(k, end + .05), id = g2.index.array, keep = [], inside = i => q.getY(i) < hip.y - .04 && q.getY(i) > lo && Math.abs(q.getX(i)) < .34 && ![0, 1, 2, 3].some(n => g2.attributes.skinWeight.getComponent(i, n) > .2 && /Arm|Hand/.test(o.skeleton.bones[g2.attributes.skinIndex.getComponent(i, n)].name)); for (let i = 0; i < id.length; i += 3) if (!(inside(id[i]) && inside(id[i + 1]) && inside(id[i + 2]))) keep.push(id[i], id[i + 1], id[i + 2]); g2.setIndex(keep); }     // 大腿整個不要：袍子遮着，看不見
  for (const o of named) if (/beard/i.test(o.material.name) && o.geometry.index.count > 15000) thin(o, .42);
  m.material = new THREE.MeshStandardMaterial({ map: clothTex(l), roughness: .93, side: THREE.DoubleSide, name: 'Cloth' }); m.name = 'robe';
}
// 鬍鬚是一縷一縷的：留下一部分，每一縷加粗
function thin(o, keep) {
  const g = o.geometry = o.geometry.clone(), id = g.index.array, p = g.attributes.position, n = p.count, par = Int32Array.from({ length: n }, (_, i) => i), f = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, key = new Map(); for (let i = 0; i < n; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 2e4)).join(); if (key.has(k)) par[f(i)] = f(key.get(k)); else key.set(k, i); } for (let i = 0; i < id.length; i += 3) { par[f(id[i])] = f(id[i + 1]); par[f(id[i + 1])] = f(id[i + 2]); }
  const rank = new Map(), out = []; for (let i = 0; i < n; i++) { const r = f(i); if (!rank.has(r)) rank.set(r, rank.size); } const ok = r => (rank.get(r) * .618034) % 1 < keep; for (let i = 0; i < id.length; i += 3) if (ok(f(id[i]))) out.push(id[i], id[i + 1], id[i + 2]); console.log(o.material.name, rank.size, id.length / 3, out.length / 3); if (rank.size > 40) g.setIndex(out);
}
export function headwear(root, l) {
  if (!l.head) return; let b = null; root.updateMatrixWorld(true); root.traverse(o => { if (o.isBone && o.name === 'Head') b = o; }); let t = null; root.traverse(o => { if (o.isBone && o.name === 'HeadTop_End') t = o; });
  const w = b.getWorldPosition(new THREE.Vector3()), tp = t.getWorldPosition(new THREE.Vector3()), g = new THREE.Group(), H = tp.y - w.y, mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, side: THREE.DoubleSide, ...o }), add = (G, M) => { const m = new THREE.Mesh(G, M); g.add(m); return m; };
  if (l.head === 'cloth' || l.head === 'nemes') {                                        // 頭巾：罩住頭頂，兩側和後面垂到肩
    const n = 40, rows = 18, pos = [], idx = [], open = l.head === 'nemes' ? .95 : .85, len = l.head === 'nemes' ? .3 : .36, col = [], c1 = new THREE.Color(l.hc), c2 = new THREE.Color(l.hc2 ?? l.hc);
    for (let r = 0; r <= rows; r++) for (let i = 0; i <= n; i++) { const k = r / rows, op = k < .44 ? 0 : k < .5 ? open * (k - .44) / .06 : open, a = op + (i / n) * (6.2832 - 2 * op), up = k < .45 ? k / .45 : 1, dn = Math.max(0, (k - .45) / .55), R = Math.sin(up * 1.571) * (.113 + dn * .075) * (1 + .05 * dn * Math.sin(a * 9)), y = Math.cos(up * 1.571) * .118 - dn * len; const back = Math.cos(a) < 0 ? 1 : .55; pos.push(Math.sin(a) * R * 1.0, y * (y < 0 ? .6 + .4 * back : 1), Math.cos(a) * R * 1.12 - .008); const c = (r % 2) ? c1 : c2; col.push(c.r, c.g, c.b); }
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const a = r * (n + 1) + i; idx.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); G.setIndex(idx); G.computeVertexNormals(); const m = add(G, mat(0xffffff, { vertexColors: true })); m.position.y = H * .56;
    const r = add(new THREE.TorusGeometry(.114, l.head === 'nemes' ? .010 : .008, 6, 36), mat(l.band ?? 0x3a2a1c, l.head === 'nemes' ? { metalness: .8, roughness: .3 } : {})); r.rotation.x = 1.5; r.scale.set(1, 1.12, 1); r.position.y = H * .6;
  } else if (l.head === 'crown') { const M = mat(l.hc, { metalness: .85, roughness: .32 }), r = add(new THREE.CylinderGeometry(.122, .118, .05, 32, 1, true), M); r.scale.z = 1.14; r.position.y = H * .62; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, q = add(new THREE.ConeGeometry(.014, .05, 5), M); q.position.set(Math.sin(a) * .12, H * .62 + .045, Math.cos(a) * .137); } }
  else if (l.head === 'band') { const r = add(new THREE.TorusGeometry(.119, .008, 6, 36), mat(l.hc)); r.rotation.x = 1.5; r.scale.set(1, 1.13, 1); r.position.y = H * .6; }
  g.position.set(w.x, w.y, w.z + .012); root.add(g); g.updateMatrixWorld(true); b.attach(g); g.name = 'headwear';
}
