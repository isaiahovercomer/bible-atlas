// 內容安全規則用「只回報」的方式帶上，測試工具才能在頁面裏執行。
// 本機試用「看見金燈臺」：node tests/lamp_dev.mjs [埠]。記錄放在記憶體裏；/dev-login?u=名字 直接登入（只有這個測試伺服器有）
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { createMockD1 } from './mock_d1.mjs'; import { onRequest as lamp } from '../functions/api/lamp/[[path]].js'; import { createSessionCookie } from '../functions/api/_lib/auth.js'; import { HALL_IDS } from '../functions/api/_lib/halls.js'; import { ensure, today } from '../functions/api/_lib/lamp.js';
const S = new URL('../site/', import.meta.url).pathname, env = { DB: createMockD1(), SESSION_SECRET: 'test-btm-session-secret-at-least-32-chars-long!' }, port = +process.argv[2] || 8820, sql = env.DB.sqlite, T = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', webmanifest: 'application/manifest+json' };
const add = id => sql.prepare("INSERT OR IGNORE INTO users (id, provider, provider_sub, display_name, created_at, last_login_at, last_active_at) VALUES (?, 'line', ?, ?, '', '', '')").run(id, id, id);
await ensure(env.DB); ['溫馨的弟兄', '小麥', '常旅客'].forEach((n, i) => { add('p' + i); sql.prepare('INSERT INTO lamp_people VALUES (?, ?, 1)').run('p' + i, n); });
[...HALL_IDS].forEach((h, i) => { const n = process.env.EMPTY ? 0 : i % 3 ? i * 7 % 5 : (i * 13 % 90); for (let k = 0; k < n; k++) { add('p' + k); sql.prepare('INSERT OR IGNORE INTO lamp_log VALUES (?, ?, ?, ?, ?)').run('p' + k, h, today(Date.now() - (1 + (k + i) % 20) * 864e5), k % 3 ? 'visit' : 'pray', ''); } });
const csp = fs.readFileSync(S + '_headers', 'utf8').split('/lamp/*')[1].match(/\n  Content-Security-Policy: (.*)/)[1];
http.createServer(async (q, r) => {
  const u = new URL(q.url, `http://localhost:${port}`), send = (c, b, h) => { r.writeHead(c, h); r.end(b); };
  if (u.pathname === '/dev-login') { const id = u.searchParams.get('u') || '測試'; add(id); if (id === '站長') sql.prepare("UPDATE users SET email = 'isaiah.overcomer@gmail.com' WHERE id = ?").run(id); return send(302, '', { Location: '/lamp/', 'Set-Cookie': await createSessionCookie({ id, session_version: 1 }, new Request(u), env) }); }
  if (u.pathname === '/api/auth/me') return send(200, '{"isAdmin":false,"identities":[{"provider":"line"}],"providers":{"google":true,"line":true}}', { 'Content-Type': 'application/json' });
  if (u.pathname === '/api/auth/logout') return send(200, '{}', { 'Set-Cookie': 'btm_session=; Path=/; Max-Age=0' });
  if (u.pathname === '/api/config') return send(200, '{"db":true,"google":true,"line":true}', { 'Content-Type': 'application/json' });
  if (u.pathname.startsWith('/api/lamp/')) { const c = []; for await (const x of q) c.push(x); const R = await lamp({ env, params: { path: u.pathname.slice(10).split('/') }, request: new Request(u, { method: q.method, headers: q.headers, body: c.length ? Buffer.concat(c) : undefined }) }); return send(R.status, Buffer.from(await R.arrayBuffer()), Object.fromEntries(R.headers)); }
  let f = path.join(S, decodeURIComponent(u.pathname)); if (f.endsWith('/')) f += 'index.html'; if (!path.extname(f) && fs.existsSync(f + '.html')) f += '.html'; if (!f.startsWith(S) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return send(404, ''); send(200, fs.readFileSync(f), { 'Content-Type': T[f.split('.').pop()] || 'application/octet-stream', ...(u.pathname.startsWith('/lamp/') && { 'Content-Security-Policy-Report-Only': csp }) });
}).listen(port, () => console.log('http://localhost:' + port + '/dev-login?u=測試'));
