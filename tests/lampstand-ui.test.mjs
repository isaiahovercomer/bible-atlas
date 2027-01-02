import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { pages } from '../scripts/lampstand-ui.mjs';
test('每一頁會所模型都有共用的外框（回地圖、分類的按鈕）；漏了就執行 node scripts/lampstand-ui.mjs', () => {
  const miss = pages().filter(f => !fs.readFileSync(new URL('../site/lampstand/' + f, import.meta.url), 'utf8').includes('hall-ui.js')); assert.deepEqual(miss, []); assert.ok(pages().length > 60);
});
test('每一頁都有分享用的標題、網址和圖，圖檔真的在', () => {
  const D = new URL('../site/lampstand/', import.meta.url), bad = []; for (const f of pages()) { const s = fs.readFileSync(new URL(f, D), 'utf8'), im = s.match(/og:image" content="https:\/\/bible-timemap\.pages\.dev\/lampstand\/([^"?]+)/); if (!/og:title"/.test(s) || !/rel="?canonical/.test(s) || !im || !fs.existsSync(new URL(im[1], D))) bad.push(f); } assert.deepEqual(bad, []);
});
test('打開模型不會順便下載別的模型；預先下載清單裏的檔案都在', () => {
  const sw = fs.readFileSync(new URL('../site/lampstand/sw.js', import.meta.url), 'utf8'); assert.ok(!/allSettled|hall-[a-z]+.*\.html/.test(sw.split('self.onactivate')[0].replace(/hall-ui/g, '')), '不要把模型加進 sw.js；執行 node scripts/lampstand-ui.mjs 就會進預先下載的清單');
  const p = JSON.parse(fs.readFileSync(new URL('../site/lamp/pack.json', import.meta.url), 'utf8')), miss = [...p.models, ...p.map].map(f => f[0].split('?')[0]).filter(f => { const u = new URL('../site' + f, import.meta.url); return !fs.existsSync(u) && !fs.existsSync(new URL(u.href + '.html')); }); assert.deepEqual(miss, []);
});
