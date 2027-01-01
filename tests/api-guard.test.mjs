import test from 'node:test'; import assert from 'node:assert/strict'; import { onRequest } from '../functions/api/_middleware.js';
const U = 'https://bible-timemap.pages.dev/api/x', go = (o, next = async () => new Response('{}', { headers: { 'Content-Type': 'application/json' } })) => onRequest({ request: new Request(U, o), next });
test('api 關卡：別的網站不能代送，出錯不露內情，標頭齊全', async () => {
  assert.equal((await go({ method: 'POST', headers: { origin: 'https://evil.example' }, body: '{}' })).status, 403);
  assert.equal((await go({ method: 'POST', headers: { 'sec-fetch-site': 'cross-site' }, body: '{}' })).status, 403);
  assert.equal((await go({ method: 'PUT', headers: { origin: 'https://bible-timemap.pages.dev' }, body: '{}' })).status, 200);
  assert.equal((await go({ method: 'POST', headers: { 'content-length': '99999999' }, body: '{}' })).status, 413);
  const r = await go({}, async () => { throw new Error('D1 secret table'); }); assert.equal(r.status, 500); assert.ok(!(await r.text()).includes('secret'));
  const ok = await go({}); for (const h of ['x-content-type-options', 'strict-transport-security', 'content-security-policy', 'cache-control', 'x-frame-options']) assert.ok(ok.headers.get(h), h);
  const c = await go({}, async () => { const h = new Headers({ Location: '/' }); h.append('Set-Cookie', 'a=1'); h.append('Set-Cookie', 'b=2'); return new Response(null, { status: 302, headers: h }); }); assert.equal(c.status, 302); assert.equal(c.headers.getSetCookie().length, 2);
});
