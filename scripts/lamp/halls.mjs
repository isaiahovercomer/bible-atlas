// 名錄的來源是 site/lampstand/halls.js（座標、門牌校正過，含臺中分區和 3D 模型）。執行 node scripts/lamp/halls.mjs 會產生：
//   site/lamp/halls.js               網頁用：halls、tcGroups（臺中分組）、MODEL（有 3D 模型的）、OLD_HALL（舊編號 → 新編號）
//   functions/api/_lib/halls.js      伺服器用：認得的編號、舊編號對照
// 會所編號就是座標，座標一校正編號就會變：old_ids.json 記着用過的舊編號和名字，靠名字對到新的，舊的打卡才不會丟。
import fs from 'node:fs';
const R = new URL('../../', import.meta.url), read = p => fs.readFileSync(new URL(p, R), 'utf8'), write = (p, s) => fs.writeFileSync(new URL(p, R), s), J = x => JSON.stringify(x);
const src = new Function(read('site/lampstand/halls.js') + ';return { halls, tcGroups, atlas }')(), { atlas } = await import(new URL('site/lampstand/atlas18.js', R)), now = new Set(src.halls.map(h => h.id));
const F = 'scripts/lamp/old_ids.json', old = fs.existsSync(new URL(F, R)) ? JSON.parse(read(F)) : {}, prev = new Function(read('site/lamp/halls.js') + ';return halls')(); for (const h of prev) if (!now.has(h.id)) old[h.id] = h.names;
const alias = {}, lost = []; for (const [id, names] of Object.entries(old)) { if (now.has(id)) { delete old[id]; continue; } const hit = src.halls.filter(h => names.some(n => h.names.includes(n))); hit.length === 1 ? alias[id] = hit[0].id : lost.push([id, names, hit.length]); } if (lost.length) { console.error('這些舊編號對不到唯一的會所，要先處理：', lost); process.exit(1); }
// 模型：五個大樓各有自己的頁；其餘是 hall-編號.html
const BIG = { fx: ['臺中復興大樓', 23, 40, 36], tp: ['臺北三會所', 0, 26, 30], nantou: ['中部相調中心', 32, 60, 40], zy: ['忠義訓練中心', 38, 44, 34], xj: ['信基大樓', 180, 44, 30] }, name = { nantou: '台灣中部相調中心', tp: '台北市召會三會所', zy: '台北市召會六十會所', xj: '台北市召會六會所' }, MODEL = {};
for (const h of src.halls) { const id = h.model || Object.keys(name).find(k => h.names.includes(name[k])); if (!id) continue; if (BIG[id]) { const [title, angle, w, d] = BIG[id]; MODEL[h.id] = { id, page: id, title, angle, w, d, note: '3D 外觀推估' }; } else { const a = atlas[id]; if (!a) throw Error('沒有模型 ' + id); const p = a.foot && a.foot.rings[0], sp = k => { const v = p.map(q => q[k]); return [Math.min(...v), Math.max(...v)]; }; MODEL[h.id] = { id, page: 'hall-' + id, title: a.title, angle: a.foot ? 0 : a.angle, w: a.w, d: a.d, h: a.foot ? a.foot.h : a.n * 3.5, note: a.note || '', img: fs.existsSync(new URL(`site/lampstand/preview-${id}.webp`, R)) ? `preview-${id}.webp` : '', ...(p && { box: [...sp(0), ...sp(1)] }) }; } }
write(F, J(old)); write('site/lamp/halls.js', `// 由 scripts/lamp/halls.mjs 產生，不要手改\nconst halls=${J(src.halls)};\nconst tcGroups=${J(src.tcGroups)};\nconst MODEL=${J(MODEL)};\nconst OLD_HALL=${J(alias)};\n`);
write('functions/api/_lib/halls.js', `// 由 scripts/lamp/halls.mjs 產生，不要手改\nexport const HALL_IDS = new Set(${J([...now])});\nexport const OLD_HALL = ${J(alias)};\nexport const hallId = id => { const k = Object.hasOwn(OLD_HALL, id) ? OLD_HALL[id] : id; return HALL_IDS.has(k) ? k : null; };\n`);
console.log(src.halls.length, '處；模型', Object.keys(MODEL).length, '；舊編號', Object.keys(alias).length);
