// 每一頁會所模型都要載入 hall-ui.js（回地圖、分類好的按鈕）。做了新的模型頁以後執行：node scripts/lampstand-ui.mjs；測試會檢查有沒有漏。
import fs from 'node:fs';
const D = new URL('../site/lampstand/', import.meta.url), TAG = '<script src="./hall-ui.js"></script>';
export const pages = () => fs.readdirSync(D).filter(f => /^(hall-.*|fx|xj|tp|zy|nantou)\.html$/.test(f));
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) { let n = 0; for (const f of pages()) { const u = new URL(f, D), s = fs.readFileSync(u, 'utf8'); if (s.includes('hall-ui.js')) continue; const t = s.includes('</footer>') ? s.replace('</footer>', '</footer>' + TAG) : s.includes('</main>') ? s.replace('</main>', '</main>' + TAG) : null; if (!t) { console.log('沒有認得的結構：', f); continue; } fs.writeFileSync(u, t); n++; } console.log('補上', n, '頁，共', pages().length, '頁'); }
