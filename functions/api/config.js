// Bible Timemap (聖經史地時間軸) — Public Safe Config Endpoint (booleans only, no secrets)
import { jsonResponse } from './_lib/auth.js';

export async function onRequestGet(context) {
  const { env } = context;
  return jsonResponse({
    db: Boolean(env?.DB),
    google: Boolean(env?.GOOGLE_CLIENT_ID),
    line: Boolean(env?.LINE_CHANNEL_ID),
  });
}

export async function onRequest(context) {
  if (context.request.method.toUpperCase() === 'GET') {
    return onRequestGet(context);
  }
  return jsonResponse({ error: 'method_not_allowed' }, 405, { Allow: 'GET' });
}
