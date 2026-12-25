"""走進現場第一關（創二18–25）：起名、尋找配偶、取肋骨的支線、結局。自帶 http server。"""
import os, subprocess, sys, time, unittest
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POS = "(i=>{const b=SCENE.beasts[i],v=b.g.position.clone();v.y+=.4*b.a.s;v.project(SCENE.cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})"


class Scene(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8791', '-d', os.path.join(ROOT, 'site')], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
        cls.p = sync_playwright().start()
        cls.b = cls.p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])

    @classmethod
    def tearDownClass(cls):
        cls.b.close(); cls.p.stop(); cls.srv.kill()

    def test_whole_scene(self):
        g = self.b.new_context(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True).new_page()
        er = []; g.on('pageerror', lambda e: er.append(str(e)))
        g.goto('http://localhost:8791/scene.html?q=low'); g.wait_for_function('window.SCENE', timeout=60000); g.wait_for_selector('#card h1')
        self.assertIn('創2:18–25', g.inner_text('#card')); g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.wait_for_selector('#vp p'); self.assertIn('那人獨居不好', g.inner_text('#vp'))       # 經文取自原文聖經資料
        g.evaluate('SCENE.P.z=11.5;SCENE.P.x=0;SCENE.P.yaw=0;SCENE.P.pitch=-.03')                                              # 走到光那裏
        g.wait_for_function("document.querySelector('#prompt').textContent.includes('起名')", timeout=40000)
        for i in range(8):                                                                   # 給八隻活物起名，第一隻自己取
            x, y = g.evaluate(POS + f'({i})'); g.touchscreen.tap(x, y); g.wait_for_selector('#card #nm'); g.wait_for_timeout(450)
            if i == 0:
                g.fill('#nm', '大牛'); g.click('#card [data-a=ok]')
            else:
                g.click('#card [data-a=sug]')
            g.wait_for_timeout(250)
        self.assertIn('大牛', g.inner_text('#labels'))
        g.wait_for_function("document.querySelector('#prompt').textContent.includes('配偶')", timeout=10000)
        for i in (1, 4):                                                                     # 試兩隻：都不是
            x, y = g.evaluate(POS + f'({i})'); g.touchscreen.tap(x, y); g.wait_for_selector('#card .tag', timeout=8000); g.wait_for_timeout(450)
            self.assertIn('聖經不是這樣記載', g.inner_text('#card')); g.click('#card [data-a=back]'); g.wait_for_timeout(300)
        g.click('#prompt button')
        g.wait_for_function("document.querySelector('#vp').textContent.includes('沒有找到')", timeout=8000)
        g.wait_for_selector('#labels button', timeout=20000); g.wait_for_timeout(1700)        # 沉睡：四個部位
        self.assertEqual(g.locator('#labels button').count(), 4)
        g.locator('#labels button', has_text='頭').click(); g.wait_for_selector('#card .tag'); g.wait_for_timeout(450); self.assertIn('聖經不是這樣記載', g.inner_text('#card')); g.click('#card [data-a=back]')
        g.locator('#labels button', has_text='肋旁').click()
        g.wait_for_selector('#card .tag.ok', timeout=8000); g.wait_for_timeout(450); self.assertIn('一條肋骨', g.inner_text('#card')); g.click('#card [data-a=next]')
        g.wait_for_function("document.querySelector('#card h1')?.textContent.includes('創2:18–25')", timeout=60000)   # 結局
        t = g.inner_text('#card'); self.assertIn('骨中的骨', t); self.assertIn('回地圖', t)
        self.assertEqual(er, [])

    def test_english(self):
        g = self.b.new_context(viewport={'width': 1200, 'height': 700}, locale='en-US').new_page()
        g.goto('http://localhost:8791/scene.html?q=low&l=en'); g.wait_for_function('window.SCENE', timeout=60000); g.wait_for_selector('#card h1')
        self.assertIn('Gen. 2:18–25', g.inner_text('#card')); g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.wait_for_selector('#vp p'); self.assertIn('not good for the man to be alone', g.inner_text('#vp'))


if __name__ == '__main__':
    unittest.main()
