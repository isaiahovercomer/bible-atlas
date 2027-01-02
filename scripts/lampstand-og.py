#!/usr/bin/env python3
# 分享到 LINE、Facebook 的縮圖：把 og:image 的 WebP 另存一份 JPG（有的程式不認得 WebP），網頁改指 JPG。可以重複執行。
import re, glob, os
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site', 'lampstand'); B = 'https://bible-timemap.pages.dev/lampstand/'; os.makedirs(D + '/og', exist_ok=True); n = 0
for f in sorted(glob.glob(D + '/*.html')):
    s = open(f, encoding='utf8').read(); m = re.search(r'(<meta property="og:image" content=")' + re.escape(B) + r'([\w.-]+)\.webp(\?[^"]*)?"', s)
    if not m or not os.path.exists(f'{D}/{m[2]}.webp'): continue
    im = Image.open(f'{D}/{m[2]}.webp').convert('RGB'); im.save(f'{D}/og/{m[2]}.jpg', quality=80, optimize=True, progressive=True)
    s = s.replace(m[0], f'{m[1]}{B}og/{m[2]}.jpg{m[3] or ""}"', 1)
    s = re.sub(r'(<meta property="og:image:type" content=")image/webp"', r'\1image/jpeg"', s)
    if 'og:image:width' not in s: s = s.replace(f'og/{m[2]}.jpg{m[3] or ""}">', f'og/{m[2]}.jpg{m[3] or ""}"><meta property="og:image:width" content="{im.width}"><meta property="og:image:height" content="{im.height}">', 1)
    open(f, 'w', encoding='utf8').write(s); n += 1
print('縮圖', n, '頁')
