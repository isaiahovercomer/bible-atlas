"""離線包：下載以後關掉主機，首頁、關卡、擂台都還能開。  python3 -m unittest tests.test_offline"""
import http.server, json, os, re, threading, unittest
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); IL = os.environ.get('IL', '/home/claude/bible-atlas/user-repos/interlinear-bible')


class H(http.server.SimpleHTTPRequestHandler):                                     # 像 Cloudflare Pages：x.html 轉到 /x
    def __init__(s, *a, **k): super().__init__(*a, directory=R + '/site', **k)
    def log_message(s, *a): pass
    def do_GET(s):
        p, _, q = s.path.partition('?'); q = '?' + q if q else ''
        if p.endswith('.html'): s.send_response(308); s.send_header('Location', (p[:-10] if p.endswith('/index.html') else p[:-5]) + q); s.end_headers(); return
        if p != '/' and '.' not in p.rsplit('/', 1)[-1] and os.path.exists(R + '/site' + p + '.html'): s.path = p + '.html'
        super().do_GET()


class Offline(unittest.TestCase):
    def test_pack(self):
        sv = http.server.ThreadingHTTPServer(('localhost', 8798), H); threading.Thread(target=sv.serve_forever, daemon=True).start(); U = 'http://localhost:8798/'
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']); c = b.new_context(viewport={'width': 360, 'height': 640}, locale='zh-TW'); g = c.new_page(); er = []; g.on('pageerror', lambda e: er.append(str(e)))
            c.route(re.compile('/interlinear-bible.*/rcv-'), lambda r: r.fulfill(body=open(IL + '/data/' + re.search(r'rcv-.*json', r.request.url)[0], encoding='utf8').read(), content_type='application/json', headers={'access-control-allow-origin': '*'}))
            g.goto(U); g.wait_for_function('window.OFFLINE'); g.evaluate("navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready)"); g.wait_for_timeout(1500); g.reload(); g.wait_for_function('navigator.serviceWorker.controller&&window.OFFLINE')
            r = g.evaluate('OFFLINE.start()'); self.assertEqual(r['bad'], 0); self.assertGreater(r['need'], 2e7); self.assertEqual(g.evaluate('OFFLINE.check()')['files'], [])
            sv.shutdown(); sv.server_close(); g.evaluate("caches.keys().then(k=>Promise.all(k.filter(x=>x!=='ba-offline').map(x=>caches.delete(x))))")     # 主機沒了，連平常的快取也清掉
            g.goto(U + 'scene.html?s=gen4&q=low'); g.wait_for_function("window.SCENE&&/創/.test(document.body.innerText)", timeout=60000)
            g.goto(U + 'arena.html?q=low'); g.wait_for_selector('.fo'); g.click('[data-tab=road]'); g.click('[data-step]'); g.wait_for_selector('.vs'); self.assertIn('與神同行三百年', g.inner_text('#modal'))
            g.goto(U); g.wait_for_function('window.BA'); self.assertEqual(er, []); b.close()


if __name__ == '__main__': unittest.main()
