"""遺址照片：OpenBible 縮圖包（多為 Wikimedia Commons，逐張授權）→ photos/*.webp 與 site/data/photos.json。
用法：python3 -I scripts/photos.py <thumbnails.zip>。不收衛星圖、GPL 授權與 SKIP 裏的照片，也不收「某地方圓幾公里內」這種位置。"""
import io, json, os, re, sys, zipfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
from common import OUT, SRC, jdump
from photos_zh import SKIP, ZH, NOUN, NAMES

ROOT = os.path.dirname(OUT.rstrip('/')).rsplit('/site', 1)[0]
D = os.path.join(SRC, 'openbible-geocoding', 'data')
rows = lambda f: (json.loads(l) for l in open(os.path.join(D, f), encoding='utf-8'))
IMG, ANC = {x['id']: x for x in rows('image.jsonl')}, {x['id']: x for x in rows('ancient.jsonl')}
MOD = {x['friendly_id'].lower(): x for x in rows('modern.jsonl')}
PLACES = json.load(open(os.path.join(OUT, 'places.json'), encoding='utf-8'))
NAME = {p['en'].lower(): p['zh'] for p in sorted(PLACES, key=lambda p: p['n']) if p.get('zh') and not p.get('h')}


left = []


def zh_of(k, d):
    """'aerial panorama of ruins at Tell Hum' → 'Tell Hum 遺址鳥瞰'"""
    if k in ZH:
        return ZH[k]
    m = re.match(r'(historical |aerial )?panorama of (.+)$', d); tail = ''
    if m:
        tail, d = {'aerial ': '鳥瞰', 'historical ': '（舊照）'}.get(m[1], ''), m[2]
    m = re.match('(' + '|'.join(sorted(NOUN, key=len, reverse=True)) + ')( near)? (?:of|at|in|on|from) (.+)$', d); noun = ''
    if m:
        noun, d = NOUN[m[1]], m[3]
        if m[1] == 'closeup' and (n := re.match('(ruins|building) at (.+)$', d)):
            noun, d = NOUN[n[1]] + '近景', n[2]
    d = re.sub(r'^the ', '', re.sub(r' \d$', '', d)); name = NAMES.get(d.lower()) or NAME.get(d.lower())
    if not noun and not name and ' ' in d and re.match('(a|an|hills|panorama|modern|settlement|ancient) ', d):
        left.append((k, d))
    return (name or d + (' ' if noun or tail else '')) + (('的' if name and noun else '') + noun) + tail


def thumb(p, a):
    # the site this map marks first, then OpenBible's own choice
    x = MOD.get((p.get('m') or '').lower())
    if x:
        yield (x.get('media') or {}).get('thumbnail')
    yield (a.get('media') or {}).get('thumbnail')
    for i in a.get('identifications', []):
        yield (i.get('media') or {}).get('thumbnail')
        for r in i.get('resolutions', []):
            yield (r.get('media') or {}).get('thumbnail')
        return                      # only the most likely identification


z = zipfile.ZipFile(sys.argv[1]); names = set(z.namelist())
dst = os.path.join(ROOT, 'photos'); os.makedirs(dst, exist_ok=True)
pl, im = {}, {}
for p in PLACES:
    t = next((t for t in thumb(p, ANC[p['id']]) if t), None) if p['id'] in ANC else None
    if not t or t.get('role') or t.get('quality') or t['image_id'] in SKIP or (p.get('m') or '').startswith('within') or t['file'] not in names:
        continue
    x = IMG[t['image_id']]
    if x['license'] == 'GPL':
        continue
    k = t['file'][:-4]
    if k not in im:
        f = os.path.join(dst, k + '.webp')
        if not os.path.exists(f):
            g = Image.open(io.BytesIO(z.read(t['file']))).convert('RGB'); g.thumbnail((400, 400), Image.LANCZOS); g.save(f, 'WEBP', quality=72, method=6)
        im[k] = [t['credit'], x['license'], t['credit_url'].replace('https://commons.wikimedia.org/wiki/', '~'), (e := re.sub('<[^>]+>', '', t['description'])), zh_of(t['image_id'], e)]
    pl[p['id']] = k
for f in os.listdir(dst):
    if f[:-5] not in im:
        os.remove(os.path.join(dst, f))
print('no zh', left)
print('places', len(pl), 'photos', len(im), 'json', jdump({'p': pl, 'i': im}, os.path.join(OUT, 'photos.json')), 'MB', round(sum(os.path.getsize(os.path.join(dst, f)) for f in os.listdir(dst)) / 1e6, 1))
