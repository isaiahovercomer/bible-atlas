"""Render the app icons and the 1200x630 link-preview image (needs: python3 -m http.server 8765 in site/)."""
import asyncio, base64, os, sys
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ICONS = os.path.join(ROOT, 'site', 'icons')
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765'
CHROME = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None

ART = '''
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d3c2d"/><stop offset="1" stop-color="#2b2118"/></linearGradient>
    <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8f1df"/><stop offset="1" stop-color="#ead9b4"/></linearGradient>
    <clipPath id="card"><rect x="72" y="78" width="368" height="274" rx="30"/></clipPath>
    <clipPath id="bar"><rect x="72" y="386" width="368" height="30" rx="15"/></clipPath>
  </defs>
  <g clip-path="url(#card)">
    <rect x="72" y="78" width="368" height="274" fill="url(#paper)"/>
    <path d="M72,78 H240 C230,126 216,158 198,194 C178,234 140,258 72,266 Z" fill="#9cc4d3"/>
    <path d="M240,78 C230,126 216,158 198,194 C178,234 140,258 72,266" fill="none" stroke="#6f9fb3" stroke-width="5"/>
    <path d="M318,170 C328,192 308,206 322,234" fill="none" stroke="#6fa7c0" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="316" cy="150" rx="15" ry="20" fill="#6fa7c0"/>
    <ellipse cx="328" cy="264" rx="14" ry="32" fill="#6fa7c0"/>
    <path d="M112,310 C150,346 214,342 254,314 S356,302 376,252 S356,196 286,206" fill="none" stroke="#b03a2e" stroke-width="11" stroke-linecap="round" stroke-dasharray="18 17"/>
    <circle cx="112" cy="310" r="15" fill="#b03a2e" stroke="#fff" stroke-width="6"/>
    <circle cx="282" cy="206" r="17" fill="#fff" stroke="#b03a2e" stroke-width="9"/>
  </g>
  <rect x="72" y="78" width="368" height="274" rx="30" fill="none" stroke="#c9b68a" stroke-width="4"/>
  <g clip-path="url(#bar)">
    <rect x="72" y="386" width="52" height="30" fill="#a07a3c"/><rect x="124" y="386" width="46" height="30" fill="#b5651d"/>
    <rect x="170" y="386" width="46" height="30" fill="#6b7f3a"/><rect x="216" y="386" width="52" height="30" fill="#7b3f8c"/>
    <rect x="268" y="386" width="58" height="30" fill="#3f5f8c"/><rect x="326" y="386" width="40" height="30" fill="#2e7d6b"/>
    <rect x="366" y="386" width="40" height="30" fill="#b03a2e"/><rect x="406" y="386" width="34" height="30" fill="#c0622d"/>
  </g>
  <rect x="294" y="372" width="16" height="58" rx="8" fill="#fff" stroke="#2b2118" stroke-width="5"/>
'''
ICON = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#3b2f24"/><rect width="512" height="512" rx="112" fill="url(#bg)"/>{ART}</svg>'
MASK = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#3b2f24"/><rect width="512" height="512" fill="url(#bg)"/><g transform="translate(56 56) scale(.78)">{ART}</g></svg>'

OG = '''<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0}
body{width:1200px;height:630px;overflow:hidden;background:linear-gradient(135deg,#fbf7ee 0%,#f1e6c9 100%);font-family:"Noto Sans CJK TC","Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;color:#3b2f24;position:relative}
.serif{font-family:"Noto Serif CJK TC","Noto Serif TC","Songti TC",serif}
.left{position:absolute;left:64px;top:58px;width:500px}
.kicker{font-size:20px;letter-spacing:.32em;color:#a07a3c;font-weight:700}
h1{font-size:92px;line-height:1.12;margin:18px 0 0;font-weight:900;letter-spacing:.04em}
.sub{font-size:29px;line-height:1.5;margin-top:22px;color:#4a3c2f}
.tags{font-size:21px;color:#6b5b4b;margin-top:14px;letter-spacing:.06em}
.en{font-size:21px;color:#8a7a66;margin-top:14px;font-family:Georgia,serif;font-style:italic}
.brand{position:absolute;left:64px;bottom:58px;display:flex;align-items:center;gap:16px;font-size:21px;color:#6b5b4b}
.brand svg{width:60px;height:60px;border-radius:14px}
.map{position:absolute;right:56px;top:52px;width:540px;height:490px;border-radius:22px;overflow:hidden;box-shadow:0 18px 44px rgba(59,47,36,.32);border:5px solid #fff;background:#d3e2e8}
.map img{width:100%;height:100%;object-fit:cover;display:block}
.badge{position:absolute;left:16px;top:16px;background:rgba(59,47,36,.92);color:#f6efe0;border-radius:12px;padding:8px 16px;font-size:22px;font-weight:700}
.badge small{font-weight:400;font-size:17px;opacity:.85;margin-left:8px}
.bar{position:absolute;left:0;right:0;bottom:0;height:22px;display:flex}.bar i{display:block;height:100%}
</style></head><body>
<div class="left"><div class="kicker">互動歷史地圖</div><h1 class="serif">聖經史地<br>時間軸</h1>
<div class="sub">拖動時間軸，<br>看聖經的歷史在地圖上展開</div>
<div class="tags">列國疆域 · 十二支派 · 地名 · 事件 · 人物行程</div>
<div class="en">Bible History &amp; Geography Timeline</div></div>
<div class="brand">__ICON__<span>bible-timeline-atlas.pages.dev</span></div>
<div class="map"><img src="__MAP__"><div class="badge">主前 1300 年<small>士師時代</small></div></div>
<div class="bar"><i style="flex:4;background:#8a7f6a"></i><i style="flex:4;background:#7d8a6a"></i><i style="flex:9;background:#a07a3c"></i><i style="flex:4;background:#b08d57"></i><i style="flex:8;background:#b5651d"></i><i style="flex:6;background:#8f6b2e"></i><i style="flex:8;background:#6b7f3a"></i><i style="flex:9;background:#7b3f8c"></i><i style="flex:12;background:#3f5f8c"></i><i style="flex:5;background:#5a5a5a"></i><i style="flex:7;background:#2e7d6b"></i><i style="flex:5;background:#8c6f3f"></i><i style="flex:10;background:#b03a2e"></i><i style="flex:10;background:#c0622d"></i><i style="flex:4;background:#4a6d7c"></i></div>
</body></html>'''


async def main():
    open(os.path.join(ICONS, 'favicon.svg'), 'w', encoding='utf-8').write(ICON)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        for name, svg, n in (('icon-512.png', ICON, 512), ('icon-192.png', ICON, 192), ('apple-touch-icon.png', MASK, 180), ('icon-maskable-512.png', MASK, 512)):
            pg = await b.new_page(viewport={'width': n, 'height': n})
            await pg.set_content(f'<html><body style="margin:0;background:transparent">{svg.replace("<svg ", f"<svg width={n} height={n} ")}</body></html>')
            await pg.screenshot(path=os.path.join(ICONS, name), omit_background=True)
            await pg.close()
        pg = await b.new_page(viewport={'width': 1080, 'height': 980}, device_scale_factor=1)
        await pg.goto(BASE + '/?y=-1300')
        await pg.wait_for_function('window.BA && document.querySelector("#year").textContent.length>1', timeout=25000)
        await pg.add_style_tag(content='#top,#tl,#panel,#card,.leaflet-control-container{display:none!important}main{position:fixed;inset:0}.lb.pl{font-size:19px!important}.lb.pl.big{font-size:22px!important}.lb.tribe{font-size:25px!important}.lb.region{font-size:20px!important}.lb.realm{font-size:26px!important}')
        await pg.evaluate('void (document.querySelector("#panel").hidden = true, BA.map.invalidateSize(), BA.map.setView([32.05, 35.32], 9))')
        await pg.wait_for_timeout(1600)
        shot = await pg.screenshot(type='jpeg', quality=88)
        await pg.close()
        html = OG.replace('__MAP__', 'data:image/jpeg;base64,' + base64.b64encode(shot).decode()).replace('__ICON__', ICON)
        pg = await b.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=1)
        await pg.set_content(html)
        await pg.wait_for_timeout(500)
        await pg.screenshot(path=os.path.join(ICONS, 'og-image.png'))
        await b.close()
    for f in sorted(os.listdir(ICONS)):
        print(f, os.path.getsize(os.path.join(ICONS, f)) // 1024, 'KB')

asyncio.run(main())
