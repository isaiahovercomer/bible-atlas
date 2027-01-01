// 系統代理是誰：公開的程式碼裏不寫信箱，只留加鹽的指紋來比對，從指紋讀不出信箱。
// 要換人：node -e "import('./functions/api/_lib/owner.js').then(m=>console.log(m.print('新的信箱')))"，把結果填進 OWNER.print。
const K = [], H0 = [];
for (let n = 2; K.length < 64; n++) { let p = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) { const f = x => (x - Math.floor(x)) * 4294967296 | 0; if (H0.length < 8) H0.push(f(Math.sqrt(n))); K.push(f(Math.cbrt(n))); } }
// SHA-256（同步版：判斷身分的函式都不是 async）
export function sha256(text) {
  const b = new TextEncoder().encode(text), len = (b.length + 72 >> 6) << 6, m = new Uint8Array(len), v = new DataView(m.buffer); m.set(b); m[b.length] = 128; v.setUint32(len - 4, b.length * 8);
  const H = [...H0], w = new Int32Array(64), r = (x, n) => x >>> n | x << 32 - n;
  for (let o = 0; o < len; o += 64) {
    for (let i = 0; i < 64; i++) w[i] = i < 16 ? v.getInt32(o + i * 4) : w[i - 16] + (r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ w[i - 15] >>> 3) + w[i - 7] + (r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ w[i - 2] >>> 10);
    let [a, b2, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) { const t = h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + (e & f ^ ~e & g) + K[i] + w[i] | 0, u = (r(a, 2) ^ r(a, 13) ^ r(a, 22)) + (a & b2 ^ a & c ^ b2 & c) | 0; h = g; g = f; f = e; e = d + t | 0; d = c; c = b2; b2 = a; a = t + u | 0; }
    [a, b2, c, d, e, f, g, h].forEach((x, i) => { H[i] = H[i] + x | 0; });
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
export const print = email => sha256('bible-timemap/owner/' + String(email || '').trim().toLowerCase());
export const OWNER = { print: '2e36dbb7cd857bae17233b20a212398cda566d7584dec6df5377240e845eeccc' };      // 測試會換成測試用的人
export const isOwner = email => Boolean(email) && typeof email === 'string' && print(email) === OWNER.print;
