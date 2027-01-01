// 次數上限：同一個來源在一段時間裏最多幾次。來源是網路位址加上伺服器的密鑰和當天日期算出來的雜湊，不存位址，隔天就對不起來、也會刪掉。
const made = new WeakMap();
const ready = db => { if (!made.has(db)) made.set(db, db.prepare('CREATE TABLE IF NOT EXISTS api_gate (k TEXT PRIMARY KEY, n INTEGER NOT NULL, til INTEGER NOT NULL)').run().catch(e => { made.delete(db); throw e; })); return made.get(db); };
export async function source(request, env, now = Date.now()) {
  const ip = request.headers.get('cf-connecting-ip') || 'none', day = new Date(now).toISOString().slice(0, 10);
  // IPv6 一戶有很多位址，只看前四段
  const at = ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip, d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${env.SESSION_SECRET || env.AUTH_SECRET || ''}|${day}|${at}`));
  return [...new Uint8Array(d)].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join('');
}
// rules：[[名稱, 秒, 次數], …]。超過就回要等幾秒，沒超過回 0。資料庫出錯時放行：上限壞了不可以連功能一起壞。
export async function over(db, who, rules, now = Date.now()) {
  try {
    await ready(db); const t = Math.floor(now / 1000); let wait = 0;
    for (const [name, sec, max] of rules) {
      const slot = Math.floor(t / sec), til = (slot + 1) * sec, r = await db.prepare('INSERT INTO api_gate (k, n, til) VALUES (?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = n + 1 RETURNING n').bind(`${name}:${who}:${slot}`, til).first();
      if (r && r.n > max) { wait = Math.max(wait, til - t); break; }
    }
    if (Math.random() < .02) await db.prepare('DELETE FROM api_gate WHERE til < ?').bind(t).run();
    return wait;
  } catch (e) { console.error('gate', e && e.message); return 0; }
}
