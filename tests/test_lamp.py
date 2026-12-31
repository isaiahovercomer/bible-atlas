"""看見金燈臺：登入、禱告集氣、到現場打卡、排行榜、地圖上的光。需要網路（地圖圖磚）。SHOT=資料夾 時順便存畫面。"""
import os, subprocess, time, unittest
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PORT = 8821; U = f'http://localhost:{PORT}'; SHOT = os.environ.get('SHOT')


class Lamp(unittest.TestCase):
    @classmethod
    def setUpClass(c):
        c.srv = subprocess.Popen(['node', R + '/tests/lamp_dev.mjs', str(PORT)], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL); c.srv.stdout.readline(); c.p = sync_playwright().start()
        c.b = c.p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None, args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])

    @classmethod
    def tearDownClass(c): c.b.close(); c.p.stop(); c.srv.kill(); c.srv.stdout.close()

    def page(self, **k):
        x = self.b.new_context(viewport={'width': 390, 'height': 780}, locale='zh-TW', service_workers='block', **k); g = x.new_page(); self.er = []; g.on('pageerror', lambda e: self.er.append(str(e)[:300])); g.on('console', lambda m: self.er.append(m.text[:300]) if 'Content Security' in m.text and 'unsafe-eval' not in m.text and 'frame-ancestors' not in m.text else None); return g

    def shot(self, g, n):
        if SHOT: g.screenshot(path=f'{SHOT}/{n}.png', timeout=120000)

    def test_flow(self):
        g = self.page(has_touch=True); g.goto(U + '/lamp/'); g.wait_for_function('Social.S.on'); g.get_by_text('進入臺灣').first.click(); g.wait_for_function('ready', timeout=60000)
        id = g.evaluate("halls.find(a=>Math.abs(a.x-120.6814)<.0004&&Math.abs(a.y-24.1342)<.0004)?.id"); self.assertTrue(id)
        self.assertGreater(g.evaluate('Math.max(...halls.map(h=>Social.glow(h.id)))'), g.evaluate('Math.min(...halls.map(h=>Social.glow(h.id)))'))
        g.evaluate(f"Social.open('{id}')"); self.assertIn('用 LINE 登入', g.inner_text('#hall')); self.assertFalse(g.locator('#pray').count()); self.shot(g, 'hall_out')
        g.goto(U + '/dev-login?u=測試弟兄'); g.wait_for_function('Social.S.me'); g.get_by_text('進入臺灣').first.click(); g.wait_for_function('ready', timeout=60000)
        g.evaluate(f"Social.open('{id}')"); n0 = g.evaluate(f"(Social.of('{id}')||{{p:0}}).p"); b = g.locator('#pray').bounding_box(); g.mouse.move(b['x'] + 50, b['y'] + 20); g.mouse.down(); g.wait_for_timeout(2000); g.mouse.up(); g.wait_for_timeout(300)
        self.assertIn('按住 10 秒', g.inner_text('#pray')); self.assertEqual(g.evaluate("Social.S.me.prays"), 0)      # 中途放開不算
        g.mouse.down(); g.wait_for_timeout(5000); self.shot(g, 'pray'); g.wait_for_function('Social.S.me.prays===1', timeout=15000); g.mouse.up(); g.wait_for_timeout(300); self.assertIn('阿們', g.inner_text('#hall')); self.assertEqual(g.evaluate(f"Social.of('{id}').p"), n0 + 1); self.assertFalse(g.locator('#pray').count()); self.shot(g, 'hall')
        g.evaluate("()=>{navigator.geolocation.watchPosition=f=>setInterval(()=>f({coords:{longitude:120.6814,latitude:24.1342,accuracy:5},timestamp:Date.now()}),500);navigator.geolocation.clearWatch=i=>clearInterval(i)}")
        g.click('#here'); self.assertTrue(g.evaluate("$('check').open")); g.click('#start'); g.wait_for_function("$('result').textContent.includes('打卡成功')", timeout=25000)
        self.assertIn('打卡成功', g.inner_text('#result')); g.wait_for_function('Social.S.me.visits===1', timeout=8000); g.wait_for_timeout(300); self.assertIn('經驗值 +57', g.inner_text('#result')); self.shot(g, 'check')
        g.evaluate("$('check').close();$('book').click()"); self.assertIn('到過 1 處', g.inner_text('#me')); self.shot(g, 'passport'); g.evaluate("$('panel').close()")
        g.click('#rankb'); g.wait_for_selector('.rk'); v = [int(x.split('\n')[0]) for x in g.locator('.rk em').all_inner_texts()]; self.assertEqual(v, sorted(v, reverse=True)); self.shot(g, 'rank'); g.click('[data-by=p]'); g.click('[data-range=all]'); g.wait_for_selector('.rk'); self.assertIn('次禱告', g.inner_text('.rk em')); g.locator('.rk').nth(1).click(); g.wait_for_timeout(2500); self.assertTrue(g.evaluate("$('hall').open")); g.evaluate("$('hall').close()")
        if SHOT:
            for n, v in (('m_tw', '[120.95,23.7],zoom:6.7,pitch:20,bearing:0'), ('m_mid', '[120.68,24.15],zoom:12,pitch:45,bearing:-20'), ('m_near', '[121.532,25.0275],zoom:15.7,pitch:62,bearing:-30')): g.evaluate(f"()=>{{route++;m.stop();m.jumpTo({{center:{v}}})}}"); g.wait_for_timeout(24000 if n == 'm_near' else 9000); self.shot(g, n)
        self.assertEqual(self.er, []); g.context.close()

    def test_account(self):
        g = self.page(); g.goto(U + '/lamp/'); g.wait_for_function('Social.S.on'); self.assertEqual(g.inner_text('#acct'), '登入'); g.click('#acct'); self.assertIn('用 Google 登入', g.inner_text('#account')); g.goto(U + '/dev-login?u=乙'); g.wait_for_function('Social.S.me'); self.assertIn('乙', g.inner_text('#acct')); g.click('#acct'); g.wait_for_selector('.idp'); t = g.inner_text('#account-in'); self.assertIn('✓ 已綁定', t); self.assertEqual(g.get_attribute('.idp a', 'href'), '/api/auth/google/start?mode=link&next=%2Flamp%2F'); g.click('#a-out'); g.wait_for_function("document.querySelector('#acct').textContent==='登入'")
        g.evaluate("()=>{const e=new Event('beforeinstallprompt');e.prompt=async()=>{window.asked=1};dispatchEvent(e)}"); self.assertTrue(g.is_visible('#install')); g.click('#install'); g.wait_for_function('window.asked'); self.assertEqual(self.er, []); g.context.close()

    def test_no_server(self):
        g = self.page(); g.route('**/api/**', lambda r: r.fulfill(status=404, content_type='text/html', body='x')); g.goto(U + '/lamp/'); g.wait_for_timeout(1500); self.assertFalse(g.evaluate('Social.S.on')); g.evaluate('Social.open(halls[0].id)'); self.assertIn('我在現場', g.inner_text('#hall')); self.assertEqual(self.er, []); g.context.close()


if __name__ == '__main__': unittest.main()
