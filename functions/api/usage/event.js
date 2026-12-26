// Bible Timemap (聖經史地時間軸) — Usage Event Tracking Endpoint
import {
  ALLOWED_EVENT_TYPES,
  SESSION_COOKIE,
  clearCookie,
  isSecureRequest,
  jsonResponse,
  recordUsageEvent,
  resolveActiveUser,
} from '../_lib/auth.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  const auth = await resolveActiveUser(request, env);

  if (auth.status === 'revoked') {
    return jsonResponse(
      { error: 'account_revoked', revoked: true },
      403,
      { 'Set-Cookie': clearCookie(SESSION_COOKIE, { secure: isSecureRequest(request) }) }
    );
  }

  if (auth.status !== 'active') {
    return jsonResponse({ error: 'unauthorized' }, 401);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'invalid_json' }, 400);
  }

  const rawEventType = body?.event_type ?? body?.eventType;
  const eventType = typeof rawEventType === 'string' ? rawEventType.trim() : '';
  if (!eventType || !ALLOWED_EVENT_TYPES.has(eventType)) {
    return jsonResponse({ error: 'invalid_event_type' }, 400);
  }

  await recordUsageEvent(env, auth.user.id, {
    eventType,
    targetId: body.target_id ?? body.targetId,
    targetTitle: body.target_title ?? body.targetTitle,
    lang: body.lang,
    query: body.query,
    meta: body.meta,
  });

  return jsonResponse({ ok: true });
}

export async function onRequest(context) {
  if (context.request.method.toUpperCase() === 'POST') {
    return onRequestPost(context);
  }
  return jsonResponse({ error: 'method_not_allowed' }, 405, { Allow: 'POST' });
}
