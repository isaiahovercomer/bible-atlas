"""Assemble a single self-contained HTML preview from the site folder."""
import os, re, json, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'site')
html = open(os.path.join(SITE, 'index.html'), encoding='utf-8').read()

def inline(m):
    path = m.group(1)
    body = open(os.path.join(SITE, path), encoding='utf-8').read()
    if path.endswith('.css'):
        return '<style>\n' + body + '\n</style>'
    return '<script>\n' + body.replace('</script>', '<\\/script>') + '\n</script>'

html = re.sub(r'<!--INLINE:([^>]+?)-->.*?<!--/INLINE-->', inline, html, flags=re.S)
data = {n: json.load(open(os.path.join(SITE, 'data', n + '.json'), encoding='utf-8')) for n in ('core', 'places', 'polities', 'base', 'world')}
blob = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
html = html.replace('<!--DATA-->', '<script>window.BA_DATA=' + blob + ';</script>')
html = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n?', '', html)
html = re.sub(r'<meta property="og:image"[^>]*>\n?', '', html)
out = os.path.join(ROOT, 'preview', 'index.html')
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(html)
print('preview:', out, round(os.path.getsize(out) / 1024), 'KB')
