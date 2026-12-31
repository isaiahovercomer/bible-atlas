/* 走進現場的畫面：天空、地面、草木、水、光、遠山，全部由程式產生（不需要貼圖檔），一次繪製完成，沒有後製，手機也跑得動。
   作法對照：程序化建模、水力侵蝕、實例化草木、PBR 材質、表面瑕疵、黃金時刻、全域光照（由天空算出的環境光）、環境光遮蔽（烘在頂點色）、
   葉片透光、菲涅耳反射、體積光、風、空氣透視、波浪譜、粒子。說明見 docs/SCENES.md 第十四節。 */
import * as THREE from 'three';

export function makeArt({ tier, scene, renderer, sunDir, ground, riverX, home }) {
  const LOW = tier === 'low', HIGH = tier === 'high', v = n => `vec3(${n.x.toFixed(5)},${n.y.toFixed(5)},${n.z.toFixed(5)})`, SUN = v(sunDir);
  const U = { t: { value: 0 }, sun: { value: 1 }, lum: { value: 1 }, green: { value: 1 }, cloud: { value: 1 }, haze: { value: new THREE.Color() }, eye: { value: new THREE.Vector3() }, foot: { value: new THREE.Vector2() }, ca: { value: new THREE.Vector3() }, cb: { value: new THREE.Vector3() }, cr: { value: 0 }, feet: { value: Array.from({ length: 10 }, () => new THREE.Vector4()) }, mow: { value: Array.from({ length: 6 }, () => new THREE.Vector3(0, 0, -1)) } };
  const MOWN = [];      // 不長草的地方：屋裏、窰前、磚堆旁（物件自己報上來）
  // leaves that hang between the camera and what is being shown are left out of the picture
  const clear = (a, b) => { U.cr.value = b ? 1 : 0; U.ca.value.copy(a); if (b) U.cb.value.copy(b); };
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k;

  // ---------- aerial perspective: haze thickens with distance, warm toward the sun and bluer away from it ----------
  const HAZE = `vec3 airTint(vec3 c, vec3 d){ float s = max(dot(d, ${SUN}), 0.); return c * mix(vec3(.93,.98,1.06), vec3(1.12,1.,.82), pow(s, 3.) * .9 + .1); }\n`;
  THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vAir;\n#endif';
  THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vAir = mvPosition.xyz * mat3(viewMatrix);\n#endif';
  THREE.ShaderChunk.fog_pars_fragment = '#ifdef USE_FOG\n uniform vec3 fogColor; varying vec3 vAir;\n#ifdef FOG_EXP2\n uniform float fogDensity;\n#else\n uniform float fogNear; uniform float fogFar;\n#endif\n' + HAZE + '#endif';
  THREE.ShaderChunk.fog_fragment = '#ifdef USE_FOG\n float airD = length(vAir);\n#ifdef FOG_EXP2\n float airK = 1. - exp(-pow(fogDensity * airD, 1.6));\n#else\n float airK = smoothstep(fogNear, fogFar, airD);\n#endif\n float airY = exp(-max(vAir.y + cameraPosition.y + .4, 0.) * .5), airL = dot(fogColor, vec3(.33)); airK = max(airK, airY * (1. - exp(-airD * .028)) * mix(.5, .16, smoothstep(.12, .7, airL)));\n gl_FragColor.rgb = mix(gl_FragColor.rgb, airTint(fogColor, vAir / max(airD, .001)), airK);\n#endif';

  // ---------- textures made of tiling noise ----------
  const N = 256;
  function noise(cell, seed) { const r = rng(seed), g = Float32Array.from({ length: cell * cell }, r), o = new Float32Array(N * N), s = t => t * t * (3 - 2 * t); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * cell, w = y / N * cell, i = u | 0, j = w | 0, a = s(u - i), b = s(w - j), I = (i + 1) % cell, J = (j + 1) % cell; o[y * N + x] = mix(mix(g[j * cell + i], g[j * cell + I], a), mix(g[J * cell + i], g[J * cell + I], a), b); } return o; }
  function fbm(cells, seed) { const o = new Float32Array(N * N); let a = .5, sum = 0; cells.forEach((c, i) => { const n = noise(c, seed + i * 31); for (let k = 0; k < o.length; k++) o[k] += n[k] * a; sum += a; a *= .55; }); for (let k = 0; k < o.length; k++) o[k] /= sum; return o; }
  function tex(fn, srgb, rx = 1, ry = 1) { const d = new Uint8Array(N * N * 4); for (let i = 0; i < N * N; i++) { const c = fn(i, i % N, i / N | 0); d[i * 4] = clamp(c[0], 0, 1) * 255; d[i * 4 + 1] = clamp(c[1], 0, 1) * 255; d[i * 4 + 2] = clamp(c[2], 0, 1) * 255; d[i * 4 + 3] = 255; } const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = LOW ? 1 : 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }
  const normalOf = (h, k, rx, ry) => tex((i, x, y) => { const dx = h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N], dy = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x], l = Math.hypot(dx * k, dy * k, 1); return [.5 - dx * k / l * .5, .5 - dy * k / l * .5, .5 + .5 / l]; }, false, rx, ry);
  const soil = fbm([8, 17, 37, 90], 11), soft = fbm([4, 9, 21, 47], 71), barkH = (() => { const a = fbm([13, 29, 61], 5), o = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = a[(y >> 2) * N + x] * .7 + a[y * N + x] * .3; o[y * N + x] = Math.pow(1 - Math.abs(k * 2 - 1), 2.2); } return o; })();
  const soilMap = tex(i => { const k = .42 + soil[i] * 1.05; return [k, k, k * .94]; }, true, 130, 130), soilN = normalOf(soil, 7, 130, 130), barkMap = tex(i => { const k = 1.02 - barkH[i] * .62; return [k, k * .95, k * .9]; }, true), barkN = normalOf(barkH, 4);
  const cloudT = tex(i => [soft[i], soil[i], 0], false);

  // ---------- the surface of things: fbm in the object's own space gives colour, bump and roughness; the foot of a thing is darker (occlusion) and its upward faces gather dust ----------
  // one program for all; a kind only sets the numbers: size of the grain, colour, bump, roughness; stretch along x, y, z; dust; folds
  const GRAIN = { stone: [.62, .62, .05, .3, 1, 1, 1, .34, 0], mud: [.5, .42, .035, .15, 1, 1.5, 1, .3, 0], wood: [.7, .55, .022, .25, .35, .35, 1.6, .12, 0], cloth: [1.6, .3, .008, .1, 1, 1, 1, .1, 0], robe: [1.9, .26, .006, .1, 1, .5, 1, 0, 1], fur: [2.2, .34, .012, .1, 1, 1, 1, 0, 0], clay: [1.1, .3, .012, .3, 1, 1, 1, .08, 0] };
  const DUST = { value: new THREE.Color(0xb59a6c) };
  function grain(m, kind = 'stone', base = null, size = 1) {
    const k = GRAIN[kind] || GRAIN.stone, was = m.onBeforeCompile, ua = { value: new THREE.Vector4(k[0] / size, k[1], k[2] * size, k[3]) }, ub = { value: new THREE.Vector3(k[4], k[5], k[6]) }, uc = { value: new THREE.Vector3(base ? k[7] : 0, k[8], base ? 1 : 0) }, y0 = base || { value: 0 };
    m.onBeforeCompile = (sh, r) => {
      if (was) was.call(m, sh, r); Object.assign(sh.uniforms, { gA: ua, gB: ub, gC: uc, gY: y0, gT: { value: cloudT }, gD: DUST });
      sh.vertexShader = 'varying vec3 vGP, vGN, vGU; varying float vGY; uniform vec3 gB;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vGP = position; vGN = normal; { vec4 gw = vec4(position, 1.); vec3 gn = normal;
        #ifdef USE_INSTANCING
        gw = instanceMatrix * gw; gn = mat3(instanceMatrix) * gn; vGP += vec3(float(gl_InstanceID) * .37, float(gl_InstanceID) * .61, 0.);
        #endif
        gw = modelMatrix * gw; vGY = gw.y; vGU = mat3(modelMatrix) * gn; }`);
      sh.fragmentShader = `varying vec3 vGP, vGN, vGU; varying float vGY; uniform vec4 gA; uniform vec3 gB, gC, gD; uniform float gY; uniform sampler2D gT;
        float gAng(){ return atan(vGP.x, vGP.z); }
        float gH(){ vec3 p = vGP * gB * gA.x; vec3 w = abs(vGN);
        ${LOW ? 'vec2 t = w.x > w.y && w.x > w.z ? texture2D(gT, p.zy).rg : w.y > w.z ? texture2D(gT, p.xz).rg : texture2D(gT, p.xy).rg;' : 'w = pow(w, vec3(4.)); w /= w.x + w.y + w.z + 1e-4; vec2 t = texture2D(gT, p.zy).rg * w.x + texture2D(gT, p.xz).rg * w.y + texture2D(gT, p.xy).rg * w.z;'}
        float h = t.x * .45 + t.y * .55; if (gC.y > .5) h = h * .45 + .55 * (.5 + .5 * sin(gAng() * 13. + sin(vGP.y * 7.) * 1.1 + h * 3.)) * smoothstep(.35, -.3, vGP.y); return h; }\n` + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
        float gh = gH(); diffuseColor.rgb *= 1. + (gh - .5) * 2. * gA.y;
        if (gC.z > .5) { float gu = smoothstep(.45, .95, normalize(vGU).y) * smoothstep(.36, .62, gh + .12); diffuseColor.rgb = mix(diffuseColor.rgb, gD, gu * gC.x); diffuseColor.rgb *= mix(.5, 1., smoothstep(-.06, .55, vGY - gY + (gh - .5) * .3)); }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = clamp(roughnessFactor + (.5 - gh) * gA.w, .08, 1.);')
        .replace('#include <normal_fragment_maps>', LOW ? '#include <normal_fragment_maps>' : '#include <normal_fragment_maps>\n { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float dt = dot(px, r1), hf = gA.z * (gC.y > .5 ? 2.4 : 1.); vec3 gr = sign(dt) * (dFdx(gh) * r1 + dFdy(gh) * r2) * hf; normal = normalize(abs(dt) * normal - gr); }');
    }; m.needsUpdate = true; return m;
  }
  // a gentle grade over everything: cool in the shadows, warm in the lights, a little more contrast
  THREE.ShaderChunk.tonemapping_fragment = THREE.ShaderChunk.tonemapping_fragment.replace('#endif', ' { vec3 g = gl_FragColor.rgb; float l = dot(g, vec3(.3, .59, .11)); g = mix(vec3(l), g, 1.08); g *= mix(vec3(.93, .98, 1.1), vec3(1.05, 1.01, .94), smoothstep(.02, .5, l)); gl_FragColor.rgb = clamp(mix(g, g * g * (3. - 2. * g), .16), 0., 1.); }\n#endif');

  // ---------- sky ----------
  const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false, uniforms: { ...{ uT: U.t, uSun: U.sun, uLum: U.lum, uCloud: U.cloud, uHaze: U.haze }, uN: { value: cloudT }, uLin: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform float uT,uSun,uLum,uCloud,uLin; uniform vec3 uHaze; uniform sampler2D uN; varying vec3 vD;
      ${HAZE}
      float cl(vec2 p){ return texture2D(uN,p).r*.62 + texture2D(uN,p*2.7+.13).g*.26 + texture2D(uN,p*7.1+.4).g*.12; }
      void main(){ vec3 d = normalize(vD); float h = d.y, s = max(dot(d,${SUN}),0.); vec3 hz = airTint(uHaze,d);
        vec3 zen = mix(vec3(.20,.36,.60), vec3(.23,.42,.68), 1.-h) * uLum; vec3 c = mix(hz, zen, pow(smoothstep(-.02,.75,h),.62));
        c += uSun*uLum*(vec3(1.,.78,.46)*pow(s,9.)*.17 + vec3(1.,.9,.7)*pow(s,90.)*.35);
        float disc = smoothstep(.99935,.99965,s)*uSun*uLum;
        if(h>.015 && uCloud>.01){ vec2 p = d.xz/(h+.16)*.055 + uT*.0006; float n = cl(p), k = smoothstep(.50,.70,n)*uCloud*smoothstep(.015,.16,h);
          float lit = clamp((n - cl(p + ${SUN}.xz*.012))*5.+.62,0.,1.);
          vec3 cc = mix(vec3(.60,.62,.70), mix(vec3(.97,.97,.98), vec3(1.,.93,.82), uSun), lit)*uLum + uSun*uLum*vec3(1.,.8,.5)*pow(s,14.)*(1.-k)*.5;
          c = mix(c, cc, k*.88); disc *= 1.-k*.9; }
        c = mix(c, vec3(1.,.97,.88), disc); if(uLin>.5) c = pow(max(c,0.),vec3(2.2)); gl_FragColor = vec4(c,1.); }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 20), skyMat); dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome);
  // light from the whole sky and bounced off the ground (image-based light), computed once from the sky itself
  function bakeSky() { const s = new THREE.Scene(), g = new THREE.Mesh(new THREE.CircleGeometry(690, 24), new THREE.MeshBasicMaterial({ color: 0x5c6b34 })), m = new THREE.Mesh(dome.geometry, skyMat); g.rotation.x = -Math.PI / 2; g.position.y = -30; s.add(m, g); skyMat.uniforms.uLin.value = 1; const p = new THREE.PMREMGenerator(renderer), keep = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; scene.environment = p.fromScene(s, .02, 1, 1000).texture; renderer.toneMapping = keep; p.dispose(); skyMat.uniforms.uLin.value = 0; }

  // ---------- ground ----------
  function buildGround(trees) {
    const S = LOW ? 130 : 190, g = new THREE.PlaneGeometry(320, 320, S, S); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), sand = new THREE.Color(0xa98f63), dry = new THREE.Color(0x8b8a48);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), h = ground(x, z), n = soft[(((z * 2.1 | 0) % N + N) % N) * N + ((x * 2.1 | 0) % N + N) % N]; p.setY(i, h);
      c.setHSL(.188 + .04 * n, .52, .15 + .09 * n); c.lerp(dry, clamp((n - .56) * 2.2, 0, .5)); const e = Math.abs(x - riverX(z)); c.lerp(sand, clamp((8.8 - e) * .5, 0, .92));
      let ao = 1; for (const t of trees) { const d = Math.hypot(x - t.x, z - t.z) / t.r; if (d < 1.15) ao = Math.min(ao, .5 + .5 * d / 1.15); } col.set([c.r * ao, c.g * ao, c.b * ao], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: soilMap, normalMap: soilN, normalScale: new THREE.Vector2(.9, .9), roughness: .96, metalness: 0, envMapIntensity: .45 });
    m.onBeforeCompile = s => { s.uniforms.uGreen = U.green; s.vertexShader = 'varying vec2 vXZ;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vXZ = position.xz;'); s.fragmentShader = 'uniform float uGreen; varying vec2 vXZ;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n { float l = dot(diffuseColor.rgb, vec3(.3,.6,.1)); diffuseColor.rgb = mix(vec3(1.5,1.12,.74)*l, diffuseColor.rgb, clamp((uGreen*250. - length(vXZ-vec2(0.,8.)))/22., 0., 1.)); }'); };
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; scene.add(mesh); return mesh;
  }

  // ---------- far hills: ridged noise worn down by running water ----------
  function buildHills() {
    const G = LOW ? 112 : 160, W = 860, h = new Float32Array(G * G), rn = rng(4242), at = (a, x, y) => a[clamp(y, 0, G - 1) * G + clamp(x, 0, G - 1)];
    const wx = i => (i / (G - 1) - .5) * W, ns = [noise(4, 3), noise(9, 8), noise(19, 15), noise(37, 23)];
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
      let a = 1, s = 0, w = 0; for (const n of ns) { const k = 1 - Math.abs(n[(y * N / G | 0) * N + (x * N / G | 0)] * 2 - 1); s += k * k * a; w += a; a *= .5; }
      const X = wx(x), Z = wx(y), r = Math.hypot(X, Z), rise = clamp((r - 125) / 190, 0, 1), val = clamp(Math.abs(X - riverX(Z)) / 90 - .15, 0, 1); h[y * G + x] = -7 + (s / w) ** 1.7 * 105 * rise * rise * (3 - 2 * rise) * (.25 + .75 * val);
    }
    for (let d = 0; d < (LOW ? 9000 : 26000); d++) {
      let x = rn() * (G - 2), y = rn() * (G - 2), dx = 0, dy = 0, sp = 1, wa = 1, se = 0;
      for (let k = 0; k < 28; k++) {
        const i = x | 0, j = y | 0, u = x - i, q = y - j, a = at(h, i, j), b = at(h, i + 1, j), c = at(h, i, j + 1), e = at(h, i + 1, j + 1), gx = (b - a) * (1 - q) + (e - c) * q, gy = (c - a) * (1 - u) + (e - b) * u, H = a * (1 - u) * (1 - q) + b * u * (1 - q) + c * (1 - u) * q + e * u * q;
        dx = dx * .1 - gx * .9; dy = dy * .1 - gy * .9; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= G - 2 || Y >= G - 2) break;
        const I = X | 0, J = Y | 0, D = mix(mix(at(h, I, J), at(h, I + 1, J), X - I), mix(at(h, I, J + 1), at(h, I + 1, J + 1), X - I), Y - J) - H, cap = Math.min(Math.max(-D, .02), 3) * sp * wa * .35;
        if (se > cap || D > 0) { const t = D > 0 ? Math.min(D, se) : (se - cap) * .3; se -= t; h[j * G + i] += t * .6; h[j * G + i + 1] += t * .2; h[(j + 1) * G + i] += t * .2; } else { const t = Math.min((cap - se) * .3, -D); se += t; h[j * G + i] -= t * .5; h[j * G + i + 1] -= t * .2; h[(j + 1) * G + i] -= t * .2; h[(j + 1) * G + i + 1] -= t * .1; }
        sp = Math.sqrt(Math.max(.1, sp * sp - D * .5)); wa *= .96; x = X; y = Y;
      }
    }
    for (let k = 0; k < 2; k++) { const o = h.slice(); for (let y = 1; y < G - 1; y++) for (let x = 1; x < G - 1; x++) { const i = y * G + x, m = (o[i - 1] + o[i + 1] + o[i - G] + o[i + G]) / 4; h[i] = mix(o[i], m, clamp(Math.abs(o[i] - m) * .12, .12, 1)); } }     // loose rock slides: no needle survives
    const g = new THREE.PlaneGeometry(W, W, G - 1, G - 1); g.rotateX(-Math.PI / 2); for (let i = 0; i < G * G; i++) g.attributes.position.setY(i, h[i]); g.computeVertexNormals();
    const nr = g.attributes.normal, col = new Float32Array(G * G * 3), c = new THREE.Color(), rock = new THREE.Color(0x8c7a64), grass = new THREE.Color(0x55682f);
    for (let i = 0; i < G * G; i++) { const st = nr.getY(i), k = clamp((st - .62) * 4.5 - Math.max(0, h[i] - 40) * .02, 0, 1); c.copy(rock).lerp(grass, k); const x = i % G, y = i / G | 0, cav = clamp(1 + (h[i] - (at(h, x - 1, y) + at(h, x + 1, y) + at(h, x, y - 1) + at(h, x, y + 1)) / 4) * .16, .62, 1.18); col.set([c.r * cav, c.g * cav, c.b * cav], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.position.y = -1; scene.add(m); return m;
  }

  // ---------- trees: branches are grown, leaves are small sprays on cards ----------
  const leafTex = kind => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = rng(kind === 'olive' ? 77 : 33), n = kind === 'olive' ? 120 : 84; g.translate(128, 128);
    for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 104, L = kind === 'olive' ? 30 + r() * 12 : 27 + r() * 15, w = kind === 'olive' ? 5.5 : 10 + r() * 4, k = 170 + r() * 80; g.save(); g.rotate(a); g.translate(d, 0); g.rotate((r() - .5) * 2); const q = g.createLinearGradient(0, -w, 0, w); q.addColorStop(0, `rgb(${k},${k},${k * .9})`); q.addColorStop(.5, `rgb(${k * .8},${k * .8},${k * .7})`); q.addColorStop(1, `rgb(${k * .93},${k * .93},${k * .84})`); g.fillStyle = q; g.beginPath(); g.moveTo(-L / 2, 0); g.quadraticCurveTo(0, -w, L / 2, 0); g.quadraticCurveTo(0, w, -L / 2, 0); g.fill(); g.restore(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 2; return t; };
  const WIND = 'uniform float uT, uGrow;\n', LIT = `\n { vec3 toF = -normalize(vViewPosition); float thru = pow(max(dot(toF, (viewMatrix*vec4(${SUN},0.)).xyz),0.),2.5); reflectedLight.directDiffuse += diffuseColor.rgb*vec3(1.25,1.12,.5)*thru*uThru; }`;
  // both sides of a leaf or blade are lit alike
  const FACE = THREE.ShaderChunk.normal_fragment_begin.replace(/float faceDirection = [^;]+;/, 'float faceDirection = 1.0;');
  const uThru = { value: 1 }, uGrow = { value: 1 }, one = { value: 1 };
  const LODN = LOW ? 26 : HIGH ? 52 : 40, DITH = 'float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }\n';
  const leafMat = (map, grow, cr = U.cr, lod = 0) => { const m = new THREE.MeshLambertMaterial({ map, alphaTest: .3, side: THREE.DoubleSide, vertexColors: true });
    m.onBeforeCompile = s => { s.uniforms.uT = U.t; s.uniforms.uGrow = grow; s.uniforms.uThru = uThru; s.uniforms.uLod = { value: lod }; s.uniforms.uCA = U.ca; s.uniforms.uCB = U.cb; s.uniforms.uCR = cr;
      s.vertexShader = 'varying vec3 vWP; varying float vFd;\n' + WIND + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n { vec4 wq = vec4(transformed,1.);\n#ifdef USE_INSTANCING\n wq = instanceMatrix*wq;\n#endif\n vWP = (modelMatrix*wq).xyz; vFd = 0.;\n#ifdef USE_INSTANCING\n vFd = distance(instanceMatrix[3].xz, cameraPosition.xz);\n#endif\n }').replace('#include <begin_vertex>', '#include <begin_vertex>\n { float ph = position.x*1.3+position.z*1.7;\n#ifdef USE_INSTANCING\n ph += instanceMatrix[3].x*.3+instanceMatrix[3].z*.2;\n#endif\n float w = .5+.5*sin(uT*.6+ph*.12); transformed.x += (sin(uT*1.5+ph*.5)*.05 + sin(uT*4.3+ph*3.)*.018)*position.y*.16*(.5+w); transformed.z += sin(uT*3.7+ph*2.3)*.016*position.y*.16; \n#ifdef USE_INSTANCING\n transformed *= clamp((uGrow*175.-length(instanceMatrix[3].xz))/34.,.001,1.);\n#else\n transformed *= uGrow;\n#endif\n }');
      s.fragmentShader = DITH + 'uniform float uThru,uCR,uLod; uniform vec3 uCA,uCB; varying vec3 vWP; varying float vFd;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n if (uLod > 0. && vFd > uLod + 10.*ign(gl_FragCoord.xy)) discard;\n if (uCR<-.5) {} else if (uCR<.5) { if (distance(vWP,uCA) < 2.4) discard; } else { vec3 d = uCB-uCA; float L = length(d), t = clamp(dot(vWP-uCA,d)/(L*L),0.,1.); float r = distance(vWP,uCA+d*t), lim = 1.5*(1.-smoothstep(.86,1.,t))+(1.-t)*.5; if (r < lim || distance(vWP,uCA) < 3.2) discard; }').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>' + LIT).replace('#include <normal_fragment_begin>', FACE); }; return m; };
  const barkMat = (grow, lod = 0) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: barkMap, normalMap: barkN, normalScale: new THREE.Vector2(1.3, 1.3), roughness: .95, envMapIntensity: .7 }); m.onBeforeCompile = s => { s.uniforms.uT = U.t; s.uniforms.uGrow = grow; s.uniforms.uLod = { value: lod }; s.vertexShader = 'varying float vFd;\n' + WIND + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n transformed *= clamp((uGrow*175.-length(instanceMatrix[3].xz))/34.,.001,1.);\n#else\n transformed *= uGrow;\n#endif\n vFd = 0.;\n#ifdef USE_INSTANCING\n vFd = distance(instanceMatrix[3].xz, cameraPosition.xz);\n#endif'); s.fragmentShader = DITH + 'uniform float uLod; varying float vFd;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n if (uLod > 0. && vFd > uLod + 10.*ign(gl_FragCoord.xy)) discard;'); };  return m; };
  const KIND = {
    broad: { H: 7.5, tr: .3, trunk: .34, limbs: 7, up: .62, len: 2.7, cards: 520, size: 1.55, hue: [.21, .30], sat: .46, li: .25, bark: 0x7a624a, blob: [1.25, .9], leaf: 'oak' },
    olive: { H: 5.6, tr: .34, trunk: .26, limbs: 7, up: .5, len: 2.2, cards: 440, size: 1.35, hue: [.20, .25], sat: .20, li: .32, bark: 0x8a7a66, blob: [1.15, .8], leaf: 'olive' },
    slim: { H: 10, tr: .2, trunk: .12, limbs: 16, up: 1.5, len: 1.1, cards: 560, size: 1.1, hue: [.27, .33], sat: .38, li: .16, bark: 0x6b5542, blob: [.7, 1], leaf: 'olive' },
    know: { H: 8.4, tr: .4, trunk: .3, limbs: 9, up: .6, len: 3.1, cards: 620, size: 1.55, hue: [.09, .16], sat: .52, li: .30, bark: 0x6e5140, blob: [1.25, .9], leaf: 'oak' } };
  const LT = { oak: leafTex('oak'), olive: leafTex('olive') };
  function treeGeo(kind, seed, dens = 1) {
    const K = KIND[kind], r = rng(seed), P = [], NN = [], UV = [], C = [], I = [], lp = [], ln = [], luv = [], lc = [], li = [], tips = [], bark = new THREE.Color(K.bark), Y = new THREE.Vector3(0, 1, 0);
    const limb = (p, dir, L, r0, r1, seg, bend, flare) => { const q = p.clone(), d = dir.clone().normalize(), R = seg > 4 ? 8 : 5, base = P.length / 3; let v0 = 0; for (let i = 0; i <= seg; i++) { const t = i / seg, rad = mix(r0, r1, t) * (flare ? 1 + .9 * Math.exp(-t * 9) : 1), a = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > .9 ? new THREE.Vector3(1, 0, 0) : Y).normalize(), b = new THREE.Vector3().crossVectors(d, a); for (let k = 0; k <= R; k++) { const an = k / R * 6.283, lump = flare ? 1 + .13 * Math.sin(an * 3 + 1) * (1 - t) : 1, nx = a.x * Math.cos(an) + b.x * Math.sin(an), ny = a.y * Math.cos(an) + b.y * Math.sin(an), nz = a.z * Math.cos(an) + b.z * Math.sin(an); P.push(q.x + nx * rad * lump, q.y + ny * rad * lump, q.z + nz * rad * lump); NN.push(nx, ny, nz); UV.push(k / R * 2, v0); const ao = mix(flare ? .55 : .75, 1, Math.min(1, t * 3)) * (.9 + r() * .15); C.push(bark.r * ao, bark.g * ao, bark.b * ao); if (i < seg && k < R) { const o = base + i * (R + 1) + k; I.push(o, o + R + 1, o + 1, o + 1, o + R + 1, o + R + 2); } } q.addScaledVector(d, L / seg); v0 += L / seg * .45; d.x += (r() - .5) * bend; d.z += (r() - .5) * bend; d.y += bend * .12; d.normalize(); } return q; };
    const tH = K.H * (1 - K.trunk) * .72, top = limb(new THREE.Vector3(0, -.15, 0), new THREE.Vector3((r() - .5) * .16, 1, (r() - .5) * .16), tH, K.tr, K.tr * .34, 7, .16, true);
    for (let i = 0; i < K.limbs; i++) { const f = mix(K.trunk, 1, (i + .5) / K.limbs), a = i * 2.4 + r() * .7, s = new THREE.Vector3(top.x * f, tH * f - .1, top.z * f), L = K.len * mix(1.08, .6, f) * (.85 + r() * .3), d = new THREE.Vector3(Math.cos(a), K.up + f * .5, Math.sin(a)), e = limb(s, d, L, K.tr * mix(.46, .3, f), K.tr * .12, 4, .35); tips.push(e, s.clone().lerp(e, .65)); for (let j = 0; j < 2; j++) tips.push(limb(s.clone().lerp(e, .55 + j * .3), d.clone().add(new THREE.Vector3(r() - .5, r() * .5, r() - .5).multiplyScalar(1.7)), L * .55, K.tr * .14, K.tr * .05, 3, .4)); }
    tips.push(top.clone(), top.clone().add(new THREE.Vector3(0, .5, 0)));
    const cen = new THREE.Vector3(); let lo = 1e9, hi = -1e9; tips.forEach(t => { cen.add(t); lo = Math.min(lo, t.y); hi = Math.max(hi, t.y); }); cen.multiplyScalar(1 / tips.length); const n = Math.round(K.cards * dens), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), o = new THREE.Vector3(), nn = new THREE.Vector3(), cr = new THREE.Vector3();
    for (let i = 0; i < n; i++) { const t = tips[i % tips.length], th = r() * 6.283, ph = Math.acos(2 * r() - 1), rad = Math.cbrt(r()) * K.blob[0]; o.set(t.x + Math.sin(ph) * Math.cos(th) * rad, t.y + Math.cos(ph) * rad * K.blob[1] * .8, t.z + Math.sin(ph) * Math.sin(th) * rad); nn.copy(o).sub(cen); nn.y = nn.y * .9 + .7; const out = nn.length(); nn.normalize(); e.set((r() - .5) * 2.2, r() * 6.283, (r() - .5) * 2.2); q.setFromEuler(e); const s = K.size * (.7 + r() * .6) / Math.sqrt(dens), ao = clamp(.34 + .5 * rad / K.blob[0] * .7 + .42 * (o.y - lo) / (hi - lo + 1) + Math.min(out, 3) * .05, .32, 1.1); c.setHSL(mix(K.hue[0], K.hue[1], r()), K.sat, K.li * (.85 + r() * .4)); const b = lp.length / 3; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { cr.set(x * s * .5, y * s * .5, 0).applyQuaternion(q); lp.push(o.x + cr.x, o.y + cr.y, o.z + cr.z); ln.push(nn.x, nn.y, nn.z); luv.push((x + 1) / 2, (y + 1) / 2); lc.push(c.r * ao, c.g * ao, c.b * ao); } li.push(b, b + 1, b + 2, b, b + 2, b + 3); }
    const mk = (p, nr, u, c, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(i); return g; };
    return { wood: mk(P, NN, UV, C, I), leaf: mk(lp, ln, luv, lc, li), tips };
  }
  // one important tree, optionally bearing fruit
  function tree(kind, h, seed, fruit) {
    const K = KIND[kind], t = treeGeo(kind, seed, LOW ? .7 : 1.25), g = new THREE.Group(), s = h / K.H, a = new THREE.Mesh(t.wood, barkMat(one)), b = new THREE.Mesh(t.leaf, leafMat(LT[K.leaf], one, h < 1 ? { value: -1 } : U.cr)); a.castShadow = b.castShadow = a.receiveShadow = true; g.add(a, b);
    if (fruit) { const m = new THREE.MeshStandardMaterial({ color: fruit, roughness: .38, emissive: fruit, emissiveIntensity: .12 }), f = new THREE.InstancedMesh(new THREE.SphereGeometry(.13, 12, 9), m, 34), M = new THREE.Matrix4(), r = rng(seed + 5); for (let i = 0; i < 34; i++) { const p = t.tips[i % t.tips.length], an = r() * 6.283; M.makeTranslation(p.x + Math.cos(an) * K.blob[0] * .95, p.y - .25 - r() * .7, p.z + Math.sin(an) * K.blob[0] * .95); f.setMatrixAt(i, M); } g.add(f); }
    g.scale.setScalar(s); return g;
  }
  // 給一棵樹拍一張照：正投影、不打光（光在圖卡上另算），存成線性的顏色
  function portrait(t, K) {
    const b = new THREE.Box3().setFromBufferAttribute(t.leaf.attributes.position), w = Math.max(b.max.x, -b.min.x, b.max.z, -b.min.z) * 2.04, h = b.max.y + .2, S = LOW ? 128 : 256, rt = new THREE.WebGLRenderTarget(S, Math.round(S * 1.5), { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 2 });
    const sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-w / 2, w / 2, h, 0, -40, 40), old = renderer.getRenderTarget(), c0 = renderer.getClearColor(new THREE.Color()), a0 = renderer.getClearAlpha(), sh = renderer.shadowMap.enabled;
    sc.add(new THREE.Mesh(t.wood, new THREE.MeshBasicMaterial({ vertexColors: true, map: barkMap })), new THREE.Mesh(t.leaf, new THREE.MeshBasicMaterial({ vertexColors: true, map: LT[K.leaf], alphaTest: .3, side: THREE.DoubleSide })));
    renderer.shadowMap.enabled = false; renderer.setClearColor(0, 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(sc, cam); renderer.setRenderTarget(old); renderer.setClearColor(c0, a0); renderer.shadowMap.enabled = sh; return { map: rt.texture, w, h };
  }
  const cardMat = (map, grow) => { const m = new THREE.MeshLambertMaterial({ map, alphaTest: .3, side: THREE.DoubleSide });
    m.onBeforeCompile = s => { s.uniforms.uGrow = grow; s.uniforms.uThru = uThru; s.uniforms.uLod = { value: LODN };
      s.vertexShader = 'uniform float uGrow; varying float vFd;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n if (fract(instanceMatrix[3].x*3.7) > .5) vMapUv.x = 1.-vMapUv.x;').replace('#include <begin_vertex>', '#include <begin_vertex>\n { vec2 o = instanceMatrix[3].xz, e = cameraPosition.xz-o; vFd = length(e); e /= max(vFd,.01); transformed = vec3(e.y*position.x, position.y, -e.x*position.x)*clamp((uGrow*175.-length(o))/34.,.001,1.); }');
      s.fragmentShader = DITH + 'uniform float uThru,uLod; varying float vFd;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n if (vFd < uLod + 10.*ign(gl_FragCoord.xy)) discard;').replace('#include <map_fragment>', 'vec4 sm = texture2D(map, vMapUv); sm.rgb /= max(sm.a,.06); sm.a = min(1.,sm.a*1.35); diffuseColor *= sm;').replace('#include <normal_fragment_begin>', 'vec3 normal = normalize((viewMatrix*vec4(0.,.55,0.,0.)).xyz + vec3((vMapUv.x-.5)*1.7,(vMapUv.y-.55)*1.1,.55)); vec3 nonPerturbedNormal = normal;').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>' + LIT); }; return m; };
  // the wood around: a few grown trees, each drawn many times; the near ones whole, the far ones as pictures of themselves
  const WOODS = []; let lx = 1e9, lz = 1e9;
  function forest(list) {
    const out = [], by = {}, q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), I = new THREE.Quaternion(); list.forEach(t => { const k = t.kind + t.v; (by[k] = by[k] || []).push(t); });
    for (const k in by) {
      const L = by[k], K = KIND[L[0].kind], t = treeGeo(L[0].kind, 100 + L[0].v * 57, LOW ? .42 : HIGH ? 1 : .72), pic = portrait(t, K), cap = Math.min(L.length, 90), im = [[t.wood, barkMat(uGrow, LODN)], [t.leaf, leafMat(LT[K.leaf], uGrow, U.cr, LODN)]].map(([g, m]) => { const x = new THREE.InstancedMesh(g, m, cap); x.castShadow = true; x.setColorAt(0, new THREE.Color(1, 1, 1)); return x; });
      const g = new THREE.PlaneGeometry(pic.w, pic.h); g.translate(0, pic.h / 2, 0); const far = new THREE.InstancedMesh(g, cardMat(pic.map, uGrow), L.length); far.setColorAt(0, new THREE.Color(1, 1, 1));
      const T = L.map(p => { q.setFromAxisAngle(Y, p.ry); const at = new THREE.Vector3(p.x, ground(p.x, p.z) - .05, p.z), s = new THREE.Vector3(p.s, p.s * (p.sy || 1), p.s), w = .86 + (p.ry % 1) * .28; return { x: p.x, z: p.z, a: new THREE.Matrix4().compose(at, q, s), b: new THREE.Matrix4().compose(at, I, s), c: new THREE.Color(w, w, w * .97) }; });
      for (const m of [...im, far]) { m.frustumCulled = false; scene.add(m); out.push(m); } WOODS.push({ T, im, far, cap });
    }
    lx = 1e9; return out;
  }
  // 人走動兩公尺多才重排一次：近的進真樹那一組，遠的進圖卡那一組，中間十公尺兩邊都有
  function lod(x, z) {
    if (Math.hypot(x - lx, z - lz) < 2.4) return; lx = x; lz = z;
    for (const w of WOODS) { let n = 0, f = 0; for (const t of w.T) { const d = Math.hypot(t.x - x, t.z - z); if (d < LODN + 13 && n < w.cap) { for (const m of w.im) { m.setMatrixAt(n, t.a); m.setColorAt(n, t.c); } n++; } if (d > LODN - 3) { w.far.setMatrixAt(f, t.b); w.far.setColorAt(f++, t.c); } }
      for (const [m, c] of [[w.im[0], n], [w.im[1], n], [w.far, f]]) { m.count = c; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } }
  }

  // ---------- grass and flowers: a patch that travels with the walker, planted on the same ground formula ----------
  const HG = `float sst(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);} float rvx(float z){return 36.+8.*sin(z*.04);}
    float gnd(vec2 p){ float h=(1.3*sin(p.x*.05)*cos(p.y*.045)+.6*sin(p.x*.11+1.3)*sin(p.y*.09+.7))*sst(13.,42.,length(p-vec2(${home.x.toFixed(1)},${home.y.toFixed(1)}))); float d=abs(p.x-rvx(p.y)); h*=sst(7.,26.,d); if(d<9.5) h-=sst(0.,9.5,9.5-d)*2.5; return h; }\n`;
  function patch(geo, count, R, mat, extra) {
    const g = new THREE.InstancedBufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); const r = rng(9), a = new Float32Array(count * 4); for (let i = 0; i < count; i++) a.set([r() * 2 * R, r() * 2 * R, r(), r()], i * 4); g.setAttribute('aO', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = count;
    mat.onBeforeCompile = s => { s.uniforms.uT = U.t; s.uniforms.uFoot = U.foot; s.uniforms.uFeet = U.feet; s.uniforms.uMow = U.mow; s.uniforms.uGreen = U.green; s.uniforms.uThru = uThru;
      s.vertexShader = 'uniform float uT,uGreen; uniform vec2 uFoot; uniform vec4 uFeet[10]; uniform vec3 uMow[6]; attribute vec4 aO; varying vec3 vTone;\n' + HG + s.vertexShader.replace('#include <begin_vertex>', `vec2 gp = uFoot + mod(aO.xy - uFoot, ${(2 * R).toFixed(1)}) - ${R.toFixed(1)}; float gh = gnd(gp), far = length(gp-uFoot);
        float ca=cos(aO.z*6.283), sa=sin(aO.z*6.283); vec3 q = position; q.xz = mat2(ca,sa,-sa,ca)*q.xz; float sz = (.62+aO.w*.75)*(1.-smoothstep(${(R * .62).toFixed(1)},${R.toFixed(1)},far))*clamp((uGreen*250.-length(gp-vec2(0.,8.)))/22.,0.,1.)*step(-.32,gh)*smoothstep(7.4,9.6,abs(gp.x-rvx(gp.y)));
        float gust = sin(uT*1.1+gp.x*.22+gp.y*.17)*.5+.5; float bend = position.y*position.y*(sin(uT*2.3+gp.x*.9+gp.y*.7)*.35+gust*.75)*.55; for (int i = 0; i < 6; i++) if (uMow[i].z > 0.) sz *= smoothstep(uMow[i].z*.86, uMow[i].z, length(gp-uMow[i].xy)); q *= sz; float pr = 0.; vec2 pd = vec2(0.); for (int i = 0; i < 10; i++) { vec2 dd = gp-uFeet[i].xy; float k = (1.-smoothstep(uFeet[i].z*.35, uFeet[i].z, length(dd)))*uFeet[i].w; if (k > pr) { pr = k; pd = dd/max(length(dd),.05); } } bend *= 1.-pr; q.xz += pd*q.y*pr*.95; q.y *= 1.-.84*pr; q.x += bend*sz; q.z += bend*sz*.4; vec3 transformed = vec3(gp.x+q.x, gh-.02+q.y, gp.y+q.z); ${extra}`);
      s.fragmentShader = 'uniform float uThru; varying vec3 vTone;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= vTone;').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>' + LIT).replace('#include <normal_fragment_begin>', FACE); };
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.receiveShadow = !LOW; scene.add(m); return m;
  }
  function meadow() {
    const P = [], Nn = [], C = [], I = [], r = rng(31), B = LOW ? 5 : 8; for (let b = 0; b < B; b++) { const a = r() * 6.283, d = r() * .3, ox = Math.cos(a) * d, oz = Math.sin(a) * d, f = r() * 6.283, w = .006 + r() * .005, h = .13 + r() * .19, le = .06 + r() * .13, cx = Math.cos(f), cz = Math.sin(f), o = P.length / 3; for (const [t, k] of [[0, 1], [.5, .8], [1, 0]]) for (const s of k ? [-1, 1] : [0]) { P.push(ox + cx * w * k * s - cz * le * t * t, h * t, oz + cz * w * k * s + cx * le * t * t); Nn.push(-cz * .25, 1, cx * .25); const ao = .6 + .46 * t; C.push(ao, ao, ao * .92); } I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I);
    const TONE = 'float nz = sin(gp.x*.31+sin(gp.y*.27)*2.)*cos(gp.y*.23)*.5+.5, old = smoothstep(.86,1.06,sin(gp.x*.17+4.)*cos(gp.y*.13+gp.x*.05)*.5+.5+aO.z*.18); vTone = mix(mix(vec3(.20,.29,.055), vec3(.40,.43,.12), clamp(nz*.6+aO.w*.45,0.,1.)), vec3(.62,.50,.25), old*.6);';
    const n = LOW ? 3600 : HIGH ? 22000 : 12000, a = patch(g, n, LOW ? 15 : HIGH ? 28 : 22, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), TONE);
    // 底下一層：畫着一叢草的圖卡，三片交叉。真草葉立在上面，看起來一樣厚，三角形少得多；圖卡鋪得比真草遠一倍
    const cg = document.createElement('canvas'); cg.width = 256; cg.height = 128; const x2 = cg.getContext('2d'); for (let i = 0; i < 74; i++) { const x = 20 + r() * 216, h = (46 + r() * 76) * (1 - .35 * Math.abs(x / 128 - 1)), l = (r() - .5) * 60, w = 1.5 + r() * 1.7, v = 175 + r() * 80, q = x2.createLinearGradient(0, 128, 0, 128 - h); q.addColorStop(0, `rgb(${v * .8},${v * .8},${v * .74})`); q.addColorStop(1, `rgb(${v},${v},${v * .92})`); x2.fillStyle = q; x2.beginPath(); x2.moveTo(x - w, 128); x2.quadraticCurveTo(x + l * .15, 128 - h * .6, x + l, 128 - h); x2.quadraticCurveTo(x + l * .15 + w * 1.6, 128 - h * .5, x + w, 128); x2.fill(); }
    { const d = x2.getImageData(0, 0, 256, 128); for (let i = 0; i < d.data.length; i += 4) if (d.data[i + 3] < 8) { d.data[i] = d.data[i + 1] = 200; d.data[i + 2] = 180; } x2.putImageData(d, 0, 0); }
    const ct = new THREE.CanvasTexture(cg); ct.colorSpace = THREE.SRGBColorSpace; const qp = [], qn = [], qu = [], qc = [], qi = []; for (let k = 0; k < 3; k++) { const an = k * 1.047, cx = Math.cos(an) * .3, cz = Math.sin(an) * .3, o = qp.length / 3; for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { qp.push(cx * u, v * .25, cz * u); qn.push(0, 1, 0); qu.push((u + 1) / 2, v); const c = .9 + .2 * v; qc.push(c, c, c); } qi.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    const gc = new THREE.BufferGeometry(); for (const [k, v, m] of [['position', qp, 3], ['normal', qn, 3], ['uv', qu, 2], ['color', qc, 3]]) gc.setAttribute(k, new THREE.Float32BufferAttribute(v, m)); gc.setIndex(qi);
    const base = patch(gc, LOW ? 1100 : HIGH ? 9000 : 4600, LOW ? 24 : HIGH ? 52 : 40, new THREE.MeshLambertMaterial({ map: ct, alphaTest: .34, vertexColors: true, side: THREE.DoubleSide }), TONE + ' vTone *= 1.3;');
    // flowers of the field: five petals and a centre
    const fp = [], fn = [], fc = [], fi = []; const pet = (x0, y0, z0, x1, y1, z1, x2, y2, z2, k) => { const o = fp.length / 3; fp.push(x0, y0, z0, x1, y1, z1, x2, y2, z2); for (let i = 0; i < 3; i++) { fn.push(0, 1, 0); fc.push(...k); } fi.push(o, o + 1, o + 2); };
    pet(-.004, 0, 0, .004, 0, 0, 0, .3, 0, [.12, .3, .06]); for (let i = 0; i < 5; i++) { const q = i * 1.2566, w = .42; pet(0, .3, 0, Math.cos(q - w) * .045, .315, Math.sin(q - w) * .045, Math.cos(q + w) * .045, .315, Math.sin(q + w) * .045, [1, 1, 1]); } pet(-.012, .312, -.008, .012, .312, -.008, 0, .318, .013, [1.4, 1, .15]);
    const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3)); f.setAttribute('normal', new THREE.Float32BufferAttribute(fn, 3)); f.setAttribute('color', new THREE.Float32BufferAttribute(fc, 3)); f.setIndex(fi);
    const b = patch(f, LOW ? 260 : 900, LOW ? 13 : 19, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 'float cl = sin(gp.x*.23+1.)*sin(gp.y*.19); transformed.y -= step(cl,-.05)*2.; vTone = position.y<.29 ? vec3(1.) : aO.w<.4 ? vec3(.95,.93,.86) : aO.w<.7 ? vec3(.95,.68,.15) : vec3(.58,.32,.75);');
    return { meshes: [a, b, base], get count() { return a.geometry.instanceCount; }, set count(k) { a.geometry.instanceCount = k; base.geometry.instanceCount = Math.ceil(base.geometry.instanceCount * .6); } };
  }

  // ---------- water: a spectrum of waves (long ones run faster), Fresnel reflection of the sky, the sun's glitter ----------
  const waves = (() => { const r = rng(17), o = []; for (let i = 0; i < 7; i++) { const L = 13 * .6 ** i, k = 6.283 / L, a = .4 + (r() - .5) * 1.7; o.push(`w(p,vec2(${(Math.cos(a) * k).toFixed(4)},${(Math.sin(a) * k).toFixed(4)}),${Math.sqrt(9.8 * k).toFixed(3)},${(L * .0085).toFixed(4)},g);`); } return o; })();
  const WAVE = `uniform float uT; float hh; void w(vec2 p, vec2 k, float o, float a, inout vec2 g){ float f = dot(p,k)-o*uT; hh += a*sin(f); g += k*a*cos(f); }\n vec2 sea(vec2 p){ vec2 g = vec2(0.); hh = 0.; ${waves.join(' ')} return g; }\n`;
  function water(river) {
    let g; if (river) { const p = [], u = [], ix = [], M = 80; for (let i = 0; i <= M; i++) { const z = -160 + i * 4, x = riverX(z); p.push(x - 7.6, -1.05, z, x + 7.6, -1.05, z); u.push(-1, z, 1, z); if (i < M) { const a = i * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } } g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); }
    else { const S = LOW ? 70 : 120; g = new THREE.PlaneGeometry(2, 2, S, S); g.rotateX(-Math.PI / 2); const p = g.attributes.position, q = x => Math.sign(x) * Math.abs(x) ** 2.6 * 640; for (let i = 0; i < p.count; i++) p.setXYZ(i, q(p.getX(i)), 0, q(p.getZ(i)) + 11); }
    const m = new THREE.ShaderMaterial({ transparent: true, fog: true, side: THREE.DoubleSide, uniforms: { fogColor: { value: new THREE.Color() }, fogDensity: { value: 0 }, fogNear: { value: 0 }, fogFar: { value: 1 }, uT: U.t, uLum: U.lum, uSun: U.sun, uHaze: U.haze, uN: { value: cloudT } },
      vertexShader: WAVE + '#include <fog_pars_vertex>\n varying vec3 vW; varying vec2 vU; void main(){ vec4 wp = modelMatrix*vec4(position,1.); vU = uv; ' + (river ? '' : 'sea(wp.xz); wp.y += hh*exp(-length(wp.xz-cameraPosition.xz)*.018);') + ' vW = wp.xyz; vec4 mvPosition = viewMatrix*wp; gl_Position = projectionMatrix*mvPosition;\n#include <fog_vertex>\n }',
      fragmentShader: WAVE + `uniform float uLum,uSun; uniform vec3 uHaze; uniform sampler2D uN; varying vec3 vW; varying vec2 vU;\n#include <fog_pars_fragment>
        void main(){ vec3 V = cameraPosition - vW; float D = length(V); V /= D; vec2 g = sea(${river ? 'vW.xz*1.6' : 'vW.xz'})*${river ? '.42' : '1.'}; vec2 fl = vec2(uT*.012, uT*${river ? '.05' : '.02'}); g += ((texture2D(uN, vW.xz*.09+fl).rg + texture2D(uN, vW.zx*.21-fl*1.4).gr) - 1.)*.55; g *= 1./(1.+D*.022);
          vec3 n = normalize(vec3(-g.x,1.,-g.y)); float F = .02+.98*pow(1.-max(dot(n,V),0.),5.); vec3 R = reflect(-V,n); R.y = abs(R.y);
          vec3 sky = mix(uHaze, vec3(.22,.40,.64)*uLum, pow(smoothstep(0.,.7,R.y),.6)); float s = max(dot(R,${SUN}),0.); vec3 deep = ${river ? 'vec3(.10,.27,.25)' : 'vec3(.035,.13,.19)'}*(uLum*1.05);
          vec3 c = mix(deep + vec3(.05,.16,.13)*uLum*pow(max(dot(-V,${SUN}),0.),3.)*uSun, sky, clamp(F*1.05,0.,1.)) + vec3(1.,.86,.6)*uSun*uLum*(pow(s,420.)*1.6+pow(s,40.)*.16); float a = ${river ? 'mix(.72,.97,F)*(1.-smoothstep(.80,1.,abs(vU.x)))' : 'mix(.94,1.,F)'};
          ${river ? 'float e = smoothstep(.52,.72,abs(vU.x)+(texture2D(uN,vW.xz*.16+fl*2.).g-.5)*.3); c = mix(c, vec3(.86,.9,.88)*uLum, e*.34);' : ''} gl_FragColor = vec4(c,a);\n#include <fog_fragment>\n }` });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; scene.add(mesh); return mesh;
  }

  // ---------- shafts of light between the trees, motes in the air, mist over the water ----------
  function shafts(list) {
    const p = [], c = [], u = [], ix = [], ph = []; list.forEach(([x, z, w], i) => { const b = p.length / 3, y = ground(x, z) - .4; for (const [s, t] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(x, y, z); c.push(s * w, t * 24); u.push(s, t); ph.push(i * 1.7); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aC', new THREE.Float32BufferAttribute(c, 2)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('aP', new THREE.Float32BufferAttribute(ph, 1)); g.setIndex(ix);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: U.t, uSun: U.sun, uLum: U.lum },
      vertexShader: `attribute vec2 aC; attribute float aP; varying vec2 vU; varying float vA; uniform float uT; void main(){ vec3 a = position + ${SUN}*aC.y, side = normalize(cross(${SUN}, cameraPosition-a)); vec3 w = a + side*aC.x*(1.+uv.y*.5); vU = uv; vec3 L = normalize(position-cameraPosition); vA = (.65+.35*sin(uT*.35+aP))*smoothstep(3.,11.,length(position.xz-cameraPosition.xz))*(.25+.75*pow(max(dot(L,${SUN}),0.),1.5)); gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader: 'varying vec2 vU; varying float vA; uniform float uSun,uLum; void main(){ float e = 1.-vU.x*vU.x; gl_FragColor = vec4(vec3(1.,.86,.58)*e*e*smoothstep(0.,.12,vU.y)*(1.-smoothstep(.35,1.,vU.y))*vA*uSun*uLum*.17,1.); }' })); m.frustumCulled = false; m.renderOrder = 5; scene.add(m); return m;
  }
  function air() {
    const n = LOW ? 70 : 240, r = rng(3), p = Float32Array.from({ length: n * 3 }, r), s = Float32Array.from({ length: n }, r), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: U.t, uSun: U.sun, uLum: U.lum, uGreen: U.green, uPx: { value: renderer.getPixelRatio() } },
      vertexShader: `attribute float aS; uniform float uT,uPx; varying float vA; void main(){ vec3 b = vec3(18.,6.,18.), q = position*b + vec3(uT*.22+sin(uT*.5+aS*20.)*.4, sin(uT*.4+aS*30.)*.3, uT*.1); q = cameraPosition + mod(q-cameraPosition, b) - b*.5; vec4 mv = viewMatrix*vec4(q,1.); vec3 L = normalize(q-cameraPosition); vA = (.08+.92*pow(max(dot(L,${SUN}),0.),2.))*(.4+.6*sin(uT*1.3+aS*50.)*sin(uT*1.3+aS*50.))*smoothstep(.4,1.5,-mv.z)*(1.-smoothstep(6.,9.,-mv.z)); gl_PointSize = uPx*(6.+aS*8.)/max(-mv.z,.5); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: 'varying float vA; uniform float uSun,uLum,uGreen; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(vec3(1.,.9,.62)*pow(max(1.-d,0.),2.)*vA*uSun*uLum*uGreen*.42,1.); }' })); m.frustumCulled = false; m.renderOrder = 6; scene.add(m); return m;
  }
  // tongues of fire (the flaming sword)
  function flame(h = 3.6, n = 90) {
    const r = rng(8), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from({ length: n * 3 }, r), 3));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: U.t, uPx: { value: renderer.getPixelRatio() } }, vertexShader: `uniform float uT,uPx; varying float vL; void main(){ float l = fract(position.y+uT*(.5+position.x*.5)); vL = l; float y = (position.z-.5)*${h.toFixed(1)}; vec4 mv = modelViewMatrix*vec4(sin(uT*6.+position.x*40.)*.12*l, y+l*.9, cos(uT*5.+position.x*31.)*.12*l, 1.); gl_PointSize = uPx*230.*(1.-l*.6)/max(-mv.z,1.); gl_Position = projectionMatrix*mv; }`, fragmentShader: 'varying float vL; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(mix(vec3(1.,.72,.25),vec3(.95,.22,.04),vL)*pow(max(1.-d,0.),2.)*(1.-vL)*.5,1.); }' })); m.frustumCulled = false; return m;
  }
  const blobT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(10,16,4,.62)'); r.addColorStop(.5, 'rgba(10,16,4,.3)'); r.addColorStop(1, 'rgba(10,16,4,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  // the soft dark where a body meets the ground
  const contact = (w, l) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), new THREE.MeshBasicMaterial({ map: blobT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = .05; return m; };

  const day = new THREE.Color(0xd9dcd8), warm = new THREE.Color(0xe9d8bd), white = new THREE.Color(0xf4f6ff), gold = new THREE.Color(0xffdca6);
  return { HAZE, SUN, grain, clear, U, MOWN, uGrow, dome, buildGround, buildHills, tree, forest, lod, meadow, water, shafts, air, flame, contact, bakeSky,
    // called every frame with the state of the world: { lum, sun, clouds, green }
    step(dt, t, W, fog, sun, hemi, px, pz) {
      U.t.value = t; U.lum.value = W.lum; U.sun.value = W.sun; U.cloud.value = W.clouds; U.green.value = W.green; uGrow.value = Math.max(.001, W.grow); U.foot.value.set(px, pz); { let n = 0; for (const m of MOWN) if (n < 6 && m.g.visible && Math.hypot(m.g.position.x - px, m.g.position.z - pz) < 60) U.mow.value[n++].set(m.g.position.x, m.g.position.z, m.r); while (n < 6) U.mow.value[n++].z = -1; } uThru.value = .62 * W.lum * W.sun; dome.position.set(px, 0, pz);
      fog.color.copy(day).lerp(warm, W.sun).multiplyScalar(Math.max(.03, W.lum)); fog.color.getRGB(U.haze.value, THREE.SRGBColorSpace); fog.density = W.fog;
      sun.color.copy(white).lerp(gold, W.sun); sun.intensity = (2.1 + 1.5 * W.sun) * W.lum; hemi.intensity = 1.05 * Math.max(.09, W.lum); scene.environmentIntensity = .75 * Math.max(.05, W.lum);
    } };
}
