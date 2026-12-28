/* 畫面最後一道：亮處暈光、演出時的景深、調色、暗角、極細的顆粒。自己寫的小管線，手機跑得動；不夠快就整個關掉。 */
import * as THREE from 'three';
export function makePost({ renderer, scene, camera, tier }) {
  if (tier === 'low') return { on: false, render() { renderer.render(scene, camera); }, size() {}, off() {} };
  const HF = THREE.HalfFloatType, opt = { type: HF, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, main = new THREE.WebGLRenderTarget(4, 4, { type: HF, samples: tier === 'high' ? 4 : 2, depthTexture: new THREE.DepthTexture(4, 4), colorSpace: THREE.SRGBColorSpace }), B = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(4, 4, opt)), C = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(4, 4, opt));
  main.isXRRenderTarget = true;      // 天空、霧、虹都是照螢幕的顏色寫的：場景先照平常那樣調好色再畫進來，後面只加暈光、景深和調子
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; qs.add(quad);
  const mat = (u, f) => new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'varying vec2 v;\n' + f }), T = () => ({ value: null }), px = { value: new THREE.Vector2() };
  // 縮小：13 點，頭一次順便壓住太亮的點
  const down = mat({ t: T(), px, first: { value: 0 } }, 'uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = min(texture2D(t, v + o*px).rgb, vec3(24.)); return c; } void main(){ vec3 c = s(vec2(0.))*.125 + (s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)))*.125 + (s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,-2)) + s(vec2(0,2)))*.0625 + (s(vec2(-2,-2)) + s(vec2(2,-2)) + s(vec2(-2,2)) + s(vec2(2,2)))*.03125; gl_FragColor = vec4(c, 1.); }');
  const up = mat({ t: T(), a: T(), px, k: { value: .6 } }, 'uniform sampler2D t, a; uniform vec2 px; uniform float k; void main(){ vec3 c = texture2D(t, v).rgb*.25; for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -1. : 1., i == 0 || i == 2 ? -1. : 1.); c += texture2D(t, v + o*px).rgb*.125; } c += (texture2D(t, v + vec2(px.x, 0.)).rgb + texture2D(t, v - vec2(px.x, 0.)).rgb + texture2D(t, v + vec2(0., px.y)).rgb + texture2D(t, v - vec2(0., px.y)).rgb)*.0625; gl_FragColor = vec4(mix(texture2D(a, v).rgb, c, k), 1.); }');
  const U = { t: T(), d: T(), b: T(), h: T(), near: { value: .1 }, far: { value: 900 }, focus: { value: 5 }, dof: { value: 0 }, time: { value: 0 }, glow: { value: .85 }, warm: { value: 0 }, dread: { value: 0 }, asp: { value: 1 } };
  const end = mat(U, `uniform sampler2D t, d, b, h; uniform float near, far, focus, dof, time, glow, warm, dread, asp;
float lin(float z){ return near*far/(far - z*(far - near)); }
void main(){ vec3 c = texture2D(t, v).rgb; if (dof > .01) { float z = lin(texture2D(d, v).r), k = smoothstep(focus*1.25 + .8, focus*2.6 + 9., z)*.85 + (1. - smoothstep(focus*.32, focus*.62, z))*.8; c = mix(c, texture2D(h, v).rgb, clamp(k, 0., 1.)*dof); }
 vec3 bl = texture2D(b, v).rgb; c += max(bl - .58, 0.)*glow*bl; c = clamp(c, 0., 1.); float l = dot(c, vec3(.2126,.7152,.0722)); c = mix(vec3(l), c, mix(1.06, .62, dread)); c = mix(c, c*c*(3. - 2.*c), .16);
 c += (vec3(.022,.008,-.022)*smoothstep(.3, .9, l) + vec3(-.012,.0,.02)*(1. - smoothstep(0., .4, l)))*(.55 + warm); vec2 q = (v - .5)*vec2(min(asp, 1.)*.6 + .4, 1.); c *= 1. - dot(q, q)*(.5 + dread*.9);
 c += (fract(sin(dot(gl_FragCoord.xy + time, vec2(12.9898, 78.233)))*43758.5453) - .5)*.016; gl_FragColor = vec4(c, 1.); }`);
  let lt = 0; const cp = new THREE.Vector3(); let w = 0, h = 0, live = true, dof = 0, fo = 5; const buf = new THREE.Vector2();
  function size() { renderer.getDrawingBufferSize(buf); if (buf.x === w && buf.y === h) return; w = buf.x; h = buf.y; main.setSize(w, h); for (let i = 0; i < 4; i++) B[i].setSize(Math.max(1, w >> i + 1), Math.max(1, h >> i + 1)); for (let i = 0; i < 3; i++) C[i].setSize(Math.max(1, w >> i + 1), Math.max(1, h >> i + 1)); }
  const draw = (m, to) => { quad.material = m; renderer.setRenderTarget(to); renderer.render(qs, qc); };
  return {
    get on() { return live; }, off() { live = false; main.dispose(); [...B, ...C].forEach(t => t.dispose()); }, look: U, size,
    render(o = {}) {
      if (!live) return renderer.render(scene, camera); size(); const nt = performance.now(), dt = Math.min(.25, (nt - lt) / 1000); lt = nt; dof += ((o.focus ? 1 : 0) - dof) * Math.min(1, dt * 4); if (o.focus) fo = cp.distanceTo(camera.position) > 1.1 ? o.focus : fo + (o.focus - fo) * Math.min(1, dt * 7); cp.copy(camera.position); const tm = renderer.toneMapping, sh = renderer.shadowMap.autoUpdate; renderer.setRenderTarget(main); renderer.render(scene, camera); renderer.shadowMap.autoUpdate = false; renderer.toneMapping = THREE.NoToneMapping;
      let src = main; for (let i = 0; i < 4; i++) { down.uniforms.t.value = src.texture; px.value.set(1 / src.width, 1 / src.height); down.uniforms.first.value = i ? 0 : 1; draw(down, B[i]); src = B[i]; } for (let i = 2; i >= 0; i--) { up.uniforms.t.value = src.texture; up.uniforms.a.value = B[i].texture; px.value.set(1 / src.width, 1 / src.height); draw(up, C[i]); src = C[i]; }
      U.t.value = main.texture; U.d.value = main.depthTexture; U.b.value = C[0].texture; U.h.value = C[1].texture; U.near.value = camera.near; U.far.value = camera.far; U.focus.value = fo; U.dof.value = dof; U.time.value = performance.now() % 1000; U.asp.value = w / h; U.warm.value = o.warm || 0; U.dread.value += ((o.dread || 0) - U.dread.value) * .06; draw(end, null); renderer.toneMapping = tm; renderer.shadowMap.autoUpdate = sh;
    },
  };
}
