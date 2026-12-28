/* 配樂：全部在瀏覽器裏現做，不用音檔。底下一層長音，上面一把像七絃琴的撥弦，偶爾一支笛。情境換了，調式、快慢、明暗就跟着換。 */
const M = {   // 根音、音階（半音）、和弦走向（音階第幾音）、撥弦間隔、亮度、音量
  calm: [146.8, [0, 2, 3, 5, 7, 9, 10], [0, 5, 3, 4], 1.5, 700, .5], hope: [146.8, [0, 2, 4, 5, 7, 9, 11], [0, 3, 5, 4], .75, 1500, .95], wonder: [130.8, [0, 2, 4, 6, 7, 9, 11], [0, 1, 0, 4], 1.0, 1900, .9],
  sorrow: [138.6, [0, 2, 3, 5, 7, 8, 10], [0, 5, 3, 4], 1.7, 800, 1], dread: [116.5, [0, 1, 4, 5, 7, 8, 10], [0, 1, 0, 5], 2.4, 420, .95],
};
export function makeScore({ audio, isMuted, rate }) {
  let g = null, rv = null, mood = null, bar = 0, next = 0, beat = 0, pads = [], id = 0, seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function boot(ac) {
    g = ac.createGain(); g.gain.value = 0; rv = ac.createConvolver(); const n = ac.sampleRate * 2.6 | 0, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); } rv.buffer = b; const w = ac.createGain(); w.gain.value = .5; g.connect(ac.destination); g.connect(rv); rv.connect(w).connect(ac.destination);
  }
  const hz = (m, d) => { const [r, s] = m, o = Math.floor(d / s.length); return r * Math.pow(2, o + s[(d % s.length + s.length) % s.length] / 12); };
  function pad(ac, m, deg, t, len) { for (const [d, v] of [[deg - 7, .05], [deg, .035], [deg + 2, .024], [deg + 4, .024]]) for (const dt of [-4, 4]) { const o = ac.createOscillator(), q = ac.createBiquadFilter(), e = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = hz(m, d); o.detune.value = dt; q.type = 'lowpass'; q.frequency.setValueAtTime(m[4] * .4, t); q.frequency.linearRampToValueAtTime(m[4], t + len * .5); q.frequency.linearRampToValueAtTime(m[4] * .4, t + len); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + len * .3); e.gain.setValueAtTime(v, t + len * .7); e.gain.linearRampToValueAtTime(0, t + len + 1.2); o.connect(q).connect(e).connect(g); o.start(t); o.stop(t + len + 1.3); pads.push(o); } pads = pads.slice(-32); }
  function pluck(ac, f, t, v) { for (const [k, a, d] of [[1, 1, 2.2], [2, .42, 1.2], [3, .2, .7], [4.02, .08, .4]]) { const o = ac.createOscillator(), e = ac.createGain(); o.type = k === 1 ? 'triangle' : 'sine'; o.frequency.value = f * k; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v * a, t + .006); e.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(e).connect(g); o.start(t); o.stop(t + d + .05); } }
  function flute(ac, f, t, len, v) { const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), e = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f * .985, t); o.frequency.linearRampToValueAtTime(f, t + .12); l.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .008, t + len * .6); l.connect(lg).connect(o.frequency); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + .18); e.gain.setValueAtTime(v, t + len * .75); e.gain.linearRampToValueAtTime(0, t + len); o.connect(e).connect(g); o.start(t); l.start(t); o.stop(t + len + .05); l.stop(t + len + .05); }
  return {
    get mood() { return mood; },
    set(m, s) { if (m === mood) return; mood = M[m] ? m : null; if (s) seed = s * 7919 % 2147483647 || 7; bar = 0; beat = 0; next = 0; id++; },
    step() {
      if (!mood) { if (g) g.gain.setTargetAtTime(0, g.context.currentTime, .9); return; } const ac = audio(); if (!ac || ac.state !== 'running') return; if (!g) boot(ac); const t = ac.currentTime, m = M[mood]; g.gain.setTargetAtTime(isMuted() || rate() > 9 ? 0 : .5 * m[5], t, .5); if (next < t - .5) next = t + .1; if (next > t + .35) return;
      const u = m[3], per = Math.max(4, Math.round(6 / u)), k = beat % per, deg = m[2][bar % m[2].length]; if (k === 0) pad(ac, m, deg, next, per * u); const strong = k === 0 || k === per >> 1; if (strong || rnd() < (mood === 'dread' ? .12 : .62)) { const st = [0, 2, 4, 7, 9, 4, 2, 5][(k * 3 + (rnd() * 3 | 0)) % 8]; pluck(ac, hz(m, deg + st + (rnd() < .2 ? 7 : 0)), next + rnd() * .02, .075 * (strong ? 1.15 : .75)); }
      if (mood !== 'dread' && mood !== 'calm' && k === 1 && bar % 2 === 1) flute(ac, hz(m, deg + 7 + (rnd() * 3 | 0) * 2), next, u * (2 + (rnd() * 2 | 0)), .035); if (mood === 'dread' && strong) pluck(ac, hz(m, -14), next, .16);
      beat++; if (beat % per === 0) bar++; next += u;
    },
  };
}
