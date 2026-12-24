import sys, asyncio, json
from playwright.async_api import async_playwright
BASE = sys.argv[1]
async def icons(b):
    import os
    svg = open('site/icons/favicon.svg', encoding='utf-8').read()
    for n in (192, 512):
        ctx = await b.new_context(viewport={'width': n, 'height': n})
        pg = await ctx.new_page()
        await pg.set_content(f'<html><body style="margin:0">{svg.replace("<svg ", f"<svg width={n} height={n} ")}</body></html>')
        await pg.screenshot(path=f'site/icons/icon-{n}.png')
        await ctx.close()
    ctx = await b.new_context(viewport={'width': 1200, 'height': 630})
    pg = await ctx.new_page()
    await pg.goto(BASE + '/?y=-1491')
    await pg.wait_for_function('window.BA && document.querySelector("#year").textContent.length>1', timeout=20000)
    await pg.evaluate('void (document.querySelector("#panel").hidden=true, BA.map.invalidateSize(), BA.map.setView([30.6,33.8],7))')
    await pg.wait_for_timeout(1500)
    await pg.screenshot(path='site/icons/og-image.png')
    await ctx.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        errs = []
        async def shot(name, w, h, url, actions=None, mobile=False):
            ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2 if mobile else 1, is_mobile=mobile, has_touch=mobile)
            pg = await ctx.new_page()
            pg.on('console', lambda m: errs.append(f'{name}: {m.type}: {m.text}') if m.type in ('error', 'warning') else None)
            pg.on('pageerror', lambda e: errs.append(f'{name}: PAGEERROR {e}'))
            await pg.goto(BASE + url)
            await pg.wait_for_function('window.BA && document.querySelector("#year").textContent.length>1', timeout=20000)
            await pg.wait_for_timeout(900)
            if actions:
                await actions(pg)
                await pg.wait_for_timeout(1400)
            await pg.screenshot(path=f'shots/{name}.png')
            info = await pg.evaluate('({year: document.querySelector("#year").textContent, era: document.querySelector("#eraname").textContent, labels: document.querySelectorAll(".lb").length, rows: document.querySelectorAll("#pbody .row").length, realms: document.querySelectorAll(".lb.realm").length})')
            print(name, json.dumps(info, ensure_ascii=False))
            await ctx.close()
        for name, w, h, url, act, mob in SHOTS:
            await shot(name, w, h, url, act, mob)
        await b.close()
        print('console problems:', len(errs)); [print('  ', e[:300]) for e in errs[:15]]
def at(y, lat, lon, z):
    async def f(pg):
        await pg.evaluate(f'void BA.setYear({y},{{}})'); await pg.evaluate(f'void BA.map.setView([{lat},{lon}],{z})')
    return f
SHOTS = [('r1_-1400', 1366, 820, '/', at(-1400, 33, 37, 5), False), ('r2_-1000', 1366, 820, '/', at(-1000, 32.2, 36, 7), False),
         ('r3_-700', 1366, 820, '/', at(-700, 33.5, 40, 5), False), ('r4_-580', 1366, 820, '/', at(-580, 33.5, 40, 5), False),
         ('r5_-450', 1366, 820, '/', at(-450, 34, 42, 4.5), False), ('r6_-150', 1366, 820, '/', at(-150, 33, 37, 5.5), False),
         ('r7_30', 1366, 820, '/', at(30, 36, 28, 4.5), False), ('r8_-850', 1366, 820, '/', at(-850, 32.0, 35.4, 8), False)]
asyncio.run(main())
