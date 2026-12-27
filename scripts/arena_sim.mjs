/* 擂台的平衡：每個對手五級，各打許多場。 node scripts/arena_sim.mjs [--set]
   我方：等級跟對手差不多、裝備跟得上進度、隊友是那時候拿得到的。目標贏的比例：一級 90%、二級 82%、三級 74%、四級 66%、五級 58%（自動出手；自己按準一點會更高）。 */
import * as H from '../site/heroes.js'; import fs from 'node:fs';
const ORDER = ['adam', 'eve', 'abel', 'noah', 'shem', 'ham', 'japheth', 'abram', 'sarai', 'lot', 'soldier', 'mamre', 'eliezer', 'hagar'], AT = ['gen2', 'gen3', 'gen4', 'gen6', 'gen8', 'gen11', 'gen12', 'gen12b', 'gen13', 'gen14', 'gen15', 'gen16'];
const rank = g => ({ 0: ['a2', 'b1', 'h1', 'f1'], 1: ['a4', 'b3', 'h3', 'f2'], 2: ['a6', 'b4', 'h4', 'f4'], 3: ['a7', 'b6', 'h5', 'f5'] })[g];
export function team(id, star) {
  const lv = H.STAGE[id] + H.STEP[star - 1], g = lv < 5 ? 0 : lv < 14 ? 1 : lv < 26 ? 2 : 3, gl = 1 + Math.min(4, Math.floor(lv / 9)), gear = rank(Math.min(3, g)).map(x => ({ id: x, lv: gl })), at = AT.indexOf(H.WHO[id].at);
  const pals = ORDER.filter(k => k !== id && AT.indexOf(H.WHO[k].at) <= Math.max(1, at) + star - 1), size = star === 1 ? (lv < 4 ? 1 : 2) : 3, pick = [], pool = pals.slice(); while (pick.length < size - 1 && pool.length) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  return [H.unit('you', lv + 1, { gear }), ...pick.map(k => H.unit(k, Math.max(1, lv - 1), { gear: gear.slice(0, 3) }))];
}
export function play(id, star, good = 0) { const B = H.makeBattle(team(id, star), H.foesOf(id, star)); let turns = 0; while (!B.over && turns++ < 400) { const u = B.next(), s = B.begin(u); if (B.over || s.skip) continue; const [k, t] = B.think(u); B.act(u, k, t, !u.foe && Math.random() < good); } return { win: B.over === 'win', turns }; }
const many = (id, star, N = 400, good = 0) => { let w = 0, t = 0; for (let i = 0; i < N; i++) { const r = play(id, star, good); w += r.win; t += r.turns; } return [w / N, t / N]; };
if (process.argv[1].endsWith('arena_sim.mjs')) {
  const WANT = [.9, .82, .74, .66, .58];
  if (process.argv.includes('--set')) { const out = {}; for (const id of H.FOES) { out[id] = []; for (let s = 1; s <= 5; s++) { let a = .3, b = 16; for (let i = 0; i < 13; i++) { const m = (a + b) / 2; H.TUNE[id] = Object.assign(H.TUNE[id] || [], { [s - 1]: m }); if (many(id, s, 500)[0] > WANT[s - 1]) a = m; else b = m; } H.TUNE[id][s - 1] = +a.toFixed(2); out[id].push(+a.toFixed(2)); } }
    const p = new URL('../site/heroes.js', import.meta.url); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/export const TUNE = .*;/, 'export const TUNE = ' + JSON.stringify(out).replace(/"/g, '').replace(/([,:])/g, '$1 ').replace(/, (?=\d)/g, ',') + ';')); }
  for (const id of H.FOES) console.log(H.WHO[id].zh.padEnd(8, '　'), [1, 2, 3, 4, 5].map(s => { const [w, t] = many(id, s), g = many(id, s, 200, .7)[0]; return `${Math.round(w * 100)}%/${Math.round(g * 100)}% ${Math.round(t)}次`; }).join('  '));
  const S = { items: {}, xp: 0, done: {} }; H.earn(S, 9e6); const c = [0, 0, 0, 0]; for (let i = 0; i < 20000; i++) c[H.GEAR[H.draw(S, 1)[0].id].r]++; console.log('抽獎實際比例', c.map(x => (x / 200).toFixed(1) + '%').join(' '));
}
