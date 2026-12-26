/* 聖經史地時間軸的後端（Cloudflare Pages 進階模式）：/api/* 是帳號與「走進現場」的記錄，其餘照常給靜態檔。
   需要的設定：D1 綁定 DB；變數 LINE_LIFF_ID（LINE 登入）、GOOGLE_CLIENT_ID（Google 登入，可先不設）。
   只存：登入代號、暱稱、頭像網址、遊戲記錄。資料表第一次用到時自己建立。 */
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const now = () => Math.floor(Date.now() / 1000);
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT, pic TEXT, created INTEGER, seen INTEGER, xp INTEGER DEFAULT 0, admin INTEGER DEFAULT 0, save TEXT)'),
    db.prepare('CREATE TABLE IF NOT EXISTS sessions (tok TEXT PRIMARY KEY, uid TEXT, exp INTEGER)')]);
  ready = true;
}
const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
// two copies of a record (this device's and the stored one) become one: nothing gained is ever lost
export function merge(a, b) {
  a = obj(a); b = obj(b); const o = { xp: Math.max(+a.xp || 0, +b.xp || 0), items: {}, seen: {}, done: {} };
  for (const s of [obj(a.items), obj(b.items)]) for (const k in s) o.items[k] = Math.max(o.items[k] || 0, +s[k] || 0);
  for (const s of [obj(a.seen), obj(b.seen)]) for (const k in s) o.seen[k] = 1;
  for (const s of [obj(a.done), obj(b.done)]) for (const k in s) {
    const d = obj(s[k]), p = o.done[k];
    o.done[k] = p ? { ...p, ...d, n: Math.max(+p.n || 0, +d.n || 0), wrong: Math.min(p.wrong ?? 99, d.wrong ?? 99), hints: Math.min(p.hints ?? 99, d.hints ?? 99), t: Math.max(+p.t || 0, +d.t || 0) } : d;
  }
  return o;
}
async function verify(p, t, env) {
  if (p === 'line' && env.LINE_LIFF_ID) {
    const aud = env.LINE_LIFF_ID.split('-')[0];
    const r = await fetch('https://api.line.me/oauth2/v2.1/verify', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ id_token: t, client_id: aud }) });
    const d = await r.json().catch(() => ({}));
    if (r.ok && d.sub && d.aud === aud) return { id: 'line:' + d.sub, name: d.name || '', pic: d.picture || '' };
  }
  if (p === 'google' && env.GOOGLE_CLIENT_ID) {
    const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(t)), d = await r.json().catch(() => ({}));
    if (r.ok && d.sub && d.aud === env.GOOGLE_CLIENT_ID && /^(https:\/\/)?accounts\.google\.com$/.test(d.iss || '') && +d.exp > now()) return { id: 'google:' + d.sub, name: d.name || '', pic: d.picture || '' };
  }
  return null;
}
async function who(req, db) {
  const m = /^Bearer ([\w-]{20,})$/.exec(req.headers.get('authorization') || ''); if (!m) return null;
  const tok = await sha(m[1]), s = await db.prepare('SELECT uid, exp FROM sessions WHERE tok = ?').bind(tok).first();
  if (!s || s.exp < now()) return null;
  const u = await db.prepare('SELECT * FROM users WHERE id = ?').bind(s.uid).first(); if (u) u.tok = tok; return u;
}
const pub = u => ({ name: u.name, pic: u.pic, admin: !!u.admin, p: u.id.split(':')[0] });
const parse = s => { try { return JSON.parse(s || '{}'); } catch (e) { return {}; } };
async function api(req, env, path) {
  if (path === '/api/config') return J({ line: env.LINE_LIFF_ID || '', google: env.GOOGLE_CLIENT_ID || '', db: !!env.DB });
  const db = env.DB; if (!db) return J({ error: 'no database' }, 503);
  await init(db);
  const body = req.method === 'POST' || req.method === 'PUT' ? await req.text() : '';
  if (body.length > 65536) return J({ error: 'too large' }, 413);
  const data = obj(parse(body));
  if (path === '/api/login' && req.method === 'POST') {
    const v = await verify(data.p, String(data.t || ''), env); if (!v) return J({ error: 'login failed' }, 401);
    const t = now();
    await db.prepare('INSERT INTO users (id, name, pic, created, seen) VALUES (?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name, pic = excluded.pic, seen = excluded.seen').bind(v.id, v.name.slice(0, 60), v.pic.slice(0, 300), t, t).run();
    const token = hex(crypto.getRandomValues(new Uint8Array(32)));
    await db.batch([db.prepare('DELETE FROM sessions WHERE exp < ?').bind(t), db.prepare('INSERT INTO sessions (tok, uid, exp) VALUES (?, ?, ?)').bind(await sha(token), v.id, t + 180 * 86400)]);
    const u = await db.prepare('SELECT * FROM users WHERE id = ?').bind(v.id).first();
    return J({ token, user: pub(u), save: parse(u.save) });
  }
  const u = await who(req, db); if (!u) return J({ error: 'not signed in' }, 401);
  if (path === '/api/me' && req.method === 'GET') return J({ user: pub(u), save: parse(u.save) });
  if (path === '/api/me' && req.method === 'DELETE') { await db.batch([db.prepare('DELETE FROM sessions WHERE uid = ?').bind(u.id), db.prepare('DELETE FROM users WHERE id = ?').bind(u.id)]); return J({ ok: true }); }
  if (path === '/api/logout' && req.method === 'POST') { await db.prepare('DELETE FROM sessions WHERE tok = ?').bind(u.tok).run(); return J({ ok: true }); }
  if (path === '/api/save' && req.method === 'PUT') {
    const s = merge(parse(u.save), data.save);
    await db.prepare('UPDATE users SET save = ?, xp = ?, seen = ? WHERE id = ?').bind(JSON.stringify(s), s.xp, now(), u.id).run();
    return J({ save: s });
  }
  if (path === '/api/admin/claim' && req.method === 'POST') {
    // the first signed-in person to claim becomes the administrator; after that this does nothing
    const n = await db.prepare('SELECT COUNT(*) AS n FROM users WHERE admin = 1').first();
    if (n.n) return J({ error: 'already claimed' }, 403);
    await db.prepare('UPDATE users SET admin = 1 WHERE id = ?').bind(u.id).run(); return J({ ok: true });
  }
  if (path === '/api/admin/users' && req.method === 'GET') {
    if (!u.admin) { const n = await db.prepare('SELECT COUNT(*) AS n FROM users WHERE admin = 1').first(); return J({ error: 'not admin', claimable: !n.n }, 403); }
    const r = await db.prepare('SELECT id, name, pic, created, seen, xp, admin, save FROM users ORDER BY seen DESC LIMIT 2000').all();
    return J({ users: r.results.map(x => ({ p: x.id.split(':')[0], id: x.id.slice(-6), name: x.name, pic: x.pic, created: x.created, seen: x.seen, xp: x.xp, admin: !!x.admin, save: parse(x.save) })) });
  }
  return J({ error: 'not found' }, 404);
}
export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname;
    if (path.startsWith('/api/')) { try { return await api(req, env, path); } catch (e) { return J({ error: 'server error' }, 500); } }
    return env.ASSETS.fetch(req);
  }
};
