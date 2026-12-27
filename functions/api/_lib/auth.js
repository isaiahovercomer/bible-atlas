// Bible Timemap (聖經史地時間軸) — Authentication, Multi-Provider Identity Linking & Usage Tracking Library
// Cloudflare Pages Functions + D1 + Web Crypto HMAC-SHA256

export const SESSION_COOKIE = 'btm_session';
export const STATE_COOKIE = 'btm_oauth_state';
export const OWNER_ADMIN_EMAIL = 'isaiah.overcomer@gmail.com';
export const SESSION_TTL_SEC = 60 * 60 * 24 * 30; // 30 days
export const STATE_TTL_SEC = 60 * 10; // 10 minutes

export const ALLOWED_PROVIDERS = new Set(['google', 'line']);

export const ALLOWED_EVENT_TYPES = new Set([
  'login',
  'logout',
  'account_linked',
  'account_unlinked',
  'page_view',
  'era_select',
  'event_view',
  'place_view',
  'route_view',
  'person_view',
  'book_view',
  'search',
  'globe_toggle',
  'timeline_play',
  'tour_start',
  'explore_open',
  'lang_switch',
  'layer_toggle',
  'scene_save',
]);

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function bytesToBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (str.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

function getSecret(env) {
  const secret = env?.SESSION_SECRET || env?.AUTH_SECRET;
  if (!secret || typeof secret !== 'string' || secret.length < 16) {
    throw new Error('SESSION_SECRET is not configured');
  }
  return secret;
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    textEncoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export async function signToken(payload, env) {
  const secret = getSecret(env);
  const key = await importHmacKey(secret);
  const body = bytesToBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const sigBuf = await crypto.subtle.sign('HMAC', key, textEncoder.encode(body));
  const sig = bytesToBase64Url(new Uint8Array(sigBuf));
  return `${body}.${sig}`;
}

export async function verifyToken(token, env) {
  if (!token || typeof token !== 'string') return null;
  const dot = token.indexOf('.');
  if (dot <= 0 || dot !== token.lastIndexOf('.')) return null;
  const body = token.slice(0, dot);
  const sigStr = token.slice(dot + 1);
  if (!body || !sigStr) return null;

  try {
    const secret = getSecret(env);
    const key = await importHmacKey(secret);
    const expectedBuf = await crypto.subtle.sign('HMAC', key, textEncoder.encode(body));
    const expected = new Uint8Array(expectedBuf);
    const actual = base64UrlToBytes(sigStr);
    if (!timingSafeEqual(expected, actual)) return null;
    const payload = JSON.parse(textDecoder.decode(base64UrlToBytes(body)));
    if (!payload || typeof payload !== 'object') return null;
    if (typeof payload.exp === 'number' && Math.floor(Date.now() / 1000) > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function parseCookies(request) {
  const header = request?.headers?.get?.('cookie') || request?.headers?.get?.('Cookie') || '';
  const cookies = {};
  if (!header) return cookies;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const name = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (name) {
      try {
        cookies[name] = decodeURIComponent(val);
      } catch {
        cookies[name] = val;
      }
    }
  }
  return cookies;
}

export function isSecureRequest(request) {
  try {
    const url = new URL(request.url);
    if (url.protocol === 'https:') return true;
  } catch { /* ignore */ }
  const proto = request?.headers?.get?.('x-forwarded-proto') || '';
  return proto.toLowerCase() === 'https';
}

export function buildCookie(name, value, { maxAge, secure = true, sameSite = 'Lax', path = '/', httpOnly = true } = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`, `Path=${path}`, `SameSite=${sameSite}`];
  if (typeof maxAge === 'number') parts.push(`Max-Age=${Math.max(0, Math.floor(maxAge))}`);
  if (httpOnly) parts.push('HttpOnly');
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

export function clearCookie(name, { secure = true, sameSite = 'Lax', path = '/' } = {}) {
  return buildCookie(name, '', { maxAge: 0, secure, sameSite, path, httpOnly: true });
}

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  return new Response(JSON.stringify(data), { status, headers });
}

export function sanitizeReturnTo(raw) {
  if (!raw || typeof raw !== 'string') return '/';
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return '/';
  }
  try {
    const url = new URL(trimmed, 'https://bible-timemap.local');
    if (url.origin !== 'https://bible-timemap.local') return '/';
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return '/';
  }
}

export function normalizeEmail(email) {
  if (!email || typeof email !== 'string') return '';
  return email.trim().toLowerCase();
}

export function isOwnerEmail(email) {
  return normalizeEmail(email) === OWNER_ADMIN_EMAIL.toLowerCase();
}

export function isUserOwner(user, identities = []) {
  if (isOwnerEmail(user?.email)) return true;
  if (Array.isArray(identities)) {
    for (const id of identities) {
      if (isOwnerEmail(id?.email)) return true;
    }
  }
  return false;
}

export function isUserAdmin(user, identities = []) {
  return isUserOwner(user, identities);
}

export function getProviderFlags(env) {
  return {
    google: Boolean(env?.GOOGLE_CLIENT_ID && env?.GOOGLE_CLIENT_SECRET),
    line: Boolean(env?.LINE_CHANNEL_ID && env?.LINE_CHANNEL_SECRET),
  };
}

function asObj(v) {
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}

const SLOTS = ['arm', 'off', 'head', 'neck', 'body', 'hand', 'waist', 'foot'];
const num = (v, lo, hi) => Math.max(lo, Math.min(hi, Number.isFinite(+v) ? +v : lo));

// 隊伍、穿戴、主角的加點、詞條、差遣：只留認得的形狀
function cleanKit(k) {
  const q = asObj(k);
  if (!Number.isFinite(q.t)) return null;
  const id = v => typeof v === 'string' && /^[a-z0-9_]{1,16}$/.test(v) && v !== '__proto__';
  const wear = {};
  for (const u of Object.keys(asObj(q.wear)).filter(id).slice(0, 140)) {
    wear[u] = {};
    for (const s of SLOTS) if (id(asObj(q.wear[u])[s])) wear[u][s] = q.wear[u][s];
  }
  const out = { t: q.t, team: (Array.isArray(q.team) ? q.team : []).filter(id).slice(0, 3), wear };
  if (q.hero) {
    const h = asObj(q.hero);
    out.hero = { cls: id(h.cls) ? h.cls : 'sh', at: Array.from({ length: 5 }, (_, i) => Math.floor(num(asObj({ a: h.at }).a?.[i], 0, 40))), sk: {}, eq: {} };
    if (h.t) out.hero.t = 1;
    for (const s of Object.keys(asObj(h.sk)).filter(id).slice(0, 60)) out.hero.sk[s] = Math.floor(num(h.sk[s], 0, 5));
    for (const s of Object.keys(asObj(h.eq)).filter(id).slice(0, 8)) if (Array.isArray(h.eq[s])) out.hero.eq[s] = h.eq[s].slice(0, 3).map(v => Math.floor(num(v, -1, 8)));
  }
  if (q.af) {
    out.af = {};
    for (const g of Object.keys(asObj(q.af)).filter(id).slice(0, 220)) if (Array.isArray(q.af[g])) out.af[g] = q.af[g].filter(x => Array.isArray(x) && id(x[0])).slice(0, 2).map(x => [x[0], num(x[1], 0, .1)]);
  }
  if (Array.isArray(q.go)) out.go = q.go.filter(g => g && Array.isArray(g.who)).slice(0, 3).map(g => ({ i: Math.floor(num(g.i, 0, 20)), who: g.who.filter(id).slice(0, 2), t0: num(g.t0, 0, 1e14) }));
  return out;
}

export function mergeSceneSave(a, b) {
  const oa = asObj(a);
  const ob = asObj(b);
  const out = {
    xp: Math.max(+oa.xp || 0, +ob.xp || 0),
    items: {},
    seen: {},
    done: {},
  };
  // 隊伍和穿戴：以比較新的為準
  const kit = [cleanKit(oa.kit), cleanKit(ob.kit)].filter(Boolean).sort((x, y) => y.t - x.t)[0];
  if (kit) out.kit = kit;
  for (const s of [asObj(oa.items), asObj(ob.items)]) {
    for (const k in s) out.items[k] = Math.max(out.items[k] || 0, +s[k] || 0);
  }
  for (const s of [asObj(oa.seen), asObj(ob.seen)]) {
    for (const k in s) out.seen[k] = 1;
  }
  for (const s of [asObj(oa.done), asObj(ob.done)]) {
    for (const k in s) {
      const d = asObj(s[k]);
      const p = out.done[k];
      out.done[k] = p
        ? {
            ...p,
            ...d,
            n: Math.max(+p.n || 0, +d.n || 0),
            wrong: Math.min(p.wrong ?? 99, d.wrong ?? 99),
            hints: Math.min(p.hints ?? 99, d.hints ?? 99),
            t: Math.max(+p.t || 0, +d.t || 0),
          }
        : d;
    }
  }
  return out;
}

function parseJsonSafe(raw) {
  if (!raw || typeof raw !== 'string') return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function formatIdentity(row) {
  if (!row) return null;
  return {
    provider: row.provider,
    providerSub: row.provider_sub,
    email: row.email || null,
    displayName: row.display_name || '',
    avatarUrl: row.avatar_url || null,
    linkedAt: row.linked_at || null,
    lastLoginAt: row.last_login_at || null,
  };
}

export function formatUser(user, identities = [], isAdmin = false) {
  if (!user) return null;
  return {
    id: user.id,
    provider: user.provider,
    email: user.email || null,
    displayName: user.display_name || '',
    avatarUrl: user.avatar_url || null,
    status: user.status,
    isAdmin: Boolean(isAdmin),
    loginCount: Number(user.login_count || 0),
    createdAt: user.created_at,
    lastLoginAt: user.last_login_at,
    lastActiveAt: user.last_active_at,
    revokedAt: user.revoked_at || null,
    revokedReason: user.revoked_reason || null,
    identities: identities.map(formatIdentity),
  };
}

export async function getUserIdentities(db, userId) {
  const res = await db
    .prepare(
      'SELECT id, user_id, provider, provider_sub, email, display_name, avatar_url, linked_at, last_login_at FROM user_identities WHERE user_id = ? ORDER BY linked_at ASC, id ASC'
    )
    .bind(userId)
    .all();
  return res?.results || [];
}

async function resolveCanonicalUser(db, user) {
  let curr = user;
  let hops = 0;
  while (curr && curr.merged_into && hops < 5) {
    curr = await db.prepare('SELECT * FROM users WHERE id = ?').bind(curr.merged_into).first();
    hops += 1;
  }
  return curr || null;
}

export async function createSessionCookie(user, request, env) {
  const now = Math.floor(Date.now() / 1000);
  const token = await signToken(
    {
      uid: user.id,
      sv: Number(user.session_version || 1),
      iat: now,
      exp: now + SESSION_TTL_SEC,
    },
    env
  );
  return buildCookie(SESSION_COOKIE, token, {
    maxAge: SESSION_TTL_SEC,
    secure: isSecureRequest(request),
    sameSite: 'Lax',
    path: '/',
    httpOnly: true,
  });
}

export async function createStateCookie(payload, request, env) {
  const now = Math.floor(Date.now() / 1000);
  const token = await signToken(
    {
      ...payload,
      iat: now,
      exp: now + STATE_TTL_SEC,
    },
    env
  );
  return buildCookie(STATE_COOKIE, token, {
    maxAge: STATE_TTL_SEC,
    secure: isSecureRequest(request),
    sameSite: 'Lax',
    path: '/',
    httpOnly: true,
  });
}

export async function resolveActiveUser(request, env) {
  const cookies = parseCookies(request);
  const rawToken = cookies[SESSION_COOKIE];
  if (!rawToken) {
    return { status: 'none', user: null, identities: [], isAdmin: false };
  }

  const payload = await verifyToken(rawToken, env);
  if (!payload || !payload.uid) {
    return { status: 'invalid', user: null, identities: [], isAdmin: false };
  }

  const db = env?.DB;
  if (!db) {
    return { status: 'invalid', user: null, identities: [], isAdmin: false };
  }

  const user = await db
    .prepare('SELECT * FROM users WHERE id = ?')
    .bind(payload.uid)
    .first();

  if (!user || user.merged_into) {
    return { status: 'invalid', user: null, identities: [], isAdmin: false };
  }

  if (Number(user.session_version || 1) !== Number(payload.sv || 0)) {
    return { status: 'invalid', user: null, identities: [], isAdmin: false };
  }

  if (user.status === 'revoked') {
    return {
      status: 'revoked',
      user,
      identities: [],
      isAdmin: false,
      revokedReason: user.revoked_reason || null,
    };
  }

  const identities = await getUserIdentities(db, user.id);
  const isAdmin = isUserAdmin(user, identities);
  return { status: 'active', user, identities, isAdmin };
}

export const authenticateRequest = resolveActiveUser;

export async function requireAdmin(request, env) {
  const auth = await resolveActiveUser(request, env);
  if (auth.status === 'revoked') {
    return {
      ok: false,
      response: jsonResponse(
        { error: 'account_revoked', revoked: true, reason: auth.revokedReason },
        403,
        { 'Set-Cookie': clearCookie(SESSION_COOKIE, { secure: isSecureRequest(request) }) }
      ),
    };
  }
  if (auth.status !== 'active') {
    return {
      ok: false,
      response: jsonResponse({ error: 'unauthorized' }, 401),
    };
  }
  if (!auth.isAdmin) {
    return {
      ok: false,
      response: jsonResponse({ error: 'forbidden' }, 403),
    };
  }
  return { ok: true, auth };
}

function cleanStr(val, maxLen = 256) {
  if (val === null || val === undefined) return null;
  const s = String(val).trim();
  if (!s) return null;
  return s.length > maxLen ? s.slice(0, maxLen) : s;
}

export async function recordUsageEvent(env, userId, event = {}) {
  const db = env?.DB;
  if (!db || !userId) return false;
  const eventType = cleanStr(event.eventType ?? event.event_type, 64);
  if (!eventType || !ALLOWED_EVENT_TYPES.has(eventType)) {
    return false;
  }

  const targetId = cleanStr(event.targetId ?? event.target_id, 128);
  const targetTitle = cleanStr(event.targetTitle ?? event.target_title, 256);
  const lang = cleanStr(event.lang, 32);
  const query = cleanStr(event.query, 256);
  let metaJson = null;
  if (event.meta !== undefined && event.meta !== null) {
    try {
      const serialized = typeof event.meta === 'string' ? event.meta : JSON.stringify(event.meta);
      metaJson = serialized.length > 2000 ? serialized.slice(0, 2000) : serialized;
    } catch {
      metaJson = null;
    }
  }

  const now = new Date().toISOString();
  await db
    .prepare(
      'INSERT INTO usage_events (user_id, event_type, target_id, target_title, lang, query, meta_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    )
    .bind(userId, eventType, targetId, targetTitle, lang, query, metaJson, now)
    .run();

  await db
    .prepare('UPDATE users SET last_active_at = ? WHERE id = ?')
    .bind(now, userId)
    .run();

  return true;
}

export async function upsertOAuthUser(env, profile) {
  const db = env?.DB;
  if (!db) throw new Error('DB binding is not configured');

  const provider = profile.provider;
  const providerSub = String(profile.providerSub || '').trim();
  if (!ALLOWED_PROVIDERS.has(provider) || !providerSub) {
    throw new Error('Invalid OAuth profile');
  }

  const email = cleanStr(profile.email, 256);
  const displayName = cleanStr(profile.displayName, 256) || email || `${provider.toUpperCase()} User`;
  const avatarUrl = cleanStr(profile.avatarUrl, 1024);
  const now = new Date().toISOString();

  // Look up via user_identities first, then fallback to active users table
  let identity = await db
    .prepare('SELECT * FROM user_identities WHERE provider = ? AND provider_sub = ?')
    .bind(provider, providerSub)
    .first();

  let user = null;
  if (identity) {
    const rawUser = await db.prepare('SELECT * FROM users WHERE id = ?').bind(identity.user_id).first();
    user = await resolveCanonicalUser(db, rawUser);
  }
  if (!user) {
    const rawUser = await db
      .prepare('SELECT * FROM users WHERE provider = ? AND provider_sub = ? AND merged_into IS NULL')
      .bind(provider, providerSub)
      .first();
    user = await resolveCanonicalUser(db, rawUser);
  }

  if (user) {
    if (user.status === 'revoked') {
      return {
        revoked: true,
        revokedReason: user.revoked_reason || null,
        user,
        identities: [],
        isAdmin: false,
        isNew: false,
      };
    }

    const nextEmail = user.email || email;
    const nextDisplayName = displayName || user.display_name || '';
    const nextAvatar = avatarUrl || user.avatar_url || null;

    await db
      .prepare(
        'UPDATE users SET email = ?, display_name = ?, avatar_url = ?, login_count = login_count + 1, last_login_at = ?, last_active_at = ? WHERE id = ?'
      )
      .bind(nextEmail, nextDisplayName, nextAvatar, now, now, user.id)
      .run();

    if (identity) {
      await db
        .prepare(
          'UPDATE user_identities SET user_id = ?, email = COALESCE(?, email), display_name = COALESCE(?, display_name), avatar_url = COALESCE(?, avatar_url), last_login_at = ? WHERE id = ?'
        )
        .bind(user.id, email, displayName, avatarUrl, now, identity.id)
        .run();
    } else {
      await db
        .prepare(
          'INSERT INTO user_identities (user_id, provider, provider_sub, email, display_name, avatar_url, linked_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        )
        .bind(user.id, provider, providerSub, email, displayName, avatarUrl, now, now)
        .run();
    }

    const updatedUser = await db.prepare('SELECT * FROM users WHERE id = ?').bind(user.id).first();
    const identities = await getUserIdentities(db, user.id);
    const isAdmin = isUserAdmin(updatedUser, identities);
    await recordUsageEvent(env, user.id, { eventType: 'login', meta: { provider } });
    return { revoked: false, user: updatedUser, identities, isAdmin, isNew: false };
  }

  // Create new user + identity
  const newId = crypto.randomUUID();
  await db
    .prepare(
      'INSERT INTO users (id, provider, provider_sub, email, display_name, avatar_url, status, session_version, login_count, created_at, last_login_at, last_active_at) VALUES (?, ?, ?, ?, ?, ?, ?, 1, 1, ?, ?, ?)'
    )
    .bind(newId, provider, providerSub, email, displayName, avatarUrl, 'active', now, now, now)
    .run();

  await db
    .prepare(
      'INSERT INTO user_identities (user_id, provider, provider_sub, email, display_name, avatar_url, linked_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    )
    .bind(newId, provider, providerSub, email, displayName, avatarUrl, now, now)
    .run();

  const createdUser = await db.prepare('SELECT * FROM users WHERE id = ?').bind(newId).first();
  const identities = await getUserIdentities(db, newId);
  const isAdmin = isUserAdmin(createdUser, identities);
  await recordUsageEvent(env, newId, { eventType: 'login', meta: { provider, isNew: true } });
  return { revoked: false, user: createdUser, identities, isAdmin, isNew: true };
}

export async function linkOAuthIdentity(env, currentUserId, profile) {
  const db = env?.DB;
  if (!db) throw new Error('DB binding is not configured');

  const provider = profile.provider;
  const providerSub = String(profile.providerSub || '').trim();
  if (!ALLOWED_PROVIDERS.has(provider) || !providerSub) {
    return { ok: false, error: 'invalid_profile', status: 400 };
  }

  const email = cleanStr(profile.email, 256);
  const displayName = cleanStr(profile.displayName, 256) || email || '';
  const avatarUrl = cleanStr(profile.avatarUrl, 1024);
  const now = new Date().toISOString();

  const currentUser = await db.prepare('SELECT * FROM users WHERE id = ?').bind(currentUserId).first();
  if (!currentUser || currentUser.merged_into || currentUser.status === 'revoked') {
    return { ok: false, error: 'account_unavailable', status: 403 };
  }

  const currentIdentities = await getUserIdentities(db, currentUserId);
  const existingForProvider = currentIdentities.find(id => id.provider === provider);

  if (existingForProvider) {
    if (existingForProvider.provider_sub === providerSub) {
      await db
        .prepare(
          'UPDATE user_identities SET email = COALESCE(?, email), display_name = COALESCE(?, display_name), avatar_url = COALESCE(?, avatar_url), last_login_at = ? WHERE id = ?'
        )
        .bind(email, displayName, avatarUrl, now, existingForProvider.id)
        .run();
      const refreshedUser = await db.prepare('SELECT * FROM users WHERE id = ?').bind(currentUserId).first();
      const refreshedIdentities = await getUserIdentities(db, currentUserId);
      return {
        ok: true,
        merged: false,
        alreadyLinked: true,
        user: refreshedUser,
        identities: refreshedIdentities,
        isAdmin: isUserAdmin(refreshedUser, refreshedIdentities),
      };
    }
    return { ok: false, error: 'provider_already_linked', status: 409 };
  }

  // Check if this (provider, provider_sub) belongs to another user
  const otherIdentity = await db
    .prepare('SELECT * FROM user_identities WHERE provider = ? AND provider_sub = ?')
    .bind(provider, providerSub)
    .first();

  let otherUser = null;
  if (otherIdentity && otherIdentity.user_id !== currentUserId) {
    const rawOther = await db.prepare('SELECT * FROM users WHERE id = ?').bind(otherIdentity.user_id).first();
    otherUser = await resolveCanonicalUser(db, rawOther);
  } else if (!otherIdentity) {
    const fallbackOther = await db
      .prepare('SELECT * FROM users WHERE provider = ? AND provider_sub = ? AND id != ? AND merged_into IS NULL')
      .bind(provider, providerSub, currentUserId)
      .first();
    if (fallbackOther) otherUser = fallbackOther;
  }

  if (otherUser && otherUser.id !== currentUserId) {
    // Never let linking bypass revocation
    if (otherUser.status === 'revoked') {
      return { ok: false, error: 'other_account_revoked', status: 403 };
    }

    const otherIdentities = await getUserIdentities(db, otherUser.id);
    const currentProviders = new Set(currentIdentities.map(i => i.provider));
    for (const oi of otherIdentities) {
      if (currentProviders.has(oi.provider)) {
        return { ok: false, error: 'merge_provider_conflict', status: 409 };
      }
    }

    const mergedLoginCount = Number(currentUser.login_count || 0) + Number(otherUser.login_count || 0);
    const mergedCreatedAt =
      currentUser.created_at && otherUser.created_at
        ? currentUser.created_at < otherUser.created_at
          ? currentUser.created_at
          : otherUser.created_at
        : currentUser.created_at || otherUser.created_at || now;
    const mergedLastLoginAt = [currentUser.last_login_at, otherUser.last_login_at, now]
      .filter(Boolean)
      .sort()
      .pop();
    const mergedLastActiveAt = [currentUser.last_active_at, otherUser.last_active_at, now]
      .filter(Boolean)
      .sort()
      .pop();
    const mergedEmail = currentUser.email || otherUser.email || email || null;
    const mergedAvatar = currentUser.avatar_url || otherUser.avatar_url || avatarUrl || null;
    const mergedDisplayName = currentUser.display_name || otherUser.display_name || displayName || '';

    let mergedSceneSave = currentUser.scene_save || otherUser.scene_save || null;
    if (currentUser.scene_save || otherUser.scene_save) {
      const saveA = parseJsonSafe(currentUser.scene_save);
      const saveB = parseJsonSafe(otherUser.scene_save);
      if (saveA && saveB) {
        mergedSceneSave = JSON.stringify(mergeSceneSave(saveA, saveB));
      } else if (saveA) {
        mergedSceneSave = JSON.stringify(saveA);
      } else if (saveB) {
        mergedSceneSave = JSON.stringify(saveB);
      }
    }

    const statements = [
      db
        .prepare('UPDATE usage_events SET user_id = ? WHERE user_id = ?')
        .bind(currentUserId, otherUser.id),
      db
        .prepare('UPDATE user_identities SET user_id = ? WHERE user_id = ?')
        .bind(currentUserId, otherUser.id),
      db
        .prepare(
          'UPDATE users SET login_count = ?, created_at = ?, last_login_at = ?, last_active_at = ?, email = ?, avatar_url = ?, display_name = ?, scene_save = ? WHERE id = ?'
        )
        .bind(
          mergedLoginCount,
          mergedCreatedAt,
          mergedLastLoginAt,
          mergedLastActiveAt,
          mergedEmail,
          mergedAvatar,
          mergedDisplayName,
          mergedSceneSave,
          currentUserId
        ),
      db
        .prepare('UPDATE users SET merged_into = ?, session_version = session_version + 1 WHERE id = ?')
        .bind(currentUserId, otherUser.id),
    ];

    if (typeof db.batch === 'function') {
      await db.batch(statements);
    } else {
      for (const stmt of statements) {
        await stmt.run();
      }
    }

    // Ensure the linked identity has fresh metadata
    await db
      .prepare(
        'UPDATE user_identities SET email = COALESCE(?, email), display_name = COALESCE(?, display_name), avatar_url = COALESCE(?, avatar_url), last_login_at = ? WHERE user_id = ? AND provider = ?'
      )
      .bind(email, displayName, avatarUrl, now, currentUserId, provider)
      .run();

    await recordUsageEvent(env, currentUserId, {
      eventType: 'account_linked',
      meta: { provider, merged: true, mergedFromUserId: otherUser.id },
    });

    const mergedUser = await db.prepare('SELECT * FROM users WHERE id = ?').bind(currentUserId).first();
    const mergedIdentities = await getUserIdentities(db, currentUserId);
    return {
      ok: true,
      merged: true,
      alreadyLinked: false,
      user: mergedUser,
      identities: mergedIdentities,
      isAdmin: isUserAdmin(mergedUser, mergedIdentities),
    };
  }

  // Brand-new identity for this user
  await db
    .prepare(
      'INSERT INTO user_identities (user_id, provider, provider_sub, email, display_name, avatar_url, linked_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    )
    .bind(currentUserId, provider, providerSub, email, displayName, avatarUrl, now, now)
    .run();

  const nextEmail = currentUser.email || email || null;
  const nextAvatar = currentUser.avatar_url || avatarUrl || null;
  const nextDisplayName = currentUser.display_name || displayName || '';
  await db
    .prepare(
      'UPDATE users SET email = ?, avatar_url = ?, display_name = ?, last_active_at = ? WHERE id = ?'
    )
    .bind(nextEmail, nextAvatar, nextDisplayName, now, currentUserId)
    .run();

  await recordUsageEvent(env, currentUserId, {
    eventType: 'account_linked',
    meta: { provider, merged: false },
  });

  const updatedUser = await db.prepare('SELECT * FROM users WHERE id = ?').bind(currentUserId).first();
  const identities = await getUserIdentities(db, currentUserId);
  return {
    ok: true,
    merged: false,
    alreadyLinked: false,
    user: updatedUser,
    identities,
    isAdmin: isUserAdmin(updatedUser, identities),
  };
}

export async function unlinkOAuthIdentity(env, currentUserId, provider) {
  const db = env?.DB;
  if (!db) throw new Error('DB binding is not configured');

  if (!ALLOWED_PROVIDERS.has(provider)) {
    return { ok: false, error: 'invalid_provider', status: 400 };
  }

  const user = await db.prepare('SELECT * FROM users WHERE id = ?').bind(currentUserId).first();
  if (!user || user.merged_into || user.status === 'revoked') {
    return { ok: false, error: 'account_unavailable', status: 403 };
  }

  const identities = await getUserIdentities(db, currentUserId);
  if (identities.length < 2) {
    return { ok: false, error: 'cannot_unlink_last_identity', status: 400 };
  }

  const target = identities.find(i => i.provider === provider);
  if (!target) {
    return { ok: false, error: 'not_linked', status: 404 };
  }

  const remaining = identities.find(i => i.provider !== provider);
  // GEM28: 站長鎖定——若此帳號是站長（users.email 或任一綁定身分的 email 為站長信箱），
  // 解除綁定前先把站長信箱保留在 users.email，避免解除 Google 綁定後失去站長身分。
  if (isUserOwner(user, identities) && !isOwnerEmail(user.email)) {
    await db.prepare('UPDATE users SET email = ? WHERE id = ?').bind(OWNER_ADMIN_EMAIL, currentUserId).run();
    user.email = OWNER_ADMIN_EMAIL;
  }
  const now = new Date().toISOString();

  await db
    .prepare('DELETE FROM user_identities WHERE user_id = ? AND provider = ?')
    .bind(currentUserId, provider)
    .run();

  if (user.provider === provider && remaining) {
    await db
      .prepare('UPDATE users SET provider = ?, provider_sub = ?, last_active_at = ? WHERE id = ?')
      .bind(remaining.provider, remaining.provider_sub, now, currentUserId)
      .run();
  } else {
    await db
      .prepare('UPDATE users SET last_active_at = ? WHERE id = ?')
      .bind(now, currentUserId)
      .run();
  }

  await recordUsageEvent(env, currentUserId, {
    eventType: 'account_unlinked',
    meta: { provider },
  });

  const updatedUser = await db.prepare('SELECT * FROM users WHERE id = ?').bind(currentUserId).first();
  const updatedIdentities = await getUserIdentities(db, currentUserId);
  return {
    ok: true,
    user: updatedUser,
    identities: updatedIdentities,
    isAdmin: isUserAdmin(updatedUser, updatedIdentities),
  };
}
