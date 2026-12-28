"""倪柝聲、李常受的軌跡：資料、專屬頁、大地圖。  python3 -m unittest tests.test_lives"""
import json, re, unittest
from tests.test_boot import Boot as Base
D = json.load(open('site/data/lives.json')); H = 'http://localhost:8799/'


class Lives(Base):
    def test_data(self):
        for w in ('nee', 'lee'):
            l = D[w]
            for a, b in zip(l, l[1:]): self.assertLessEqual(a['b'], b['a'] + .002, (a, b))
            for q in l: self.assertLess(q['a'], q['b']); self.assertIn(q['p'], D['places']); self.assertTrue(q['s'] and q['zh'] and q['en']); self.assertTrue(all(k in D['src'] for k in q['s']))
        for q in D['works']:
            self.assertTrue(q['zh'] and q['en'] and q['s'], q); self.assertTrue(all(k in D['src'] and len(D['src'][k]) == 3 for k in q['s']), q['zh']); self.assertTrue(all(p in D['places'] for p in q.get('p', []))); self.assertIn(q['l'], ('zh', 'en', '')); self.assertFalse(q['ls'] and not q['l'])
        self.assertGreater(len(D['works']), 200)
        for y, p in ((1932.45, 'yantai'), (1933.8, 'shanghai'), (1934.8, 'hangzhou'), (1948.15, 'fuzhou'), (1950.15, 'hongkong')): self.assertTrue(any(q['a'] <= y < q['b'] and q['p'] == p for q in D['both']), y)
        self.assertFalse(any(q['b'] > 1950.3 for q in D['both']))

    def page(self, q='', **k): g = self.go('lives.html' + q, **k); g.wait_for_function('window.LV', timeout=30000); g.wait_for_timeout(500); return g

    def test_page(self):
        g = self.page('?y=1934&m=10'); self.assertIn('同在杭州', g.inner_text('#say')); self.assertEqual(g.locator('.lvm.both').count(), 1); self.assertFalse(g.evaluate('document.documentElement.scrollWidth>innerWidth'))
        for b in g.locator('#mode button, #ctl button:visible, #tabs button').all(): q = b.bounding_box(); self.assertGreaterEqual(q['height'], 44); self.assertLessEqual(q['x'] + q['width'], 360)
        g.click('#mode .nee'); self.assertEqual(g.locator('.lvm').count(), 1); self.assertEqual(g.locator('#say button').count(), 1); g.click('#mode .lee'); self.assertEqual(g.locator('#say button.lee').count(), 1); g.click('#tg'); self.assertEqual(g.evaluate('LV.mode'), 'both'); self.assertIn('兩人同在', g.inner_text('#say'))
        b = g.locator('#line').bounding_box(); t = g.evaluate('LV.t'); g.mouse.move(300, b['y'] + 60); g.mouse.down(); g.mouse.move(100, b['y'] + 60, steps=8); g.wait_for_timeout(120); g.mouse.up(); self.assertGreater(g.evaluate('LV.t'), t + 2)
        g.click('#tabs [data-k=works]'); g.locator('.lvk', has_text='生命的認識').first.wait_for(); g.locator('.lvk h3', has_text='《生命的認識》').first.click(); g.wait_for_timeout(300); self.assertTrue(g.is_hidden('#sheet')); self.assertIn('1953', g.inner_text('#tt'))
        g.click('#tabs [data-k=works]'); g.select_option('#flt select', 'en'); self.assertEqual(g.locator('.lvk .lg').count(), sum(q['l'] == 'en' for q in D['works'])); g.click('#tabs [data-k=both]'); self.assertEqual(g.locator('.st.bo').count(), len(D['both'])); g.locator('.st.bo').last.click(); self.assertIn('同在香港', g.inner_text('#say')); self.assertEqual(self.er, [])

    def test_page_english(self):
        g = self.page('?y=1938&m=7&l=en'); s = g.inner_text('body'); self.assertIn('Watchman Nee', s); self.assertIn('London', s); g.click('#tabs [data-k=stay]'); g.wait_for_timeout(200); self.assertFalse(re.search('[\u4e00-\u9fff]', g.inner_text('body').replace('中文', ''))); self.assertEqual(self.er, [])

    def big(self, q, view='2', **k):
        g = self.go(q, user={'displayName': '測試'}, slow=lambda g: g.add_init_script(f"localStorage['ba.view']='{view}'"), **k); g.wait_for_selector('#boot', state='detached', timeout=60000); return g

    def test_big_map(self):
        for v in ('2', '3'):
            g = self.big('?y=1934', v); g.wait_for_selector('#lives:not([hidden]) .gd', timeout=30000); g.wait_for_timeout(600); self.assertEqual(g.locator('#lives .s.nee').count() > 1, True); self.assertGreater(g.locator('#lives .au').count(), 1)
            g.evaluate('BA.lives.go(9)'); g.wait_for_timeout(1500); self.assertIn('兩人同在杭州', g.inner_text('#lives .say')); self.assertEqual(g.locator('.lvm.both').count(), 1)
            g.evaluate("document.querySelector('.lvm.both').closest('.lvw0').click()") if v == '3' else g.locator('.leaflet-marker-icon.both').dispatch_event('click'); g.wait_for_timeout(700); self.assertIn('伴郎', g.inner_text('.lvpop')); self.assertEqual(g.locator('.lvpop h3').count(), 2)
            g.evaluate('BA.setYear(1970,{})'); g.wait_for_timeout(400); self.assertEqual(g.locator('.lvm').count(), 2); self.assertEqual(g.locator('#lives .au').count(), 0); g.evaluate('BA.setYear(-1000,{})'); g.wait_for_timeout(400); self.assertTrue(g.is_hidden('#lives')); self.assertEqual(g.locator('.lvm').count(), 0); self.assertEqual(self.er, [])

    def test_doors(self):
        g = self.big('?y=-1000'); g.click('#btn-menu'); g.click('#btn-lives'); g.wait_for_function('window.LV', timeout=30000); self.assertIn('1932', g.inner_text('#tt')); g.click('#home'); g.wait_for_function('window.BA', timeout=30000); self.assertEqual(g.evaluate('BA.S.year'), 1932); self.assertEqual(self.er, [])


for n in dir(Base):
    if n.startswith('test_') and n not in Lives.__dict__: setattr(Lives, n, None)
del Base
if __name__ == '__main__': unittest.main()
