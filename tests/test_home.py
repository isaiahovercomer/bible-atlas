"""首頁的空間：預設 3D；手機上收得起來。  python3 -m unittest tests.test_home"""
import unittest
from tests.test_boot import Boot as Base


class Home(Base):
    def home(self, view=None, **k):
        g = self.go(user={'displayName': '測試'}, slow=(lambda g: g.add_init_script(f"localStorage['ba.view']='{view}'")) if view else None, **k); g.wait_for_function('window.BA', timeout=60000); g.wait_for_selector('#boot', state='detached', timeout=60000); g.wait_for_timeout(500); return g
    H = "innerHeight-document.querySelector('#tl').getBoundingClientRect().top"

    def test_globe_first(self):
        g = self.home(); self.assertTrue(g.evaluate('BA.globe&&BA.globe.on')); g.click('#btn-menu'); self.assertEqual(g.get_attribute('#btn-3d', 'data-l'), g.evaluate("BA.t('to2d')")); g.click('#btn-3d'); g.wait_for_function('!BA.globe.on'); g.reload(); g.wait_for_selector('#boot', state='detached', timeout=60000); self.assertFalse(g.evaluate('!!(BA.globe&&BA.globe.on)')); self.assertEqual(self.er, [])      # 選了平面就記得

    def test_phone_room(self):
        g = self.home('2', w=360, h=680); one = g.evaluate(self.H); top = g.evaluate("document.querySelector('#top').getBoundingClientRect().bottom"); self.assertLess(one + top, 680 * .42)       # 地圖至少有一半以上
        self.assertTrue(g.is_hidden('#menu')); self.assertTrue(g.is_hidden('#searchbox')); g.click('#grip'); two = g.evaluate(self.H); self.assertGreater(two, one + 100); self.assertLess(two, 680 * .75); self.assertTrue(g.is_visible('#chips'))
        g.evaluate('BA.sheet(1)'); b = g.locator('#btn-play').bounding_box(); self.assertLess(b['y'] + b['height'], 680 - one)
        g.mouse.move(180, 250); g.mouse.down(); g.mouse.move(120, 300, steps=6); g.mouse.up(); g.wait_for_timeout(300); zero = g.evaluate(self.H); self.assertLess(zero, 100); self.assertTrue(g.is_visible('#next')); y = g.inner_text('#year'); g.click('#next'); g.wait_for_timeout(200); self.assertTrue(g.is_visible('#now .ev'))      # 拖地圖就收起，還能換事件
        g.click('#now .ev'); g.wait_for_timeout(200); self.assertGreater(g.evaluate(self.H), zero + 60); self.assertFalse(g.evaluate('document.documentElement.scrollWidth>innerWidth')); self.assertEqual(self.er, [])

    def test_menu_find_clean(self):
        g = self.home('2', w=360, h=680); g.click('#btn-menu')
        for x in g.locator('#menu button').all(): self.assertGreaterEqual(x.bounding_box()['height'], 44)
        g.click('#btn-list'); self.assertTrue(g.is_hidden('#menu')); g.locator('#pbody .row[data-ev]').nth(3).click(); g.wait_for_timeout(300); self.assertTrue(g.is_hidden('#panel'))
        g.click('#btn-find'); g.fill('#q', '希伯崙'); g.locator('#results button').first.click(); g.wait_for_timeout(400); self.assertTrue(g.is_hidden('#searchbox')); g.click('#btn-menu'); g.click('#btn-clean'); self.assertTrue(g.is_hidden('#tl')); self.assertTrue(g.is_hidden('#top')); g.click('#btn-back'); self.assertTrue(g.is_visible('#tl')); self.assertEqual(self.er, [])


for n in dir(Base):
    if n.startswith('test_'): setattr(Home, n, None)
del Base
if __name__ == '__main__': unittest.main()
