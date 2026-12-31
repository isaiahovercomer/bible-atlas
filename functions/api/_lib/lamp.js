// 看見金燈臺：會所的光和個人的經驗值。全部由記錄算出來，不另外存分數，規則改了舊記錄會一起重算。
export const RULE = { visit: 10, pray: 3, person: 20, first: 50, sets: [[5, 100], [10, 200], [30, 500], [50, 800], [100, 1500], [200, 3000], [351, 8000]], lamps: [1, 60, 150, 350, 800, 1800, 4000], prayDay: 40 };
export const hallXp = ({ v, p, n }) => v * RULE.visit + p * RULE.pray + n * RULE.person;
export const lampsOf = xp => RULE.lamps.filter(q => xp >= q).length;
export const personXp = ({ visits, prays, places }) => visits * RULE.visit + prays * RULE.pray + places * RULE.first + RULE.sets.reduce((s, [n, x]) => s + (places >= n ? x : 0), 0);
export const levelOf = xp => 1 + Math.floor(Math.sqrt(xp / 50));
export const levelAt = lv => (lv - 1) ** 2 * 50;
// 一天照臺灣的日期算
export const today = (t = Date.now()) => new Date(t + 8 * 3600e3).toISOString().slice(0, 10);
export const since = (range, t = Date.now()) => { const d = today(t); if (range === 'month') return d.slice(0, 8) + '01'; if (range === 'week') { const w = (new Date(d + 'T00:00:00Z').getUTCDay() + 6) % 7; return today(t - w * 864e5); } return ''; };

let made = null, making = null;
export function ensure(db) {
  if (made === db) return making; made = db;
  return making = db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS lamp_log (user_id TEXT NOT NULL, hall TEXT NOT NULL, day TEXT NOT NULL, kind TEXT NOT NULL CHECK (kind IN ('visit','pray')), at TEXT NOT NULL, PRIMARY KEY (user_id, hall, day))"),
    db.prepare('CREATE INDEX IF NOT EXISTS idx_lamp_hall ON lamp_log (hall, day)'),
    db.prepare('CREATE INDEX IF NOT EXISTS idx_lamp_day ON lamp_log (day)'),
  ]).catch(e => { made = null; throw e; });
}
// 每個會所：打卡次數 v、禱告次數 p、來過或禱告過的人數 n
export async function hallStats(db, from = '') {
  const { results } = await db.prepare("SELECT hall, SUM(kind = 'visit') v, SUM(kind = 'pray') p, COUNT(DISTINCT user_id) n FROM lamp_log WHERE day >= ? GROUP BY hall").bind(from).all();
  const o = {}; for (const r of results || []) o[r.hall] = { v: r.v, p: r.p, n: r.n }; return o;
}
// 帳號合併過的，舊編號的記錄也算在一起；同一天同一處只算一次
export async function personLog(db, id) {
  const { results } = await db.prepare("SELECT hall, day, MAX(kind) kind FROM lamp_log WHERE user_id = ?1 OR user_id IN (SELECT id FROM users WHERE merged_into = ?1) GROUP BY hall, day ORDER BY day").bind(id).all();
  const halls = {}, d = today(); let visits = 0, prays = 0;
  for (const r of results || []) { const h = halls[r.hall] ||= { v: 0, p: 0, first: null, today: null }; if (r.kind === 'visit') { h.v++; visits++; h.first ||= r.day; } else { h.p++; prays++; } if (r.day === d) h.today = r.kind; }
  const places = Object.values(halls).filter(h => h.v).length, xp = personXp({ visits, prays, places }), level = levelOf(xp);
  return { halls, visits, prays, places, xp, level, from: levelAt(level), next: levelAt(level + 1), prayedToday: Object.values(halls).filter(h => h.today === 'pray').length };
}
