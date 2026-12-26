// Note: site/_worker.js has been replaced by Cloudflare Pages Functions under functions/api/.
// Full auth, linking, usage, and admin tests live in tests/auth-admin.test.mjs.
// This test verifies /api/config and mergeSceneSave compatibility.
import assert from 'node:assert/strict';
import { onRequest as configHandler } from '../functions/api/config.js';
import { mergeSceneSave } from '../functions/api/_lib/auth.js';

const r1 = await configHandler({
  request: new Request('https://bible-timemap.pages.dev/api/config'),
  env: { DB: {}, GOOGLE_CLIENT_ID: 'gid', LINE_CHANNEL_ID: 'lid' },
});
assert.equal(r1.status, 200);
assert.deepEqual(await r1.json(), { db: true, google: true, line: true });

const r2 = await configHandler({
  request: new Request('https://bible-timemap.pages.dev/api/config'),
  env: { DB: {}, GOOGLE_CLIENT_ID: '', LINE_CHANNEL_ID: '' },
});
assert.deepEqual(await r2.json(), { db: true, google: false, line: false });

const merged = mergeSceneSave(
  { xp: 130, items: { gold: 1 }, seen: { 'gen2.river': 1 }, done: { gen2: { n: 1, wrong: 2, hints: 1, t: 5 } } },
  { xp: 40, items: { pearl: 1 }, seen: {}, done: { gen2: { n: 3, wrong: 0, hints: 0, t: 9 } } }
);
assert.deepEqual(merged, {
  xp: 130,
  items: { gold: 1, pearl: 1 },
  seen: { 'gen2.river': 1 },
  done: { gen2: { n: 3, wrong: 0, hints: 0, t: 9 } },
});
assert.deepEqual(mergeSceneSave(null, 'x'), { xp: 0, items: {}, seen: {}, done: {} });
console.log('worker/functions compatibility tests OK');
