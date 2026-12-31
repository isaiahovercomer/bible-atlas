// 立體的街：把地圖向量圖磚（OpenStreetMap 的房屋輪廓、門牌、道路、綠地）變成白天的城。
// 一格圖磚一組網格；畫在 MapLibre 的自訂圖層裏，和地形共用深度。
import * as THREE from 'three';
import earcut from 'earcut';
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import { build as buildHall } from './models18.js';

const NIGHT = false;      // 白天不點街燈
const Z = 14, N = 2 ** Z, EARTH = 40075016.686, rad = Math.PI / 180;
const mx = lon => (lon + 180) / 360, my = lat => (1 - Math.asinh(Math.tan(lat * rad)) / Math.PI) / 2, lonOf = x => x * 360 - 180, latOf = y => Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) / rad;
const hash = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
// 正的是逆時針（東為 x、北為 y）
const area = r => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += (r[j].x - r[i].x) * (r[j].y + r[i].y); return s / 2; };
const inside = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i].y > y) !== (r[j].y > y) && x < (r[j].x - r[i].x) * (y - r[i].y) / (r[j].y - r[i].y) + r[i].x) c = !c; return c; };

// 光：上午的日頭、天光；遠處沒入淡藍的空氣
const LIGHT = `
uniform vec3 uFog; uniform float uFar; varying float vD;
vec3 lit(vec3 c, vec3 n, float up){ float sun=max(dot(n,normalize(vec3(-.52,-.56,.64))),0.), sky=.5+.5*n.z; return c*(vec3(1.,.95,.84)*sun*.66+mix(vec3(.56,.54,.50),vec3(.68,.75,.83),sky)*1.0); }
vec3 mist(vec3 c){ return mix(c,uFog,smoothstep(uFar*.35,uFar,vD)*.92); }`;
const WALL_V = `attribute vec3 aU; attribute vec4 aB; uniform float uGrow; varying vec3 vN,vU; varying vec4 vB; varying float vD;
void main(){ vN=normal; vU=aU; vB=aB; vec3 p=position; p.z=p.z*(p.z>0.?uGrow:1.)+aB.w; vec4 q=projectionMatrix*modelViewMatrix*vec4(p,1.); vD=q.w; gl_Position=q; }`;
// aU：沿牆幾公尺、離地幾公尺、是不是屋頂；aB：種子、總高、種類（0 一般 1 透天厝 2 會所）、地面高
const WALL_F = `precision highp float; uniform float uOn,uGold; varying vec3 vN,vU; varying vec4 vB; ${LIGHT}
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){
  float s=vB.x, H=vB.y, kind=vB.z, up=vU.y; vec3 n=normalize(vN), c, glow=vec3(0.);
  vec3 wall=s<.2?vec3(.95,.90,.81):s<.4?vec3(.86,.89,.90):s<.55?vec3(.93,.82,.72):s<.72?vec3(.98,.96,.92):s<.86?vec3(.80,.84,.86):vec3(.90,.76,.69);
  bool glass=H>58. && s>.45; if(glass) wall=vec3(.62,.75,.82);
  if(kind>1.5) wall=mix(vec3(.92,.88,.80),vec3(1.,.88,.60),uOn*.55);
  if(vU.z>.5){
    vec3 tin=s<.25?vec3(.45,.70,.62):s<.45?vec3(.84,.50,.42):s<.6?vec3(.45,.62,.80):vec3(.78,.80,.80); float rib=.5+.5*sin(vU.x*5.2), w=fwidth(vU.x*5.2);
    c=(kind>.5&&kind<1.5||H<13.)?tin*mix(.9,.72+.34*rib,clamp(1.4-w,0.,1.)):mix(vec3(.70,.71,.70),vec3(.84,.81,.75),s)*(.86+.2*h(floor(vU.xy*.45)));
    if(kind>1.5) c=mix(vec3(.80,.74,.64),vec3(1.,.84,.46),uOn*.6);
  } else {
    float fl=glass?3.9:3.25, bw=glass?1.7:(kind>.5&&kind<1.5?2.5:3.1); vec2 g=vec2(vU.x/bw,(up-(H<34.?.55:0.))/fl), id=floor(g), f=fract(g), w=fwidth(g);
    float far=clamp(max(w.x,w.y)*1.5-.35,0.,1.); vec2 a=glass?vec2(.05,.10):vec2(.20,.26), b=glass?vec2(.95,.90):vec2(.80,.80);
    vec2 e=smoothstep(a-w,a+w,f)*(1.-smoothstep(b-w,b+w,f)); float win=e.x*e.y; if(up>H-1.1||up<0.) win=0.;
    float r=h(id+s*91.), on=step(kind>1.5?1.-.86*uOn:(glass?.66:.62),r); vec3 lamp=mix(vec3(1.,.70,.34),vec3(.92,.95,.90),step(.72,h(id*1.7+s*13.)))*(.55+.6*h(id+7.));
    if(kind>1.5){ on*=step(.01,uOn); lamp=vec3(1.,.77,.40)*(.62+.62*uOn); }
    wall*=.93+.10*h(floor(vU.xy*vec2(2.2,3.6))); wall*=1.-.16*smoothstep(.92,1.,f.y)*(1.-far);
    c=mix(wall,glass?mix(vec3(.30,.48,.62),vec3(.62,.80,.92),fract(s*7.+id.y*.13)):mix(vec3(.42,.54,.63),vec3(.66,.79,.87),r),win*(1.-far*.6)); glow=lamp*win*on*step(1.5,kind)*.30;
    // 騎樓：一樓往裏退、有燈和招牌
    float ff=1.-smoothstep(.25,1.1,fwidth(up)); if(H<40.&&kind<1.5&&up<3.8&&up>0.){ if(ff>.02) { float bay=floor(vU.x/4.6), sh=h(vec2(bay,s*37.)), sgn=smoothstep(2.9,3.,up)*(1.-smoothstep(3.6,3.7,up)); float open=step(.10,fract(vU.x/4.6))*step(up,2.8);
      c=mix(c,vec3(.50,.47,.44),open*.75); if(sh>.42) c=mix(c,(sh>.86?vec3(.95,.25,.18):sh>.72?vec3(.25,.75,.6):sh>.58?vec3(.98,.72,.25):vec3(.45,.65,.92)),sgn*.85); } }
    c*=mix(.80,1.,smoothstep(0.,6.,up));
    if(up>H-.7) c*=1.16;
    if(kind>1.5){ float rim=smoothstep(H-1.,H-.6,up); glow+=vec3(1.,.72,.24)*rim*uOn*.5; glow+=vec3(1.,.66,.22)*uOn*.10; }
  }
  c=lit(c,n,max(up,0.)); gl_FragColor=vec4(mist(c+glow),1.);
}`;

const HOUSE_V = `attribute vec4 iA,iB; uniform float uGrow; varying vec3 vN,vU; varying vec4 vB; varying float vD;
void main(){ float W=4.72,D=13.,H=iB.x; vec2 l=position.xy*vec2(W,D), u=iA.zw; vN=vec3(u.x*normal.x-u.y*normal.y,u.y*normal.x+u.x*normal.y,normal.z); float up=position.z>.5?H:-7.; bool roof=normal.z>.5; vU=roof?vec3(l.x+iB.y*40.,l.y,1.):vec3(abs(normal.y)>.5?l.x+W*.5:l.y+D*.5,up,0.); vB=vec4(iB.y,H,1.,iB.z);
vec4 q=projectionMatrix*modelViewMatrix*vec4(iA.x+u.x*l.x-u.y*l.y,iA.y+u.y*l.x+u.x*l.y,(up>0.?up*uGrow:up)+iB.z,1.); vD=q.w; gl_Position=q; }`;
const unit = new THREE.BoxGeometry(1, 1, 1).translate(0, 0, .5); { const i = [...unit.index.array], n = unit.attributes.normal, o = []; for (let k = 0; k < i.length; k += 3) if (n.getZ(i[k]) > -.5) o.push(i[k], i[k + 1], i[k + 2]); unit.setIndex(o); }

function builder() {
  const P = [], M = [], U = [], B = [], I = [], own = [];      // own：每個頂點屬於哪一棟（之後補地面高）
  return {
    P, own, n: 0, foot: [],
    prism(rings, H, z0, seed, kind) {
      const id = this.n++, f = rings[0]; let cx = 0, cy = 0; for (const p of f) { cx += p.x; cy += p.y; } this.foot.push([cx / f.length, cy / f.length]);
      const put = (x, y, z, nx, ny, nz, u, v, r) => { P.push(x, y, z); M.push(nx, ny, nz); U.push(u, v, r); B.push(seed, H, kind, 0); own.push(id); return P.length / 3 - 1; };
      for (const r of rings) { let u = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy); if (l < .05) continue; const nx = dy / l, ny = -dx / l, lo = z0 > 0 ? z0 : -9, q = put(a.x, a.y, lo, nx, ny, 0, u, lo, 0); put(b.x, b.y, lo, nx, ny, 0, u + l, lo, 0); put(b.x, b.y, H, nx, ny, 0, u + l, H, 0); put(a.x, a.y, H, nx, ny, 0, u, H, 0); I.push(q, q + 1, q + 2, q, q + 2, q + 3); u += l; } }
      const flat = [], hole = []; rings.forEach((r, k) => { if (k) hole.push(flat.length / 2); for (const p of r) flat.push(p.x, p.y); }); const tri = earcut(flat, hole), q0 = P.length / 3; for (let i = 0; i < flat.length; i += 2) put(flat[i], flat[i + 1], H, 0, 0, 1, flat[i], flat[i + 1], 1); for (let i = 0; i < tri.length; i += 3) I.push(q0 + tri[i], q0 + tri[i + 1], q0 + tri[i + 2]);
    },
    done(mat) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(M, 3)); g.setAttribute('aU', new THREE.Float32BufferAttribute(U, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B, 4)); g.setIndex(I); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.userData = { own: Uint32Array.from(own), foot: this.foot }; return m; }
  };
}

export function makeCity({ map, halls, models = {}, visited, src = 'ofm', local = {}, low = false }) {
  const U = { uFog: { value: new THREE.Color(.84, .925, .955) }, uFar: { value: 3000 } }, wallMat = (on = 0) => new THREE.ShaderMaterial({ vertexShader: WALL_V, fragmentShader: WALL_F, uniforms: { ...U, uGrow: { value: 1 }, uOn: { value: on }, uGold: { value: 0 } }, side: THREE.DoubleSide });
  const houseMat = new THREE.ShaderMaterial({ vertexShader: HOUSE_V, fragmentShader: WALL_F, uniforms: { ...U, uGrow: { value: 1 }, uOn: { value: 0 }, uGold: { value: 0 } } }), scene = new THREE.Scene(), cam = new THREE.Camera(), tiles = new Map(), MAX = low ? 3 : 6, TREES = low ? 260 : 900;
  // 會所的 3D 模型是另外作的實景推估，用一般的打光；有人點亮的整棟透出暖光
  const sunny = new THREE.DirectionalLight(0xfff0d6, 2.5); sunny.position.set(-52, -56, 64); scene.add(sunny, new THREE.HemisphereLight(0xe2f0ff, 0xd8c6a8, 1.75));
  async function hallModel(id) { const { s, mats } = await buildHall(id), all = new Set(); s.traverse(o => { o.castShadow = o.receiveShadow = false; o.frustumCulled = false; for (const m of [].concat(o.material || [])) if (m.isMeshStandardMaterial) all.add(m); }); const win = new Set(mats), box = new THREE.Box3().setFromObject(s); for (const m of all) { m.userData.c = win.has(m) ? new THREE.Color(0xffc060).multiplyScalar(.55) : m.color.clone().multiply(new THREE.Color(1, .74, .42)).multiplyScalar(.20); } return { s, H: box.max.y, glow(k) { for (const m of all) m.emissive.copy(m.userData.c).multiplyScalar(k); } }; }
  let renderer, ok = false, failed = false, busy = 0, dirty = true;

  // 樹、水塔、街燈：一份形狀畫很多次
  const blob = new THREE.IcosahedronGeometry(1, low ? 0 : 1); { const p = blob.attributes.position; for (let i = 0; i < p.count; i++) { const k = .84 + .32 * hash(Math.round(p.getX(i) * 9) + Math.round(p.getY(i) * 9) * 7, Math.round(p.getZ(i) * 9)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } blob.computeVertexNormals(); }
  const tank = new THREE.CylinderGeometry(.62, .62, 1.7, low ? 6 : 10).rotateX(Math.PI / 2).translate(0, 0, 1.25);
  const INST_V = `attribute float aBase; varying vec3 vN; varying float vD,vH; varying float vS; void main(){ vN=normalize(mat3(instanceMatrix)*normal); vH=position.z; vS=fract(sin(instanceMatrix[3].x*12.9+instanceMatrix[3].y*78.2)*43758.5); vec4 p=instanceMatrix*vec4(position,1.); p.z+=aBase; vec4 q=projectionMatrix*modelViewMatrix*p; vD=q.w; gl_Position=q; }`;
  const treeMat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: INST_V, fragmentShader: `precision highp float; varying vec3 vN; varying float vH,vS; ${LIGHT} void main(){ vec3 c=mix(vec3(.36,.60,.30),vec3(.62,.76,.34),vS)*(.70+.40*(vH*.5+.5)); gl_FragColor=vec4(mist(lit(c,normalize(vN),4.)*1.12),1.); }` });
  const tankMat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: INST_V, fragmentShader: `precision highp float; varying vec3 vN; varying float vH,vS; ${LIGHT} void main(){ vec3 n=normalize(vN); gl_FragColor=vec4(mist(lit(vec3(.70,.74,.78),n,9.)+pow(max(n.x*-.6+n.y*.5,0.),6.)*.35),1.); }` });
  const lampMat = new THREE.ShaderMaterial({ uniforms: { ...U, uPx: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute float aBase,aK; uniform float uPx; varying float vD,vK; void main(){ vec4 q=projectionMatrix*modelViewMatrix*vec4(position.xy,position.z+aBase,1.); vD=q.w; vK=aK; gl_Position=q; gl_PointSize=clamp(uPx*9./q.w,1.6,46.); }`, fragmentShader: `precision highp float; varying float vK; ${LIGHT} void main(){ float d=length(gl_PointCoord-.5)*2., a=pow(max(1.-d,0.),2.6)+.55*smoothstep(.26,.0,d); gl_FragColor=vec4(mix(vec3(1.,.66,.30),vec3(.86,.93,1.),vK)*a*.8*(1.-smoothstep(uFar*.3,uFar,vD)),1.); }` });
  // 牆腳的暗影，房子才不像浮着
  const footMat = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: `attribute vec2 aF; varying float vA,vD; void main(){ vA=aF.x; vec4 q=projectionMatrix*modelViewMatrix*vec4(position.xy,position.z+aF.y,1.); vD=q.w; gl_Position=q; }`, fragmentShader: `precision highp float; varying float vA; ${LIGHT} void main(){ gl_FragColor=vec4(.18,.24,.30,vA*vA*.34*(1.-smoothstep(uFar*.3,uFar*.8,vD))); }`, side: THREE.DoubleSide });

  const inst = (geo, mat, list) => { const m = new THREE.InstancedMesh(geo.clone(), mat, list.length), d = new THREE.Object3D(); list.forEach((q, i) => { d.position.set(q.x, q.y, q.z || 0); d.scale.set(q.s, q.s, q.h || q.s); d.rotation.z = q.r || 0; d.updateMatrix(); m.setMatrixAt(i, d.matrix); }); m.geometry.setAttribute('aBase', new THREE.InstancedBufferAttribute(new Float32Array(list.length), 1)); m.frustumCulled = false; m.userData = { pts: list }; return m; };

  async function build(tx, ty, buf) {
    const vt = new VectorTile(new PbfReader(buf)), g = new THREE.Group(), lat = latOf((ty + .5) / N), size = EARTH * Math.cos(lat * rad) / N, L = n => vt.layers[n], T = { g, tx, ty, size, lat, halls: [] };
    const each = (n, f) => { const l = L(n); if (!l) return; const k = size / l.extent; for (let i = 0; i < l.length; i++) { const q = l.feature(i); f(q.properties, () => q.loadGeometry().map(r => r.map(p => ({ x: p.x * k, y: size - p.y * k }))), q.type); } };
    const rings = r => { r = r.filter((p, i) => { const q = r[(i + 1) % r.length]; return Math.hypot(p.x - q.x, p.y - q.y) > .04; }); return r; };
    // 道路：算門牌房子的方向、放街燈和行道樹
    const roads = [], big = [], cell = new Map(), CS = 40, keyOf = (x, y) => Math.floor(x / CS) + ',' + Math.floor(y / CS), WIDE = { motorway: 11, trunk: 10, primary: 9, secondary: 7.5, tertiary: 6, minor: 4, service: 3 };
    each('transportation', (p, geo, type) => { const w = WIDE[p.class]; if (!w || type !== 2 || p.brunnel === 'tunnel') return; for (const l of geo()) { if (w > 5 && p.class !== 'motorway' && p.brunnel !== 'bridge') big.push([l, w]); for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], s = { a, b, w }, n = Math.ceil(Math.hypot(a.x - b.x, a.y - b.y) / 20) + 1; for (let k = 0; k <= n; k++) { const q = keyOf(a.x + (b.x - a.x) * k / n, a.y + (b.y - a.y) * k / n), c = cell.get(q) || cell.set(q, []).get(q); if (!c.includes(s)) c.push(s); } } } });
    const near = (x, y) => { let best = null, bd = 60; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const s of cell.get(keyOf(x + i * CS, y + j * CS)) || []) { const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y, l2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - s.a.x) * dx + (y - s.a.y) * dy) / l2)), px = s.a.x + dx * t, py = s.a.y + dy * t, d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = { px, py, d, ux: dx / Math.sqrt(l2), uy: dy / Math.sqrt(l2), w: s.w }; } } return best; };
    // 有輪廓的房子
    const polys = [], grid = new Map(), GS = 30; const hallHere = halls.map(a => ({ a, x: (mx(a.x) * N - tx) * size, y: (1 - (my(a.y) * N - ty)) * size })).filter(q => q.x >= 0 && q.y >= 0 && q.x < size && q.y < size);
    each('building', (p, geo) => { let cur = null, sg = 0; for (let r of geo()) { r = rings(r); if (r.length < 3) continue; const A = area(r); if (Math.abs(A) < 6) continue; if (!sg) sg = Math.sign(A); if (Math.sign(A) !== sg && cur) { cur.r.push(r.slice()); continue; } cur = { r: [r.slice()], H: Math.max(3.5, p.render_height || 7), z0: p.render_min_height || 0, A: Math.abs(A) }; polys.push(cur); } });
        for (const q of polys) { const f = q.r[0]; let x = 0, y = 0; for (const p of f) { x += p.x; y += p.y; } q.x = x / f.length; q.y = y / f.length; q.own = q.x >= 0 && q.y >= 0 && q.x < size && q.y < size; if (area(f) < 0) f.reverse(); for (const h of q.r.slice(1)) if (area(h) > 0) h.reverse(); if (!q.own) continue; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of f) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); } for (let i = Math.floor((x0 - 6) / GS); i <= Math.floor((x1 + 6) / GS); i++) for (let j = Math.floor((y0 - 6) / GS); j <= Math.floor((y1 + 6) / GS); j++) { const k = i + ',' + j; (grid.get(k) || grid.set(k, []).get(k)).push(q); } }
    const hit = (x, y) => (grid.get(Math.floor(x / GS) + ',' + Math.floor(y / GS)) || []).find(q => inside(q.r[0], x, y));
    // 有 3D 模型的會所：擺上模型，那塊地上原來的房子和補的房子都不畫
    const plots = []; for (const h of hallHere) { const M = models[h.a.id]; if (!M) continue; try { const f = await hallModel(M.id), o = new THREE.Group(), a = M.angle * rad, b = M.box || [-M.w / 2, M.w / 2, -M.d / 2, M.d / 2]; f.s.rotation.y = a; o.rotation.x = Math.PI / 2; o.add(f.s); const at = new THREE.Group(); at.add(o); at.position.set(h.x, h.y, 0); at.userData = { hall: h.a.id, glow: f.glow, spot: [h.x, h.y] }; g.add(at); h.model = f; plots.push({ x: h.x, y: h.y, c: Math.cos(a), s: Math.sin(a), b }); T.halls.push({ id: h.a.id, H: M.h ? Math.min(f.H, M.h + 6) : f.H, x: h.x, y: h.y }); } catch (e) { console.warn('會所模型沒有載入', M.id, e.message); } }
    // 平面座標轉到模型自己的方向：東是 x，南是 z
    const onPlot = (x, y, pad) => plots.some(p => { const dx = x - p.x, dz = -(y - p.y), u = dx * p.c - dz * p.s, v = dx * p.s + dz * p.c; return u > p.b[0] - pad && u < p.b[1] + pad && v > p.b[2] - pad && v < p.b[3] + pad; });
    const walls = builder(), tanks = [], hallMeshes = [];
    for (const h of hallHere) { if (h.model) { const own = hit(h.x, h.y); if (own) own.own = false; continue; } let q = hit(h.x, h.y); if (!q) { let bd = 14; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const c of grid.get(Math.floor(h.x / GS + i) + ',' + Math.floor(h.y / GS + j)) || []) for (const p of c.r[0]) { const d = Math.hypot(p.x - h.x, p.y - h.y); if (d < bd) { bd = d; q = c; } } } h.q = q; if (q) q.hall = h; }
    const houses = [], used = new Set();
    const box = (cx, cy, ux, uy, w, d) => [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([a, b]) => ({ x: cx + ux * a - uy * b, y: cy + uy * a + ux * b }));
    for (const h of hallHere) if (!h.q && !h.model) { const r = near(h.x, h.y), ux = r ? r.ux : 1, uy = r ? r.uy : 0; h.q = { r: [box(h.x, h.y, ux, uy, 18, 14)], H: 15, z0: 0, A: 252, x: h.x, y: h.y, hall: h, own: true, made: 1 }; polys.push(h.q); }
    if (plots.length) for (const q of polys) if (q.own && onPlot(q.x, q.y, 1)) q.own = false;
    for (const q of polys) { if (!q.own) continue; const s = hash(Math.round(q.x * 3), Math.round(q.y * 3)); if (q.hall) { const b = builder(); b.prism(q.r, q.H, q.z0, s, 2); const m = b.done(wallMat()); hallMeshes.push(m); m.userData.id = q.hall.a.id; T.halls.push({ id: q.hall.a.id, H: q.H, x: q.x, y: q.y }); g.add(m); } else walls.prism(q.r, q.H, q.z0, s, 0); if (q.H < 45 && q.A > 45 && s > .3 && tanks.length < 700) tanks.push({ x: q.x, y: q.y, z: q.H, s: .9 + s * .8, id: 1 }); }
    // 只有門牌、沒有輪廓的地方：照門牌位置補示意的透天厝
    each('housenumber', (p, geo) => { for (const l of geo()) for (const q of l) { if (q.x < 0 || q.y < 0 || q.x >= size || q.y >= size) continue; const r = near(q.x, q.y); if (!r || r.d > 34 || r.d < .3) continue; const along = q.x * r.ux + q.y * r.uy, side = Math.sign((q.x - r.px) * -r.uy + (q.y - r.py) * r.ux) || 1, slot = Math.round(along / 4.8), D = 13, off = Math.max(r.w / 2 + 2.4, Math.min(r.d, 22) - 4) + D / 2, k = Math.round((q.x * -r.uy + q.y * r.ux) / 16) + ':' + slot + ':' + side; if (used.has(k)) continue; used.add(k); const da = slot * 4.8 - along, cx = r.px + r.ux * da - r.uy * side * off, cy = r.py + r.uy * da + r.ux * side * off; if (hit(cx, cy) || hit(q.x, q.y) || hit(cx - r.uy * side * -5, cy + r.ux * side * -5)) continue; if (plots.length && onPlot(cx, cy, 5)) continue; const n2 = near(cx, cy); if (n2 && n2.d < n2.w / 2 + 5) continue; const o = Math.floor(cx / 6) + ',' + Math.floor(cy / 6); if (used.has(o)) continue; used.add(o); houses.push([r.ux * side, r.uy * side, 7 + Math.floor(hash(Math.floor(slot / 5), side + Math.floor(cx / 90)) * 3) * 3.1 + hash(slot, cx) * 1.6, hash(slot * 1.3, Math.floor(cy)), cx, cy]); } });
    if (houses.length) { const ge = new THREE.InstancedBufferGeometry(); ge.index = unit.index; ge.setAttribute('position', unit.attributes.position); ge.setAttribute('normal', unit.attributes.normal); const A = new Float32Array(houses.length * 4), B = new Float32Array(houses.length * 4), pts = []; houses.forEach(([ux, uy, H, s, x, y], i) => { A.set([x, y, ux, uy], i * 4); B.set([H, s, 0, 0], i * 4); pts.push({ x, y }); if (s > .45 && tanks.length < 1400) tanks.push({ x, y, z: H, s: .85 }); }); ge.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); ge.setAttribute('iB', new THREE.InstancedBufferAttribute(B, 4)); ge.instanceCount = houses.length; const m = new THREE.Mesh(ge, houseMat); m.frustumCulled = false; m.userData = { pts, at: ['iB', 2] }; g.add(m); }
    const wm = walls.done(wallMat()); g.add(wm); T.walls = wm;
    // 牆腳暗影
    { const P = [], F = [], own = []; let id = 0; const add = r => { for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy); if (l < .6) continue; const nx = dy / l * 4.2, ny = -dx / l * 4.2; for (const [x, y, k] of [[a.x, a.y, 1], [b.x, b.y, 1], [b.x + nx, b.y + ny, 0], [a.x, a.y, 1], [b.x + nx, b.y + ny, 0], [a.x + nx, a.y + ny, 0]]) { P.push(x, y, .5); F.push(k, 0); own.push(id); } } id++; }; const foot = []; if (!low) { for (const q of polys) if (q.own && q.z0 < 1) { add(q.r[0]); foot.push([q.x, q.y]); } const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); ge.setAttribute('aF', new THREE.Float32BufferAttribute(F, 2)); const m = new THREE.Mesh(ge, footMat); m.frustumCulled = false; m.renderOrder = -1; m.userData = { own: Uint32Array.from(own), foot, foot2: 1 }; g.add(m); } }
    // 街燈、行道樹、公園的樹
    const lp = [], trees = []; for (const [l, w] of big) { let acc = 12, n = 0; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], len = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / len, uy = (b.y - a.y) / len; while (acc < len) { const s = n++ % 2 ? 1 : -1, x = a.x + ux * acc - uy * s * (w / 2 + 1.6), y = a.y + uy * acc + ux * s * (w / 2 + 1.6); if (x > 0 && y > 0 && x < size && y < size && !hit(x, y) && !onPlot(x, y, 2)) { if (n % 2 || w > 7) lp.push({ x, y, z: 7.5, k: w > 8 ? .75 : .1 }); const x2 = x + ux * 9, y2 = y + uy * 9; if (hash(n, Math.floor(a.x)) > .35 && trees.length < TREES && !hit(x2, y2)) { const r = 1.7 + hash(n, a.y) * 1.3; trees.push({ x: x2, y: y2, z: r * 1.5, s: r, h: r * 1.25, r: n }); } } acc += 24; } acc -= len; } }
    each('landcover', (p, geo, type) => { if (type !== 3 || !['wood', 'grass'].includes(p.class)) return; for (const r of geo()) { if (r.length < 3) continue; const A = Math.abs(area(r)), n = Math.min(240, A / (p.class === 'wood' ? 70 : 260)); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of r) { x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); } for (let i = 0, k = 0; i < n && k < n * 3 && trees.length < TREES * 2.4; k++) { const x = x0 + (x1 - x0) * hash(k, x0), y = y0 + (y1 - y0) * hash(k + .5, y0); if (!inside(r, x, y)) continue; i++; if (x < 0 || y < 0 || x > size || y > size || hit(x, y)) continue; const q = near(x, y); if (q && q.d < q.w / 2 + 2) continue; const s = 2 + hash(k, y0) * 2.4; trees.push({ x, y, z: s * 1.2, s, h: s * 1.25, r: k }); } } });
    if (trees.length) g.add(inst(blob, treeMat, trees)); if (tanks.length && !low) g.add(inst(tank, tankMat, tanks));
    if (NIGHT && lp.length) { const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(lp.flatMap(q => [q.x, q.y, q.z]), 3)); ge.setAttribute('aK', new THREE.Float32BufferAttribute(lp.map(q => q.k), 1)); ge.setAttribute('aBase', new THREE.Float32BufferAttribute(new Float32Array(lp.length), 1)); const m = new THREE.Points(ge, lampMat); m.frustumCulled = false; m.renderOrder = 5; m.userData = { pts: lp }; g.add(m); }
    T.count = { 有輪廓: polys.length, 門牌補: houses.length, 樹: trees.length, 燈: lp.length }; g.visible = false; return T;
  }
  // 地面的高：地形載入後才知道，之後再補
  function settle(T) {
    const el = (x, y) => map.queryTerrainElevation([lonOf((T.tx + x / T.size) / N), latOf((T.ty + 1 - y / T.size) / N)]) || 0; let moved = false; const probe = []; for (let i = 1; i < 6; i++) for (let j = 1; j < 6; j++) probe.push(el(T.size * i / 6, T.size * j / 6)); const sig = probe.map(v => v.toFixed(1)).join(); if (sig === T.sig) return false; T.sig = sig; moved = true;
    for (const m of T.g.children) { const u = m.userData; if (u.spot) { m.position.z = el(...u.spot); continue; } if (u.own) { const h = u.foot.map(p => el(p[0], p[1])), a = m.geometry.attributes[u.foot2 ? 'aF' : 'aB'], c = u.foot2 ? 1 : 3, s = a.itemSize; for (let i = 0; i < u.own.length; i++) { const v = h[u.own[i]]; if (Math.abs(a.array[i * s + c] - v) > .3) { a.array[i * s + c] = v; moved = true; } } a.needsUpdate = true; } else if (u.pts) { const [k, o] = u.at || ['aBase', 0], a = m.geometry.attributes[k]; u.pts.forEach((p, i) => { a.array[i * a.itemSize + o] = el(p.x, p.y); }); a.needsUpdate = true; } }
    for (const h of T.halls) h.z = el(h.x, h.y); T.g.visible = true; return moved;
  }
  async function want() {
    if (failed || map.getZoom() < 14.2) return; const c = map.getCenter(), b = map.getBearing() * rad, ahead = Math.sin(map.getPitch() * rad) * .5 * 2 ** (16 - map.getZoom()) * .5, fx = mx(c.lng) * N + Math.sin(b) * ahead, fy = my(c.lat) * N - Math.cos(b) * ahead, L = []; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const x = Math.floor(fx) + i, y = Math.floor(fy) + j, d = Math.hypot(Math.max(x - fx, 0, fx - x - 1), Math.max(y - fy, 0, fy - y - 1)); if (d < (low ? .55 : .8)) L.push([d, x, y]); }
    L.sort((a, b) => a[0] - b[0]); const keep = new Set(L.slice(0, MAX).map(q => q[1] + '/' + q[2]));
    for (const [k, T] of tiles) if (!keep.has(k) && tiles.size > MAX) { if (T.g) { scene.remove(T.g); T.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.isMeshStandardMaterial) o.material.dispose(); }); } tiles.delete(k); }
    if (busy) return; busy = 1;
    for (const k of keep) if (!tiles.has(k)) { const [x, y] = k.split('/').map(Number), slot = { tx: x, ty: y }; tiles.set(k, slot); try { let u = local[k]; if (!u || navigator.onLine) { const s = map.getSource(src); if (s && s.tiles) u = s.tiles[0].replace('{z}', Z).replace('{x}', x).replace('{y}', y); } if (!u) throw Error('no tile'); let r = await fetch(u).catch(() => null); if ((!r || !r.ok) && local[k]) r = await fetch(local[k]); if (!r || !r.ok) throw Error('tile'); const T = await build(x, y, await r.arrayBuffer()); if (tiles.get(k) !== slot) continue; Object.assign(slot, T); scene.add(slot.g); settle(slot); map.triggerRepaint(); await new Promise(f => setTimeout(f, 30)); } catch (e) { console.warn('街景這一格沒有載入', k, e.message); tiles.delete(k); break; } }
    busy = 0;
  }
  const flats = () => ['houses', 'buildings'].filter(i => map.getLayer(i));
  const layer = {
    id: 'city3d', type: 'custom', renderingMode: '3d',
    onAdd(m, gl) { renderer = new THREE.WebGLRenderer({ canvas: m.getCanvas(), context: gl, antialias: true }); renderer.autoClear = false; ok = true; want(); },
    render(gl, args) {
      const z = map.getZoom(), show = z >= 14.4; for (const i of flats()) { const v = show && [...tiles.values()].some(T => T.g && T.g.visible) ? 'none' : 'visible'; if (map.getLayoutProperty(i, 'visibility') !== v && (v === 'none' || i === 'houses')) setTimeout(() => map.getLayer(i) && map.setLayoutProperty(i, 'visibility', v)); }
      if (!show) return; const c = map.getCenter(), X = mx(c.lng), Y = my(c.lat), k = 1 / (EARTH * Math.cos(c.lat * rad)), grow = Math.min(1, Math.max(.02, (z - 14.4) / .5));
      cam.projectionMatrix.fromArray(args.defaultProjectionData.mainMatrix).multiply(new THREE.Matrix4().makeTranslation(X, Y, 0)).multiply(new THREE.Matrix4().makeScale(k, -k, k)); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      U.uFar.value = Math.max(1500, 5200 * 2 ** (15 - z)); const v = map.getCanvas().height; lampMat.uniforms.uPx.value = v * .75;
      for (const T of tiles.values()) if (T.g) { T.g.position.set((T.tx / N - X) / k, (Y - (T.ty + 1) / N) / k, 0); for (const m of T.g.children) if (m.userData.hall) { const k = +visited(m.userData.hall); if (k !== m.userData.k) m.userData.glow(m.userData.k = k); m.scale.z = grow; } else if (m.material.uniforms.uOn) { m.material.uniforms.uGrow.value = grow; if (m.userData.id) m.material.uniforms.uOn.value = +visited(m.userData.id); } }
      renderer.resetState(); renderer.render(scene, cam); renderer.resetState();
    }
  };
  // 地形比房子晚到：高程圖磚一載入就把房子抬到真的地面上
  const lift = () => { let ch = false; for (const T of tiles.values()) if (T.g) ch = settle(T) || ch; if (ch) map.triggerRepaint(); }; let soon = 0;
  map.on('moveend', want); map.on('idle', lift); map.on('data', e => { if (e.sourceId === 'dem' && e.tile && !soon) soon = setTimeout(() => { soon = 0; lift(); }, 250); });
  return { layer, tiles, want, hallTop(id) { for (const T of tiles.values()) for (const h of T.halls || []) if (h.id === id) return h; return null; } };
}
