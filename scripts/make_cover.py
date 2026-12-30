"""封面圖：曠野、星夜、天邊將亮，帳棚裏有燈（亞伯拉罕的帳棚，創十五 5「你向天觀看，數算眾星」）。
全用程式算出來：雜訊地形逐條光線求交、霧、星與銀河、帳棚。用法：python3 scripts/make_cover.py [預覽縮小倍數]"""
import sys, os, numpy as np
from PIL import Image, ImageDraw, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); K = float(sys.argv[1]) if len(sys.argv) > 1 else 1
rng = np.random.default_rng(15); G = rng.random((512, 512)).astype(np.float32); f32 = np.float32
def noise(x, z):
    xi, zi = np.floor(x), np.floor(z); u, v = x - xi, z - zi; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10); a, b = xi.astype(int) & 511, zi.astype(int) & 511; c, d = (a + 1) & 511, (b + 1) & 511
    return (G[b, a] * (1 - u) + G[b, c] * u) * (1 - v) + (G[d, a] * (1 - u) + G[d, c] * u) * v
def ridge(x, z, o):
    s = 0; a = .5; w = 1
    for i in range(o): n = 1 - np.abs(noise(x, z) * 2 - 1); n = n * n * w; s = s + n * a; w = np.clip(n * 1.8, 0, 1); a *= .48; x, z = x * 1.86 + z * .62 + 13.1, z * 1.86 - x * .62 + 7.7
    return s
def fbm(x, z, o):
    s = 0; a = .5
    for i in range(o): s = s + a * noise(x, z); a *= .5; x, z = x * 1.8 + z * .8 + 3.1, z * 1.8 - x * .8 + 9.2
    return s
def H(x, z, o=6):                                   # 近處是緩坡和沙，遠處才起山；中間留一條谷
    m = np.clip((z - 30) / 120, 0, 1); m = m * m * (3 - 2 * m); v = np.clip(np.abs(x - 14 - np.sin(z * .012) * 34) / (46 + z * .16), 0, 1); v = v * v
    return fbm(x * .035, z * .035, min(o, 5)) * 5 + np.sin(x * .55 + fbm(x * .1, z * .1, 2) * 9 + z * .28) * .05 * (z < 90) + m * (ridge(x * .0085 + 4.4, z * .0085 + 1.2, o) * (18 + 62 * v) - 6)
def render(W, Hh, hor, fov, name, down=1):         # down：算大一點再縮小，山邊才沒有鋸齒
    W, Hh = int(W / K), int(Hh / K); px = (np.arange(W) + .5 - W / 2) / Hh * fov; py = (hor - (np.arange(Hh) + .5) / Hh) * fov; X, Y = np.meshgrid(px, py); X, Y = X.astype(f32), Y.astype(f32); L = np.sqrt(X * X + Y * Y + 1); dx, dy, dz = X / L, Y / L, 1 / L
    cy = float(H(np.array([0.]), np.array([0.]))[0]) + 7.5; t = np.full(X.shape, 6, f32); hit = np.zeros(X.shape, bool); pt = t.copy(); live = dy < .33
    for i in range(900):                             # 往前走，走過頭再折半
        k = live & ~hit
        if not k.any(): break
        x, z, y = dx[k] * t[k], dz[k] * t[k], cy + dy[k] * t[k]; g = y - H(x, z, 5); h = g < .0008 * t[k]; ii = np.flatnonzero(k); hit.flat[ii[h]] = True; pt.flat[ii[~h]] = t[k][~h]; st = np.maximum(.0035 * t[k], g * .42); nt = t[k] + st; t.flat[ii[~h]] = nt[~h]; far = ii[~h][nt[~h] > 1500]; live.flat[far] = False
    lo, hi = pt[hit], t[hit]
    for _ in range(6):
        m = (lo + hi) / 2; g = cy + dy[hit] * m - H(dx[hit] * m, dz[hit] * m, 6); lo = np.where(g > 0, m, lo); hi = np.where(g > 0, hi, m)
    t[hit] = hi
    # 天：上面深藍，天邊一線將亮
    e = np.clip(dy, 0, 1); az = dx / np.maximum(dz, .05); dawn = np.exp(-((az - .12) / .75) ** 2); c = lambda *v: np.array(v, f32)
    sky = c(.010, .024, .066)[None, None] + (c(.030, .085, .175) * np.exp(-e * 3.2)[..., None]) + c(.16, .15, .19) * (np.exp(-e * 8) * (.55 + .45 * dawn))[..., None] + c(.95, .46, .17) * (np.exp(-e * 17) * dawn * .62)[..., None] + c(.9, .62, .32) * (np.exp(-e * 46) * dawn * .45)[..., None]
    # 銀河：斜斜一條，裏面有暗雲
    ca, sa = np.cos(.95), np.sin(.95); u = dx * ca + dy * sa; w = -dx * sa + dy * ca - .19; q = fbm(u * 7 + 40, w * 7 + 40, 6); q2 = fbm(u * 15 + 9, w * 22 + 60, 5); band = np.exp(-(w / (.085 + .06 * q)) ** 2); mw = band * np.clip(q * 2.5 - .92, 0, 1) * np.clip(1.5 - 2.1 * np.clip(q2 - .36, 0, 1) * np.exp(-(w / .05) ** 2) * 1.8, .1, 1.4); fade = np.clip((e - .06) / .24, 0, 1)
    sky += (c(.17, .20, .30) * (mw * fade * .52)[..., None] + c(.26, .16, .12) * (mw ** 2 * fade * .42)[..., None])
    n = int(W * Hh * .0026); sx, sy = rng.integers(0, W, n), rng.integers(0, int(Hh * hor), n); b = rng.pareto(1.9, n) * .10 + .06; keep = rng.random(n) < (.32 + .9 * mw[sy, sx] + .1) * fade[sy, sx]; S = np.zeros((Hh, W, 3), f32); tint = np.stack([1 - .10 * rng.random(n), np.full(n, .94), .9 + .1 * rng.random(n)], 1); np.add.at(S, (sy[keep], sx[keep]), (np.minimum(b, 3.4)[:, None] * tint)[keep])
    def blur(a, r):                                  # 浮點數的高斯模糊
        k = np.arange(-int(3 * r + 1), int(3 * r + 1) + 1); g = np.exp(-(k / max(r, .3)) ** 2 / 2); g = (g / g.sum()).astype(f32); o = np.zeros_like(a)
        for i, v in zip(k, g): o += v * np.roll(a, i, 0)
        a, o = o, np.zeros_like(a)
        for i, v in zip(k, g): o += v * np.roll(a, i, 1)
        return o
    s1 = Hh / 1600; sky += S * .62 + blur(S, .75 * s1) * 2.6 + blur(np.where(S > .8, S, 0), 3.2 * s1) * 7
    # 地
    x, z = dx * t, dz * t; E = np.maximum(.03, t * .0012); hh = H(x, z, 7); nx, nz = (H(x - E, z, 7) - H(x + E, z, 7)) / (2 * E), (H(x, z - E, 7) - H(x, z + E, 7)) / (2 * E); nl = np.sqrt(nx * nx + nz * nz + 1); nx, ny, nz = nx / nl, 1 / nl, nz / nl
    rock = np.clip(1.25 - ny * 1.15, 0, 1); alb = c(.36, .27, .20)[None, None] * (1 - rock)[..., None] + c(.22, .17, .15) * rock[..., None]; alb = alb * (.75 + .5 * fbm(x * .9, z * .9, 4))[..., None]
    sun = np.clip(nx * .30 + ny * .16 + nz * .94, 0, 1); moon = np.clip(-nx * .52 + ny * .66 - nz * .54, 0, 1); lit = c(1.25, .62, .30) * (sun * .95)[..., None] + c(.20, .28, .44) * (moon * .62)[..., None] + c(.036, .062, .125) * (.4 + .6 * ny)[..., None]
    tx, tz = TENT; ty = float(H(np.array([tx]), np.array([tz]))[0]); d = np.sqrt((x - tx) ** 2 + (z - tz + 3.2) ** 2 + (hh - ty - .8) ** 2); lam = np.exp(-d / 3.4) * np.clip((tz + 1 - z) / 2.6, 0, 1); lit += c(3.4, 1.65, .55) * (lam * 1.2)[..., None]
    fog = 1 - np.exp(-(t / 760) ** 1.2); low = np.exp(-np.maximum(hh + 1, 0) / 24) * (1 - np.exp(-t / 300)); fc = c(.075, .115, .20) + c(.52, .28, .15) * (dawn * .62)[..., None]; f = np.clip(fog * .82 + low * .20, 0, .96)[..., None]; land = alb * lit * (1 - f) + fc * f
    img = np.where(hit[..., None], land, sky); proj = lambda a, b, y: ((a / b) / fov * Hh + W / 2, (hor - (y - cy) / b / fov) * Hh); unit = Hh / fov
    # 帳棚：黑山羊毛的長帳，中間高，門簾掀開，裏面有燈
    SS = 3; im = Image.new('RGBA', (W * SS, Hh * SS), (0, 0, 0, 0)); D = ImageDraw.Draw(im); glow = Image.new('L', (W, Hh), 0); GD = ImageDraw.Draw(glow)
    def tent(ax, az_, s, light):
        g0 = float(H(np.array([ax]), np.array([az_]))[0]) - .1; P = lambda a, y: tuple(v * SS for v in proj(ax + a * s, az_, g0 + y * s)); hump = [(-5.4, .05), (-4.3, 1.25), (-3.1, 1.62), (-2.2, 2.35), (-1.1, 2.0), (0, 2.78), (1.1, 2.02), (2.3, 2.3), (3.2, 1.55), (4.4, 1.2), (5.6, .05)]; pts = []
        for (a, b), (c1, d1) in zip(hump, hump[1:]):
            for k in np.linspace(0, 1, 8, endpoint=False): pts.append((a + (c1 - a) * k, b + (d1 - b) * k - .16 * np.sin(np.pi * k)))
        pts.append(hump[-1]); D.polygon([P(a, y) for a, y in pts] + [P(5.6, -.35), P(-5.4, -.35)], fill=(23, 18, 20, 255)); D.line([P(a, y + .02) for a, y in pts], fill=(150, 104, 78, 200), width=max(1, int(.05 * s * unit / az_ * SS)), joint='curve')
        for a in (-5.4, 5.6): D.line([P(a * .8, 1.1), P(a * 1.32, -.2)], fill=(20, 16, 18, 255), width=max(1, int(.05 * s * unit / az_ * SS)))
        if light:
            for k in range(26):                      # 門裏的光，由外往內亮
                q = k / 25; col = (int(120 + 135 * q), int(52 + 158 * q ** 1.3), int(18 + 120 * q ** 2.2), 255); i = 1 - .72 * q; D.polygon([P(-1.75 * i + .05, -.12), P(-1.35 * i + .05, .1 + 1.55 * i + .1), P(.05, .1 + 2.05 * i), P(1.4 * i + .05, .1 + 1.5 * i + .1), P(1.85 * i + .05, -.12)], fill=col)
            D.polygon([P(-1.75, -.12), P(-1.35, 1.75), P(-.2, 2.25), P(-1.0, 1.2), P(-1.28, -.12)], fill=(44, 26, 22, 255)); D.line([P(.92, -.1), P(.88, 1.85)], fill=(48, 26, 18, 255), width=max(1, int(.09 * s * unit / az_ * SS)))
            a, b = proj(ax, az_, g0 + .9 * s); r = 3.1 * s * unit / az_; GD.ellipse([a - r * .62, b - r * .5, a + r * .62, b + r * .62], fill=255)
    tent(TENT[0] + 11.5, TENT[1] + 9, 1.0, 0); tent(TENT[0] - 10.5, TENT[1] + 12, .9, 0); tent(*TENT, 1.0, 1)
    # 站在帳外看天的人：小小一個，袍子、頭巾、杖
    ax, az_ = TENT[0] - 5.6, TENT[1] - 3.6; g0 = float(H(np.array([ax]), np.array([az_]))[0]) - .05; P = lambda a, y: tuple(v * SS for v in proj(ax + a, az_, g0 + y)); man = (18, 15, 20, 255)
    D.polygon([P(-.40, 0), P(-.33, .75), P(-.31, 1.32), P(-.16, 1.52), P(.15, 1.52), P(.29, 1.30), P(.30, .75), P(.42, 0)], fill=man); D.polygon([P(-.22, 1.86), P(-.06, 1.98), P(.10, 1.92), P(.15, 1.74), P(.10, 1.5), P(-.30, 1.18), P(-.30, 1.5)], fill=man); D.polygon([P(.08, 1.86), P(.21, 1.80), P(.12, 1.62)], fill=man); D.line([P(.62, 0), P(.55, 1.72)], fill=man, width=max(2, int(.055 * unit / az_ * SS))); D.line([P(.22, 1.30), P(.58, 1.12)], fill=man, width=max(2, int(.13 * unit / az_ * SS))); D.line([P(.30, .1), P(.27, 1.28), P(.20, 1.5)], fill=(226, 140, 74, 210), width=max(1, int(.045 * unit / az_ * SS)))
    ov = np.asarray(im.resize((W, Hh), Image.LANCZOS)).astype(f32) / 255; img = np.clip(img, 0, None); img = 1 - np.exp(-img * 1.42); img = np.clip(img, 0, 1) ** (1 / 1.78)
    img = img * (1 - ov[..., 3:]) + ov[..., :3] * ov[..., 3:]; gl = np.asarray(glow.filter(ImageFilter.GaussianBlur(34 * s1))).astype(f32) / 255; g2 = np.asarray(glow.filter(ImageFilter.GaussianBlur(9 * s1))).astype(f32) / 255; add = c(1.0, .56, .22) * (gl * .42 + g2 * .10)[..., None]; img = 1 - (1 - img) * (1 - np.clip(add, 0, 1))
    img += (rng.random(img.shape[:2]).astype(f32)[..., None] - .5) * .012; out = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)); out = out.resize((round(out.width / down), round(out.height / down)), Image.LANCZOS) if down > 1 else out; out.save(f'{R}/site/icons/{name}.webp' if K == 1 else f'/tmp/{name}.png', **({'quality': 90, 'method': 6} if K == 1 else {})); print(name, out.size)
TENT = (4.5, 38.); render(1620, 2880, .44, 1.10, 'cover-p', 1.5)
TENT = (1.2, 40.); render(3300, 1950, .47, 1.02, 'cover-w', 1.5)
