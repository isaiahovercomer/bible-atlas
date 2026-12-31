// 轉動金燈臺：鋪在地圖主畫面上的一張透明畫布，一座大的金燈臺繞自己的中軸轉。角度、晃動由外面給，這裏只管畫。
import * as THREE from 'three';
import { makeLampstand } from './lampstand.js';

export function makeWheel(canvas, { hi = true } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); renderer.setClearColor(0, 0); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.32;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 50, 1600), L = makeLampstand(renderer, { hi }), rig = new THREE.Group(); rig.add(L.g); scene.add(rig); L.light(7);
  // 燈火的光暈、轉快時從燈上甩出來的火星、座下的影子
  const soft = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const halo = []; for (let j = -3; j <= 3; j++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xffc04a, transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.position.set(j * 16, 106, 5.4); s.scale.setScalar(26); halo.push(s); L.g.add(s); }
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(92, 92), new THREE.MeshBasicMaterial({ map: soft, color: 0x2a1a00, transparent: true, opacity: .55, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.position.y = -.5; scene.add(shade);
  const N = 150, P = new Float32Array(N * 3), V = [], A = new Float32Array(N), geo = new THREE.BufferGeometry(); for (let i = 0; i < N; i++) { V.push([0, 0, 0, 0]); P[i * 3 + 1] = -999; } geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('a', new THREE.BufferAttribute(A, 1));
  const spark = new THREE.Points(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 1 } }, vertexShader: 'attribute float a; varying float o; uniform float k; void main(){ o=a; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=k*(2.+a*5.); }', fragmentShader: 'varying float o; void main(){ float d=length(gl_PointCoord-.5); float c=smoothstep(.5,.05,d); gl_FragColor=vec4(1.,mix(.60,.95,c*c),mix(.10,.70,c*c),c*min(1.,o*1.6)); }' })); spark.frustumCulled = false; scene.add(spark);
  let next = 0, owe = 0, W = 0, H = 0;
  const throwOne = (x, y, z, vx, vy, vz) => { const i = next++ % N; P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; V[i] = [vx, vy, vz, .7 + Math.random() * .6]; A[i] = 1; };
  return {
    // 畫面多大、座落在畫面從上往下幾成的地方、整座佔多高
    size(w, h, foot = .66, tall = .46) { const d = Math.min(2, window.devicePixelRatio || 1); W = w; H = h; renderer.setPixelRatio(d); renderer.setSize(w, h, false); cam.aspect = w / h; const span = Math.max(118 / tall, 128 / (w / h) * .98), dist = span / 2 / Math.tan(cam.fov * Math.PI / 360); cam.position.set(0, 0, dist); cam.near = dist - 200; cam.far = dist + 260; cam.updateProjectionMatrix(); const up = .2; rig.userData.y = (.5 - foot) * span; scene.position.y = rig.userData.y; scene.rotation.x = up; spark.material.uniforms.k.value = d * h / 640; },
    draw({ angle, speed = 0, tiltX = 0, tiltZ = 0, lift = 0, scale = 1, t = 0, dt = .016 }) {
      L.g.rotation.y = angle; rig.rotation.set(tiltX, 0, tiltZ); rig.position.y = lift; rig.scale.setScalar(scale); L.tick(t); const k = Math.min(1, Math.abs(speed) / 14); halo.forEach((s, i) => { s.material.opacity = .62 + .18 * Math.sin(t * 9 + i * 2) + k * .2; s.scale.setScalar(26 + k * 10); });
      owe += k * k * 95 * dt; while (owe > 1) { owe--; const j = (Math.random() < .7 ? 3 : 2) * (Math.random() < .5 ? -1 : 1) * 16, c = Math.cos(angle), s = Math.sin(angle), v = -speed * j * .55; throwOne(j * c, 104, -j * s, v * s + (Math.random() - .5) * 12, 18 + Math.random() * 30, v * c + (Math.random() - .5) * 12); }
      for (let i = 0; i < N; i++) if (A[i] > 0) { const q = V[i]; q[1] -= 90 * dt; P[i * 3] += q[0] * dt; P[i * 3 + 1] += q[1] * dt; P[i * 3 + 2] += q[2] * dt; A[i] = Math.max(0, A[i] - dt / q[3]); } geo.attributes.position.needsUpdate = geo.attributes.a.needsUpdate = true;
      renderer.render(scene, cam);
    },
    burst(n = 60) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = 20 + Math.random() * 60; throwOne((Math.random() - .5) * 90, 100, 5, Math.cos(a) * r, 30 + Math.random() * 60, Math.sin(a) * r); } },
    // 某一盞燈在畫面上的位置（CSS 像素），東西從那裏掉下來
    lampAt(j) { const v = new THREE.Vector3(j * 16, 100, 5).applyMatrix4(L.g.matrixWorld).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; },
    dispose() { scene.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); }); renderer.dispose(); renderer.forceContextLoss(); }
  };
}
