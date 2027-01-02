"""進場的主畫面：寫明在等甚麼、能登入、連不上會說。  python3 -m unittest tests.test_boot"""
import json, os, re, sys, unittest
from tests.test_offline import H
import http.server, threading
from playwright.sync_api import sync_playwright


class Boot(unittest.TestCase):
    @classmethod
    def setUpClass(c):
        c.sv = http.server.ThreadingHTTPServer(('localhost', 8799), H); threading.Thread(target=c.sv.serve_forever, daemon=True).start(); c.p = sync_playwright().start(); c.b = c.p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    @classmethod
    def tearDownClass(c): c.b.close(); c.p.stop(); c.sv.shutdown(); c.sv.server_close()

    def go(self, q='', user=None, loc='zh-TW', w=360, h=640, slow=None):
        g = self.b.new_context(viewport={'width': w, 'height': h}, locale=loc).new_page(); self.er = []; g.on('pageerror', lambda e: self.er.append(str(e))); g.on('console', lambda m: self.er.append(m.text[:200]) if m.type == 'error' and 'Security Policy' in m.text else None); g.route('**/api/auth/me', lambda r: r.fulfill(json={'authenticated': bool(user), 'user': user, 'providers': {'line': True, 'google': True}}))
        if slow: slow(g)
        g.goto('http://localhost:8799/' + q, wait_until='commit'); return g

    def test_first_visit(self):
        g = self.go(); g.wait_for_selector('#boot .ln', timeout=20000); t = g.inner_text('#boot'); self.assertEqual(g.get_attribute('#boot .lg', 'aria-label'), '聖經之旅'); self.assertIn('恢復本聖經實境探索', t)
        for b in g.locator('#boot button').all(): self.assertGreaterEqual(b.bounding_box()['height'], 48); self.assertLess(b.bounding_box()['y'] + b.bounding_box()['height'], 640)
        g.click('#boot .go'); g.wait_for_selector('#boot', state='detached'); g.reload(); g.wait_for_selector('#boot', state='detached', timeout=15000); self.assertEqual(self.er, [])      # 第二次自動進去

    def test_login_buttons_go_out(self):
        g = self.go(); hit = []; g.route('**/api/auth/line/start*', lambda r: (hit.append(r.request.url), r.fulfill(body='ok'))); g.click('#boot .ln'); g.wait_for_url('**/api/auth/line/start*'); self.assertIn('next=%2F', hit[0])

    def test_signed_in_and_deep_link(self):
        g = self.go(user={'displayName': '晨光'}); g.wait_for_function("/平安，晨光/.test((document.querySelector('#boot')||{innerText:''}).innerText)", timeout=20000); g.wait_for_selector('#boot', state='detached'); g = self.go('?y=-1491'); g.wait_for_selector('#boot', state='detached', timeout=20000); self.assertEqual(self.er, [])

    def test_says_what_it_waits_for(self):
        held = []; g = self.go(slow=lambda g: g.route('**/data/p/polities.json', lambda r: held.append(r))); g.wait_for_function("/地圖和歷史資料（3／4）/.test((document.querySelector('#boot')||{innerText:''}).innerText)", timeout=20000); a = int(g.inner_text('#boot .tx b')[:-1]); self.assertTrue(0 < a < 100); g.wait_for_function("/網路比較慢/.test((document.querySelector('#boot')||{innerText:''}).innerText)", timeout=15000); self.assertGreaterEqual(int(g.inner_text('#boot .tx b')[:-1]), a); held[0].abort(); g.wait_for_function("/請檢查網路/.test((document.querySelector('#boot')||{innerText:''}).innerText)"); self.assertEqual(g.locator('#boot .go').count(), 1)

    def test_scene_and_arena(self):
        g = self.go('arena.html?q=low&l=en', loc='en-US'); g.wait_for_selector('#boot', state='detached', timeout=30000); self.assertEqual(self.er, []); g.wait_for_function('window.ARENA', timeout=30000); g.evaluate("ARENA.S.done.gen4={n:1};void ARENA.show('see','cain')"); g.wait_for_function("!document.querySelector('#wait').hidden"); self.assertIn('Cain', g.inner_text('#wait')); g.wait_for_function('ARENA.me', timeout=60000); self.assertTrue(g.evaluate("document.querySelector('#wait').hidden"))


if __name__ == '__main__': unittest.main()
