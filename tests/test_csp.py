"""線上的安全設定（CSP）不可以擋住自己的東西：模型的貼圖（blob）、解壓縮（wasm）、截圖。  python3 -m unittest tests.test_csp"""
import http.server, threading, unittest
from playwright.sync_api import sync_playwright
from tests.serve import Strict
from tests.test_scene import local_assets


class CspTest(unittest.TestCase):
    def test_nothing_is_blocked(self):
        sv = http.server.ThreadingHTTPServer(('localhost', 8797), Strict); threading.Thread(target=sv.serve_forever, daemon=True).start(); self.addCleanup(sv.shutdown)
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
            for u in ('lives.html?y=1934&m=10', 'index.html?y=1934', 'arena.html?q=low', 'scene.html?s=gen8&q=low&auto=1&b=2'):
                c = b.new_context(viewport={'width': 390, 'height': 780}, locale='zh-TW'); c.route('**/scene-assets/*', local_assets); c.add_init_script("localStorage['ba.guest']='1'"); g = c.new_page(); bad = []
                g.on('console', lambda m: bad.append(m.text[:240]) if 'Security' in m.text else None); g.on('pageerror', lambda e: bad.append(str(e)[:240])); g.goto('http://localhost:8797/' + u); g.wait_for_selector('#boot', state='detached', timeout=90000); g.locator('.shotb:visible').first.click(timeout=90000); g.wait_for_selector('#shot img', timeout=90000)
                if 'arena' in u: g.click('#shot [data-k=x]'); g.evaluate("ARENA.S.done.gen4={n:1};void ARENA.show('see','cain')"); g.wait_for_timeout(9000); self.assertTrue(g.evaluate('!!ARENA.me'))
                self.assertEqual(bad, [], u); c.close()
            b.close()


if __name__ == '__main__': unittest.main()
