"""測試用的主機：帶上線上同一道安全設定（site/_headers 的 CSP），免得本機過了、上線卻被擋。  python3 tests/serve.py <port>"""
import http.server, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CSP = re.search(r'Content-Security-Policy: (.*)', open(R + '/site/_headers').read()).group(1)


class Csp(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=R + '/site', **k)
    def log_message(s, *a): pass
    csp = CSP.replace("'unsafe-inline' ", "'unsafe-inline' 'unsafe-eval' ", 1)      # 測試工具的 wait_for_function 要用 eval；其餘和線上一樣
    def end_headers(s): s.send_header('Content-Security-Policy', s.csp); super().end_headers()


class Strict(Csp): csp = CSP                                                     # 一個字都不差的線上設定，test_csp 用


if __name__ == '__main__': http.server.ThreadingHTTPServer(('localhost', int(sys.argv[1])), Csp).serve_forever()
