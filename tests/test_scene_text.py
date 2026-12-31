"""關卡劇本裏引用的經文必須和恢復本逐字相同：「…」（創x:y）、“…” (Gen. x:y)，以及選項的 q。
經文不放在本站的 repo；從原文聖經的資料讀（本機沒有就上網取）。  python3 tests/test_scene_text.py"""
import glob, json, os, re, unittest, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOCAL = os.environ.get('RCV_DATA', '/home/claude/bible-atlas/user-repos/interlinear-bible/data')
WEB = 'https://cdn.jsdelivr.net/gh/isaiahovercomer/interlinear-bible@main/data'
C = {}


def verse(lang, book, ref):
    for a, c in (('Gen. ', 'Gen'), ('Exod. ', 'Exod'), ('創', 'Gen'), ('出', 'Exod')):
        if ref.startswith(a): book, ref = c, ref[len(a):]
    ch, v = ref.split(':'); k = (lang, book, ch)
    if k not in C:
        f = f'rcv-{lang}/{book}/{ch}.json'; p = os.path.join(LOCAL, f)
        d = json.load(open(p, encoding='utf8')) if os.path.exists(p) else json.load(urllib.request.urlopen(f'{WEB}/{f}'))
        C[k] = {x['n']: x['text'].replace('’', "'") for x in d['verses']}
    return C[k][int(v)]


class Text(unittest.TestCase):
    def test_quotes(self):
        n = 0
        for f in sorted(glob.glob(os.path.join(ROOT, 'site/scenes/*.json'))):
            if f.endswith('index.json'): continue
            d = json.load(open(f, encoding='utf8')); b = d['book']

            def walk(o):
                nonlocal n
                if isinstance(o, list): [walk(x) for x in o]
                if not isinstance(o, dict): return
                for lang, rx in (('zh', r'「([^」]+)」（([創出]\d+:\d+)）'), ('en', r'“([^”]+)” \(((?:Gen|Exod)\. \d+:\d+)\)')):
                    t = o.get(lang)
                    if not isinstance(t, str): continue
                    for q, ref in re.findall(rx, t):
                        n += 1; self.assertIn(q.replace('’', "'"), verse(lang, b, ref), (os.path.basename(f), ref))
                    if o.get('q'):
                        n += 1; self.assertIn(t.replace('’', "'"), (' ' if lang == 'en' else '').join(verse(lang, b, r) for r in o['q']), (os.path.basename(f), o['q']))
                for v in o.values(): walk(v)
            walk(d)
        self.assertGreater(n, 50); print(n, 'quotations match the Recovery Version')

    def test_chapters_are_loaded(self):      # a verse of another chapter is shown only if the scene also loads that chapter
        for f in sorted(glob.glob(os.path.join(ROOT, 'site/scenes/*.json'))):
            if f.endswith('index.json'): continue
            d = json.load(open(f, encoding='utf8')); have = {str(d['ch']), *map(str, d.get('also') or [])}
            for b in d.get('flow', []):
                for v in b.get('v', []) or []:
                    if ':' in str(v): self.assertIn(str(v).split(':')[0], have, (os.path.basename(f), v))


if __name__ == '__main__':
    unittest.main()
