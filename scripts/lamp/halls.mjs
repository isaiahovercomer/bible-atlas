// site/lamp/halls.js → functions/api/_lib/halls.js（伺服器只接受名單上有的會所）
import fs from 'node:fs';
const R = new URL('../../', import.meta.url), halls = new Function(fs.readFileSync(new URL('site/lamp/halls.js', R), 'utf8') + ';return halls')();
fs.writeFileSync(new URL('functions/api/_lib/halls.js', R), `// 由 scripts/lamp/halls.mjs 產生，不要手改\nexport const HALL_IDS = new Set(${JSON.stringify(halls.map(h => h.id))});\n`); console.log(halls.length, new Set(halls.map(h => h.id)).size);
