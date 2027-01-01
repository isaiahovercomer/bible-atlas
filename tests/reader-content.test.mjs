import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet } from '../functions/api/content/article.js';
import { createSessionCookie } from '../functions/api/_lib/auth.js';

const user = { id: 'reader', status: 'active', session_version: 1 };
const env = { SESSION_SECRET: 'reader-test-secret-01234567890123456789', DB: { prepare(sql) { return { bind() { return { async first() { return user; }, async all() { return { results: [] }; } }; } }; } }, CONTENT: { async get(key) { return ['content/nee/1-2-3.json', 'content/nee/50681-12_1-1.json'].includes(key) ? { async text() { return JSON.stringify({ paragraphs: [{ type: 'para', text: '測試用的虛構短句。' }] }); } } : null; } } };
async function call(id, cookie = '') { return onRequestGet({ request: new Request('https://example.test/api/content/article?id=' + encodeURIComponent(id), { headers: { cookie } }), env }); }
test('文章須登入且回應禁止快取', async () => {
  for (const cookie of ['', 'btm_session=forged']) { const r = await call('1-2-3', cookie); assert.equal(r.status, 401); assert.equal((await r.text()).includes('虛構短句'), false); assert.match(r.headers.get('Cache-Control'), /no-store/); }
  const cookie = (await createSessionCookie(user, new Request('https://example.test'), env)).split(';')[0];
  let r = await call('1-2-3', cookie); assert.equal(r.status, 200); assert.match(await r.text(), /虛構短句/); assert.match(r.headers.get('Cache-Control'), /no-store/);
  r = await call('50681-12_1-1'); assert.equal(r.status, 401);
  r = await call('50681-12_1-1', cookie); assert.equal(r.status, 200);
  r = await call('../bad', cookie); assert.equal(r.status, 400);
  r = await call('1-2-4', cookie); assert.equal(r.status, 404);
});

test('失效的登入版本不能讀取文章', async () => {
  const old = (await createSessionCookie({ ...user, session_version: 2 }, new Request('https://example.test'), env)).split(';')[0];
  const r = await call('1-2-3', old); assert.equal(r.status, 401); assert.doesNotMatch(await r.text(), /虛構短句/);
});

test('公開索引不含內文且涵蓋軌跡書目', async () => {
  const { readFileSync } = await import('node:fs');
  const indexes = Object.fromEntries(['nee', 'lee'].map(collection => {
    const data = JSON.parse(readFileSync(new URL(`../site/data/reader-${collection}.json`, import.meta.url)));
    assert.deepEqual(Object.keys(data).sort(), ['books', 'collection']);
    assert.equal(data.collection, collection);
    for (const [id, book] of Object.entries(data.books)) {
      assert.deepEqual(Object.keys(book).sort(), ['chapters', 'collection', 'id', 'title']);
      assert.equal(book.id, id);
      assert.equal(book.collection, collection);
      for (const chapter of book.chapters) assert.deepEqual(Object.keys(chapter).sort(), ['has_content', 'id', 'title']);
    }
    assert.doesNotMatch(JSON.stringify(data), /"paragraphs"/);
    return [collection, data.books];
  }));
  const lives = JSON.parse(readFileSync(new URL('../site/data/lives.json', import.meta.url)));
  for (const item of [...lives.works, ...lives.collections]) for (const id of item.b || []) {
    assert.ok(indexes[id.startsWith('n') ? 'nee' : 'lee'][id], id);
  }
});
