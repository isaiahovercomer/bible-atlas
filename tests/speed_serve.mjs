// 量速度用：照 site/_headers 給標頭、用接近 Cloudflare 即時壓縮的 brotli。node tests/speed_serve.mjs <site 資料夾> <埠>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [S, port] = [path.resolve(process.argv[2]), +process.argv[3]], T = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2', glb: 'model/gltf-binary', webmanifest: 'application/manifest+json', pbf: 'application/x-protobuf', wasm: 'application/wasm' };
const rules = []; for (const l of fs.readFileSync(S + '/_headers', 'utf8').split('\n')) { if (!l.trim() || l.startsWith('#')) continue; if (!/^\s/.test(l)) rules.push([new RegExp('^' + l.trim().replace(/[.+?]/g, '\\$&').replace(/\*/g, '.*') + '$'), []]); else rules.at(-1)[1].push(l.trim()); }
const memo = new Map();
http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x'); let p = decodeURIComponent(u.pathname), f = path.join(S, p); if (p.startsWith('/api/')) { r.writeHead(p === '/api/config' ? 200 : 401, { 'Content-Type': 'application/json' }); return r.end('{}'); }
  if (f.endsWith('/') || fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  const h = {}; for (const [re, L] of rules) if (re.test(p)) for (const l of L) { if (l.startsWith('!')) { delete h[l.slice(1).trim().toLowerCase()]; continue; } const i = l.indexOf(':'), k = l.slice(0, i).toLowerCase(), v = l.slice(i + 1).trim(); h[k] = h[k] ? h[k] + ', ' + v : v; } delete h['strict-transport-security'];
  const ext = path.extname(f).slice(1), b = fs.readFileSync(f), tag = '"' + crypto.createHash('md5').update(b).digest('hex') + '"'; h['content-type'] = T[ext] || 'application/octet-stream'; h.etag = tag; if (q.headers['if-none-match'] === tag) { r.writeHead(304, h); return r.end(); }
  if (/html|js|css|json|svg|webmanifest|pbf/.test(ext) && /br/.test(q.headers['accept-encoding'] || '')) { if (!memo.has(tag)) memo.set(tag, zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } })); h['content-encoding'] = 'br'; r.writeHead(200, h); return r.end(memo.get(tag)); }
  r.writeHead(200, h); r.end(b);
}).listen(port, () => console.log('ready'));
