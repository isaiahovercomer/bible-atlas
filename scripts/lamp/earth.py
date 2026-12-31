"""開場地球的貼圖：NASA Blue Marble（日）加 Black Marble（夜間燈火），調成夜色，轉成麥卡托圖磚 site/lamp/earth/{z}/{x}/{y}.webp。
用法：python3 scripts/lamp/earth.py <three-globe 的 example/img 資料夾>（npm i three-globe；影像是 NASA 公有領域）"""
import math, os, sys
import numpy as np
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/site/lamp/earth'; N = 2048
load = lambda f: np.asarray(Image.open(f'{sys.argv[1]}/{f}').convert('RGB'), dtype=np.float32) / 255
day, night = load('earth-blue-marble.jpg'), load('earth-night.jpg'); H, W, _ = day.shape
y = (np.arange(N) + .5) / N; lat = np.degrees(np.arctan(np.sinh(math.pi * (1 - 2 * y)))); row = np.clip((90 - lat) / 180 * H - .5, 0, H - 1.001); r0 = row.astype(int); f = (row - r0)[:, None, None]


def merc(a): b = a[r0] * (1 - f) + a[r0 + 1] * f; return b.reshape(N, N, W // N, 3).mean(2)


d, n = merc(day), merc(night); lum = d @ np.array([.3, .59, .11], dtype=np.float32); sea = np.clip((d[..., 2] - d[..., 0]) * 5 - .1, 0, 1)[..., None] * (lum[..., None] < .35)
land = (d ** 1.05) * np.array([.62, .74, .80]) + .012; water = np.array([.030, .105, .205]) + d * np.array([.35, .75, .85]); base = land * (1 - sea) + water * sea
glow = np.clip(n @ np.array([.45, .4, .15], dtype=np.float32) - .16, 0, 1)[..., None] ** .85 * 1.5; out = np.clip(base + glow * np.array([1., .70, .34]), 0, 1); im = Image.fromarray((out * 255).astype(np.uint8)); k = 0
for z in range(3):
    n_ = 2 ** z; q = im.resize((512 * n_, 512 * n_), Image.LANCZOS)
    for x in range(n_):
        os.makedirs(f'{R}/{z}/{x}', exist_ok=True)
        for v in range(n_): p = f'{R}/{z}/{x}/{v}.webp'; q.crop((x * 512, v * 512, x * 512 + 512, v * 512 + 512)).save(p, quality=80, method=6); k += os.path.getsize(p)
print(k // 1024, 'KB')
