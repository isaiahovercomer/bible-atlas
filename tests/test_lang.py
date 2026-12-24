"""語言自動選擇測試：python3 tests/test_lang.py（需要 Python Playwright 與 /usr/bin/google-chrome）"""
import functools, http.server, os, threading, unittest
from playwright.sync_api import sync_playwright

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site')
READY = 'window.BA && document.querySelector("#year").textContent.length > 1'


class LangTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        class Quiet(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a): pass
        handler = functools.partial(Quiet, directory=SITE)
        cls.srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()
        cls.base = f'http://127.0.0.1:{cls.srv.server_address[1]}/'
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])

    @classmethod
    def tearDownClass(cls):
        cls.browser.close(); cls.pw.stop(); cls.srv.shutdown(); cls.srv.server_close()

    def open(self, locale, query='', stored=None, width=1280):
        ctx = self.browser.new_context(locale=locale, viewport={'width': width, 'height': 800})
        if stored:
            ctx.add_init_script(f"if (!sessionStorage.getItem('seeded')) {{ localStorage.setItem('ba.lang', '{stored}'); sessionStorage.setItem('seeded', '1'); }}")
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(self.base + query)
        pg.wait_for_function(READY, timeout=20000)
        self.addCleanup(ctx.close)
        self.addCleanup(lambda: self.assertEqual(errs, []))
        return pg

    def lang(self, pg):
        return pg.evaluate('document.documentElement.lang')

    def test_system_language(self):
        for locale, want in [('zh-TW', 'zh-Hant'), ('zh-HK', 'zh-Hant'), ('zh-CN', 'zh-Hant'), ('zh', 'zh-Hant'),
                             ('en-US', 'en'), ('ja-JP', 'en'), ('fr-FR', 'en')]:
            with self.subTest(locale=locale):
                pg = self.open(locale)
                self.assertEqual(self.lang(pg), want)
                self.assertEqual(pg.text_content('#btn-list'), '列表' if want == 'zh-Hant' else 'List')

    def test_stored_choice_beats_system(self):
        self.assertEqual(self.lang(self.open('en-US', stored='zh')), 'zh-Hant')
        self.assertEqual(self.lang(self.open('zh-TW', stored='en')), 'en')

    def test_url_param_beats_everything(self):
        self.assertEqual(self.lang(self.open('zh-TW', '?l=en', stored='zh')), 'en')
        self.assertEqual(self.lang(self.open('en-US', '?l=zh', stored='en')), 'zh-Hant')

    def test_manual_switch_is_remembered(self):
        pg = self.open('en-US', '?l=en')
        self.assertEqual(pg.text_content('#btn-lang'), '中 / EN')
        pg.click('#btn-lang')
        self.assertEqual(self.lang(pg), 'zh-Hant')
        self.assertEqual(pg.evaluate("localStorage.getItem('ba.lang')"), 'zh')
        self.assertIn('l=zh', pg.url)
        pg.reload(); pg.wait_for_function(READY, timeout=20000)
        self.assertEqual(self.lang(pg), 'zh-Hant')
        pg.goto(self.base); pg.wait_for_function(READY, timeout=20000)
        self.assertEqual(self.lang(pg), 'zh-Hant')

    def test_english_ui_labels(self):
        pg = self.open('en-US', '?y=-1491')
        labels = pg.evaluate('''[...document.querySelectorAll('[aria-label],[placeholder]')]
            .map(e => (e.getAttribute('aria-label') || '') + (e.getAttribute('placeholder') || ''))''')
        cjk = [s for s in labels if any('一' <= ch <= '鿿' for ch in s.replace('中', ''))]
        self.assertEqual(cjk, [])
        self.assertEqual(pg.get_attribute('#play', 'aria-label'), 'Play')

    def test_mobile_390_no_horizontal_scroll(self):
        for locale in ('zh-TW', 'en-US'):
            with self.subTest(locale=locale):
                pg = self.open(locale, width=390)
                over = pg.evaluate('''() => { const W = document.documentElement.clientWidth;
                    return { doc: document.documentElement.scrollWidth - W,
                             top: Math.max(...[...document.querySelectorAll('#top > *, nav > *')].map(e => e.getBoundingClientRect().right)) - W }; }''')
                self.assertLessEqual(over['doc'], 0)
                self.assertLessEqual(over['top'], 0)


if __name__ == '__main__':
    unittest.main(verbosity=2)
