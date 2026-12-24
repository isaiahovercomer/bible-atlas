"""Build the compact data files used by the site."""
import re, collections, glob, os, sys, math, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
from texts_zh import *
from shapely.geometry import shape, mapping, box, Polygon, MultiPolygon, LineString, MultiLineString
from shapely.ops import unary_union
from shapely.validation import make_valid

BBOX = box(-13, 2, 82, 54)
names = jload(os.path.join(CACHE, 'names.json'))
vy_raw = jload(os.path.join(CACHE, 'verse_year.json'))
ubooks = {b['osis']: b for b in jload(os.path.join(RCV, 'books.json'))['books']}


def verse_year(osis):
    y = vy_raw.get(osis)
    if y is None:
        bk, ch, vs = osis.split('.')
        for d in range(1, 40):
            for cand in (f'{bk}.{ch}.{int(vs) + d}', f'{bk}.{ch}.{int(vs) - d}'):
                if vy_raw.get(cand) is not None:
                    y = vy_raw[cand]
                    break
            if y is not None:
                break
        if y is None:
            return None
    y = astro_to_hist(y)
    b, c, _ = osis.split('.')
    c = int(c)
    if b == 'Ezra':
        return -539 if c <= 3 else (y if c <= 6 else -457)
    if b == 'Neh':
        return -445 if c <= 12 else -433
    if b == 'Esth':
        return -484 if c == 1 else (-480 if c == 2 else (-475 if c <= 8 else -474))
    if b == 'Acts' and y >= 45:
        return y + 5 if y <= 49 else y + 6
    return y


def era_of(y):
    for i, e in enumerate(ERAS):
        if e[3] <= y < e[4]:
            return i
    return 0 if y < ERAS[0][3] else len(ERAS) - 1


def rnd(geom, nd=3):
    def r(c):
        if isinstance(c[0], (int, float)):
            return [round(c[0], nd), round(c[1], nd)]
        return [r(x) for x in c]
    m = mapping(geom)
    return {'type': m['type'], 'coordinates': r(m['coordinates'])}


def polys_only(g):
    if g.is_empty:
        return None
    if g.geom_type in ('Polygon', 'MultiPolygon'):
        return g
    if g.geom_type == 'GeometryCollection':
        ps = [x for x in g.geoms if x.geom_type in ('Polygon', 'MultiPolygon')]
        return unary_union(ps) if ps else None
    return None


def clip_poly(geom, tol, nd=3):
    g = shape(geom)
    if not g.is_valid:
        g = make_valid(g)
    g = polys_only(g.intersection(BBOX))
    if g is None:
        return None
    g = g.simplify(tol, preserve_topology=True)
    g = polys_only(g)
    if g is None or g.is_empty:
        return None
    if g.geom_type == 'MultiPolygon':
        keep = [p for p in g.geoms if p.area > tol * tol * 4]
        if not keep:
            return None
        g = MultiPolygon(keep)
    return rnd(g, nd)


# ================= books =================
books = []
for osis in OSIS:
    ub = ubooks[osis]
    w, wplace, wnote, cov, note = BOOKS_RCV[osis]
    books.append({'id': osis, 'zh': ub['zh'], 'ab': ub['zhAbbr'], 'en': ub['en'], 'w': w, 'wp': wplace, 'wn': wnote, 'c': cov, 'n': note})

# ================= places =================
anc = jl(os.path.join(SRC, 'openbible-geocoding', 'data', 'ancient.jsonl'))
TYPE = {'settlement': 's', 'region': 'r', 'mountain': 'm', 'mountain range': 'm', 'hill': 'm', 'river': 'w', 'wadi': 'w', 'body of water': 'w',
        'spring': 'w', 'well': 'w', 'pool': 'w', 'valley': 'v', 'island': 'i', 'campsite': 'c', 'natural area': 'n'}
places, pl_by_name = [], collections.defaultdict(list)
skipped = collections.Counter()
for a in anc:
    types = a.get('types') or []
    t = next((TYPE[x] for x in types if x in TYPE), None)
    if not t:
        skipped['type:' + (types[0] if types else '?')] += 1
        continue
    best, bs = None, -1
    for idn in a.get('identifications') or []:
        sc = (idn.get('score') or {}).get('vote_total') or 0
        res = [r for r in idn.get('resolutions') or [] if r.get('lonlat')]
        if res and sc > bs:
            best, bs = (idn, res[0]), sc
    if not best:
        skipped['no-location'] += 1
        continue
    idn, res = best
    lon, lat = [float(x) for x in res['lonlat'].split(',')]
    refs = sorted({v['osis'] for v in a.get('verses') or []}, key=ref_sort_key)
    ys = [y for y in (verse_year(r) for r in refs) if y is not None]
    eras = 0
    for y in ys:
        eras |= 1 << era_of(y)
    nm = names['places'].get(a['id'], {})
    modern = re.sub(r'<[^>]+>', '', idn.get('description') or '')
    conf = 3 if bs >= 800 else 2 if bs >= 400 else 1 if bs >= 150 else 0
    en = re.sub(r'\s+\d+$', '', a['friendly_id'])
    p = {'id': a['id'], 'en': nm.get('enRcv') if (nm.get('enRcv') and norm(nm['enRcv']) == norm(en)) else en, 'zh': nm.get('zh'), 't': t,
         'x': round(lon, 4), 'y': round(lat, 4), 'c': conf, 'm': modern if norm(modern) != norm(en) else '', 'n': len(refs),
         'r': refs[:10], 'y0': min(ys) if ys else None, 'y1': max(ys) if ys else None, 'e': eras, 'u': a.get('url_slug')}
    if nm.get('zh') and nm.get('n', 0) <= 2 and nm.get('how') != 'manual':
        p['q'] = 1          # Chinese name read from very few verses: to be proof-read
    places.append(p)
    pl_by_name[norm(en)].append(p)
    pl_by_name[norm(a['friendly_id'])].append(p)
print('places kept:', len(places), '| with zh:', sum(1 for p in places if p['zh']), '| skipped:', dict(skipped.most_common(8)))
PL = {p['id']: p for p in places}


def find_place(name, lon=None, lat=None):
    c = pl_by_name.get(norm(name)) or []
    if not c:
        return None
    if lon is None:
        return max(c, key=lambda p: p['n'])
    return min(c, key=lambda p: (p['x'] - lon) ** 2 + (p['y'] - lat) ** 2)


# ================= people =================
T = os.path.join(SRC, 'theographic', 'json')
verses = jload(os.path.join(T, 'verses.json'))
vid2osis = {v['id']: v['fields']['osisRef'] for v in verses}
people_raw = jload(os.path.join(T, 'people.json'))
pid2slug = {p['id']: (p['fields'].get('slug') or p['fields'].get('personLookup')) for p in people_raw}
people = []
for p in people_raw:
    f = p['fields']
    nm = names['people'].get(p['id'], {})
    n = f.get('verseCount') or 0
    if not nm.get('zh') and n < 3:
        continue
    refs = sorted({vid2osis[v] for v in (f.get('verses') or []) if v in vid2osis}, key=ref_sort_key)
    d = {'id': pid2slug[p['id']], 'en': f.get('name'), 'zh': nm.get('zh'), 'g': (f.get('gender') or '')[:1], 'n': n, 'r': refs[:3]}
    if nm.get('enRcv') and norm(nm['enRcv']) != norm(f.get('name')):
        d['en2'] = nm['enRcv']
    if f.get('birthYear'):
        d['b'] = astro_to_hist(f['birthYear'][0] if isinstance(f['birthYear'], list) else f['birthYear'])
    if f.get('deathYear'):
        d['d'] = astro_to_hist(f['deathYear'][0] if isinstance(f['deathYear'], list) else f['deathYear'])
    for k, kk in (('father', 'f'), ('mother', 'mo')):
        if f.get(k):
            d[kk] = pid2slug.get(f[k][0])
    people.append(d)
PE = {p['id']: p for p in people}
print('people kept:', len(people), '| with zh:', sum(1 for p in people if p['zh']))
pe_by_name = collections.defaultdict(list)
for p in people:
    pe_by_name[norm(p['en'])].append(p)
    if p.get('en2'):
        pe_by_name[norm(p['en2'])].append(p)

# years of birth/death are given in the source as record ids of "year" objects in some dumps: guard
for p in people:
    for k in ('b', 'd'):
        if k in p and not isinstance(p[k], int):
            p.pop(k)

# ================= events =================
tplaces = {p['id']: p['fields'] for p in jload(os.path.join(T, 'places.json'))}


def map_tplace(rec):
    f = tplaces.get(rec)
    if not f or not f.get('latitude'):
        return None
    lon, lat = float(f['longitude']), float(f['latitude'])
    for nmx in (f.get('esvName'), f.get('kjvName'), f.get('displayTitle')):
        if nmx:
            p = find_place(nmx, lon, lat)
            if p and abs(p['x'] - lon) < 0.6 and abs(p['y'] - lat) < 0.6:
                return p['id']
    best = min(places, key=lambda p: (p['x'] - lon) ** 2 + (p['y'] - lat) ** 2)
    if (best['x'] - lon) ** 2 + (best['y'] - lat) ** 2 < 0.004 ** 2:
        return best['id']
    return None


PAT = re.compile(r'^(Birth|Death|Lifetime|Reign|Prophecies|Judgeship) of (.+)$')
FMT = {'Birth': '{}出生', 'Death': '{}去世', 'Reign': '{}作王', 'Prophecies': '{}盡職申言', 'Judgeship': '{}作士師'}
KIND = {'Birth': 'birth', 'Death': 'death', 'Reign': 'reign', 'Prophecies': 'prophet', 'Judgeship': 'judge'}
events, missing_zh, lifetimes = [], [], {}
for e in jload(os.path.join(T, 'events.json')):
    f = e['fields']
    eid = f['eventID']
    title = EVENT_EN_FIX.get(eid, f['title'])
    y0 = parse_start(f['startDate'])
    refs = sorted({vid2osis[v] for v in (f.get('verses') or []) if v in vid2osis}, key=ref_sort_key)
    y = EVENT_YEAR.get(eid)
    if y is None:
        y = y0
        if y0 >= 45 and (not refs or BOOK_IDX.get(refs[0].split('.')[0], 0) >= BOOK_IDX['Acts']):
            y = 55 if eid == 361 else (y0 + 5 if y0 <= 49 else y0 + 6)
    who = [pid2slug.get(x) for x in (f.get('participants') or [])]
    who = [w for w in who if w in PE]
    m = PAT.match(title)
    kind, zh = 'event', EVENT_ZH.get(eid)
    if m and m.group(1) == 'Lifetime':
        continue
    if m and zh:
        kind = KIND[m.group(1)]
    if m and not zh:
        typ, nm_en = m.group(1), m.group(2)
        second = ' II' in nm_en
        base = re.sub(r'\s*\(.*\)|\s+I{1,2}$', '', nm_en).strip()
        cand = [PE[w] for w in who if norm(PE[w]['en']) == norm(base) or norm(PE[w].get('en2', '')) == norm(base)]
        if not cand:
            cand = sorted(pe_by_name.get(norm(base), []), key=lambda p: -p['n'])
        zname = cand[0]['zh'] if cand and cand[0]['zh'] else None
        if typ == 'Lifetime':
            continue
        kind = KIND[typ]
        if zname:
            zh = FMT[typ].format(zname + ('二世' if second else ''))
            if cand and cand[0]['id'] not in who:
                who.insert(0, cand[0]['id'])
        else:
            missing_zh.append(title)
    elif not zh:
        missing_zh.append(title)
    pls = []
    for rec in (f.get('locations') or []) or (f.get('places (from verses)') or [])[:2]:
        pid = map_tplace(rec)
        if pid and pid not in pls:
            pls.append(pid)
    ev = {'id': eid, 'y': y, 'en': title, 'zh': zh, 'k': kind, 'r': refs[:3], 'p': pls[:3], 'w': who[:6], 's': f.get('sortKey') or y0,
          '_ch': {tuple(r.split('.')[:2]) for r in refs}, '_refs': refs}
    if y == 30 and refs and BOOK_IDX[refs[0].split('.')[0]] >= BOOK_IDX['Acts']:
        ev['er'] = 13
    events.append(ev)

nid = 9000
for (y, zh, en, pname, refs, kind) in EXTRA_EVENTS:
    nid += 1
    p = find_place(pname) if pname else None
    events.append({'id': nid, 'y': y, 'en': en, 'zh': zh, 'k': kind, 'r': refs, 'p': [p['id']] if p else [], 'w': [], 's': y})
# writing of the New Testament books (Recovery Version introductions)
AUTH = {'Rom': 'Paul', '1Cor': 'Paul', '2Cor': 'Paul', 'Gal': 'Paul', 'Eph': 'Paul', 'Phil': 'Paul', 'Col': 'Paul', '1Thess': 'Paul', '2Thess': 'Paul',
        '1Tim': 'Paul', '2Tim': 'Paul', 'Titus': 'Paul', 'Phlm': 'Paul', 'Heb': None, 'Jas': 'James', '1Pet': 'Peter', '2Pet': 'Peter',
        '1John': 'John', '2John': 'John', '3John': 'John', 'Jude': 'Jude', 'Rev': 'John', 'Matt': 'Matthew', 'Mark': 'Mark', 'Luke': 'Luke', 'John': 'John', 'Acts': 'Luke'}
for b in books:
    if BOOK_IDX[b['id']] < BOOK_IDX['Matt'] or b['w'] is None:
        continue
    y = b['w'][0] if isinstance(b['w'], (list, tuple)) else b['w']
    nid += 1
    p = find_place(b['wp']) if b['wp'] else None
    events.append({'id': nid, 'y': y, 'en': f"{b['en']} written" + (f" ({b['wp']})" if b['wp'] else ''), 'zh': f"《{b['zh']}》寫成" + (f"（{b['wn']}）" if b['wn'] else ''),
                   'k': 'book', 'r': [f"{b['id']}.1.1"], 'p': [p['id']] if p else [], 'w': [], 's': y + 0.5})
events.sort(key=lambda e: (e['y'], e['s']))
for e in events:
    e.pop('s')
    e.setdefault('_ch', set()); e.setdefault('_refs', [])
print('events:', len(events), '| without zh:', len(missing_zh), missing_zh[:25])
print('events with place:', sum(1 for e in events if e['p']))

# ================= routes =================
RDIR = os.path.join(SRC, 'ubs-open-license', 'ubs-bible-routes', 'GeoJsonRoutes')
rmap = {norm(k): (k, zh, ref, yr) for (k, zh, ref, yr) in ROUTES}
routes, unmatched = [], []
for path in sorted(glob.glob(os.path.join(RDIR, '*.geojson'))):
    name = os.path.basename(path)[:-8]
    key = norm(name)
    if key not in rmap:
        unmatched.append(name)
        continue
    _, zh, ref, yr = rmap[key]
    g = jload(path)
    lines = []
    for ft in (g.get('features') or ([g] if g.get('type') == 'Feature' else [])):
        gm = (ft or {}).get('geometry') or {}
        if gm.get('type') == 'LineString':
            cs = [gm['coordinates']]
        elif gm.get('type') == 'MultiLineString':
            cs = gm['coordinates']
        else:
            continue
        for c in cs:
            c = [(pt[0], pt[1]) for pt in c if len(pt) >= 2]
            if len(c) >= 2:
                ls = LineString(c).simplify(0.004)
                lines.append([[round(x, 4), round(yv, 4)] for x, yv in ls.coords])
    if not lines:
        continue
    y = yr if yr is not None else verse_year(ref)
    xs = [pt[0] for l in lines for pt in l]
    ys = [pt[1] for l in lines for pt in l]
    num = re.match(r'(\d+\w?)', name).group(1)
    routes.append({'id': 'r' + re.sub(r'\W', '', name.split('.')[0]) + ('' if key not in [norm(r['en']) for r in routes] else 'b'),
                   'zh': zh, 'en': re.sub(r'^\d+\w?\.\s*', '', name).replace('_', ' '), 'y': y, 'r': ref, 'l': lines,
                   'bb': [round(min(xs), 2), round(min(ys), 2), round(max(xs), 2), round(max(ys), 2)]})
seen = collections.Counter()
for r in routes:
    seen[r['id']] += 1
    if seen[r['id']] > 1:
        r['id'] += chr(96 + seen[r['id']])
ROUTE_EVENT = {'First Missionary Journey': 338, 'Second Missionary Journey': 345, 'Third Missionary Journey': 363, "Paul's Voyage to Rome": 381,
               'Exodus Route1': 125, 'Exodus Route2': 126}
EV = {e['id']: e for e in events}
explicit = {norm(k): yr for (k, _z, _r, yr) in ROUTES if yr is not None}
for r in routes:
    bk, ch, vs = r['r'].split('.')
    eid = ROUTE_EVENT.get(r['en'])
    if eid:
        r['y'] = EV[eid]['y']
        EV[eid].setdefault('rt', []).append(r['id'])
        continue
    same = [e for e in events if (bk, ch) in e['_ch'] and e['k'] in ('event', 'reign', 'judge')]
    if same:
        def dist(e):
            vv = [int(x.split('.')[2]) for x in e['_refs'] if x.startswith(f'{bk}.{ch}.')]
            return min(abs(v - int(vs)) for v in vv)
        e = min(same, key=dist)
        if norm(r['en']) not in explicit and not any(norm(k).endswith(norm(r['en'])) and yr is not None for (k, _z, _r, yr) in ROUTES):
            r['y'] = e['y']
        if len(e.get('rt', [])) < 3 and abs(e['y'] - r['y']) <= 3:
            e.setdefault('rt', []).append(r['id'])
for e in events:
    e.pop('_ch', None); e.pop('_refs', None)
routes.sort(key=lambda r: (r['y'] if r['y'] is not None else 9999, ref_sort_key(r['r'])))
print('events linked to routes:', sum(1 for e in events if e.get('rt')))
print('routes:', len(routes), '| unmatched files:', unmatched, '| no year:', [r['en'] for r in routes if r['y'] is None])

# ================= polities =================
HB = os.path.join(SRC, 'historical-basemaps', 'geojson')
_snap = {}


def snap(y):
    if y not in _snap:
        _snap[y] = jload(os.path.join(HB, f'world_{y}.geojson'))['features']
    return _snap[y]


BASE = [
 ('bc2000', 'Egypt', 'egypt', '埃及', 'Egypt', -2348, -1600, '#d4a72c'), ('bc1500', 'Egypt', 'egypt', '埃及', 'Egypt', -1600, -1000, '#d4a72c'),
 ('bc700', 'Egypt', 'egypt', '埃及', 'Egypt', -1000, -525, '#d4a72c'),
 ('bc2000', 'Elam', 'elam', '以攔', 'Elam', -2348, -640, '#9a6fb0'), ('bc2000', 'Ur', 'shinar', '示拿地', 'Shinar (Sumer)', -2348, -1900, '#5b8fb9'),
 ('bc2000', 'Canaan', 'canaan', '迦南', 'Canaan', -2348, -1451, '#7fa650'),
 ('bc2000', 'Hittites', 'hittites', '赫人', 'Hittites', -1921, -1600, '#b5651d'), ('bc1500', 'Hittites', 'hittites', '赫人', 'Hittites', -1600, -1180, '#b5651d'),
 ('bc1500', 'Assyria', 'assyria', '亞述', 'Assyria', -1900, -745, '#c0504d'), ('bc1500', 'Babylonia', 'babylonia', '巴比倫', 'Babylonia', -1900, -612, '#5b8fb9'),
 ('bc1500', 'Arameans', 'aram', '亞蘭', 'Aram', -1300, -732, '#8e7cc3'), ('bc1500', 'Kush', 'cush', '古實', 'Cush', -1600, -300, '#8d6e63'),
 ('bc1000', 'Kingdom of David and Solomon', 'united', '大衛、所羅門的國', 'Kingdom of David and Solomon', -1055, -975, '#7b3f8c'),
 ('bc500', 'Achaemenid Empire', 'persia', '波斯帝國', 'Persian Empire', -539, -331, '#3f8f7f'),
 ('bc500', 'Greek city-states', 'greece', '希臘（雅完）', 'Greece (Javan)', -800, -338, '#4a7fb5'),
 ('bc323', 'Empire of Alexander', 'alexander', '亞歷山大的帝國', 'Empire of Alexander', -331, -312, '#4a7fb5'),
 ('bc300', 'Seleucid Kingdom', 'seleucid', '西流基王朝（北方王）', 'Seleucid Kingdom', -312, -200, '#c0504d'),
 ('bc200', 'Seleucid Kingdom', 'seleucid', '西流基王朝（北方王）', 'Seleucid Kingdom', -200, -100, '#c0504d'),
 ('bc100', 'Seleucid Kingdom', 'seleucid', '西流基王朝（北方王）', 'Seleucid Kingdom', -100, -63, '#c0504d'),
 ('bc300', 'Ptolemaic Kingdom', 'ptolemy', '多利買王朝（南方王）', 'Ptolemaic Kingdom', -312, -200, '#d4a72c'),
 ('bc200', 'Ptolemaic Kingdom', 'ptolemy', '多利買王朝（南方王）', 'Ptolemaic Kingdom', -200, -100, '#d4a72c'),
 ('bc100', 'Ptolemaic Kingdom', 'ptolemy', '多利買王朝（南方王）', 'Ptolemaic Kingdom', -100, -30, '#d4a72c'),
 ('bc200', 'Rome', 'rome', '羅馬', 'Rome', -200, -100, '#a83232'), ('bc100', 'Roman Republic', 'rome', '羅馬', 'Rome', -100, -30, '#a83232'),
 ('bc1', 'Roman Empire', 'rome', '羅馬帝國', 'Roman Empire', -30, 60, '#a83232'), ('100', 'Roman Empire', 'rome', '羅馬帝國', 'Roman Empire', 60, 330, '#a83232'),
 ('bc200', 'Parthia', 'parthia', '帕提亞', 'Parthia', -200, -100, '#3f8f7f'), ('bc100', 'Parthia', 'parthia', '帕提亞', 'Parthia', -100, -30, '#3f8f7f'),
 ('bc1', 'Parthian Empire', 'parthia', '帕提亞', 'Parthia', -30, 60, '#3f8f7f'), ('100', 'Parthian Empire', 'parthia', '帕提亞', 'Parthia', 60, 224, '#3f8f7f'),
 ('bc1', 'Nabatean Kingdom', 'nabatea', '拿巴提（亞拉伯）', 'Nabatea (Arabia)', -300, 106, '#b08d57'),
]
polities, pol_missing = [], []
for (yr, nm, pid, zh, en, y0, y1, col) in BASE:
    fts = [f for f in snap(yr) if (f['properties'].get('NAME') or '') == nm and f.get('geometry')]
    if not fts:
        pol_missing.append((yr, nm))
        continue
    g = unary_union([make_valid(shape(f['geometry'])) for f in fts])
    gj = clip_poly(mapping(g), 0.04, 2)
    if gj:
        polities.append({'id': pid, 'zh': zh, 'en': en, 'y0': y0, 'y1': y1, 'col': col, 'k': 'realm', 'g': gj, 'src': 'hb'})
print('basemap polities:', len(polities), '| missing:', pol_missing)

AW = os.path.join(SRC, 'awmc-geodata', 'Cultural-Data', 'political_shading')
for (fn, pid, zh, en, y0, y1, col) in [
        ('hasmonean/hasmonean_kingdom.geojson', 'hasmonean', '哈斯摩尼王國', 'Hasmonean Kingdom', -142, -63, '#7b3f8c'),
        ('herod/herods_kingdom.geojson', 'herod', '大希律的國', "Herod's Kingdom", -37, -4, '#7b3f8c')]:
    d = jload(os.path.join(AW, fn))
    g = unary_union([make_valid(shape(f['geometry'])) for f in d['features'] if f.get('geometry')])
    gj = clip_poly(mapping(g), 0.01, 3)
    if gj:
        polities.append({'id': pid, 'zh': zh, 'en': en, 'y0': y0, 'y1': y1, 'col': col, 'k': 'realm', 'g': gj, 'src': 'awmc'})

# ---- schematic outlines drawn for this project (approximate; see the "about" panel)
def P(pts):
    return rnd(Polygon(pts), 2)


HAND = [
 ('israel', '北國以色列', 'Israel (Northern Kingdom)', -975, -721, '#3f5f8c', 'realm',
  [(34.80, 32.10), (34.89, 32.50), (34.97, 32.83), (35.10, 33.05), (35.45, 33.30), (35.68, 33.25), (36.20, 33.10), (36.30, 32.45), (36.00, 31.95), (35.60, 31.85), (35.52, 31.97), (35.30, 31.95), (35.05, 31.93)]),
 ('judah', '南國猶大', 'Judah (Southern Kingdom)', -975, -586, '#7b3f8c', 'realm',
  [(34.75, 31.85), (35.05, 31.93), (35.30, 31.95), (35.52, 31.97), (35.55, 31.78), (35.50, 31.50), (35.45, 31.15), (35.40, 30.95), (34.90, 30.85), (34.45, 30.75), (34.30, 31.10), (34.60, 31.55)]),
 ('assyria_e', '亞述帝國', 'Assyrian Empire', -745, -612, '#c0504d', 'realm',
  [(34.2, 31.2), (34.9, 29.6), (35.8, 30.6), (36.5, 32.5), (38.5, 33.5), (41.0, 33.0), (44.0, 31.0), (47.5, 30.0), (48.8, 30.6), (48.5, 32.5), (47.0, 34.0), (46.5, 36.0), (45.0, 37.5), (42.5, 38.3), (39.5, 38.5), (36.8, 38.0), (34.5, 37.3), (33.8, 36.6), (35.5, 36.6), (36.0, 35.8), (35.8, 34.6), (35.1, 33.1), (34.7, 31.9)]),
 ('babylon_e', '巴比倫帝國', 'Babylonian Empire', -612, -539, '#5b8fb9', 'realm',
  [(34.2, 31.2), (34.9, 29.6), (36.0, 29.8), (37.5, 31.5), (40.0, 31.5), (44.5, 29.8), (47.8, 29.8), (48.8, 30.6), (48.2, 32.2), (46.0, 33.8), (44.8, 35.5), (43.0, 36.8), (40.5, 37.5), (38.0, 37.5), (36.5, 37.2), (35.9, 36.6), (35.9, 35.0), (35.2, 33.2), (34.8, 32.2)]),
 ('media_e', '瑪代', 'Media', -678, -550, '#3f8f7f', 'realm',
  [(45.2, 37.6), (46.6, 36.0), (47.2, 34.0), (48.6, 32.6), (50.5, 32.0), (54.0, 32.5), (58.0, 34.0), (59.5, 36.5), (55.0, 37.5), (51.0, 37.0), (49.0, 38.5), (46.5, 39.0)]),
]
TRIBES = [
 ('t_asher', '亞設', 'Asher', [(34.97, 32.83), (35.07, 32.70), (35.25, 32.85), (35.33, 33.10), (35.45, 33.30), (35.37, 33.56), (35.25, 33.40), (35.20, 33.27), (35.10, 33.08), (35.07, 32.93)]),
 ('t_naphtali', '拿弗他利', 'Naphtali', [(35.33, 33.10), (35.45, 33.30), (35.62, 33.28), (35.63, 33.00), (35.62, 32.88), (35.55, 32.72), (35.40, 32.70), (35.30, 32.80), (35.25, 32.85)]),
 ('t_zebulun', '西布倫', 'Zebulun', [(35.07, 32.70), (35.25, 32.85), (35.30, 32.80), (35.40, 32.70), (35.33, 32.62), (35.15, 32.62)]),
 ('t_issachar', '以薩迦', 'Issachar', [(35.15, 32.62), (35.33, 32.62), (35.40, 32.70), (35.55, 32.72), (35.57, 32.50), (35.40, 32.45), (35.25, 32.48)]),
 ('t_manasseh_w', '瑪拿西', 'Manasseh', [(34.97, 32.83), (35.07, 32.70), (35.15, 32.62), (35.25, 32.48), (35.40, 32.45), (35.57, 32.50), (35.56, 32.18), (35.30, 32.15), (35.00, 32.20), (34.85, 32.30), (34.89, 32.50)]),
 ('t_ephraim', '以法蓮', 'Ephraim', [(34.85, 32.30), (35.00, 32.20), (35.30, 32.15), (35.56, 32.18), (35.52, 31.97), (35.30, 31.95), (35.05, 31.93), (34.80, 32.10)]),
 ('t_dan', '但', 'Dan', [(34.80, 32.10), (35.05, 31.93), (35.00, 31.80), (34.75, 31.85), (34.70, 31.95), (34.75, 32.05)]),
 ('t_benjamin', '便雅憫', 'Benjamin', [(35.05, 31.93), (35.30, 31.95), (35.52, 31.97), (35.55, 31.78), (35.25, 31.76), (35.00, 31.80)]),
 ('t_judah', '猶大', 'Judah', [(34.75, 31.85), (35.00, 31.80), (35.25, 31.76), (35.55, 31.78), (35.50, 31.50), (35.45, 31.15), (35.40, 30.95), (34.90, 30.85), (34.45, 30.75), (34.20, 31.25), (34.45, 31.50), (34.60, 31.70)]),
 ('t_simeon', '西緬', 'Simeon', [(34.45, 31.35), (34.80, 31.40), (35.05, 31.25), (34.95, 31.05), (34.50, 31.05)]),
 ('t_reuben', '流便', 'Reuben', [(35.57, 31.47), (35.56, 31.76), (35.60, 31.85), (35.95, 31.85), (36.00, 31.47)]),
 ('t_gad', '迦得', 'Gad', [(35.60, 31.85), (35.56, 32.10), (35.57, 32.50), (35.60, 32.68), (35.85, 32.55), (36.00, 32.30), (35.95, 31.85)]),
 ('t_manasseh_e', '瑪拿西半支派', 'Half-tribe of Manasseh', [(35.60, 32.68), (35.65, 32.90), (35.68, 33.25), (36.20, 33.20), (36.50, 32.80), (36.30, 32.45), (36.00, 32.30), (35.85, 32.55)]),
]
TCOL = ['#7fa650', '#4a7fb5', '#d4a72c', '#b5651d', '#8e7cc3', '#c0504d', '#3f8f7f', '#b08d57', '#7b3f8c', '#8d6e63', '#5b8fb9', '#9a6fb0', '#8e7cc3']
for (pid, zh, en, y0, y1, col, k, pts) in HAND:
    polities.append({'id': pid, 'zh': zh, 'en': en, 'y0': y0, 'y1': y1, 'col': col, 'k': k, 'g': P(pts), 'src': 'sketch'})
for i, (pid, zh, en, pts) in enumerate(TRIBES):
    polities.append({'id': pid, 'zh': zh, 'en': en, 'y0': -1444, 'y1': -1055, 'col': TCOL[i], 'k': 'tribe', 'g': P(pts), 'src': 'sketch'})

# ---- named regions (OpenBible boundary files)
geo = jl(os.path.join(SRC, 'openbible-geocoding', 'data', 'geometry.jsonl'))
GDIR = os.path.join(SRC, 'openbible-geocoding', 'geometry')
regions = []
seen_r = set()
for gm in geo:
    if gm.get('geometry') not in ('isobands', 'rough_boundary', 'polygon') or gm.get('land_or_water') == 'water':
        continue
    nmx = re.sub(r'\s+\d+$', '', gm.get('name') or '')
    c = [p for p in (pl_by_name.get(norm(gm.get('name') or ''), []) or pl_by_name.get(norm(nmx), [])) if p['t'] == 'r']
    if not c:
        continue
    p = max(c, key=lambda p: p['n'])
    if p['id'] in seen_r or not p['zh'] or p['y0'] is None or p['zh'] in ('曠野', '東方', '南方', '北方', '大河西', '低陸', '南地'):
        continue
    fn = gm.get('isobands_geojson_file') or (gm['id'] + '.geojson')
    fp = os.path.join(GDIR, fn)
    if not os.path.exists(fp):
        continue
    d = jload(fp)
    fts = d.get('features') or ([d] if d.get('type') == 'Feature' else [])
    polys = []
    for ft in fts:
        if ft and ft.get('geometry') and ft['geometry']['type'] in ('Polygon', 'MultiPolygon'):
            polys.append(make_valid(shape(ft['geometry'])))
    if not polys:
        continue
    poly = polys_only(unary_union(polys))
    if poly is None or poly.area > 500 or poly.area < 0.01:
        continue
    poly = polys_only(poly.simplify(0.02))
    if poly is None:
        continue
    seen_r.add(p['id'])
    rp = poly.representative_point()
    regions.append({'id': p['id'], 'zh': p['zh'], 'en': p['en'], 'y0': p['y0'], 'y1': p['y1'], 'n': p['n'], 'c': [round(rp.x, 2), round(rp.y, 2)], 'g': rnd(poly, 2)})
for pol in polities:
    gg = shape(pol['g'])
    big = max(gg.geoms, key=lambda q: q.area) if gg.geom_type == 'MultiPolygon' else gg
    rp = big.representative_point()
    pol['c'] = [round(rp.x, 2), round(rp.y, 2)]
print('polities:', len(polities), '| regions:', len(regions), [r['zh'] for r in sorted(regions, key=lambda r: -r['n'])[:40]])

# ================= base map =================
NE = os.path.join(SRC, 'natural-earth')
land = jload(os.path.join(NE, 'ne_10m_land.geojson'))
lg = unary_union([make_valid(shape(f['geometry'])) for f in land['features']])
land_gj = clip_poly(mapping(lg), 0.012, 3)
rivers = []
for f in jload(os.path.join(NE, 'ne_10m_rivers_lake_centerlines.geojson'))['features']:
    if not f.get('geometry'):
        continue
    g = shape(f['geometry']).intersection(BBOX)
    if g.is_empty:
        continue
    g = g.simplify(0.01)
    pr = f['properties']
    if g.geom_type in ('LineString', 'MultiLineString'):
        rivers.append({'n': pr.get('name') or '', 'zh': pr.get('name_zht') or pr.get('name_zh') or '', 'k': pr.get('scalerank', 9), 'g': rnd(g, 3)})
lakes = []
for f in jload(os.path.join(NE, 'ne_10m_lakes.geojson'))['features']:
    if not f.get('geometry'):
        continue
    gj = clip_poly(f['geometry'], 0.008, 3)
    if gj:
        lakes.append({'n': f['properties'].get('name') or '', 'g': gj})
borders = []
for f in jload(os.path.join(NE, 'ne_50m_admin_0_countries.geojson'))['features']:
    gj = clip_poly(f['geometry'], 0.03, 2)
    if gj:
        pr = f['properties']
        borders.append({'zh': pr.get('NAME_ZHT') or pr.get('NAME_ZH') or pr.get('NAME'), 'en': pr.get('NAME_EN') or pr.get('NAME'),
                        'x': round(pr.get('LABEL_X') or 0, 2), 'y': round(pr.get('LABEL_Y') or 0, 2), 'g': gj})
print('rivers:', len(rivers), '| lakes:', len(lakes), '| modern countries:', len(borders))

eras = [{'id': e[0], 'zh': e[1], 'en': e[2], 'y0': e[3], 'y1': e[4], 'w': e[5], 'col': e[6]} for e in ERAS]
sizes = {}
sizes['core'] = jdump({'eras': eras, 'books': books, 'events': events, 'routes': routes, 'people': people}, os.path.join(OUT, 'core.json'))
with open(os.path.join(OUT, 'places.json'), 'w', encoding='utf-8') as fh:
    fh.write('[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in places) + '\n]\n')
sizes['places'] = os.path.getsize(os.path.join(OUT, 'places.json'))
sizes['polities'] = jdump({'polities': polities, 'regions': regions}, os.path.join(OUT, 'polities.json'))
sizes['base'] = jdump({'land': land_gj, 'rivers': rivers, 'lakes': lakes, 'borders': borders}, os.path.join(OUT, 'base.json'))
print('sizes (KB):', {k: round(v / 1024) for k, v in sizes.items()})
