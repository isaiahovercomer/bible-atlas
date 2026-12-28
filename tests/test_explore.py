"""v1.0：3D 地球、導覽、遊戲、從經文看地圖、歷代歸屬、分享連結。"""
import functools, http.server, os, re, threading, unittest
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


class Explore(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        v = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory='site'))
        threading.Thread(target=v.serve_forever, daemon=True).start()
        cls.u = f'http://127.0.0.1:{v.server_address[1]}/'
        cls.p = sync_playwright().start()
        cls.b = cls.p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])

    @classmethod
    def tearDownClass(cls):
        cls.b.close(); cls.p.stop()

    def page(self, q='', locale='zh-TW', w=390, h=800):
        g = self.b.new_context(locale=locale, viewport={'width': w, 'height': h}, ignore_https_errors=True).new_page()
        self.er = []; g.on('pageerror', lambda e: self.er.append(str(e)))
        g.add_init_script("if(!localStorage['ba.view'])localStorage['ba.view']='2'")
        g.goto(self.u + q); g.wait_for_function('window.BA'); g.wait_for_timeout(700)
        return g

    def tearDown(self):
        self.assertEqual(getattr(self, 'er', []), [])

    def test_tour_steps_and_link(self):
        g = self.page('?y=-1000'); g.click('#btn-play'); g.click('[data-tour=paul1]'); g.wait_for_selector('#tour h2')
        for i in range(2, 10):
            g.click('[data-t=n]'); g.wait_for_timeout(120)
        self.assertIn('9 / 9', g.inner_text('#tour')); self.assertIn('安提阿', g.inner_text('#tour h2'))
        g.click('[data-t=s]'); url = g.input_value('#surl'); self.assertIn('t=paul1.9', url)
        g.goto(url); g.wait_for_selector('#tour h2'); self.assertIn('9 / 9', g.inner_text('#tour'))
        g.click('[data-t=x]'); self.assertTrue(g.is_hidden('#tour'))

    def test_dragging_time_ends_tour(self):
        g = self.page('?t=exodus.3'); g.wait_for_selector('#tour h2'); g.evaluate("document.querySelector('#next').click()"); g.wait_for_timeout(200)
        self.assertTrue(g.is_hidden('#tour')); self.assertTrue(g.is_visible('#card'))

    def test_passage(self):
        g = self.page()
        for q, want in (('創12', '創世記 12 章'), ('徒13:4', '使徒行傳 13 章'), ('詩篇23', '詩篇 23 篇'), ('撒上 17', '撒母耳記上 17 章')):
            g.click('#btn-find'); g.fill('#q', q); g.locator('#results button').first.click(); g.wait_for_function(f"document.querySelector('#card h2')?.textContent==={want!r}")
        n = g.evaluate("BA.S.hot.length"); self.assertGreater(n, 5)
        g.locator('#card [data-ch]').last.click(); g.wait_for_function("document.querySelector('#card h2').textContent.includes('18')")
        g.click('#btn-menu'); g.click('#btn-list'); g.click('.tab[data-tab=books]'); g.wait_for_selector('.chg button'); self.assertEqual(g.locator('.chg button').count(), 31)

    def test_pins(self):
        """地圖上的立體圖釘：十八關都標到，點了列出場景，可以進入，也可以開探索；圖層可關"""
        g = self.page(); g.wait_for_selector('.pin'); n = g.evaluate("fetch('scenes/index.json').then(r=>r.json()).then(d=>d.filter(o=>o.at&&o.n).length===d.length&&d.length)"); self.assertGreaterEqual(n, 18)
        g.locator('.pinw').last.dispatch_event('click'); g.wait_for_selector('.pinpop a'); self.assertIn('scene.html?s=gen', g.locator('.pinpop a').first.get_attribute('href'))
        self.assertEqual(g.evaluate("Promise.all([...document.querySelectorAll('.pinpop img')].map(i=>fetch(i.src).then(r=>r.ok))).then(a=>a.every(Boolean))"), True)
        g.click('.allsc'); g.wait_for_selector('#explore .cards.pics button'); self.assertEqual(g.locator('#explore .cards.pics button').count(), n); g.click('#explore [data-a=close]')
        g.click('#btn-menu'); g.click('#btn-layers'); g.click('#layers [data-k=pin]'); self.assertEqual(g.locator('.pinw').count(), 0)

    def test_history(self):
        g = self.page(); g.evaluate("BA.openPlace(BA.PL.get('a15257a'),false)"); g.click('[data-hist]'); g.wait_for_selector('.hist button')
        s = g.inner_text('.hist'); print(re.sub(r'\n+', ' ', s)[:400])
        for w in ('大衛、所羅門的國', '南國猶大', '巴比倫', '羅馬帝國'): self.assertIn(w, s)

    def test_games(self):
        g = self.page()
        for k in ('photo', 'era', 'dot', 'tap', 'ev', 'where', 'first', 'daily'):
            g.goto(self.u + '?g=' + k); g.wait_for_selector('#explore .ask')
            for i in range(5):
                if g.locator('.opts button').count(): g.locator('.opts button').nth(i % 4).click()
                else: g.wait_for_timeout(400); g.locator('canvas.gm').click()
                g.wait_for_selector('.fb'); g.click('[data-a=next]')
            self.assertIn('★' if g.locator('.st').inner_text().count('★') else '☆', g.inner_text('.st'))
        first = g.evaluate("localStorage['ba.daily']"); self.assertTrue(first)
        g.goto(self.u + '?g=daily'); g.wait_for_selector('.res'); self.assertIn('今天已經做過', g.inner_text('.res'))

    def test_where_written(self):
        """新約各卷寫於何處：分組、地圖標點、單卷資料"""
        g = self.page()
        g.evaluate("document.querySelector('#panel').hidden&&document.querySelector('#btn-list').click()")
        g.click('.tab[data-tab=books]'); g.click('[data-bk="?where"]')
        g.wait_for_timeout(1500)
        self.assertGreaterEqual(g.locator('.row.wh').count(), 10)
        self.assertGreaterEqual(g.evaluate('BA.hotIds().length'), 10)
        self.assertTrue(g.evaluate("BA.cam.has(41.89,12.49,0)&&BA.cam.has(37.3,26.5,0)"))
        g.click('#pbody [data-bk=""]'); g.click('#pbody [data-bk="Rom"]')
        self.assertIn('哥林多', g.inner_text('.bi'))

    def test_name_history(self):
        """名稱沿革：伯特利原名路斯；用今名「安曼」搜得到拉巴"""
        g = self.page('?p=a64f355&y=-1921'); g.wait_for_selector('.nh')
        g.click('.nh summary'); self.assertIn('路斯', g.inner_text('.nh'))
        g.click('#btn-find'); g.fill('#q', '安曼'); self.assertIn('拉巴', g.locator('#results button').first.inner_text())

    def test_photos(self):
        """照片資料：每張有作者、授權、出處、中英說明，縮圖檔存在"""
        import json, os
        root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        d = json.load(open(os.path.join(root, 'site/data/photos.json'), encoding='utf-8'))
        ids = {p['id'] for p in json.load(open(os.path.join(root, 'site/data/places.json'), encoding='utf-8'))}
        self.assertGreater(len(d['p']), 700)
        for p, k in d['p'].items():
            self.assertIn(p, ids); self.assertIn(k, d['i'])
        for k, v in d['i'].items():
            self.assertEqual(len(v), 5); self.assertTrue(all(v), k); self.assertNotEqual(v[1], 'GPL')
            self.assertTrue(os.path.exists(os.path.join(root, 'photos', k + '.webp')), k)

    def test_question_pool(self):
        g = self.page()
        bad = g.evaluate("""BA.script('play.js').then(()=>BAPlay(BA)).then(x=>{const bad=[];for(const k in x._MAKE)for(let i=0;i<400;i++){const q=x._MAKE[k]();if(!q){bad.push(k);continue}
          if(q.opts&&(new Set(q.opts).size!==4||q.ok<0||q.ok>3))bad.push(k+q.opts);
          if(q.place&&q.box&&!(q.place.x>q.box[0]&&q.place.x<q.box[2]&&q.place.y>q.box[1]&&q.place.y<q.box[3]))bad.push(k+q.place.zh)}return bad})""")
        self.assertEqual(bad, [])

    def test_shared_links(self):
        g = self.page('?y=-1000'); g.evaluate("(()=>{const v=BA.EVENTS.find(e=>e.zh==='大衛殺歌利亞');BA.setYear(v.y,{event:v})})()")
        g.click('#card h2'); g.click('#card [data-share=e]'); url = g.input_value('#surl'); g.goto(url); g.wait_for_timeout(900)
        self.assertEqual(g.inner_text('#card h2'), '大衛殺歌利亞')
        g.goto(self.u + '?y=-1000&p=a69c1d4'); g.wait_for_selector('.leaflet-popup h3'); self.assertEqual(g.inner_text('.leaflet-popup h3'), '大馬色')
        g.goto(self.u + '?c=Gen.12'); g.wait_for_function("document.querySelector('#card h2')?.textContent==='創世記 12 章'")

    def test_globe(self):
        g = self.page('?y=-1000'); g.click('#btn-menu'); g.click('#btn-3d'); g.wait_for_function('BA.globe&&BA.globe.on', timeout=60000); g.wait_for_timeout(3500)
        self.assertEqual(g.inner_text('#btn-3d'), '平面')
        n = "BA.globe.map.querySourceFeatures('pol').length"
        self.assertGreater(g.evaluate(n), 0)
        g.click('#next'); g.wait_for_timeout(1500); g.evaluate("BA.openPlace(BA.PL.get('a15257a'),true)"); g.wait_for_selector('#globe .maplibregl-popup h3')
        g.click('#btn-menu'); g.click('#btn-lang'); g.wait_for_timeout(500); self.assertEqual(g.text_content('#btn-3d'), 'Flat')
        g.click('#btn-menu'); g.click('#btn-3d'); g.wait_for_timeout(500); self.assertTrue(g.is_hidden('#globe')); self.assertGreater(g.locator('.leaflet-realm-pane path').count(), 0)

    def test_globe_opens_without_elevation_server(self):
        g = self.b.new_context(locale='zh-TW', viewport={'width': 390, 'height': 800}).new_page(); self.er = []
        g.route('**/elevation-tiles-prod/**', lambda r: r.abort()); g.goto(self.u + '?t=exodus.8&v=3')
        g.wait_for_function('window.BA&&BA.globe&&BA.globe.on&&BA.S.tour', timeout=60000); g.wait_for_timeout(3500)
        y = g.evaluate("BA.globe.map.project([33.97,28.54]).y+document.querySelector('main').getBoundingClientRect().top"); self.assertLess(y, g.evaluate("document.getElementById('tour').getBoundingClientRect().top"))

    def test_tour_plays_by_itself(self):
        g = self.page('?t=rome.1'); g.wait_for_selector('#tour h2'); g.click('[data-t=a]')
        g.wait_for_function("document.querySelector('#tour .th i').textContent.startsWith('2')", timeout=15000)

    def test_old_page_with_new_program_reloads(self):
        g = self.b.new_context(locale='zh-TW').new_page(); self.er = []; n = []
        def old(r):
            n.append(1); b = open('site/index.html', encoding='utf-8').read()
            r.fulfill(body=b.replace('id="btn-3d"', 'id="gone"') if len(n) == 1 else b, content_type='text/html')
        g.route(self.u, old); g.goto(self.u); g.wait_for_function('window.BA', timeout=8000); self.assertEqual(len(n), 2)

    def test_english(self):
        g = self.page('?y=52', 'en-US'); g.click('#btn-play'); g.wait_for_selector('.cards'); s = g.inner_text('#explore')
        self.assertFalse(re.search('[\u4e00-\u9fff]', s), re.findall('[\u4e00-\u9fff]+', s)[:5])
        g.click('[data-game=ev]'); s = g.inner_text('#explore'); self.assertFalse(re.search('[\u4e00-\u9fff]', s))


if __name__ == '__main__':
    unittest.main(verbosity=1)
