// 看見金燈臺：到現場打卡以後轉動金燈臺，掉出幾件物品；會所圖卡看打卡記錄，去過就有。每處每人每天一次，伺服器抽，和舊介面 /api/lampstand/visits 共用 lamp_spins。
//   POST /api/lamp/spin { hall } → { drop, spins, oil }；要今天已經在那裏打過卡
import { today } from './lamp.js';
// 一次掉一到四件（第一次到的會所多一件）。item 欄把這一次的都存在一起，用逗號隔開
export const GEAR = [['oil', .25], ['bread', .16], ['grape', .12], ['fig', .11], ['pome', .08], ['staff', .07], ['boots', .07], ['belt', .05], ['horn', .035], ['shield', .025], ['helmet', .02], ['sword', .01]];
export const COUNT = [[1, .2], [2, .4], [3, .3], [4, .1]];
const FAMILY = 'WITH RECURSIVE family(id) AS (SELECT ? UNION SELECT u.id FROM users u JOIN family f ON u.merged_into = f.id)';
export const FORGET_LOOT = ['DELETE FROM lamp_spins WHERE owner = ?'];
export const ensureLoot = db => db.prepare('CREATE TABLE IF NOT EXISTS lamp_spins (owner TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, hall TEXT NOT NULL, day TEXT NOT NULL, item TEXT NOT NULL, PRIMARY KEY(owner,hall,day))').run();
const dice = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
export function pick(table, n = dice()) { for (const [k, p] of table) if ((n -= p) < 0) return k; return table[0][0]; }
export const roll = extra => Array.from({ length: pick(COUNT) + (extra ? 1 : 0) }, () => pick(GEAR));
export async function spins(db, id) {
  await ensureLoot(db); const { results } = await db.prepare(FAMILY + ' SELECT hall, day, item FROM lamp_spins WHERE owner IN (SELECT id FROM family) ORDER BY day, rowid').bind(id).all(), seen = new Set();
  return (results || []).filter(r => { const k = r.hall + '|' + r.day; return !seen.has(k) && seen.add(k); }).map(r => ({ hall: r.hall, day: r.day, items: r.item.split(',') }));
}
export async function spin(db, id, hall) {
  const day = today(), had = await spins(db, id), r = await db.prepare(FAMILY + ` INSERT OR IGNORE INTO lamp_spins (owner, hall, day, item)
    SELECT ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM lamp_log WHERE user_id IN (SELECT id FROM family) AND kind = 'visit' AND hall = ? AND day = ?)
    AND NOT EXISTS (SELECT 1 FROM lamp_spins WHERE owner IN (SELECT id FROM family) AND hall = ? AND day = ?)`).bind(id, id, hall, day, roll(!had.some(x => x.hall === hall)).join(), hall, day, hall, day).run();
  const all = await spins(db, id), drop = all.find(x => x.hall === hall && x.day === day);
  return drop ? { drop, spins: all, fresh: Boolean(r.meta && r.meta.changes) } : null;
}
