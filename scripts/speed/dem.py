"""把常看的地形高程烘成自己的小檔（site/dem/z/x/y.webp），不必每次向美國的 AWS 拿。
來源：AWS Terrain Tiles（Terrarium）。海面以下一律 0，約但河谷保留負的高度，和 relief.js 的算法相同；高度取整，用無損 WebP。
範圍：全球 z0–3、聖經地區 z4–6、以色列地 z7–9。用法：python3 scripts/speed/dem.py [暫存資料夾]"""
import io, math, os, sys, urllib.request, concurrent.futures as cf
import numpy as np
from PIL import Image
ROOT = os.path.join(os.path.dirname(__file__), '../../site/dem'); TMP = sys.argv[1] if len(sys.argv) > 1 else '/tmp/dem'
AREAS = [(0, 3, (-180, -85, 180, 85)), (4, 5, (-22, 5, 75, 56)), (6, 6, (-11, 21, 62, 48)), (7, 9, (33.8, 29.2, 36.6, 33.9))]
X = lambda lo, z: int((lo + 180) / 360 * 2 ** z)
Y = lambda la, z: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * 2 ** z)
def jobs():
    for a, b, (w, s, e, n) in AREAS:
        for z in range(a, b + 1):
            m = 2 ** z - 1
            for x in range(max(0, X(w, z)), min(m, X(e, z)) + 1):
                for y in range(max(0, Y(n, z)), min(m, Y(s, z)) + 1): yield z, x, y
def one(k):
    z, x, y = k; p = f'{TMP}/{z}_{x}_{y}.png'
    if not os.path.exists(p):
        for i in range(4):
            try: open(p, 'wb').write(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png', timeout=30).read()); break
            except Exception as e:
                if i == 3: return k, 0, str(e)
    f = f'{ROOT}/{z}/{x}/{y}.webp'
    if os.path.exists(f): return k, os.path.getsize(f), ''
    d = np.asarray(Image.open(p).convert('RGB')).astype(float); h = d[..., 0] * 256 + d[..., 1] + d[..., 2] / 256 - 32768
    j, q = np.mgrid[0:256, 0:256]; lo = (x + q / 256) / 2 ** z * 360 - 180; n = np.pi * (1 - 2 * y / 2 ** z); la0 = math.degrees(math.atan(math.sinh(n))); la1 = math.degrees(math.atan(math.sinh(np.pi * (1 - 2 * (y + 1) / 2 ** z)))); la = la0 + (la1 - la0) / 256 * j
    rift = (la > 30.3) & (la < 33.4) & (lo > 35.15) & (lo < 35.95) & (h > -460); h = np.where((h < 0) & ~rift, 0, h)
    step = 8 if z < 4 else 4 if z < 6 else 2 if z < 8 else 1; v = (np.round(h / step) * step).astype(int); v[(h > 0) & (v == 0)] = step; v += 32768
    o = np.zeros((256, 256, 3), 'uint8'); o[..., 0] = v >> 8; o[..., 1] = v & 255; os.makedirs(f'{ROOT}/{z}/{x}', exist_ok=True)
    Image.fromarray(o).save(f, 'WEBP', lossless=True, quality=80, method=5); return k, os.path.getsize(f), ''
if __name__ == '__main__':
    J = list(jobs()); tot = {}; bad = []
    with cf.ThreadPoolExecutor(16) as ex:
        for k, n, e in ex.map(one, J): tot.setdefault(k[0], []).append(n); e and bad.append((k, e))
    for z in tot: print(z, len(tot[z]), 'tiles', sum(tot[z]) // 1024, 'KB')
    print('bad', len(bad), bad[:3])
