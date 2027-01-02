// 十秒環景影片：在使用者的手機上，把模型轉一圈，一格一格畫好、壓成 MP4。全部在本機作，不上傳。
// 先用 WebCodecs（不受手機快慢影響，每支都是整整十秒）；瀏覽器沒有的話，改用即時錄影。
import { Muxer, ArrayBufferTarget } from './mp4-muxer.js';
const FPS = 30, SEC = 10, N = FPS * SEC, BAR = .13, TAU = Math.PI * 2, wait = ms => new Promise(r => setTimeout(r, ms));
async function codec(sizes) {
  if (!self.VideoEncoder || !self.VideoFrame) return null;
  for (const [width, height, bitrate] of sizes) for (const c of ['avc1.640028', 'avc1.4d0028', 'avc1.42e028', 'avc1.42e01f']) { const config = { codec: c, width, height, bitrate, framerate: FPS, avc: { format: 'avc' } }; try { if ((await VideoEncoder.isConfigSupported(config)).supported) return config; } catch { /* 換下一種 */ } }
  return null;
}
const tilt = c => { c.updateMatrixWorld(); return Math.asin(Math.max(-1, Math.min(1, c.matrixWorld.elements[9]))); };      // 鏡頭往下看幾度
// 每一支模型轉動的快慢不同，先轉一點點量量看；鏡頭抬到往下看 30 度上下，鄰房才不會擋住。回傳每一格要轉多少
export function aim(H) {
  const t0 = tilt(H.camera), want = .52; H.turn(0, 10); const up = (tilt(H.camera) - t0) / 10; H.turn(0, -10);
  if (Math.abs(up) > 1e-5 && t0 < want) H.turn(0, (want - t0) / up);
  const a0 = angle(H.camera); H.turn(10); let k = angle(H.camera) - a0; k = Math.atan2(Math.sin(k), Math.cos(k)) / 10; H.turn(-10); if (Math.abs(k) < 1e-5) throw Error('no-turn');
  return -TAU / N / Math.abs(k) * Math.sign(k);
}
// 整棟的大小：平的（地面、馬路）和特別大的（天空）不算
function bounds(scene) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; scene.updateMatrixWorld(true);
  const shown = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  scene.traverse(o => {
    if (!o.isMesh || !shown(o)) return; let b; if (o.isInstancedMesh) { if (!o.boundingBox) o.computeBoundingBox(); b = o.boundingBox; } else { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); b = o.geometry.boundingBox; } if (!b || !Number.isFinite(b.min.x)) return;
    const e = o.matrixWorld.elements, l = [1e9, 1e9, 1e9], h = [-1e9, -1e9, -1e9]; for (let n = 0; n < 8; n++) { const x = n & 1 ? b.max.x : b.min.x, y = n & 2 ? b.max.y : b.min.y, z = n & 4 ? b.max.z : b.min.z; for (let k = 0; k < 3; k++) { const v = e[k] * x + e[k + 4] * y + e[k + 8] * z + e[k + 12]; l[k] = Math.min(l[k], v); h[k] = Math.max(h[k], v); } }
    if (h[1] - l[1] < .4 || Math.max(h[0] - l[0], h[2] - l[2], h[1] - l[1]) > 180) return; for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], l[k]); hi[k] = Math.max(hi[k], h[k]); }
  });
  return lo[0] > hi[0] ? null : [lo, hi];
}
// 周圍還有整片山林的，模型自己用 window.hallBox = [[x,y,z],[x,y,z]] 說主體在哪裏
// 繞着整棟轉：從現在看的正面開始，往下看 27 度；每個角度都剛好裝得下，遠近平順變化。回傳 at(0～1)，正面轉得慢、背面轉得快
export function orbit(H) {
  const c = H.camera, B = window.hallBox || bounds(H.scene); if (!B) throw Error('no-model'); c.updateMatrixWorld(); const e = c.matrixWorld.elements, face = Math.atan2(e[8], e[10]), el = .47, mid = B[0].map((v, k) => (v + B[1][k]) / 2), half = B[0].map((v, k) => (B[1][k] - v) / 2);
  c.fov = Math.max(26, Math.min(40, c.fov)); const tv = Math.tan(c.fov * Math.PI / 360) * .9, th = tv * c.aspect, M = 90;
  const need = a => { const S = Math.sin(a), C = Math.cos(a), s = Math.sin(el), k = Math.cos(el); let d = 0; for (let n = 0; n < 8; n++) { const x = half[0] * (n & 1 ? 1 : -1), y = half[1] * (n & 2 ? 1 : -1), z = half[2] * (n & 4 ? 1 : -1), f = (x * S + z * C) * k + y * s, r = Math.abs(x * C - z * S), u = Math.abs(y * k - (x * S + z * C) * s); d = Math.max(d, f + r / th, f + u / tv); } return d; };
  const D = Array.from({ length: M }, (_, i) => need(face + i / M * TAU)), W = [...Array(17).keys()].map(i => i - 8), wide = D.map((_, i) => Math.max(...W.map(w => D[(i + w + M) % M]))), soft = wide.map((_, i) => W.reduce((t, w) => t + wide[(i + w + M) % M], 0) / W.length);
  const fog = H.scene.fog, most = Math.max(...soft); if (fog && fog.far) { fog.near = Math.max(fog.near, most + 15); fog.far = Math.max(fog.far, most * 1.7 + 30); }
  c.near = .1; c.far = Math.max(c.far, Math.max(...soft) * 4); c.updateProjectionMatrix();
  return p => { const t = p * TAU - .5 * Math.sin(p * TAU), i = t / TAU * M, n = Math.floor(i), d = soft[n % M] + (soft[(n + 1) % M] - soft[n % M]) * (i - n), a = face + t; c.position.set(mid[0] + Math.sin(a) * Math.cos(el) * d, mid[1] + Math.sin(el) * d, mid[2] + Math.cos(a) * Math.cos(el) * d); c.lookAt(mid[0], mid[1], mid[2]); H.paint(); };
}
export async function film({ name, place, say, stopped }) {
  const H = window.hallFilm, d = document; if (!H) throw Error('no-model');
  const logo = new Image(); logo.src = '/lamp/192.png'; await logo.decode().catch(() => {});
  // 從「全景」開始轉，作完回到原來看的地方
  const B = [...d.querySelectorAll('footer button')].filter(b => !b.classList.contains('h-light')), was = B.find(b => b.getAttribute('aria-pressed') === 'true'); B[0] && B[0].click();
  const conf = await codec([[1080, 1344, 7e6], [720, 896, 4e6]]), W = conf ? conf.width : 720, HH = conf ? conf.height : 896, bar = Math.round(HH * BAR / 2) * 2, top = HH - bar;
  const cv = d.createElement('canvas'); cv.width = W; cv.height = HH; const g = cv.getContext('2d', { alpha: false }), u = W / 1080;
  const fit = (t, x, y, max, size, font, color) => { do { g.font = font.replace('$', Math.round(size * u)); size -= 2; } while (g.measureText(t).width > max && size > 20); g.fillStyle = color; g.fillText(t, x, y); };
  const foot = () => { g.fillStyle = '#fffdf8'; g.fillRect(0, top, W, bar); g.fillStyle = '#e9b53c'; g.fillRect(0, top, W, 5 * u); g.textBaseline = 'middle'; g.textAlign = 'left'; const m = top + bar / 2; fit(name, 44 * u, m - 26 * u, 610 * u, 54, '700 $px "Noto Serif TC","Songti TC",serif', '#8a5b00'); fit(place, 44 * u, m + 38 * u, 610 * u, 30, '$px system-ui', '#4c6575'); g.drawImage(logo, 690 * u, m - 42 * u, 84 * u, 84 * u); fit('看見金燈臺', 792 * u, m - 20 * u, 260 * u, 38, '700 $px system-ui', '#1f3b4d'); fit('3D 重建，部分推估', 792 * u, m + 28 * u, 260 * u, 25, '$px system-ui', '#4c6575'); };
  H.start(W, top);
  try {
    const at = orbit(H), draw = () => { g.drawImage(H.canvas, 0, 0, W, top); };
    foot();
    if (conf) {
      let bad = null; const target = new ArrayBufferTarget(), mux = new Muxer({ target, video: { codec: 'avc', width: W, height: HH, frameRate: FPS }, fastStart: 'in-memory' }), enc = new VideoEncoder({ output: (c, m) => mux.addVideoChunk(c, m), error: e => { bad = e; } });
      enc.configure(conf);
      for (let i = 0; i < N; i++) {
        if (stopped()) { enc.close(); return null; } if (bad) throw bad;
        at(i / N); draw(); const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); enc.encode(f, { keyFrame: i % 60 === 0 }); f.close();
        while (enc.encodeQueueSize > 3 && !bad) await wait(4); if (i % 3 === 0) { say(i / N); await wait(0); }
      }
      await enc.flush(); if (bad) throw bad; enc.close(); mux.finalize(); return new Blob([target.buffer], { type: 'video/mp4' });
    }
    if (!self.MediaRecorder || !cv.captureStream) throw Error('no-encoder');
    const type = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)); if (!type) throw Error('no-encoder');
    at(0); draw(); const rec = new MediaRecorder(cv.captureStream(FPS), { mimeType: type, videoBitsPerSecond: 5e6 }), parts = [], end = new Promise((r, no) => { rec.onstop = r; rec.onerror = no; }); rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); }; rec.start(1000);
    const t0 = performance.now(); let now = 0; while (now < N) { if (stopped()) { rec.stop(); return null; } await new Promise(requestAnimationFrame); const to = Math.min(N, (performance.now() - t0) / 1000 * FPS); now = to; at(now / N); draw(); say(now / N); }
    rec.stop(); await end; return new Blob(parts, { type: type.split(';')[0] });
  } finally { H.stop(); was && was.click(); }
}
