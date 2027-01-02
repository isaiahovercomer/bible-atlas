// 「預先下載」的清單 site/lamp/pack.json：模型頁用到的程式和圖、臺灣的底圖。node scripts/lamp/pack.mjs（scripts/lampstand-ui.mjs 會一起跑）
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const S = fileURLToPath(new URL('../../site', import.meta.url)), L = S + '/lampstand/', got = new Map(), size = p => fs.statSync(p).size;
// 程式裏引用的程式也要一起，版本（?v=）照原來寫的
function js(ref, from) { const u = new URL(ref, 'https://x' + from), k = u.pathname + u.search, f = S + u.pathname; if (got.has(k) || !fs.existsSync(f)) return; got.set(k, size(f)); for (const m of fs.readFileSync(f, 'utf8').matchAll(/(?:from\s*|import\s*\(?\s*)['"](\.[^'"]+\.js[^'"]*)['"]/g)) js(m[1], u.pathname); }
for (const f of fs.readdirSync(L).filter(f => /^(hall-.*|fx|xj|tp|zy|nantou|gallery)\.html$/.test(f)).sort()) { got.set('/lampstand/' + f.slice(0, -5), size(L + f)); for (const m of fs.readFileSync(L + f, 'utf8').matchAll(/(?:src="?|import\(["'])(\.[^"'> ]+\.js[^"'> ]*)/g)) js(m[1], '/lampstand/' + f); }
for (const m of fs.readFileSync(S + '/lamp/halls.js', 'utf8').matchAll(/preview-[\w-]+\.webp(?:\?v=\d+)?/g)) { const f = L + m[0].split('?')[0]; if (fs.existsSync(f)) got.set('/lampstand/' + m[0], size(f)); }
const map = [], land = []; for (const d of ['relief', 'earth']) for (const f of fs.readdirSync(S + '/lamp/' + d, { recursive: true }).sort()) if (/\.webp$/.test(f)) { const p = String(f).split(path.sep).join('/'); map.push([`/lamp/${d}/${p}`, size(`${S}/lamp/${d}/${p}`)]); if (d === 'relief' && +p.split('/')[0] <= 9) land.push(p.slice(0, -5)); }
fs.writeFileSync(S + '/lamp/pack.json', JSON.stringify({ models: [...got], map, land })); console.log('預先下載：模型', got.size, '個檔', (([...got.values()].reduce((a, b) => a + b, 0)) / 1048576).toFixed(1), 'MB；底圖', map.length, '張');
