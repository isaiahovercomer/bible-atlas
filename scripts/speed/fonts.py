"""把兩個字型各切成小片，畫面上用到哪些字，瀏覽器才下載哪幾片（unicode-range）。在 scripts/build_fonts.py 之後跑。
字照「標題裏多常出現」排，常用的放在前面幾片。產出 site/fonts/s/{kai,ming}-N.woff2 和 site/fonts/fonts.css。"""
import collections, glob, hashlib, io, json, os, re
from fontTools import subset
from fontTools.ttLib import TTFont
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); S = R + '/site'; cnt = collections.Counter(); J = lambda p: json.load(open(f'{S}/data/{p}.json'))
def eat(o, w):
    if isinstance(o, str): cnt.update({c: n * w for c, n in collections.Counter(o).items()})
    elif isinstance(o, dict): [eat(v, w) for v in o.values()]
    elif isinstance(o, list): [eat(v, w) for v in o]
c = J('core'); eat([c['eras'], c['books']], 6); eat([e.get('zh') for e in c['events']], 3); eat([r.get('zh') for r in c['routes']], 1); eat([p.get('zh') for p in c['people']], 1)
for f in ('index.html', 'play.js', 'arena.html', 'scene.html'): eat(''.join(ch for ch in open(f'{S}/{f}').read() if ord(ch) > 0x2e80), 1)
for f in glob.glob(S + '/scenes/*.json'): eat(json.load(open(f)), .2)
ALL = sorted(TTFont(f'{R}/scripts/fonts/scene-ming.woff2').getBestCmap()); HEAD = [u for u in ALL if u < 0x2e80 or 0x3000 <= u < 0x3040 or 0xff00 <= u < 0xfff0]
zh = lambda t: {ord(c) for c in t if ord(c) > 0x2e80}; boot = re.sub(r'^\s*//.*$|\s//\s.*$|/\*.*?\*/', '', open(S + '/boot.js').read(), flags=re.S | re.M)
# 第一片：開場畫面和首頁一打開就看得到的字，一次拿齊，不必為幾個字下載好幾片
FIRST = zh(boot) | zh(re.sub(r'<head>.*?</head>|<!--.*?-->', '', open(S + '/index.html').read(), flags=re.S)) | zh(''.join(e['zh'] for e in c['eras'])) | zh('亞伯拉罕進迦南列祖時代走進現場年月主前後約一二三四五六七八九十百千〇')
FIRST &= set(ALL); HEAD = sorted(set(HEAD) | FIRST); rest = sorted((u for u in ALL if u not in set(HEAD)), key=lambda u: (-cnt[chr(u)], u)); N = [90, 90, 110, 110, 130, 130, 150, 150, 170, 170]; parts = [HEAD]
i = 0
while i < len(rest): n = N[len(parts) - 1] if len(parts) <= len(N) else 220; parts.append(rest[i:i + n]); i += n
os.makedirs(S + '/fonts/s', exist_ok=True); [os.remove(f) for f in glob.glob(S + '/fonts/s/*')]; css = ['/* 由 scripts/speed/fonts.py 產生，不要手改 */']
def rng(us):
    us = sorted(us); o = []; a = b = us[0]
    for u in us[1:] + [None]:
        if u is not None and u == b + 1: b = u; continue
        o.append(f'U+{a:X}' if a == b else f'U+{a:X}-{b:X}'); a = b = u
    return ','.join(o)
for name, fam in (('kai', 'BTM Kai'), ('ming', 'BTM Ming')):
    for k, us in enumerate(parts):
        f = TTFont(f'{R}/scripts/fonts/scene-{name}.woff2'); o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'palt', 'halt'] if k else ['kern', 'liga', 'palt', 'halt']; o.hinting = False; o.name_IDs = [0, 1, 2, 13, 14]
        s = subset.Subsetter(o); s.populate(unicodes=us); s.subset(f); b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); h = hashlib.md5(b.getvalue()).hexdigest()[:6]; fn = f's/{name}-{k}-{h}.woff2'; open(f'{S}/fonts/{fn}', 'wb').write(b.getvalue())
        css.append(f'@font-face{{font-family:"{fam}";src:url({fn}) format("woff2");font-display:swap;unicode-range:{rng(us)}}}')
open(S + '/fonts/fonts.css', 'w').write('\n'.join(css) + '\n'); print(len(parts), '片', [os.path.getsize(f) // 1024 for f in sorted(glob.glob(S + '/fonts/s/ming*'), key=lambda f: int(os.path.basename(f).split('-')[1]))], 'css', os.path.getsize(S + '/fonts/fonts.css') // 1024)
