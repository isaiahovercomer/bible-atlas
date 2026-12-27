"""Render the app icons and the 1200x630 link-preview image (needs: python3 -m http.server 8765 in site/)."""
import asyncio, base64, os, sys
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ICONS = os.path.join(ROOT, 'site', 'icons')
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765'
CHROME = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None

ART = '''
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#475058"/><stop offset="1" stop-color="#262c30"/></linearGradient>
    <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd9b8"/><stop offset="1" stop-color="#d99a70"/></linearGradient>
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
    <path d="M112,310 C150,346 214,342 254,314 S356,302 376,252 S356,196 286,206" fill="none" stroke="#b2522e" stroke-width="11" stroke-linecap="round" stroke-dasharray="18 17"/>
    <circle cx="112" cy="310" r="15" fill="#b2522e" stroke="#ffffff" stroke-width="6"/>
    <circle cx="282" cy="206" r="17" fill="#ffffff" stroke="#b2522e" stroke-width="9"/>
  </g>
  <rect x="72" y="78" width="368" height="274" rx="30" fill="none" stroke="#a1abb2" stroke-width="4"/>
  <g clip-path="url(#bar)">
    <rect x="72" y="386" width="52" height="30" fill="#a07a3c"/><rect x="124" y="386" width="46" height="30" fill="#b5651d"/>
    <rect x="170" y="386" width="46" height="30" fill="#6b7f3a"/><rect x="216" y="386" width="52" height="30" fill="#7b3f8c"/>
    <rect x="268" y="386" width="58" height="30" fill="#3f5f8c"/><rect x="326" y="386" width="40" height="30" fill="#2e7d6b"/>
    <rect x="366" y="386" width="40" height="30" fill="#b03a2e"/><rect x="406" y="386" width="34" height="30" fill="#c0622d"/>
  </g>
  <rect x="294" y="372" width="16" height="58" rx="8" fill="#ffffff" stroke="#202223" stroke-width="5"/>
'''
ICON = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#2e3031"/><rect width="512" height="512" rx="112" fill="url(#bg)"/>{ART}</svg>'
MASK = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#2e3031"/><rect width="512" height="512" fill="url(#bg)"/><g transform="translate(56 56) scale(.78)">{ART}</g></svg>'

async def main():
    open(os.path.join(ICONS, 'favicon.svg'), 'w', encoding='utf-8').write(ICON)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        for name, svg, n in (('icon-512.png', ICON, 512), ('icon-192.png', ICON, 192), ('apple-touch-icon.png', MASK, 180), ('icon-maskable-512.png', MASK, 512)):
            pg = await b.new_page(viewport={'width': n, 'height': n})
            await pg.set_content(f'<html><body style="margin:0;background:transparent">{svg.replace("<svg ", f"<svg width={n} height={n} ")}</body></html>')
            await pg.screenshot(path=os.path.join(ICONS, name), omit_background=True)
            await pg.close()
        # 連結預覽縮圖：和進場的主畫面同一張圖（site/boot.js）
        pg = await b.new_page(locale='zh-TW', viewport={'width': 1200, 'height': 630}, device_scale_factor=1)
        await pg.route('**/data/*.json', lambda r: None)
        await pg.goto(BASE + '/', wait_until='commit'); await pg.wait_for_selector('#boot h1')
        await pg.add_style_tag(content='#boot .at,#boot::after{display:none!important}#boot *{animation:none!important}#boot>svg{height:100%!important}#boot .in{width:1100px!important;margin-top:64px!important}#boot h1{font-size:150px!important;font-weight:700!important}#boot h2{font-size:42px!important;font-weight:700!important;color:#40362c!important}')
        await pg.evaluate('document.querySelector("#boot svg").setAttribute("preserveAspectRatio","xMidYMid slice");document.querySelector("#boot svg").setAttribute("viewBox","2 108 396 208");document.fonts.ready.then(()=>1)')
        await pg.wait_for_timeout(1500); await pg.screenshot(path=os.path.join(ICONS, 'og-image.png'))
        await b.close()
    for f in sorted(os.listdir(ICONS)):
        print(f, os.path.getsize(os.path.join(ICONS, f)) // 1024, 'KB')

asyncio.run(main())
