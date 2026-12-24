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
        await icons(b)
        for name, w, h, url, act, mob in SHOTS:
            await shot(name, w, h, url, act, mob)
        await b.close()
        print('console problems:', len(errs)); [print('  ', e[:300]) for e in errs[:15]]
async def exodus(pg):
    await pg.evaluate('void BA.setYear(-1491,{})'); await pg.evaluate('void BA.map.setView([30.2,33.6],7)')
async def paul(pg):
    await pg.click('#results >> nth=0') if False else None
    await pg.fill('#q', '保羅第二次'); await pg.wait_for_timeout(300); await pg.click('#results button')
async def tribes(pg):
    await pg.evaluate('void BA.setYear(-1300,{})'); await pg.evaluate('void BA.map.setView([32.0,35.3],8.5)')
async def assyria(pg):
    await pg.evaluate('void BA.setYear(-700,{})'); await pg.evaluate('void BA.map.setView([33.5,40],5.5)')
async def en(pg):
    await pg.click('#btn-lang'); await pg.evaluate('void BA.setYear(29,{})'); await pg.evaluate('void BA.map.setView([32.6,35.4],9)')
async def mlist(pg):
    await pg.click('#btn-list')
SHOTS = [('d1_default', 1366, 820, '/', None, False), ('d2_exodus', 1366, 820, '/', exodus, False), ('d3_paul2', 1366, 820, '/', paul, False),
         ('d4_tribes', 1366, 820, '/', tribes, False), ('d5_assyria', 1366, 820, '/', assyria, False), ('d6_en_galilee', 1366, 820, '/', en, False),
         ('m1_default', 390, 844, '/', None, True), ('m2_list', 390, 844, '/?y=30', mlist, True)]
asyncio.run(main())
