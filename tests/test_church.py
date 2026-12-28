"""召會歷史與家族關係測試：python3 tests/test_church.py（需要 Python Playwright 與 /usr/bin/google-chrome）"""
import functools, http.server, os, threading, unittest
from playwright.sync_api import sync_playwright

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site')
READY = 'window.BA && document.querySelector("#year").textContent.length > 1'


class ChurchTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        class Quiet(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a): pass
        cls.srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=SITE))
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()
        cls.base = f'http://127.0.0.1:{cls.srv.server_address[1]}/'
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])

    @classmethod
    def tearDownClass(cls):
        cls.browser.close(); cls.pw.stop(); cls.srv.shutdown(); cls.srv.server_close()

    def open(self, query, locale='zh-TW'):
        ctx = self.browser.new_context(locale=locale, viewport={'width': 1280, 'height': 800})
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.add_init_script("localStorage['ba.view']='2'")
        pg.goto(self.base + query)
        pg.wait_for_function(READY, timeout=20000)
        self.addCleanup(ctx.close)
        self.addCleanup(lambda: self.assertEqual(errs, []))
        pg.evaluate("document.querySelector('#panel').hidden&&document.querySelector('#btn-list').click()")
        return pg

    def test_church_history_era_lists_events_and_seven_periods(self):
        pg = self.open('?y=313')
        self.assertIn('召會歷史', pg.inner_text('#pbody .ph'))
        self.assertGreaterEqual(pg.locator('#pbody .row').count(), 20)
        self.assertEqual(pg.locator('#pbody .row.period').count(), 6)      # 以弗所在使徒時代，其餘六個在這個時期

    def test_dated_event_shows_exact_year_place_and_source_link(self):
        pg = self.open('?y=313')
        pg.locator('#pbody .row', has_text='路德馬丁').click()
        card = pg.inner_text('#card')
        self.assertIn('主後 1517 年', card)
        self.assertNotIn('約主後 1517', card)
        self.assertIn('威登堡', card)
        links = pg.evaluate('[...document.querySelectorAll("#card .src a")].map(a => a.href)')
        self.assertTrue(links and all(l.startswith('http') for l in links), links)

    def test_period_event_is_marked_approximate_and_tagged(self):
        pg = self.open('?y=313')
        pg.locator('#pbody .row.period', has_text='非拉鐵非').click()
        card = pg.inner_text('#card')
        self.assertIn('約主後 1825 年', card)
        self.assertIn('召會的七個時期', card)

    def test_link_to_a_recovery_year_opens_on_that_place(self):
        pg = self.open('?y=1949')
        self.assertIn('主今日的恢復', pg.inner_text('#eraname'))
        self.assertTrue(pg.evaluate('BA.map.getBounds().contains([25.03, 121.57])'))   # 臺北在畫面內

    def test_default_view_still_opens_on_the_bible_lands(self):
        pg = self.open('')
        self.assertTrue(pg.evaluate('BA.map.getBounds().contains([31.78, 35.23])'))    # 耶路撒冷在畫面內

    def test_person_page_shows_family_and_names_are_links(self):
        pg = self.open('?y=-1921')
        pg.fill('#q', '以撒')
        pg.locator('#results > *', has_text='以撒').first.click()
        fam = pg.evaluate('[...document.querySelectorAll(".fam")].map(f => f.innerText.replace(/\\n/g, " "))')
        self.assertTrue(any('亞伯拉罕' in f for f in fam) and any('利百加' in f for f in fam) and any('雅各' in f for f in fam), fam)
        pg.locator('.fam .chipbtn', has_text='利百加').click()
        self.assertEqual(pg.inner_text('.ph.person b'), '利百加')

    def test_church_person_has_note_sources_and_life_events(self):
        pg = self.open('?y=1922')
        pg.fill('#q', '倪柝聲')
        pg.locator('#results > *', has_text='人物').first.click()
        head = pg.inner_text('.ph.person')
        self.assertIn('卒 主後 1972 年', head)
        self.assertIn('出處', head)
        self.assertNotIn('300', head)
        self.assertGreater(pg.locator('#pbody .row[data-ev]').count(), 20)
        self.assertIn('張品蕙', pg.inner_text('.famwrap'))

    def test_place_popup_lists_events_and_opens_one(self):
        pg = self.open('?y=1949')
        pg.fill('#q', '煙臺')
        pg.locator('#results > *', has_text='地名').first.click()
        pg.wait_for_timeout(1200)
        self.assertGreater(pg.locator('.lk[data-ev]').count(), 5)
        pg.locator('.lk[data-ev]', has_text='移民內蒙古').click()
        self.assertIn('1943', pg.inner_text('#year'))

    def test_books_tab_lists_chapters_of_the_year(self):
        pg = self.open('?y=-1491')
        pg.locator('.tab[data-tab=books]').click()
        self.assertIn('出埃及記', pg.inner_text('.chn'))

    def test_roman_roads_layer_loads(self):
        pg = self.open('?y=50')
        pg.click('#btn-layers')
        with pg.expect_response('**/data/roads.json') as r:
            pg.locator('#layers input[data-k=road]').check()
        self.assertEqual(r.value.status, 200)

    def test_english_ui_uses_english_titles_and_sources(self):
        pg = self.open('?y=313&l=en', locale='en-US')
        pg.locator('#pbody .row', has_text='Martin Luther').click()
        card = pg.inner_text('#card')
        self.assertIn('AD 1517', card)
        self.assertIn('Source', card)


if __name__ == '__main__':
    unittest.main(verbosity=2)
