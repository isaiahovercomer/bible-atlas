/* 場景的時鐘：演出、鏡頭、走位、等待都看這一個鐘，所以演到一半可以快進、可以略過，不會亂掉。
   倍率＝測試倍率 × 演出的步調 × 快進 × 略過；自己走動、危急選擇的倒數不受影響。 */
export const PACE = { base: 1.2, fast: 2.8, next: 14, skip: 30 };
export function makeClock({ spd = 1, cut = () => true } = {}) {
  let v = 0, last = performance.now(), rate = spd, fast = false, lv = 0, boost = 0, held = false; const due = new Set(), subs = [];
  const want = () => held ? 0 : boost ? Math.max(boost, spd) : cut() ? spd * PACE.base * (lv === 2 ? PACE.skip : lv === 1 ? PACE.next : fast ? PACE.fast : 1) : spd;
  const now = () => { const t = performance.now(); v += (t - last) * rate; last = t; return v; };
  const arm = w => { clearTimeout(w.id); if (!rate) return; w.id = setTimeout(() => { if (now() >= w.at - 1) { due.delete(w); w.res(); } else arm(w); }, Math.max(0, (w.at - now()) / rate)); };
  // the rate may change at any moment; what is being waited for is then reckoned again
  function tick() { const r = want(); if (r === rate) return; now(); rate = r; due.forEach(arm); }
  const tell = () => { tick(); subs.forEach(f => f(C)); };
  const C = {
    now, tick, wait: ms => new Promise(res => { tick(); const w = { at: now() + ms, res }; due.add(w); arm(w); }),
    get rate() { return rate; }, get fast() { return fast; }, get lv() { return lv; }, on: f => subs.push(f),
    setFast(b) { fast = !!b; tell(); },
    next() { if (!lv) { lv = 1; tell(); } },            // on to the next verse
    skip() { if (lv !== 2) { lv = 2; tell(); } },       // on to the next place where the player has something to do
    step() { if (lv === 1) { lv = 0; tell(); } }, stop() { if (lv) { lv = 0; tell(); } },
    get held() { return held; }, hold(b) { held = !!b; tell(); },      // 截圖的時候停住
    boost(b) { boost = b || 0; tell(); },
  };
  return C;
}
