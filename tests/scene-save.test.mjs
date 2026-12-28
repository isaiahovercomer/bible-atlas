// 「走進現場」記錄的後端（functions/api/scene/save.js）：node --test tests/scene-save.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { onRequest as save } from '../functions/api/scene/save.js';
import { createSessionCookie, upsertOAuthUser } from '../functions/api/_lib/auth.js';

function d1() {
  const sq = new DatabaseSync(':memory:'); sq.exec(readFileSync(new URL('../migrations/0001_auth_usage.sql', import.meta.url), 'utf8'));
  const st = (sql, b = []) => ({ bind: (...p) => st(sql, p.map(v => v === undefined ? null : v)), first: async c => { const r = sq.prepare(sql).get(...b); return r ? (c ? r[c] : { ...r }) : null; }, all: async () => ({ results: sq.prepare(sql).all(...b).map(r => ({ ...r })), success: true }), run: async () => { const i = sq.prepare(sql).run(...b); return { success: true, meta: { changes: i.changes } }; } });
  return { sqlite: sq, prepare: s => st(s), batch: async l => { const o = []; for (const s of l) o.push(await s.run()); return o; } };
}
const env = { DB: d1(), SESSION_SECRET: 'test-btm-session-secret-at-least-32-chars-long!' };
const req = (method, cookie, body) => new Request('https://bible-timemap.pages.dev/api/scene/save', { method, headers: cookie ? { Cookie: cookie } : {}, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) });
const call = async (...a) => { const r = await save({ request: req(...a), env }); return [r.status, await r.json()]; };

test('scene save: sign-in required, merge keeps everything, size limit', async () => {
  assert.equal((await call('GET'))[0], 401);
  assert.equal((await call('POST'))[0], 405);
  const u = await upsertOAuthUser(env, { provider: 'line', providerSub: 'U1', displayName: '弟兄' });
  const cookie = (await createSessionCookie(u.user, req('GET'), env)).split(';')[0];
  assert.deepEqual(await call('GET', cookie), [200, { save: { xp: 0, items: {}, seen: {}, done: {} } }]);
  const a = { xp: 130, items: { gold: 1 }, seen: { 'gen2.river': 1 }, done: { gen2: { n: 1, wrong: 2, hints: 1, t: 5, b: 'Gen', i: 2 } } };
  assert.deepEqual((await call('PUT', cookie, { save: a }))[1].save, a);
  const [, m] = await call('PUT', cookie, { save: { xp: 40, items: { pearl: 1 }, done: { gen2: { n: 3, wrong: 0, hints: 0, t: 9, b: 'Gen', i: 2 } } } });
  assert.deepEqual(m.save, { xp: 130, items: { gold: 1, pearl: 1 }, seen: { 'gen2.river': 1 }, done: { gen2: { n: 3, wrong: 0, hints: 0, t: 9, b: 'Gen', i: 2 } } });
  assert.deepEqual((await call('GET', cookie))[1], m);
  assert.equal((await call('PUT', cookie, 'x'.repeat(300000)))[0], 413);
  assert.deepEqual((await call('PUT', cookie, 'not json'))[1], m);          // 壞掉的內容不會洗掉記錄
});
