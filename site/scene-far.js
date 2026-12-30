/* 遠處的城：沒有模型。每個像素射一條光線，在一格一格的街區裏找牆和屋頂，幾百間房子只要一個盒子、一次繪製。
   作法學自 2026-12-30 的短片（docs/SCENES.md 第十九節）。會寫深度，所以景深、遮蔽、前面的樹都照常。 */
import * as THREE from 'three';
export function makeFar({ ART, tier }) {
  const { U, HAZE, SUN } = ART, HIGH = tier === 'high';
  const V = 'varying vec3 vL; void main(){ vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
  const F = `precision highp float; varying vec3 vL; uniform mat4 projectionMatrix, modelMatrix, inv; uniform vec3 dim, wall, wall2, fogColor, haze; uniform float cell, seed, sunK, lum, fogDensity, tall;
${HAZE}
float h1(vec2 p){ p = fract((p + seed) * vec2(.1031, .1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 43.7); }
float top(vec2 c){ vec2 e = abs((c + .5) * cell) / dim.xz; float r = max(e.x, e.y) * 2.; if (r > .97) return -1.; float k = h1(c); if (k < .1 || mod(c.x + floor(seed), 7.) == 0. || mod(c.y, 5.) == 0.) return -1.; float hill = (1. - smoothstep(0., 1., length(e * 2.))) * dim.y * .34; float b = h1(c + 71.); return hill + cell * (.55 + .5 * h1(c + 9.) + (b > .94 ? tall : 0.)); }
bool box(vec3 ro, vec3 rd, vec2 c, float h, out float t, out vec3 n){ float w = cell * (.40 + .09 * h1(c + 3.)), y0 = -4.; vec3 m = vec3((c.x + .5) * cell, (h + y0) * .5, (c.y + .5) * cell), s = vec3(w, (h - y0) * .5, cell * (.40 + .09 * h1(c + 5.))), a = (m - ro) / rd, b = abs(s / rd), t0 = a - b, t1 = a + b; float tn = max(max(t0.x, t0.y), t0.z), tf = min(min(t1.x, t1.y), t1.z); if (tn > tf || tn < 0.) return false; t = tn; n = -sign(rd) * step(t0.yzx, t0.xyz) * step(t0.zxy, t0.xyz); return true; }
bool walk(vec3 ro, vec3 rd, float t0, int N, out float t, out vec3 n, out vec2 id){ vec3 p = ro + rd * (t0 + .001); vec2 c = floor(p.xz / cell), st = sign(rd.xz), dl = abs(cell / rd.xz), tm = ((c + step(0., rd.xz)) * cell - p.xz) / rd.xz; for (int i = 0; i < 64; i++) { if (i >= N) break; float h = top(c); if (h > -.5 && box(ro, rd, c, h, t, n)) { id = c; return true; } if (tm.x < tm.y) { tm.x += dl.x; c.x += st.x; } else { tm.y += dl.y; c.y += st.y; } if (abs(c.x * cell) > dim.x * .5 + cell || abs(c.y * cell) > dim.z * .5 + cell) break; } return false; }
void main(){ vec3 ro = (inv * vec4(cameraPosition, 1.)).xyz, rd = normalize(vL - ro) + 1e-5; vec3 hd = vec3(dim.x, dim.y * 2., dim.z) * .5, q0 = (-hd - ro) / rd, q1 = (hd - ro) / rd, mi = min(q0, q1); float te = max(max(max(mi.x, mi.y), mi.z), 0.), t; vec3 n; vec2 id; if (!walk(ro, rd, te, ${HIGH ? 60 : 40}, t, n, id)) discard;
 vec3 p = ro + rd * t, wn = normalize(mat3(modelMatrix) * n), wp = (modelMatrix * vec4(p, 1.)).xyz; float k = h1(id + 17.), h = top(id); vec3 c = mix(wall, wall2, k) * (.82 + .3 * h1(floor(p.xz * 3.) + floor(p.y * 3.)));
 float nl = max(dot(wn, ${SUN}), 0.), sh = 1.;${HIGH ? ` if (nl > 0.) { vec3 sd = normalize((inv * vec4(${SUN}, 0.)).xyz) + 1e-5, sn; float st; vec2 si; if (walk(p + n * .05, sd, 0., 7, st, sn, si)) sh = .12; }` : ''}
 float foot = smoothstep(-.5, 3., p.y), lit = 0.; if (n.y < .5) { float u = abs(n.x) > .5 ? p.z : p.x; vec2 w = vec2(u / 1.5, (h - p.y) / 1.7), g = fract(w) - vec2(.5, .55), wi = floor(w) + id * 13.; float on = step(abs(g.x), .16) * step(abs(g.y), .2) * step(.45, h1(wi)) * step(.6, h - p.y); c = mix(c, c * .2, on); lit = on * step(.62, h1(wi + 5.)) * (1. - smoothstep(.45, .75, lum)); c *= mix(.6, 1., smoothstep(0., .35, h - p.y) * .5 + .5); } else c *= 1.12;
 vec3 col = c * (haze * (.34 + .2 * wn.y) * mix(.55, 1., foot) + vec3(1.5, 1.24, .92) * nl * sh * sunK * lum) + vec3(1.6, .82, .3) * lit;
 vec3 air = wp - cameraPosition; float ad = length(air), ak = 1. - exp(-pow(fogDensity * ad, 1.6)), ay = exp(-max(wp.y + .4, 0.) * .5), al = dot(fogColor, vec3(.33)); ak = max(ak, ay * (1. - exp(-ad * .028)) * mix(.5, .16, smoothstep(.12, .7, al)));
 gl_FragColor = vec4(col, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb = mix(gl_FragColor.rgb, airTint(fogColor, air / ad), ak);
 vec4 cp = projectionMatrix * viewMatrix * vec4(wp, 1.); gl_FragDepth = clamp(cp.z / cp.w * .5 + .5, 0., 1.); }`;
  // w、d：城的寬深；h：最高多少；cell：一間房子佔多少；tall：偶爾一座高樓多高
  return function town({ w = 150, d = 54, h = 18, cell = 4.4, seed = 1, wall = 0xd8c096, wall2 = 0xb58f63, tall = 1.1 } = {}) {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, fog: true, vertexShader: V, fragmentShader: F, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), dim: { value: new THREE.Vector3(w, h, d) }, wall: { value: new THREE.Color(wall) }, wall2: { value: new THREE.Color(wall2) }, haze: U.haze, cell: { value: cell }, seed: { value: seed }, tall: { value: tall }, sunK: U.sun, lum: U.lum, inv: { value: new THREE.Matrix4() } } });
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h * 2, d), m); o.onBeforeRender = () => { m.uniforms.inv.value.copy(o.matrixWorld).invert(); m.uniformsNeedUpdate = true; }; o.castShadow = o.receiveShadow = false; o.userData.far = 1; return o;
  };
}
