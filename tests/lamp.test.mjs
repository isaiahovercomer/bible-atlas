import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { createMockD1 } from './mock_d1.mjs'; import { onRequest } from '../functions/api/lamp/[[path]].js'; import { createSessionCookie } from '../functions/api/_lib/auth.js'; import { HALL_IDS } from '../functions/api/_lib/halls.js'; import { RULE, lampsOf, personXp, since, today } from '../functions/api/_lib/lamp.js';
const B = 'https://bible-timemap.pages.dev', IDS = [...HALL_IDS], NOW = '2026-12-31T00:00:00Z';
const env = () => ({ DB: createMockD1(), SESSION_SECRET: 'test-btm-session-secret-at-least-32-chars-long!' });
async function user(e, id) { e.DB.sqlite.prepare("INSERT INTO users (id, provider, provider_sub, display_name, created_at, last_login_at, last_active_at) VALUES (?, 'line', ?, ?, ?, ?, ?)").run(id, id, '名' + id, NOW, NOW, NOW); return (await createSessionCookie({ id, session_version: 1 }, new Request(B), e)).split(';')[0]; }
const call = async (e, path, cookie = '', body = null, extra = {}) => { const r = await onRequest({ env: e, params: { path: path.split('?')[0].split('/') }, request: new Request(`${B}/api/lamp/${path}`, { method: body ? 'POST' : 'GET', headers: { ...(cookie && { Cookie: cookie }), ...extra }, body: body && JSON.stringify(body) }) }); return [r.status, await r.json()]; };

test('沒登入只看得到合計，不能記', async () => { const e = env(); assert.deepEqual((await call(e, 'state'))[1].halls, {}); assert.equal((await call(e, 'me'))[0], 401); assert.equal((await call(e, 'log', '', { hall: IDS[0], kind: 'visit' }))[0], 401); });
test('每人每會所每天一次；禱告可以升成打卡，打卡不能變回禱告', async () => {
  const e = env(), a = await user(e, 'a'), h = IDS[0]; let [c, d] = await call(e, 'log', a, { hall: h, kind: 'pray' }); assert.equal(c, 200); assert.equal(d.gain, 3); assert.deepEqual(d.hall, { v: 0, p: 1, n: 1, xp: 23, lamps: 1 });
  assert.equal((await call(e, 'log', a, { hall: h, kind: 'pray' }))[0], 409); [c, d] = await call(e, 'log', a, { hall: h, kind: 'visit' }); assert.equal(c, 200); assert.equal(d.hall.v, 1); assert.equal(d.hall.p, 0); assert.equal(d.me.xp, 60);
  for (const kind of ['visit', 'pray']) assert.equal((await call(e, 'log', a, { hall: h, kind }))[0], 409); assert.equal((await call(e, 'log', a, { hall: IDS[1], kind: 'visit' }))[0], 200);
});
test('人越多越亮；統計不含個人資料', async () => {
  const e = env(), h = IDS[5]; for (let i = 0; i < 6; i++) await call(e, 'log', await user(e, 'u' + i), { hall: h, kind: 'visit' }); const [, d] = await call(e, 'state'); assert.deepEqual(d.halls[h], { v: 6, p: 0, n: 6, xp: 180, lamps: 3 }); assert.ok(!JSON.stringify(d).includes('名'));
});
test('範圍、集滿獎勵、亂填、跨站', async () => {
  const e = env(), a = await user(e, 'a'); await call(e, 'state'); e.DB.sqlite.prepare("INSERT INTO lamp_log VALUES ('a', ?, '2020-01-01', 'visit', '')").run(IDS[9]);
  assert.equal(Object.keys((await call(e, 'state?range=week'))[1].halls).length, 0); assert.equal(Object.keys((await call(e, 'state?range=all'))[1].halls).length, 1); for (let i = 0; i < 4; i++) var last = await call(e, 'log', a, { hall: IDS[i], kind: 'visit' }); assert.equal(last[1].gain, 160); assert.equal(last[1].me.places, 5);
  assert.equal((await call(e, 'log', a, { hall: '1,1', kind: 'visit' }))[0], 400); assert.equal((await call(e, 'log', a, { hall: IDS[20], kind: 'x' }))[0], 400); assert.equal((await call(e, 'log', a, { hall: IDS[20], kind: 'visit' }, { origin: 'https://evil.example' }))[0], 403);
  const t = Date.parse('2026-12-31T17:00:00Z'); assert.equal(today(t), '2027-01-01'); assert.equal(since('week', t), '2026-12-28'); assert.equal(since('month', t), '2027-01-01'); assert.ok(personXp({ visits: 10, prays: 0, places: 10 }) > personXp({ visits: 10, prays: 0, places: 1 })); assert.equal(lampsOf(4000), 7);
});
test('一天最多為四十個會所禱告', async () => { const e = env(), a = await user(e, 'a'); for (let i = 0; i < RULE.prayDay; i++) assert.equal((await call(e, 'log', a, { hall: IDS[i], kind: 'pray' }))[0], 200); assert.equal((await call(e, 'log', a, { hall: IDS[99], kind: 'pray' }))[0], 429); assert.equal((await call(e, 'log', a, { hall: IDS[99], kind: 'visit' }))[0], 200); });
test('合併過的帳號，舊記錄算在一起', async () => { const e = env(), a = await user(e, 'a'), b = await user(e, 'b'); await call(e, 'log', b, { hall: IDS[3], kind: 'visit' }); e.DB.sqlite.prepare("UPDATE users SET merged_into = 'a' WHERE id = 'b'").run(); assert.equal((await call(e, 'me', a))[1].visits, 1); assert.equal((await call(e, 'log', a, { hall: IDS[3], kind: 'visit' }))[0], 409); });
test('頁面用的門檻和伺服器一致；名單同步', () => { const s = fs.readFileSync(new URL('../site/lamp/social.js', import.meta.url), 'utf8'); assert.ok(s.includes(`LAMPS = [${RULE.lamps.join(', ')}]`)); assert.ok(s.includes(`SETS = [${RULE.sets.map(x => x[0]).join(', ')}]`)); const h = new Function(fs.readFileSync(new URL('../site/lamp/halls.js', import.meta.url), 'utf8') + ';return halls')(); assert.deepEqual(h.map(x => x.id), IDS); });
