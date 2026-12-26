// 後端（site/_worker.js）的測試：用 node 內建的 sqlite 假裝 D1，LINE 的驗證用假的回應。 node tests/test_worker.mjs
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import w, { merge } from '../site/_worker.js';
const sq = new DatabaseSync(':memory:');
const stmt = (sql, a = []) => ({ bind: (...b) => stmt(sql, b), first: async () => sq.prepare(sql).get(...a) ?? null, run: async () => { sq.prepare(sql).run(...a); return {}; }, all: async () => ({ results: sq.prepare(sql).all(...a) }) });
const DB = { prepare: s => stmt(s), batch: async l => { for (const s of l) await s.run(); } };
const env = { DB, LINE_LIFF_ID: '1234567890-abcdefgh', ASSETS: { fetch: async () => new Response('static') } };
const real = globalThis.fetch;
globalThis.fetch = async (u, o) => {
  if (String(u).includes('api.line.me')) { const t = o.body.get('id_token'); assert.equal(o.body.get('client_id'), '1234567890'); return t.startsWith('good') ? Response.json({ sub: 'U' + t, name: '弟兄' + t, picture: 'https://x/p.png', aud: '1234567890' }) : t === 'other' ? Response.json({ sub: 'Ux', aud: '999' }) : new Response('{"error":"invalid"}', { status: 400 }); }
  return real(u, o);
};
const call = async (m, p, body, tok) => { const r = await w.fetch(new Request('https://x.test' + p, { method: m, headers: tok ? { authorization: 'Bearer ' + tok } : {}, body: body ? JSON.stringify(body) : undefined }), env); return [r.status, r.headers.get('content-type')?.includes('json') ? await r.json() : await r.text()]; };

assert.deepEqual(await call('GET', '/index.html'), [200, 'static']);
assert.deepEqual((await call('GET', '/api/config'))[1], { line: '1234567890-abcdefgh', google: '', db: true });
assert.equal((await call('POST', '/api/login', { p: 'line', t: 'bad' }))[0], 401);
assert.equal((await call('POST', '/api/login', { p: 'line', t: 'other' }))[0], 401);            // 別的頻道發的憑證不收
assert.equal((await call('POST', '/api/login', { p: 'google', t: 'good1' }))[0], 401);          // Google 還沒設定
assert.equal((await call('GET', '/api/me'))[0], 401);
const [s1, a] = await call('POST', '/api/login', { p: 'line', t: 'good1' }); assert.equal(s1, 200); assert.equal(a.user.name, '弟兄good1'); assert.deepEqual(a.save, {});
const sv = { xp: 130, items: { gold: 1 }, seen: { 'gen2.river': 1 }, done: { gen2: { n: 1, wrong: 2, hints: 1, t: 5, b: 'Gen', i: 2 } } };
assert.deepEqual((await call('PUT', '/api/save', { save: sv }, a.token))[1].save, sv);
// 另一支手機帶著別的記錄登入：兩邊合併，不會少
const [, a2] = await call('POST', '/api/login', { p: 'line', t: 'good1' }); assert.equal(a2.save.xp, 130);
const [, m] = await call('PUT', '/api/save', { save: { xp: 40, items: { pearl: 1 }, seen: {}, done: { gen2: { n: 3, wrong: 0, hints: 0, t: 9, b: 'Gen', i: 2 } } } }, a2.token);
assert.deepEqual(m.save, { xp: 130, items: { gold: 1, pearl: 1 }, seen: { 'gen2.river': 1 }, done: { gen2: { n: 3, wrong: 0, hints: 0, t: 9, b: 'Gen', i: 2 } } });
assert.equal((await call('PUT', '/api/save', { save: 'x'.repeat(70000) }, a.token))[0], 413);
// 後台：沒有管理員時，第一個認領的人成為管理員；之後別人不能再認領
assert.deepEqual(await call('GET', '/api/admin/users', null, a.token), [403, { error: 'not admin', claimable: true }]);
assert.equal((await call('POST', '/api/admin/claim', null, a.token))[0], 200);
const [, b] = await call('POST', '/api/login', { p: 'line', t: 'good2' });
assert.equal((await call('POST', '/api/admin/claim', null, b.token))[0], 403);
assert.deepEqual(await call('GET', '/api/admin/users', null, b.token), [403, { error: 'not admin', claimable: false }]);
const [, l] = await call('GET', '/api/admin/users', null, a.token); assert.equal(l.users.length, 2); assert.equal(l.users.find(u => u.admin).save.xp, 130); assert.ok(l.users.every(u => u.id.length === 6));
// 登出後憑證失效；刪除帳號後資料不在
assert.equal((await call('POST', '/api/logout', null, a2.token))[0], 200); assert.equal((await call('GET', '/api/me', null, a2.token))[0], 401);
assert.equal((await call('DELETE', '/api/me', null, b.token))[0], 200); assert.equal((await call('GET', '/api/me', null, b.token))[0], 401);
assert.equal(sq.prepare('SELECT COUNT(*) n FROM users').get().n, 1);
assert.deepEqual(merge(null, 'x'), { xp: 0, items: {}, seen: {}, done: {} });
console.log('worker tests OK');
