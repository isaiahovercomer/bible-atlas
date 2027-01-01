import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

import { onRequest as configHandler } from '../functions/api/config.js';
import { onRequest as authHandler } from '../functions/api/auth/[[path]].js';
import { onRequest as usageHandler, onRequestPost as usagePostHandler } from '../functions/api/usage/event.js';
import { onRequest as adminHandler } from '../functions/api/admin/[[path]].js';
import {
  SESSION_COOKIE,
  STATE_COOKIE,
  createSessionCookie,
  linkOAuthIdentity,
  recordUsageEvent,
  upsertOAuthUser,
} from '../functions/api/_lib/auth.js';
const { OWNER, print } = await import('../functions/api/_lib/owner.js'); OWNER.print = print('owner@example.com');

const MIGRATION_SQL = readFileSync(
  new URL('../migrations/0001_auth_usage.sql', import.meta.url),
  'utf8'
);

/**
 * In-memory Cloudflare D1 mock backed by node:sqlite DatabaseSync.
 */
function createMockD1() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys = ON;');
  sqlite.exec(MIGRATION_SQL);

  function wrapStatement(sql, bound = []) {
    return {
      sql,
      bound,
      bind(...params) {
        return wrapStatement(sql, params.map(v => (v === undefined ? null : v)));
      },
      async first(col) {
        const stmt = sqlite.prepare(sql);
        const row = stmt.get(...bound);
        if (!row) return null;
        return col ? row[col] : { ...row };
      },
      async all() {
        const stmt = sqlite.prepare(sql);
        const rows = stmt.all(...bound).map(r => ({ ...r }));
        return { results: rows, success: true };
      },
      async run() {
        const stmt = sqlite.prepare(sql);
        const info = stmt.run(...bound);
        return { success: true, meta: { changes: info.changes, last_row_id: info.lastInsertRowid } };
      },
    };
  }

  return {
    sqlite,
    prepare(sql) {
      return wrapStatement(sql);
    },
    async batch(statements) {
      sqlite.exec('BEGIN');
      try {
        const out = [];
        for (const s of statements) {
          out.push(await s.run());
        }
        sqlite.exec('COMMIT');
        return out;
      } catch (err) {
        sqlite.exec('ROLLBACK');
        throw err;
      }
    },
  };
}

function makeEnv(overrides = {}) {
  return {
    DB: createMockD1(),
    SESSION_SECRET: 'test-btm-session-secret-at-least-32-chars-long!',
    GOOGLE_CLIENT_ID: 'google-client-id',
    GOOGLE_CLIENT_SECRET: 'google-client-secret',
    LINE_CHANNEL_ID: 'line-channel-id',
    LINE_CHANNEL_SECRET: 'line-channel-secret',
    ...overrides,
  };
}

function makeReq(path, { method = 'GET', cookie = '', body = null } = {}) {
  const headers = new Headers();
  if (cookie) headers.set('Cookie', cookie);
  let payload = undefined;
  if (body !== null) {
    headers.set('Content-Type', 'application/json');
    payload = JSON.stringify(body);
  }
  return new Request(`https://bible-timemap.pages.dev${path}`, {
    method,
    headers,
    body: payload,
  });
}

function extractCookiePair(response, cookieName) {
  const setCookies = response.headers.getSetCookie
    ? response.headers.getSetCookie()
    : [response.headers.get('Set-Cookie')].filter(Boolean);
  for (const header of setCookies) {
    const first = header.split(';')[0].trim();
    if (first.startsWith(`${cookieName}=`)) return first;
  }
  return '';
}

test('1. /api/config returns safe booleans with no secrets', async () => {
  const env = makeEnv();
  const r1 = await configHandler({ request: makeReq('/api/config'), env });
  assert.equal(r1.status, 200);
  assert.deepEqual(await r1.json(), { db: true, google: true, line: true });

  const r2 = await configHandler({
    request: makeReq('/api/config'),
    env: makeEnv({ DB: null, LINE_CHANNEL_ID: '' }),
  });
  assert.deepEqual(await r2.json(), { db: false, google: true, line: false });
});

test('2. Google & LINE OAuth start/callback (new user, returning user, safe next path)', async () => {
  const env = makeEnv();
  const origFetch = globalThis.fetch;

  try {
    // Google start with safe relative next path
    const gStart = await authHandler({
      request: makeReq('/api/auth/google/start?next=/index.html?era=exodus'),
      env,
    });
    assert.equal(gStart.status, 302);
    const gLoc = new URL(gStart.headers.get('Location'));
    assert.equal(gLoc.origin, 'https://accounts.google.com');
    const gNonce = gLoc.searchParams.get('state');
    const gStateCookie = extractCookiePair(gStart, STATE_COOKIE);
    assert.ok(gNonce && gStateCookie);

    // Unsafe external next URL must fall back to /
    const badNextStart = await authHandler({
      request: makeReq('/api/auth/line/start?next=https://evil.example/steal'),
      env,
    });
    assert.equal(badNextStart.status, 302);
    const lLoc = new URL(badNextStart.headers.get('Location'));
    assert.equal(lLoc.origin, 'https://access.line.me');
    const lNonce = lLoc.searchParams.get('state');
    const lStateCookie = extractCookiePair(badNextStart, STATE_COOKIE);

    globalThis.fetch = async url => {
      const u = String(url);
      if (u.includes('oauth2.googleapis.com/token')) {
        return new Response(JSON.stringify({ access_token: 'g-access' }), { status: 200 });
      }
      if (u.includes('openidconnect.googleapis.com/v1/userinfo')) {
        return new Response(
          JSON.stringify({
            sub: 'g-sub-100',
            email: 'reader@example.com',
            name: 'Bible Reader',
            picture: 'https://lh3.googleusercontent.com/pic.png',
          }),
          { status: 200 }
        );
      }
      if (u.includes('api.line.me/oauth2/v2.1/token')) {
        return new Response(JSON.stringify({ access_token: 'l-access' }), { status: 200 });
      }
      if (u.includes('api.line.me/v2/profile')) {
        return new Response(
          JSON.stringify({
            userId: 'U-line-200',
            displayName: 'LINE Reader',
            pictureUrl: 'https://profile.line-scdn.net/abc',
          }),
          { status: 200 }
        );
      }
      throw new Error(`Unexpected fetch: ${u}`);
    };

    // Google callback (new user)
    const gCb = await authHandler({
      request: makeReq(`/api/auth/google/callback?code=g1&state=${encodeURIComponent(gNonce)}`, {
        cookie: gStateCookie,
      }),
      env,
    });
    assert.equal(gCb.status, 302);
    assert.equal(gCb.headers.get('Location'), '/index.html?era=exodus');
    const gSession = extractCookiePair(gCb, SESSION_COOKIE);
    assert.ok(gSession);

    // /api/auth/me returns full contract
    const meRes = await authHandler({ request: makeReq('/api/auth/me', { cookie: gSession }), env });
    assert.equal(meRes.status, 200);
    const me = await meRes.json();
    assert.equal(me.authenticated, true);
    assert.equal(me.isAdmin, false);
    assert.deepEqual(me.providers, { google: true, line: true });
    assert.equal(me.identities.length, 1);
    assert.equal(me.user.loginCount, 1);

    // Returning Google user increments login_count
    const returning = await upsertOAuthUser(env, {
      provider: 'google',
      providerSub: 'g-sub-100',
      email: 'reader@example.com',
      displayName: 'Bible Reader',
    });
    assert.equal(returning.isNew, false);
    assert.equal(returning.user.login_count, 2);

    // LINE callback falls back to / (blocked open redirect)
    const lCb = await authHandler({
      request: makeReq(`/api/auth/line/callback?code=l1&state=${encodeURIComponent(lNonce)}`, {
        cookie: lStateCookie,
      }),
      env,
    });
    assert.equal(lCb.status, 302);
    assert.equal(lCb.headers.get('Location'), '/');
    assert.ok(extractCookiePair(lCb, SESSION_COOKIE));
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('3. Bidirectional Google <-> LINE linking, atomic merge with merged_into, scene_save merge, and unlink guard', async () => {
  const env = makeEnv();

  // Case A: 1-identity user links new provider
  const alice = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-alice',
    email: 'alice@example.com',
    displayName: 'Alice',
  });
  const linkedA = await linkOAuthIdentity(env, alice.user.id, {
    provider: 'line',
    providerSub: 'l-alice',
    displayName: 'Alice LINE',
  });
  assert.equal(linkedA.ok, true);
  assert.equal(linkedA.merged, false);
  assert.equal(linkedA.identities.length, 2);

  // Case B: Two separate users (Google + LINE) both have usage_events and scene_save -> atomic merge
  const bobG = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-bob',
    email: 'bob@example.com',
    displayName: 'Bob Google',
  });
  await env.DB.prepare('UPDATE users SET scene_save = ? WHERE id = ?')
    .bind(JSON.stringify({ xp: 100, items: { gold: 1 }, seen: { a: 1 }, done: { gen1: { n: 1, wrong: 2, hints: 1, t: 5 } } }), bobG.user.id)
    .run();
  await recordUsageEvent(env, bobG.user.id, { eventType: 'era_select', targetTitle: '出埃及' });

  const bobL = await upsertOAuthUser(env, {
    provider: 'line',
    providerSub: 'l-bob',
    displayName: 'Bob LINE',
    avatarUrl: 'https://profile.line-scdn.net/bob',
  });
  await env.DB.prepare('UPDATE users SET scene_save = ? WHERE id = ?')
    .bind(JSON.stringify({ xp: 180, items: { pearl: 2 }, seen: { b: 1 }, done: { gen1: { n: 3, wrong: 0, hints: 0, t: 9 } } }), bobL.user.id)
    .run();
  await recordUsageEvent(env, bobL.user.id, { eventType: 'globe_toggle' });
  await recordUsageEvent(env, bobL.user.id, { eventType: 'route_view', targetTitle: '保羅第一次行程' });

  const bobLOldCookie = (await createSessionCookie(bobL.user, makeReq('/'), env)).split(';')[0];

  // Merge bobL into bobG
  const merged = await linkOAuthIdentity(env, bobG.user.id, {
    provider: 'line',
    providerSub: 'l-bob',
    displayName: 'Bob LINE',
  });
  assert.equal(merged.ok, true);
  assert.equal(merged.merged, true);
  assert.equal(merged.identities.length, 2);
  assert.equal(merged.user.login_count, 2);

  // Verify scene_save was merged cleanly
  const mergedSave = JSON.parse(merged.user.scene_save);
  assert.equal(mergedSave.xp, 180);
  assert.equal(mergedSave.items.gold, 1);
  assert.equal(mergedSave.items.pearl, 2);
  assert.equal(mergedSave.done.gen1.n, 3);
  assert.equal(mergedSave.done.gen1.wrong, 0);

  // Source user row is preserved with merged_into = targetUserId
  const sourceRow = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(bobL.user.id).first();
  assert.equal(sourceRow.merged_into, bobG.user.id);

  // Old session cookie for merged-away user is rejected cleanly (401)
  const mergedCookieCheck = await authHandler({
    request: makeReq('/api/auth/me', { cookie: bobLOldCookie }),
    env,
  });
  assert.equal(mergedCookieCheck.status, 401);

  // All usage_events belong to bobG
  const bobEvents = (
    await env.DB.prepare('SELECT event_type, target_title FROM usage_events WHERE user_id = ?')
      .bind(bobG.user.id)
      .all()
  ).results;
  assert.ok(bobEvents.some(e => e.event_type === 'era_select'));
  assert.ok(bobEvents.some(e => e.event_type === 'globe_toggle'));
  assert.ok(bobEvents.some(e => e.event_type === 'route_view'));
  assert.ok(bobEvents.some(e => e.event_type === 'account_linked'));

  // Refuses merge if other account is revoked
  const revokedLine = await upsertOAuthUser(env, {
    provider: 'line',
    providerSub: 'l-revoked',
    displayName: 'Revoked LINE',
  });
  await env.DB.prepare("UPDATE users SET status = 'revoked' WHERE id = ?").bind(revokedLine.user.id).run();
  const cleanGoogle = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-clean',
    email: 'clean@example.com',
    displayName: 'Clean Google',
  });
  const blockedMerge = await linkOAuthIdentity(env, cleanGoogle.user.id, {
    provider: 'line',
    providerSub: 'l-revoked',
    displayName: 'Revoked LINE',
  });
  assert.equal(blockedMerge.ok, false);
  assert.equal(blockedMerge.error, 'other_account_revoked');

  // Unlink guard: allows unlinking when 2 identities exist, rejects when 1 remains
  const bobCookie = (await createSessionCookie(merged.user, makeReq('/'), env)).split(';')[0];
  const unlink1 = await authHandler({
    request: makeReq('/api/auth/unlink', {
      method: 'POST',
      cookie: bobCookie,
      body: { provider: 'google' },
    }),
    env,
  });
  assert.equal(unlink1.status, 200);
  const u1Data = await unlink1.json();
  assert.equal(u1Data.user.provider, 'line');
  assert.equal(u1Data.identities.length, 1);

  const unlink2 = await authHandler({
    request: makeReq('/api/auth/unlink', {
      method: 'POST',
      cookie: bobCookie,
      body: { provider: 'line' },
    }),
    env,
  });
  assert.equal(unlink2.status, 400);
  assert.equal((await unlink2.json()).error, 'cannot_unlink_last_identity');
});

test('4. Usage event tracking validates auth/event_type and updates last_active_at', async () => {
  const env = makeEnv();

  const rMethod = await usageHandler({ request: makeReq('/api/usage/event', { method: 'GET' }), env });
  assert.equal(rMethod.status, 405);

  const rUnauth = await usagePostHandler({
    request: makeReq('/api/usage/event', { method: 'POST', body: { event_type: 'page_view' } }),
    env,
  });
  assert.equal(rUnauth.status, 401);

  const u = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-usage',
    email: 'u@example.com',
    displayName: 'Usage User',
  });
  await env.DB.prepare("UPDATE users SET last_active_at = '2020-01-01T00:00:00.000Z' WHERE id = ?")
    .bind(u.user.id)
    .run();
  const cookie = (await createSessionCookie(u.user, makeReq('/'), env)).split(';')[0];

  const rBad = await usagePostHandler({
    request: makeReq('/api/usage/event', {
      method: 'POST',
      cookie,
      body: { event_type: 'unknown_event' },
    }),
    env,
  });
  assert.equal(rBad.status, 400);

  const rOk = await usagePostHandler({
    request: makeReq('/api/usage/event', {
      method: 'POST',
      cookie,
      body: {
        event_type: 'place_view',
        target_id: 'jerusalem',
        target_title: '耶路撒冷',
        lang: 'zh',
        query: '耶路撒冷',
        meta: { zoom: 8 },
      },
    }),
    env,
  });
  assert.equal(rOk.status, 200);
  assert.deepEqual(await rOk.json(), { ok: true });

  const updatedUser = await env.DB.prepare('SELECT last_active_at FROM users WHERE id = ?').bind(u.user.id).first();
  assert.notEqual(updatedUser.last_active_at, '2020-01-01T00:00:00.000Z');
  const evRow = await env.DB.prepare("SELECT * FROM usage_events WHERE user_id = ? AND event_type = 'place_view'")
    .bind(u.user.id)
    .first();
  assert.equal(evRow.target_id, 'jerusalem');
  assert.equal(evRow.target_title, '耶路撒冷');
});

test('5. Admin Console: owner-only access (including linked LINE login), merged_into filtering, >500 pagination, timeline, revoke/restore', async () => {
  const env = makeEnv();

  // Regular user gets 403
  const regular = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-reg',
    email: 'regular@example.com',
    displayName: 'Regular User',
  });
  const regCookie = (await createSessionCookie(regular.user, makeReq('/'), env)).split(';')[0];
  const r403 = await adminHandler({ request: makeReq('/api/admin/overview', { cookie: regCookie }), env });
  assert.equal(r403.status, 403);

  // Owner logs in via LINE (no email on LINE), then links Google owner@example.com
  const ownerLine = await upsertOAuthUser(env, {
    provider: 'line',
    providerSub: 'l-owner',
    displayName: 'Isaiah LINE',
  });
  assert.equal(ownerLine.isAdmin, false);

  const ownerLinked = await linkOAuthIdentity(env, ownerLine.user.id, {
    provider: 'google',
    providerSub: 'g-owner',
    email: 'OWNER@EXAMPLE.COM',
    displayName: 'Isaiah Google',
  });
  assert.equal(ownerLinked.ok, true);
  assert.equal(ownerLinked.isAdmin, true);
  const adminCookie = (await createSessionCookie(ownerLinked.user, makeReq('/'), env)).split(';')[0];

  // Create a merged user pair to verify Admin Console shows 1 person = 1 row (merged_into IS NULL)
  const pairG = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-pair',
    email: 'pair@example.com',
    displayName: 'Pair User',
  });
  const pairL = await upsertOAuthUser(env, {
    provider: 'line',
    providerSub: 'l-pair',
    displayName: 'Pair LINE',
  });
  await linkOAuthIdentity(env, pairG.user.id, {
    provider: 'line',
    providerSub: 'l-pair',
    displayName: 'Pair LINE',
  });
  // Verify pairL has merged_into set in DB
  const pairLRow = await env.DB.prepare('SELECT merged_into FROM users WHERE id = ?').bind(pairL.user.id).first();
  assert.equal(pairLRow.merged_into, pairG.user.id);

  // Insert 520 more users to verify NO 500-row cap
  const now = new Date().toISOString();
  env.DB.sqlite.exec('BEGIN');
  const insU = env.DB.sqlite.prepare(
    'INSERT INTO users (id, provider, provider_sub, email, display_name, status, session_version, login_count, created_at, last_login_at, last_active_at) VALUES (?, ?, ?, ?, ?, ?, 1, 1, ?, ?, ?)'
  );
  const insI = env.DB.sqlite.prepare(
    'INSERT INTO user_identities (user_id, provider, provider_sub, email, display_name, linked_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  for (let i = 1; i <= 520; i++) {
    const uid = `bulk-${String(i).padStart(4, '0')}`;
    const prov = i % 2 === 0 ? 'google' : 'line';
    const sub = `sub-${i}`;
    const mail = prov === 'google' ? `user${i}@example.com` : null;
    const name = `Atlas User ${i}`;
    insU.run(uid, prov, sub, mail, name, 'active', now, now, now);
    insI.run(uid, prov, sub, mail, name, now, now);
  }
  env.DB.sqlite.exec('COMMIT');

  // Total non-merged users: regular(1) + owner(1) + pairG(1) + 520 bulk = 523 (pairL excluded!)
  const ovRes = await adminHandler({ request: makeReq('/api/admin/overview', { cookie: adminCookie }), env });
  assert.equal(ovRes.status, 200);
  const ov = await ovRes.json();
  assert.equal(ov.totalUsers, 523);
  assert.equal(ov.activeUsers, 523);
  assert.equal(ov.revokedUsers, 0);
  assert.equal(ov.linkedUsers, 2); // owner + pairG
  assert.ok(ov.totalLogins >= 524);
  assert.ok(typeof ov.events30d === 'number');

  // Page 11 with pageSize=50 -> 23 users on page 11 (proves >500 pagination)
  const p11Res = await adminHandler({
    request: makeReq('/api/admin/users?page=11&pageSize=50', { cookie: adminCookie }),
    env,
  });
  assert.equal(p11Res.status, 200);
  const p11 = await p11Res.json();
  assert.equal(p11.total, 523);
  assert.equal(p11.totalPages, 11);
  assert.equal(p11.users.length, 23);
  assert.equal(p11.hasMore, false);

  // Search for Pair User returns exactly 1 row with both Google and LINE identities
  const pairSearch = await adminHandler({
    request: makeReq('/api/admin/users?q=pair%40example.com', { cookie: adminCookie }),
    env,
  });
  const pairData = await pairSearch.json();
  assert.equal(pairData.total, 1);
  assert.equal(pairData.users[0].identities.length, 2);

  // Per-user detail + paginated timeline via GET /api/admin/users/:id
  await recordUsageEvent(env, regular.user.id, { eventType: 'search', query: '大衛' });
  await recordUsageEvent(env, regular.user.id, { eventType: 'book_view', targetTitle: '創世記' });
  const detailRes = await adminHandler({
    request: makeReq(`/api/admin/users/${regular.user.id}?eventPage=1&eventPageSize=2`, {
      cookie: adminCookie,
    }),
    env,
  });
  assert.equal(detailRes.status, 200);
  const detail = await detailRes.json();
  assert.equal(detail.user.id, regular.user.id);
  assert.equal(detail.events.length, 2);
  assert.equal(detail.hasMore, true);

  // Owner/self revoke is blocked
  const selfRevoke = await adminHandler({
    request: makeReq(`/api/admin/users/${ownerLinked.user.id}/revoke`, {
      method: 'POST',
      cookie: adminCookie,
      body: { reason: 'test' },
    }),
    env,
  });
  assert.equal(selfRevoke.status, 400);

  // Revoke regular user -> immediately invalidates existing session (session_version mismatch -> 401)
  const revokeRes = await adminHandler({
    request: makeReq(`/api/admin/users/${regular.user.id}/revoke`, {
      method: 'POST',
      cookie: adminCookie,
      body: { reason: 'abuse' },
    }),
    env,
  });
  assert.equal(revokeRes.status, 200);

  const meAfterRevoke = await authHandler({
    request: makeReq('/api/auth/me', { cookie: regCookie }),
    env,
  });
  assert.equal(meAfterRevoke.status, 401);

  const usageAfterRevoke = await usagePostHandler({
    request: makeReq('/api/usage/event', {
      method: 'POST',
      cookie: regCookie,
      body: { event_type: 'page_view' },
    }),
    env,
  });
  assert.equal(usageAfterRevoke.status, 401);

  // Fresh OAuth login is blocked while revoked
  const reloginBlocked = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-reg',
    email: 'regular@example.com',
    displayName: 'Regular User',
  });
  assert.equal(reloginBlocked.revoked, true);

  // Restore re-enables fresh login while old cookie stays invalid
  const restoreRes = await adminHandler({
    request: makeReq(`/api/admin/users/${regular.user.id}/restore`, {
      method: 'POST',
      cookie: adminCookie,
    }),
    env,
  });
  assert.equal(restoreRes.status, 200);

  const oldCookieStill401 = await authHandler({
    request: makeReq('/api/auth/me', { cookie: regCookie }),
    env,
  });
  assert.equal(oldCookieStill401.status, 401);

  const reloginOk = await upsertOAuthUser(env, {
    provider: 'google',
    providerSub: 'g-reg',
    email: 'regular@example.com',
    displayName: 'Regular User',
  });
  assert.equal(reloginOk.revoked, false);
});

test('6. Project config, routes, _worker.js removal, sw.js, headers, and frontend copy/security hygiene', () => {
  const root = new URL('../', import.meta.url);

  assert.equal(existsSync(new URL('site/_worker.js', root)), false, 'site/_worker.js must be removed');

  const wrangler = readFileSync(new URL('wrangler.toml', root), 'utf8');
  assert.match(wrangler, /name\s*=\s*"bible-timemap"/);
  assert.match(wrangler, /pages_build_output_dir\s*=\s*"site"/);
  assert.match(wrangler, /database_id\s*=\s*"94786f23-4b82-4140-bf68-12c9e3668949"/);

  const routes = JSON.parse(readFileSync(new URL('site/_routes.json', root), 'utf8'));
  assert.ok(routes.include.includes('/api/*'));
  assert.ok(routes.exclude.includes('/data/*'));
  assert.ok(routes.exclude.includes('/*.js'));

  const sw = readFileSync(new URL('site/sw.js', root), 'utf8');
  assert.match(sw, /ba-2\.16\.0/);
  assert.match(sw, /auth-admin\.css/);
  assert.match(sw, /auth-admin\.js/);
  assert.match(sw, /url\.pathname\.startsWith\(['"]\/api\/['"]\)/);

  const headers = readFileSync(new URL('site/_headers', root), 'utf8');
  assert.match(headers, /https:\/\/profile\.line-scdn\.net/);
  assert.match(headers, /https:\/\/\*\.line-scdn\.net/);

  const indexHtml = readFileSync(new URL('site/index.html', root), 'utf8');
  assert.match(indexHtml, /v2\.16\.0/);
  assert.match(indexHtml, /auth-admin\.css/);
  assert.match(indexHtml, /auth-admin\.js/);

  const adminHtml = readFileSync(new URL('site/admin.html', root), 'utf8');
  assert.match(adminHtml, /btm-admin-root/);
  assert.match(adminHtml, /auth-admin\.js/);

  const frontendJs = readFileSync(new URL('site/auth-admin.js', root), 'utf8');
  assert.doesNotMatch(frontendJs, /\.innerHTML\b/);
  assert.doesNotMatch(frontendJs, /借著/);
  assert.doesNotMatch(frontendJs, /[\u271d\u271e\u2020\u271a\u271f]/);
});
