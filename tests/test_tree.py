"""系譜圖：開啟、先祖鏈、展開、點人名、英文。"""
import functools, http.server, threading, os
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.makedirs('shots', exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
v = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory='site')); threading.Thread(target=v.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    g = b.new_context(locale='zh-TW', viewport={'width': 390, 'height': 800}).new_page(); er = []; g.on('pageerror', lambda e: er.append(str(e)))
    g.goto(f'http://127.0.0.1:{v.server_address[1]}/?y=-1000'); g.wait_for_timeout(1500)
    g.evaluate("BA.showTree('jesus_905')"); g.wait_for_timeout(300)
    anc = g.locator('.anc').inner_text().replace('\n', ' '); print(anc[:60], '…', anc[-60:])
    assert anc.startswith('亞當') and '馬利亞的丈夫' in anc and '亞比玉亞比玉' not in anc
    g.locator('.anc button', has_text='大衛').click(); g.wait_for_timeout(300)
    on = g.locator('.tn.on .nmb').all_inner_texts(); print(len(on), on[:3], on[-2:]); assert on == ['大衛', '所羅門']
    g.screenshot(path='shots/tree1.png'); g.evaluate("BA.showTree('adam_78')"); g.wait_for_timeout(200); g.screenshot(path='shots/tree2.png')
    g.locator('#tree .close').click()
    g.evaluate("BA.showPerson([...BA.PE.values()].find(p=>p.en==='Isaac'))"); g.wait_for_timeout(300)
    g.locator('.treebtn').click(); g.wait_for_timeout(200)
    n = g.locator('.tr li').count(); g.locator('.tr button.tg').nth(1).click(); assert g.locator('.tr li').count() != n
    g.screenshot(path='shots/tree3.png')
    g.locator('.tr .nmb').nth(1).click(); g.wait_for_timeout(300); assert not g.evaluate("document.querySelector('#tree').open"); print(g.locator('.ph.person b').inner_text())
    g.evaluate("BA.showPerson(BA.PE.get('jesus_905'))"); print(g.locator('.famwrap').inner_text().replace('\n', ' ')[:120])
    assert not er, er
    b.close(); print('OK')
