/* 讓人活着：呼吸、重心輕輕換、眼睛和頭會跟着說話的人和旁邊的人；鏡頭停下來時也慢慢往前推，帶一點手持的浮動。 */
import * as THREE from 'three';
const CALM = { Idle: 1, Sitting_Idle: .8, Idle_Talking: .5, Crouch_Idle: .5, Walk: .35, Walk_Formal: .35, Jog_Fwd: .1 }, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export function makeLife({ ACT, P, camera, ground }) {
  let talker = null, tU = 0, T = 0, push = 0, still = 0; const v = new THREE.Vector3(), w = new THREE.Vector3();
  const bones = o => o.lf || (o.lf = { ph: Math.random() * 6.28, sp: .85 + Math.random() * .3, y: 0, x: 0, e: 0, s1: o.an.bone(/DEF-?spine.?001$/i), s2: o.an.bone(/DEF-?spine.?003$/i), n: o.an.bone(/DEF-?neck$/i), h: o.an.bone(/DEF-?head$/i), le: o.an.eye && o.an.eye('LeftEye'), re: o.an.eye && o.an.eye('RightEye'), nx: 0 });
  function near(k, o) { let b = null, d = 5; for (const n in ACT) { const q = ACT[n]; if (n === k || !q.an || !q.g.visible || q.wild || q.hid || q.down) continue; const r = Math.hypot(q.g.position.x - o.g.position.x, q.g.position.z - o.g.position.z); if (r < d && r > .3) { const a = Math.abs(wrap(Math.atan2(q.g.position.x - o.g.position.x, q.g.position.z - o.g.position.z) - o.g.rotation.y)); if (a < 1.5) { d = r; b = q; } } } return b; }
  return {
    says(k, ms) { talker = k; tU = T + ms / 1000; },
    shot() { still = 0; }, rest(dt) { still += dt; },
    step(dt) {
      T += dt; if (T > tU) talker = null;
      for (const k in ACT) {
        const o = ACT[k]; if (!o.an || !o.an.neo || !o.g.visible) continue; const f = bones(o), t = T * f.sp + f.ph, run = !(o.down || Math.abs(o.g.rotation.x) > .3 || Math.abs(o.g.rotation.z) > .3), c = run ? CALM[o.an.cur] || 0 : 0; f.c = (f.c || 0) + (c - (f.c || 0)) * Math.min(1, dt * 4); const g = f.c;
        if (g < .02 || !f.h) continue; const br = Math.sin(t * 1.5);
        if (f.s1) { f.s1.rotateZ(Math.sin(t * .37) * .022 * g); f.s1.rotateX(Math.sin(t * .29 + 1) * .012 * g); } if (f.s2) f.s2.rotateX(-br * .016 * g);
        // 看哪裏：有人說話就看他；自己說話就看對面的人；不然偶爾看看旁邊
        if (T > f.nx) { f.nx = T + 1.6 + Math.random() * 2.6; f.idle = Math.random() < .72 ? near(k, o) : null; f.oy = (Math.random() - .5) * .5; f.ox = (Math.random() - .5) * .12; } const q = talker && talker !== k && ACT[talker] ? ACT[talker] : f.idle; let ty = f.oy || 0, tx = f.ox || 0;
        if (q && q.g.visible) { const dx = q.g.position.x - o.g.position.x, dz = q.g.position.z - o.g.position.z, d = Math.hypot(dx, dz), a = wrap(Math.atan2(dx, dz) - o.g.rotation.y); if (d < 12 && Math.abs(a) < 1.9) { ty = clamp(a, -.95, .95); const hq = (q.g.scale.y || 1) * (q.an && /Sitting|Crouch/.test(q.an.cur) || q.down ? .8 : 1.6), ho = (o.g.scale.y || 1) * (/Sitting|Crouch/.test(o.an.cur) ? .9 : 1.6); tx = clamp(Math.atan2(ho + o.g.position.y - hq - q.g.position.y, Math.max(.6, d)), -.35, .5); } }
        f.y += (ty - f.y) * Math.min(1, dt * 3.4); f.x += (tx - f.x) * Math.min(1, dt * 3); const nod = talker === k ? Math.sin(T * 5.3) * .035 + Math.sin(T * 3.1) * .03 : 0, m = o.bow ? .25 : 1;
        if (f.n) { f.n.rotateY(f.y * .38 * g * m); f.n.rotateX(f.x * .35 * g * m); } f.h.rotateY(f.y * .5 * g * m + Math.sin(t * .8) * .012); f.h.rotateX((f.x * .55 + nod) * g * m);
      }
      // 鏡頭
      if (P.lock && P.cine) { push += ((still > .25 ? 1 : 0) - push) * Math.min(1, dt * (still > .25 ? .16 : 1.6)); w.subVectors(P.lock.at, camera.position); const d = w.length(); w.normalize(); camera.position.addScaledVector(w, push * Math.min(.45, d * .085)); v.set(-w.z, 0, w.x); const a = Math.min(.02, d * .004); camera.position.addScaledVector(v, (Math.sin(T * .7) + Math.sin(T * 1.31 + 2) * .5) * a); camera.position.y = Math.max(ground(camera.position.x, camera.position.z) + .25, camera.position.y + (Math.sin(T * .9 + 1) + Math.sin(T * 1.7) * .4) * a * .7); camera.lookAt(P.lock.at); } else push = 0;
    },
  };
}
