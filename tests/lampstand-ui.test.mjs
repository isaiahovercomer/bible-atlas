import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { pages } from '../scripts/lampstand-ui.mjs';
test('每一頁會所模型都有共用的外框（回地圖、分類的按鈕）；漏了就執行 node scripts/lampstand-ui.mjs', () => {
  const miss = pages().filter(f => !fs.readFileSync(new URL('../site/lampstand/' + f, import.meta.url), 'utf8').includes('hall-ui.js')); assert.deepEqual(miss, []); assert.ok(pages().length > 60);
});
test('每一頁都有分享用的標題、網址和圖，圖檔真的在', () => {
  const D = new URL('../site/lampstand/', import.meta.url), bad = []; for (const f of pages()) { const s = fs.readFileSync(new URL(f, D), 'utf8'), im = s.match(/og:image" content="https:\/\/bible-timemap\.pages\.dev\/lampstand\/([^"?]+)/); if (!/og:title"/.test(s) || !/rel="?canonical/.test(s) || !im || !fs.existsSync(new URL(im[1], D))) bad.push(f); } assert.deepEqual(bad, []);
});
