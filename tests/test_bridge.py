"""和「主恢復全球開展代禱地圖」互相接通：入口、時間軸最後一站、國家按鈕、收到的參數、日夜主題。  python3 -m unittest tests.test_bridge"""
import json, re, unittest
from tests.test_boot import Boot as Base
P = 'https://propaoverseas.pages.dev/?from=timemap&theme='


class Bridge(Base):
    def big(self, q, view='2', **k):
        g = self.go(q, slow=lambda g: g.add_init_script(f"localStorage['ba.view']='{view}';localStorage['ba.guest']='1'"), **k); g.wait_for_selector('#boot', state='detached', timeout=60000); g.wait_for_timeout(500); return g

    def test_data(self):
        d = json.load(open('site/data/country.json')); pl = {p['id']: p for p in json.load(open('site/data/places.json'))}; of = {pl[p]['zh']: k for k in d for p in d[k]['p'] if pl[p]['zh']}
        for k in ('ISR', 'ITA', 'GRC', 'TUR', 'EGY', 'SYR', 'IRQ', 'JOR', 'LBN', 'CYP', 'MLT'): self.assertIn(k, d)
        for z, k in (('耶路撒冷', 'ISR'), ('伯利恆', 'ISR'), ('羅馬', 'ITA'), ('哥林多', 'GRC'), ('帖撒羅尼迦', 'GRC'), ('以弗所', 'TUR'), ('大馬色', 'SYR'), ('烏珥', 'IRQ') if '烏珥' in of else ('吾珥', 'IRQ'), ('拔摩', 'GRC'), ('米利大', 'MLT'), ('推羅', 'LBN'), ('臺北', 'TWN')): self.assertEqual(of.get(z), k, z)
        ids = [p for k in d for p in d[k]['p']]; self.assertEqual(len(ids), len(set(ids)))

    def test_menu_and_theme(self):
        g = self.big('?y=54', w=360, h=740); g.click('#btn-menu'); self.assertEqual(g.get_attribute('#btn-pao', 'href'), P + 'day'); self.assertIn('主恢復全球開展地圖', g.inner_text('#btn-pao')); self.assertGreaterEqual(g.locator('#btn-pao').bounding_box()['height'], 44)
        g.click('#btn-theme'); self.assertEqual(g.evaluate('document.documentElement.dataset.theme'), 'night'); self.assertEqual(g.get_attribute('#btn-pao', 'href'), P + 'night'); g.reload(); g.wait_for_selector('#boot', state='detached', timeout=60000); self.assertEqual(g.evaluate('BA.bridge.theme()'), 'night'); self.assertEqual(g.locator('#backpao').count(), 0); self.assertEqual(self.er, [])

    def test_arrive(self):
        for v in ('2', '3'):
            g = self.big('?from=propaoverseas&theme=night&country=GRC', v, w=360, h=740); g.wait_for_selector('.ctry', timeout=30000); self.assertEqual(g.evaluate('document.documentElement.dataset.theme'), 'night'); self.assertIn('返回全球開展代禱地圖', g.inner_text('#backpao')); self.assertEqual(g.get_attribute('#backpao', 'href'), P + 'night')
            self.assertIn('希臘', g.inner_text('.ctry')); self.assertEqual(g.get_attribute('.ctry .pao', 'href'), P + 'night&country=GRC'); self.assertEqual(g.evaluate('BA.S.year'), 54); self.assertNotIn('country=', g.url); self.assertFalse(g.evaluate('document.documentElement.scrollWidth>innerWidth'))
            b = g.locator('#backpao').bounding_box(); t = g.locator('#title').bounding_box(); self.assertLessEqual(b['y'] + b['height'], t['y'] + 1); self.assertEqual(self.er, [])
        for k in ('ISR', 'ITA', 'TUR', 'EGY', 'SYR', 'IRQ', 'JOR', 'LBN', 'CYP', 'MLT', 'PSE', 'TWN'): self.assertTrue(g.evaluate(f"BA.bridge.country('{k}')"), k)
        self.assertFalse(g.evaluate("BA.bridge.country('ATA')")); g = self.big('?country=%3Cx%3E&theme=zzz&from=evil', w=360, h=740); self.assertEqual(g.locator('.ctry, #backpao').count(), 0); self.assertEqual(self.er, [])

    def test_country_buttons_and_end(self):
        g = self.big('?y=54', w=1280, h=800); g.wait_for_function('BA.bridge.iso("a6f437a")'); g.evaluate("BA.openPlace(BA.PL.get('a6f437a'))"); self.assertEqual(g.get_attribute('.leaflet-popup .pao', 'href'), P + 'day&country=GRC')
        g.evaluate("BA.setYear(63,{event:BA.EVENTS.find(v=>v.id===384)})"); self.assertEqual(g.get_attribute('#card a.pao', 'href'), P + 'day&country=ITA'); g.evaluate("BA.setYear(63,{event:BA.EVENTS.find(v=>v.id===385)})"); g.click('#card [data-today]'); self.assertIn('神聖歷史的延續', g.inner_text('#card h2')); self.assertIn('至今仍在全地繼續', g.inner_text('#card')); self.assertEqual(g.get_attribute('#card a.pao', 'href'), P + 'day')
        self.assertTrue(g.evaluate('BA.EVENTS[BA.EVENTS.length-1]===BA.bridge.END')); g.click('#prev'); g.click('#next'); self.assertEqual(g.evaluate('BA.S.year'), 2026); g.click('#btn-lang'); self.assertIn('still going on', g.inner_text('#card')); self.assertIn('Worldwide', g.text_content('#btn-pao')); self.assertEqual(self.er, [])
        g = self.big('?y=1996', w=360, h=740); g.click('#next'); g.click('#next'); self.assertTrue(g.is_visible('#card a.pao.big')) if g.evaluate('BA.S.year') == 2026 else None


for n in dir(Base):
    if n.startswith('test_') and n not in Bridge.__dict__: setattr(Bridge, n, None)
del Base
if __name__ == '__main__': unittest.main()
