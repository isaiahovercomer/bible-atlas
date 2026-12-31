// 金燈臺：照出埃及記二十五章三十一至四十節，用程式建模，不下載模型檔。
// 座、榦、六個枝子（每枝三個杏花形的杯，有花萼、花苞）、榦上四個杯、每對枝子下面一個花萼、七盞燈。
// 經文沒有給高矮和座的樣子：高度照「一百個單位」作，座用三層圓階。
// makeLampstand(THREE) → { g, tick(t) }；makeSprite() → 給平面畫布用的「照着角度拍一張」。
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;
const lathe = (p, n = 30) => new THREE.LatheGeometry(p.map(q => new THREE.Vector2(q[0], q[1])), n);
const plain = g => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; };
// 物件沿着枝子的方向立起來
function along(g, at, dir, s = 1) { const m = new THREE.Matrix4().compose(at, new THREE.Quaternion().setFromUnitVectors(V(0, 1), dir.clone().normalize()), V(s, s, s)); return g.clone().applyMatrix4(m); }
// 花瓣：把一圈照五瓣往外推，越上面越開
function petal(g, k, n = 5, y0 = 0, y1 = 1) { const p = g.attributes.position, v = V(0, 0); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = Math.min(1, Math.max(0, (v.y - y0) / (y1 - y0))), a = Math.atan2(v.z, v.x), f = 1 + k * t * t * (Math.abs(Math.cos(a * n / 2)) - .55); p.setXYZ(i, v.x * f, v.y + k * t * t * .9 * (Math.abs(Math.cos(a * n / 2)) - .5), v.z * f); } g.computeVertexNormals(); return g; }

export function goldGeometry(hi = true) {
  const N = hi ? 40 : 22, out = [];
  // 花萼：有棱的圓球；杯：杏花，五瓣；花苞：收口的小苞
  const calyx = petal(lathe([[1.6, -2.6], [2.7, -2], [3.7, -.8], [3.9, .3], [3.2, 1.6], [2, 2.5]], N), .16, 8, -2.6, .3);
  const cup = petal(lathe([[1.5, -1.6], [2.2, -1.1], [2.6, 0], [3.2, 1.6], [4.6, 3.4], [5.1, 3.9], [4.8, 4], [3.6, 3], [2.2, 1.8], [1.2, 1.6]], N), .3, 5, -.5, 3.9);
  const bud = petal(lathe([[1.4, -1.4], [2.5, -.6], [2.8, .4], [2.1, 1.7], [1.2, 2.4]], N), .12, 5, -1.4, .4);
  const flower = (at, d, s = 1) => { const n = d.clone().normalize(); out.push(along(bud, at.clone().addScaledVector(n, -4.4 * s), d, s * .8), along(cup, at, d, s)); };
  // 座
  out.push(lathe([[0, 0], [19, 0], [19.6, .7], [19, 1.6], [16.4, 2.1], [15.8, 3.6], [14.6, 4.3], [11.4, 4.8], [10.6, 6.2], [9, 7], [6, 8], [4.2, 10.4], [3.3, 14], [2.9, 18]], N * 2));
  // 榦
  out.push(new THREE.CylinderGeometry(2.1, 2.9, 82, N).translate(0, 57, 0));
  const TOP = 98, R = [16, 32, 48];
  R.forEach((r, k) => {
    const y = 82 - r - k * 1.5; out.push(along(calyx, V(0, y - 1.5), V(0, 1), 1.35));      // 每對枝子以下有一個花萼
    for (const s of [-1, 1]) {
      const c = new THREE.CatmullRomCurve3(Array.from({ length: 15 }, (_, i) => { const a = i / 14 * Math.PI / 2; return V(s * r * Math.sin(a), y + (TOP - 7 - y) * (1 - Math.cos(a)) ); }).concat(V(s * r, TOP - 2)));
      out.push(new THREE.TubeGeometry(c, hi ? 56 : 28, 1.75, hi ? 14 : 8));
      for (const u of [.4, .64, .87]) flower(c.getPointAt(u), c.getTangentAt(u), .8);          // 每枝三個杯
    }
  });
  for (const y of [24, 73, 81.5, 90]) flower(V(0, y), V(0, 1), y === 24 ? 1.25 : .98);           // 燈臺上四個杯
  // 七盞燈：淺碗，前面有出火的嘴
  const bowl = lathe([[1.5, -5], [1.6, -2.2], [2.2, -1], [3.8, .4], [4.5, 2], [4.2, 2.3], [3.2, 1.2], [0, .6]], N), p = bowl.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), x = p.getX(i); if (z > 0) { const q = z / 4.5; p.setZ(i, z * (1 + q * q * .55)); p.setX(i, x * (1 - q * .12)); } } bowl.computeVertexNormals();
  for (let j = -3; j <= 3; j++) out.push(bowl.clone().translate(j * 16, TOP + .8, 0));
  return mergeGeometries(out.map(plain));
}

// 錘出來的金：物件座標的細胞雜訊作錘痕，凹處略深略粗
export function goldMaterial(env) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffdc84, metalness: 1, roughness: .2, envMap: env, envMapIntensity: 1.25 });
  m.onBeforeCompile = s => {
    s.vertexShader = 'varying vec3 vO; varying mat3 normalMatrix2;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position; normalMatrix2 = normalMatrix;');
    s.fragmentShader = `varying vec3 vO; varying mat3 normalMatrix2;
vec3 h3(vec3 p){ p = vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))); return fract(sin(p)*43758.5453); }
// 最近的錘痕：xyz 是斜的方向（直接算出來，不用螢幕微分，近看才不會一格一格），w 是距離
vec4 beat(vec3 p){ vec3 i=floor(p), f=fract(p), n=vec3(0.); float d=9., e=9.; for(int a=-1;a<2;a++) for(int b=-1;b<2;b++) for(int c=-1;c<2;c++){ vec3 g=vec3(a,b,c), r=g+h3(i+g)*.8+.1-f; float q=dot(r,r); if(q<d){ e=d; d=q; n=r; } else if(q<e) e=q; } return vec4(n*smoothstep(0.,.22,e-d), d); }
` + s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
vec4 bt = beat(vO*vec3(.5,.42,.5)); { vec3 q=normalMatrix2*bt.xyz; normal=normalize(normal-(q-normal*dot(q,normal))*.34); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor += .08*fract(sin(dot(floor(vO*3.),vec3(12.9,78.2,37.7)))*43758.5);')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(.62,1.,smoothstep(0.,26.,vO.y));');
  };
  return m;
}

// 環境光：深藍的夜、上面一排燈火、旁邊兩片柔光；燒成 PMREM，不用 HDR 檔
export function lampEnv(renderer) {
  const s = new THREE.Scene(), box = (c, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(40, 24, 12), new THREE.ShaderMaterial({ side: 1, vertexShader: 'varying float y; void main(){ y=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float y; void main(){ gl_FragColor=vec4(mix(vec3(.30,.21,.10),vec3(.06,.09,.15),smoothstep(-.35,.45,y))+vec3(.55,.40,.20)*exp(-y*y*30.),1.); }' })));
  box(0xffeccc, 10, 16, 5, 0, 18, 12); box(0xfff0d0, 5, 5, 22, -20, 5, 10); box(0x9cc4ff, 2.6, 6, 22, 21, 6, 4); box(0xffe2b0, 5, 20, 3, 0, 6, 24); box(0xffd9a0, 3, 22, 5, 0, 8, -24);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(s, .02).texture; g.dispose(); return t;
}

export function makeLampstand(renderer, { hi = true } = {}) {
  const g = new THREE.Group(), gold = new THREE.Mesh(goldGeometry(hi), goldMaterial(lampEnv(renderer))); gold.castShadow = true; g.add(gold);
  const drop = lathe([[0, 0], [1.1, .6], [1.75, 2], [1.6, 3.6], [.95, 5.8], [.35, 7.8], [0, 9]], 14), F = [];
  for (let j = -3; j <= 3; j++) {
    const f = new THREE.Group(); f.position.set(j * 16, 101, 5.4);
    f.add(new THREE.Mesh(drop, new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .62, .16), transparent: true, opacity: .85, toneMapped: false })), new THREE.Mesh(drop, new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .95, .72), toneMapped: false })));
    f.children[1].scale.set(.58, .68, .58); f.children[1].renderOrder = 1; f.children[0].material.depthWrite = false; F.push(f); g.add(f);
  }
  const l1 = new THREE.PointLight(0xffd090, 2600, 0, 2), l2 = l1.clone(); l1.position.set(-30, 116, 26); l2.position.set(30, 116, 26); g.add(l1, l2);
  return { g, light(n) { const o = [3, 2, 4, 1, 5, 0, 6]; F.forEach((f, i) => { f.visible = o.indexOf(i) < n; }); l1.intensity = l2.intensity = 2600 * n / 7; gold.material.envMapIntensity = n ? 1.25 : .42; }, tick(t) { F.forEach((f, i) => { const k = Math.sin(t * 7.3 + i * 2.1) * .5 + Math.sin(t * 11.9 + i * 4.7) * .5; f.scale.set(1 - k * .06, 1 + k * .11, 1); f.rotation.z = Math.sin(t * 2.3 + i * 1.7) * .07; }); } };
}

// 給平面畫布用：同一座燈臺照地圖的方向和俯仰拍一張透明的圖，所有據點共用。角度沒變就不重拍。
// draw(ctx, 方向弧度, 俯仰弧度, 每單位幾像素)：ctx 的原點是座的中心
export function makeSprite({ dpr = Math.min(2, window.devicePixelRatio || 1), hi = true } = {}) {
  const W = 132, H = 150, cv = document.createElement('canvas'), renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  renderer.setClearColor(0, 0); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.3;
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-W / 2, W / 2, H - 26, -26, -400, 400), L = makeLampstand(renderer, { hi }); scene.add(L.g);
  const shots = new Map(), pool = {}, order = [0, -1, 1, -2, 2, -3, 3]; let last = '', px = 0, lost = false; cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; }); cv.addEventListener('webglcontextrestored', () => { lost = false; last = ''; });
  return {
    canvas: cv, get ok() { return !lost; },
    draw(ctx, bearing, pitch, unit, n = 7) {
      const t = 0;
      if (lost) return false;
      const want = Math.min(8, Math.max(1, Math.ceil(unit * dpr * 2) / 2)); if (want !== px) { px = want; renderer.setPixelRatio(1); renderer.setSize(W * px, H * px, false); last = ''; }
      const key = [bearing.toFixed(2), pitch.toFixed(2), px].join(); if (key !== last) { last = key; shots.clear(); }
      let shot = shots.get(n); if (!shot) { shot = pool[n] ||= document.createElement('canvas'); shot.width = W * px; shot.height = H * px; L.light(n); const e = Math.PI / 2 - pitch; L.g.rotation.y = bearing; L.tick(t); cam.position.set(0, Math.sin(e), Math.cos(e)); cam.lookAt(0, 0, 0); renderer.render(scene, cam); shot.getContext('2d').drawImage(cv, 0, 0); shots.set(n, shot); }
      const c = Math.cos(pitch), q = Math.sin(pitch), glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 11); glow.addColorStop(0, 'rgba(255,214,120,.62)'); glow.addColorStop(.35, 'rgba(255,170,60,.26)'); glow.addColorStop(1, 'rgba(255,140,30,0)');
      ctx.drawImage(shot, -W / 2 * unit, -(H - 26) * unit, W * unit, H * unit);
      // 七盞燈的光暈，畫在圖上面（便宜的暈光）
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = glow;
      for (const j of order.slice(0, n)) { const x = j * 16 * Math.cos(bearing) + 5.4 * Math.sin(bearing), z = 5.4 * Math.cos(bearing) - j * 16 * Math.sin(bearing), y = z * c - 104 * q; ctx.save(); ctx.scale(unit, unit); ctx.translate(x, y); ctx.fillRect(-11, -11, 22, 22); ctx.restore(); }
      ctx.restore(); return true;
    }
  };
}
export { THREE };
