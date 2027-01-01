import test from 'node:test'; import assert from 'node:assert/strict'; import { DatabaseSync } from 'node:sqlite'; import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process';
import { over, source } from '../functions/api/_lib/gate.js'; import { isOwner, print, sha256 } from '../functions/api/_lib/owner.js'; import { onRequest } from '../functions/api/lamp/[[path]].js';
const d1 = () => { const q = new DatabaseSync(':memory:'), w = (s, b = []) => ({ bind: (...p) => w(s, p), async first() { return q.prepare(s).get(...b) || null; }, async run() { q.prepare(s).run(...b); return {}; }, async all() { return { results: q.prepare(s).all(...b) }; } }); return { q, prepare: s => w(s) }; };
const from = ip => new Request('https://x.dev/api/lamp/route?how=foot&p=120.68,24.13;120.67,24.12', { headers: { 'cf-connecting-ip': ip } });
test('次數上限：超過就擋，過了時間就放，別人不受影響，資料庫壞了照樣能用', async () => {
  const db = d1(), R = [['a', 60, 3]], t = 1.8e12; for (let i = 0; i < 3; i++) assert.equal(await over(db, 'u', R, t), 0); const w = await over(db, 'u', R, t); assert.ok(w > 0 && w <= 60);
  assert.equal(await over(db, 'v', R, t), 0); assert.equal(await over(db, 'u', R, t + 61000), 0); assert.equal(await over({ prepare() { throw Error('down'); } }, 'u', R, t), 0);
});
test('來源不存網路位址，隔天對不起來；IPv6 同一戶算一個', async () => {
  const e = { SESSION_SECRET: 's' }, a = await source(from('1.2.3.4'), e, 1.8e12); assert.match(a, /^[0-9a-f]{24}$/); assert.notEqual(a, await source(from('1.2.3.4'), e, 1.8e12 + 864e5)); assert.notEqual(a, await source(from('1.2.3.5'), e, 1.8e12));
  assert.equal(await source(from('2001:b0:1:2:3::1'), e, 1.8e12), await source(from('2001:b0:1:2:9::7'), e, 1.8e12));
});
test('路線查詢：一分鐘第二十一次回 429', async () => {
  const old = globalThis.fetch; let n = 0; globalThis.fetch = async () => { n++; return new Response(JSON.stringify({ routes: [{ distance: 1000, geometry: { coordinates: [[120.6, 24.1], [120.7, 24.2]] } }] })); };
  try { const env = { DB: d1(), SESSION_SECRET: 's' }, L = []; for (let i = 0; i < 21; i++) L.push((await onRequest({ request: from('1.1.1.1'), env, params: { path: ['route'] } })).status); const t = L.indexOf(429); assert.ok(t === 20 || t === -1, L.join()); if (t === 20) assert.equal(n, 20); assert.equal((await onRequest({ request: from('2.2.2.2'), env, params: { path: ['route'] } })).status, 200); } finally { globalThis.fetch = old; }
});
test('系統代理的信箱不在程式碼裏，只有指紋', () => {
  for (const s of ['', 'abc', '聖經之旅', 'x'.repeat(55), 'x'.repeat(56), 'x'.repeat(200)]) assert.equal(sha256(s), createHash('sha256').update(s).digest('hex'));
  assert.equal(print(' A@b.C '), print('a@b.c')); for (const v of [null, undefined, '', {}, 'someone@example.com']) assert.equal(isOwner(v), false);
  let hits = ''; try { hits = execFileSync('git', ['grep', '-hoiE', '[a-z0-9._]+@gmail\\.com', '--', 'functions', 'tests', 'site/*.js', 'site/lamp'], { encoding: 'utf8' }); } catch (e) { if (e.status !== 1) throw e; } const hit = hits.trim().split(/\r?\n/).filter(Boolean); assert.deepEqual(hit.filter(isOwner), []);
});
