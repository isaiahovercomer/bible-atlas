"""畫臺灣的地形底圖：site/lamp/relief/{z}/{x}/{y}.webp（z5–z10，海是透明的）。
高程來自 AWS Terrain Tiles（terrarium），海岸線用 site/lamp/index.html 裏的 coast。預先畫好，網頁不必在手機上即時算顏色。
執行：python3 scripts/lamp/relief.py"""
import io, json, math, os, re, shutil, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT = R + '/site/lamp/relief'; Z = 10; N = 2 ** Z
fx = lambda lon: (lon + 180) / 360 * N; fy = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * N
x0, x1 = int(fx(118.1)) // 8 * 8, (int(fx(122.2)) // 8 + 1) * 8; y0, y1 = int(fy(26.45)) // 8 * 8, (int(fy(21.8)) // 8 + 1) * 8   # 對齊 z7 的格子
t_ = open(R + '/site/lamp/index.html', encoding='utf8').read(); coast = json.JSONDecoder().raw_decode(t_[t_.index('const coast=') + 12:])[0]['coordinates']
S = 256; W, H = (x1 - x0) * S, (y1 - y0) * S; mask = Image.new('L', (W, H), 0); d = ImageDraw.Draw(mask)
for p in coast: d.polygon([((fx(a) - x0) * S, (fy(b) - y0) * S) for a, b in p[0]], fill=255)
box = mask.getbbox(); bx = [box[0] // S, box[1] // S, box[2] // S + 1, box[3] // S + 1]; elev = np.zeros((H, W), np.float32); m = np.asarray(mask)
need = [(x, y) for y in range(bx[1], bx[3]) for x in range(bx[0], bx[2]) if m[y * S:(y + 1) * S, x * S:(x + 1) * S].any()]
def get(t):
    x, y = t; b = urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x + x0}/{y + y0}.png', timeout=60).read(); a = np.asarray(Image.open(io.BytesIO(b)).convert('RGB')).astype(np.float32)
    elev[y * S:(y + 1) * S, x * S:(x + 1) * S] = np.maximum(0, a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768)
with ThreadPoolExecutor(12) as e: list(e.map(get, need))
STOP = [(0, 'e2efca'), (60, 'd0e6ae'), (400, 'b2d892'), (1100, '97c780'), (2000, 'abc48c'), (2800, 'd2c8a4'), (3300, 'eae2d4'), (3700, 'ffffff')]
cell = 40075017 * math.cos(math.radians(23.7)) / (N * S)
def shade(e, k, az=315, alt=48):
    gy, gx = np.gradient(e * k, cell); n = np.sqrt(gx * gx + gy * gy + 1); a, h = math.radians(az), math.radians(alt)
    return (-gx * math.sin(a) * math.cos(h) + gy * math.cos(a) * math.cos(h) + math.sin(h)) / n / math.sin(h)
soft = np.asarray(Image.fromarray(elev).resize((W // 8, H // 8), Image.BOX).resize((W, H), Image.BICUBIC)); rgb = np.zeros((H, W, 3), np.uint8); lo = np.array([96, 140, 128], np.float32)
for y in range(0, H, 512):   # 一條一條算，省記憶體
    a = max(0, y - 2); e = elev[a:y + 514]; cut = slice(y - a, y - a + 512); s = np.clip(.55 * shade(e, 1.3) + .45 * shade(soft[a:y + 514], 2.2), .25, 1.5)[cut][..., None].astype(np.float32); e = e[cut]
    c = np.stack([np.interp(e, [q[0] for q in STOP], [int(q[1][i:i + 2], 16) for q in STOP]) for i in (0, 2, 4)], -1).astype(np.float32)
    rgb[y:y + 512] = np.clip(np.where(s < 1, c * (1 - (1 - s) * .85) + lo * (1 - s) * .5, c + (255 - c) * (s - 1) * .7), 0, 255)
del soft, elev
im = Image.fromarray(rgb).convert('RGBA'); del rgb, m; im.putalpha(mask.filter(ImageFilter.GaussianBlur(.8))); shutil.rmtree(OUT, ignore_errors=True); n = size = 0
for z in range(Z, 4, -1):
    ox, oy = x0 >> (Z - z), y0 >> (Z - z)
    for y in range(im.height // S):
        for x in range(im.width // S):
            t = im.crop((x * S, y * S, (x + 1) * S, (y + 1) * S))
            k = 2 ** (Z - z)   # 範圍裏全空的海也存一張（很小），網頁才不會要不到
            if not t.getchannel('A').getbbox() and not (int(fx(118.1)) // k <= x + ox <= int(fx(122.2)) // k and int(fy(26.45)) // k <= y + oy <= int(fy(21.8)) // k): continue
            f = f'{OUT}/{z}/{x + ox}'; os.makedirs(f, exist_ok=True); t.save(f'{f}/{y + oy}.webp', quality=82, method=6); n += 1; size += os.path.getsize(f'{f}/{y + oy}.webp')
    if z == 7: bg = Image.new('RGBA', im.size, '#8fcbe6'); bg.alpha_composite(im); bg.convert('RGB').save('/tmp/relief.jpg')
    if z == 7:   # 再上去的格子比較大，補成 z5 的整格
        X, Y = x0 // 32 * 32, y0 // 32 * 32; big = Image.new('RGBA', (((x1 - X - 1) // 32 + 1) * 1024, ((y1 - Y - 1) // 32 + 1) * 1024)); big.paste(im, ((x0 - X) * 32, (y0 - Y) * 32)); im, x0, y0 = big, X, Y
    im = im.convert('RGBa').resize((im.width // 2, im.height // 2), Image.LANCZOS).convert('RGBA')
print(n, '張', round(size / 1e6, 2), 'MB')
