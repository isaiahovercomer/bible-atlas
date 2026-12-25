"""Build the compact data files used by the site."""
import re, collections, glob, os, sys, math, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from people_fix import PFIX, PDESC
from place_fix import FIX, DESC, EXTRA
from common import *
from texts_zh import *
from church_history import CH_PLACES, CH_SRC, CH_EVENTS, CH_PEOPLE, CH_SPOUSES, CH_WHO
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
unproved, _rcv = [], {}


def rcv_text(osis):
    b, c, v = osis.split('.')
    if (b, c) not in _rcv:
        f = os.path.join(RCV, 'rcv-zh', b, c + '.json')
        _rcv[b, c] = {x['n']: x['text'] for x in jload(f)['verses']} if os.path.exists(f) else {}
    return _rcv[b, c].get(int(v), '')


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
         'r': refs[:40], 'y0': min(ys) if ys else None, 'y1': max(ys) if ys else None, 'e': eras, 'u': a.get('url_slug')}
    # every name read from few verses was compared with the Recovery Version text on 2026-12-25 (place_fix.py)
    if a['id'] in FIX:
        p['zh'] = FIX[a['id']]
    elif a['id'] in DESC:
        p['zh'] = DESC[a['id']]
    elif a['id'] in EXTRA:
        p['zh'], p['q'] = EXTRA[a['id']], 1          # not a Recovery Version rendering
    if refs and p['zh'] and a['id'] not in DESC and a['id'] not in EXTRA and nm.get('n', 0) <= 2:
        if not any(p['zh'] in rcv_text(r) for r in refs):
            p['q'] = 1
            unproved.append((a['id'], en, p['zh'], refs[0]))
    places.append(p)
    pl_by_name[norm(en)].append(p)
    pl_by_name[norm(a['friendly_id'])].append(p)
print('places kept:', len(places), '| with zh:', sum(1 for p in places if p['zh']), '| skipped:', dict(skipped.most_common(8)))
print('place names not found in their verses:', unproved)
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
people, unproved_p = [], []
for p in people_raw:
    f = p['fields']
    nm = names['people'].get(p['id'], {})
    n = f.get('verseCount') or 0
    if not nm.get('zh') and n < 3:
        continue
    refs = sorted({vid2osis[v] for v in (f.get('verses') or []) if v in vid2osis}, key=ref_sort_key)
    d = {'id': pid2slug[p['id']], 'en': f.get('name'), 'zh': nm.get('zh'), 'g': (f.get('gender') or '')[:1], 'n': n, 'r': refs[:3]}
    z = d['zh'] or ''
    if len(z) >= 4 and z[:len(z) // 2] * 2 == z:
        z = z[:len(z) // 2]
    if z[:1] == '子' and len(z) > 2:                      # 「某某的兒子 X」
        z = z[1:]
    z = PDESC.get(d['id']) or PFIX.get(d['id']) or z
    if z and d['id'] in PFIX and not any(z in rcv_text(r) for r in refs):
        unproved_p.append((d['id'], z, refs[:2]))
    d['zh'] = z or None
    if nm.get('enRcv') and norm(nm['enRcv']) != norm(f.get('name')):
        d['en2'] = nm['enRcv']
    if f.get('birthYear'):
        d['b'] = astro_to_hist(f['birthYear'][0] if isinstance(f['birthYear'], list) else f['birthYear'])
    if f.get('deathYear'):
        d['d'] = astro_to_hist(f['deathYear'][0] if isinstance(f['deathYear'], list) else f['deathYear'])
    for k, kk in (('father', 'f'), ('mother', 'mo')):
        if f.get(k):
            d[kk] = pid2slug.get(f[k][0])
    if f.get('partners'):
        d['sp'] = [pid2slug.get(x) for x in f['partners']]
    people.append(d)
PE = {p['id']: p for p in people}
for p in people:            # keep only relatives that are themselves in the list
    for kk in ('f', 'mo'):
        if kk in p and p[kk] not in PE:
            p.pop(kk)
    if 'sp' in p:
        p['sp'] = [x for x in p['sp'] if x in PE]
        if not p['sp']:
            p.pop('sp')
# the patriarch is listed in the source as "Israel"; show him under the name he is usually looked up by
if 'israel_682' in PE and PE['israel_682'].get('en2') == 'Jacob':
    PE['israel_682'].update({'zh': '雅各', 'en': 'Jacob', 'en2': 'Israel'})
for p in people:                            # Luke 3:38: the lines on the chart begin with Adam and Eve
    if p.get('f') == 'god_1324':
        p.pop('f')
print('people names not found in their verses:', unproved_p)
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
# church history (after the apostles): places outside the Bible lands, the seven periods of Rev. 2-3, and the Lord's recovery
ch_place = {}
for key, (zh, en, lat, lon, modern) in CH_PLACES.items():
    hp = {'id': 'h-' + key, 'en': en, 'zh': zh, 't': 's', 'x': lon, 'y': lat, 'c': 3, 'm': modern, 'n': 300, 'r': [], 'y0': None, 'y1': None, 'e': 0, 'h': 1}
    places.append(hp); PL[hp['id']] = hp; ch_place[key] = hp
nid = 9500
for (y, exact, zh, en, pkeys, skeys, kind, refs) in CH_EVENTS:
    nid += 1
    pls = []
    for k in pkeys:
        hp = find_place(k[3:]) if k.startswith('ob:') else ch_place[k]
        assert hp, k
        hp['e'] |= 1 << era_of(y)
        pls.append(hp['id'])
    for k in skeys:
        assert k in CH_SRC, k
    ev = {'id': nid, 'y': y, 'en': en, 'zh': zh, 'k': kind, 'r': refs, 'p': pls, 'w': [], 's': y + (0.2 if kind == 'period' else 0.1), 'src': skeys}
    if exact:
        ev['x'] = 1
    events.append(ev)
for (pid, zh, en, g, b, d, note, note_en, skeys, alias) in CH_PEOPLE:
    assert all(k in CH_SRC for k in skeys), pid
    hp = {'id': 'hp-' + pid, 'en': en, 'zh': zh, 'g': g, 'n': 300, 'r': [], 'h': 1, 'nt': note, 'nte': note_en, 'src': skeys}
    if b: hp['b'] = b
    if d: hp['d'] = d
    people.append(hp); PE[hp['id']] = hp
    for e in events:
        if e.get('src') and any(s in e['zh'].replace('康士坦丁堡', '') for s in [zh] + alias):
            e['w'].append(hp['id'])
for (y, head, pids) in CH_WHO:
    hit = [e for e in events if e.get('src') and e['y'] == y and e['zh'].startswith(head)]
    assert len(hit) == 1, (y, head, len(hit))
    hit[0]['w'] += ['hp-' + x for x in pids if 'hp-' + x not in hit[0]['w']]
for a_, b_ in CH_SPOUSES:
    PE['hp-' + a_]['sp'] = ['hp-' + b_]; PE['hp-' + b_]['sp'] = ['hp-' + a_]
print('church people without events:', [p['zh'] for p in people if p.get('h') and not any(p['id'] in e['w'] for e in events)])
sources = {k: [zh, en, url] if en else [zh, url] for k, (zh, en, url) in CH_SRC.items()}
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
UB = dict(zip('GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split(), sorted(BOOK_IDX, key=BOOK_IDX.get)))
# Gospels and Acts: chapter years follow the (adjusted) event years, not the raw verse years
nt_ch = collections.defaultdict(list)
for e in events:
    if e['y'] > -10 and not e.get('src') and e['k'] != 'book':
        for bk_, c_ in e.get('_ch') or ():
            if bk_ in ('Matt', 'Mark', 'Luke', 'John', 'Acts'): nt_ch[(bk_, int(c_))].append(e['y'])
para = collections.defaultdict(list)     # verse -> parallel or quoting passages (UBS)
for blk in re.findall(r'<Passage>(.*?)</Passage>', open(os.path.join(SRC, 'ubs-open-license', 'parallel passages', 'ParallelPassages.xml'), encoding='utf-8-sig').read(), re.S):
    vs = []
    for b_, c_, v_ in re.findall(r'>(\w{3}) (\d+):(\d+)', blk):
        if b_ in UB: vs.append(f'{UB[b_]}.{int(c_)}.{int(v_)}')
    for v_ in vs: para[v_] += [w for w in vs if w.split('.')[0] != v_.split('.')[0]]
for e in events:
    have = {tuple(r.split('.')[:2]) for r in (e.get('_refs') or e['r'])}; seen = []
    for r in (e.get('_refs') or []):
        for w in para.get(r, []):
            k = tuple(w.split('.')[:2])
            if k not in have: have.add(k); seen.append(w)
    if seen: e['pp'] = sorted(seen, key=ref_sort_key)[:8]
print('events with parallel passages:', sum(1 for e in events if e.get('pp')))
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
lg = unary_union([make_valid(shape(f['geometry'])).intersection(BBOX.buffer(1)) for f in jload(os.path.join(SRC, 'natural-earth', 'ne_10m_land.geojson'))['features']])
# Kingdoms and empires come from Cliopatria (Seshat, CC BY 4.0), pre-cut by scripts/build_clio.py.
FLOOD = -2348          # nothing is drawn before the flood of the traditional chronology
clio = jload(os.path.join(CACHE, 'clio_polities.json'))
polities = []
for x in clio:
    pid, zh, en, col = CLIO[x['n']]
    y0, y1 = x['fy'], x['ty'] + 1
    # the kingdoms of Israel follow the traditional chronology used for the Bible events
    if x['n'] == 'Kingdom of Israel':
        if x['fy'] <= -1000:
            pid, zh, en, y0, y1 = 'united', '大衛、所羅門的國', 'Kingdom of David and Solomon', -1055, -975
        else:
            zh, en, y0, y1 = '北國以色列', 'Israel (Northern Kingdom)', -975, -721
    elif x['n'] == 'Kingdom of Judah':
        zh, en = '南國猶大', 'Judah (Southern Kingdom)'
        if x['fy'] == -900:
            y0 = -975
        if x['ty'] == -701:
            y1 = -586
    elif x['n'] == 'Neo-Babylonian Empire' and x['ty'] == -531:
        y1 = -538          # Babylon fell in 539 BC
    elif x['n'] == 'Neo-Assyrian Empire' and x['ty'] == -601:
        y1 = -609
    if y1 <= FLOOD:
        continue
    polities.append({'id': pid, 'zh': zh, 'en': en, 'y0': max(y0, FLOOD), 'y1': y1, 'col': col, 'k': 'realm', 'g': x['g'], 'src': 'clio', '_n': x['n']})
# close short gaps between successive snapshots of one polity (the source samples at uneven steps)
by_name = collections.defaultdict(list)
for p_ in polities:
    by_name[p_['_n']].append(p_)
for lst in by_name.values():
    lst.sort(key=lambda q: q['y0'])
    for q, nxt in zip(lst, lst[1:]):
        if 0 < nxt['y0'] - q['y1'] <= 60:
            q['y1'] = nxt['y0']
for p_ in polities:
    p_.pop('_n')
print('cliopatria polities:', len(polities), '| ids:', len({p_['id'] for p_ in polities}))


def P(pts):
    return rnd(Polygon(pts), 2)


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
# Territory by the towns listed in Joshua 13-21: every town pulls the ground nearest to it to its tribe (Voronoi cells).
# Where no town is listed, points of the old sketch above hold the ground.  Towns too far from their tribe (doubtful sites) are ignored.
from shapely.geometry import Point, MultiPoint
from shapely.ops import voronoi_diagram
TOWN = [('t_simeon', 19, 2, 7), ('t_manasseh_w', 17, 7, 11), ('t_judah', 15, 21, 62), ('t_benjamin', 18, 21, 28), ('t_zebulun', 19, 10, 15), ('t_issachar', 19, 18, 21),
        ('t_asher', 19, 25, 30), ('t_naphtali', 19, 33, 38), ('t_dan', 19, 41, 46), ('t_reuben', 13, 16, 20), ('t_gad', 13, 24, 27), ('t_manasseh_e', 13, 30, 31), ('t_ephraim', 16, 5, 7),
        ('t_judah', 21, 11, 16), ('t_benjamin', 21, 17, 18), ('t_ephraim', 21, 20, 22), ('t_dan', 21, 23, 24), ('t_manasseh_w', 21, 25, 25), ('t_manasseh_e', 21, 27, 27), ('t_issachar', 21, 28, 29),
        ('t_asher', 21, 30, 31), ('t_naphtali', 21, 32, 32), ('t_zebulun', 21, 34, 35), ('t_reuben', 21, 36, 37), ('t_gad', 21, 38, 39)]
old = {t[0]: Polygon(t[3]).buffer(0) for t in TRIBES}
anc_refs = {a['id']: {v['osis'] for v in a.get('verses') or []} for a in anc}
seed, town_n, far = [], collections.Counter(), []
for p in places:
    if p.get('h') or p['t'] in ('r', 'w', 'v'):
        continue
    for tid, c, v0, v1 in TOWN:
        if any(f'Josh.{c}.{v}' in anc_refs.get(p['id'], ()) for v in range(v0, v1 + 1)):
            pt = Point(p['x'], p['y'])
            if old[tid].distance(pt) <= 0.12:
                seed.append((pt, tid)); town_n[tid] += 1
            else:
                far.append((p['en'], tid))
            break
towns = MultiPoint([q for q, _ in seed])
for tid, g in old.items():
    x0, y0, x1, y1 = g.bounds
    x = x0
    while x < x1:
        y = y0
        while y < y1:
            q = Point(x + 0.0007 * y, y)
            if g.contains(q) and towns.distance(q) > 0.07 and not (tid == 't_judah' and old['t_simeon'].contains(q)):
                seed.append((q, tid))
            y += 0.05
        x += 0.05
EAST = {'t_reuben', 't_gad', 't_manasseh_e'}
trib = {}
for side in (True, False):
    ids = [t for t in old if (t in EAST) == side]
    dom = unary_union([old[t] for t in ids] + [q.buffer(0.03) for q, t in seed if t in ids]).buffer(0.02).buffer(-0.02).intersection(lg)
    if not side:
        dom = dom.difference(unary_union([old[t] for t in EAST]))
    pts = {}
    for q, t in seed:
        if t in ids: pts.setdefault((round(q.x, 4), round(q.y, 4)), t)
    cells = collections.defaultdict(list)
    for cell in voronoi_diagram(MultiPoint(list(pts)), envelope=dom.buffer(1)).geoms:
        k = next(k for k in pts if cell.covers(Point(k)))
        cells[pts[k]].append(cell)
    for t in ids:
        g = unary_union(cells[t]).intersection(dom).buffer(0.012).buffer(-0.012)
        g = polys_only(g)
        parts = [q for q in (g.geoms if hasattr(g, 'geoms') else [g]) if q.area > 0.0025]
        trib[t] = unary_union(parts).simplify(0.006)
for t in trib:      # fill holes (an odd town inside another tribe) and drop the pieces that sat in them; Simeon stays inside Judah
    trib[t] = unary_union([Polygon(q.exterior) for q in (trib[t].geoms if hasattr(trib[t], 'geoms') else [trib[t]])])
for t in trib:
    if t != 't_simeon' and hasattr(trib[t], 'geoms'):
        big = max(trib[t].geoms, key=lambda q: q.area)
        trib[t] = unary_union([q for q in trib[t].geoms if q is big or not any(o != t and trib[o].buffer(0.02).contains(q) for o in trib)])
print('tribe towns:', dict(town_n), '| ignored as too far:', len(far))
for i, (pid, zh, en, pts) in enumerate(TRIBES):
    polities.append({'id': pid, 'zh': zh, 'en': en, 'y0': -1444, 'y1': -1055, 'col': TCOL[i], 'k': 'tribe', 'g': rnd(trib[pid], 3), 'src': 'towns', 'rf': [f'Josh.{c}.{v0}' for t, c, v0, v1 in TOWN if t == pid]})

# ---- the land in New Testament times (sketched after Matt. 2, Luke 3 and Acts 12)
JUD = [(34.86, 32.53), (35.08, 32.62), (35.30, 32.55), (35.48, 32.42), (35.56, 32.30), (35.56, 32.05), (35.55, 31.76), (35.47, 31.55), (35.46, 31.32), (35.35, 31.20), (34.90, 31.15), (34.40, 31.22), (34.25, 31.32), (34.52, 31.62), (34.70, 31.98)]
GAL = [(35.08, 32.68), (35.12, 32.95), (35.30, 33.08), (35.55, 33.08), (35.62, 32.95), (35.60, 32.72), (35.55, 32.63), (35.30, 32.58), (35.08, 32.64)]
PER = [(35.56, 32.36), (35.74, 32.36), (35.85, 32.20), (35.85, 31.95), (35.80, 31.60), (35.75, 31.45), (35.57, 31.45), (35.56, 31.76), (35.57, 32.05)]
PHI = [(35.64, 33.00), (35.63, 33.27), (35.85, 33.35), (36.20, 33.10), (36.60, 33.10), (36.80, 32.75), (36.60, 32.55), (36.20, 32.70), (35.90, 32.72), (35.66, 32.78)]
DEC = [(35.48, 32.55), (35.56, 32.62), (35.66, 32.77), (35.90, 32.71), (36.20, 32.69), (36.20, 32.40), (36.00, 32.20), (36.00, 31.90), (35.86, 31.95), (35.86, 32.21), (35.75, 32.38), (35.52, 32.40)]
ABI = [(35.95, 33.52), (36.02, 33.72), (36.22, 33.74), (36.28, 33.60), (36.12, 33.48)]
for pid, zh, en, y0, y1, col, shapes, rf in (
        ('d_archelaus', '亞基老的領地', 'Territory of Archelaus', -4, 6, '#7b3f8c', [JUD], ['Matt.2.22']),
        ('d_judea', '猶太（羅馬巡撫）', 'Judea (Roman governors)', 6, 41, '#7b3f8c', [JUD], ['Luke.3.1', 'Matt.27.2']),
        ('d_antipas_g', '加利利（希律安提帕）', 'Galilee (Herod Antipas)', -4, 39, '#3f8f7f', [GAL], ['Luke.3.1', 'Matt.14.1']),
        ('d_antipas_p', '比利亞（希律安提帕）', 'Perea (Herod Antipas)', -4, 39, '#3f8f7f', [PER], ['Matt.19.1']),
        ('d_philip', '以土利亞和特拉可尼（腓力）', 'Iturea and Trachonitis (Philip)', -4, 34, '#b5651d', [PHI], ['Luke.3.1']),
        ('d_abilene', '亞比利尼（呂撒聶）', 'Abilene (Lysanias)', 6, 37, '#5b8fb9', [ABI], ['Luke.3.1']),
        ('d_decapolis', '低加波利', 'Decapolis', -4, 100, '#8d6e63', [DEC], ['Matt.4.25', 'Mark.5.20']),
        ('d_agrippa', '希律亞基帕一世的國', 'Kingdom of Herod Agrippa I', 41, 44, '#c0504d', [JUD, GAL, PER, PHI], ['Acts.12.1', 'Acts.12.23']),
        ('d_judea2', '猶太（羅馬巡撫）', 'Judea (Roman governors)', 44, 70, '#7b3f8c', [JUD, GAL, PER], ['Acts.23.24', 'Acts.24.27'])):
    g = unary_union([Polygon(x).buffer(0.004) for x in shapes]).intersection(lg)
    polities.append({'id': pid, 'zh': zh, 'en': en, 'y0': y0, 'y1': y1, 'col': col, 'k': 'tribe', 'g': rnd(g, 3), 'src': 'sketch', 'rf': rf})

# ---- Roman provinces (DARE, CC BY)
from provinces import PROV
for pid, zh, en, y0, y1, col, g, rf in PROV:
    g = polys_only(make_valid(g.simplify(0.018)))
    polities.append({'id': 'p_' + pid, 'zh': zh, 'en': en, 'y0': y0, 'y1': y1, 'col': col, 'k': 'prov', 'g': rnd(g, 2), 'src': 'dare', **({'rf': rf} if rf else {})})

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
    pol['a'] = round(gg.area, 1)
# large realms first, so that smaller ones are drawn (and can be tapped) on top of them
polities.sort(key=lambda q: (q['k'] == 'tribe', q['k'] == 'prov', -q['a']))
print('polities:', len(polities), '| regions:', len(regions), [r['zh'] for r in sorted(regions, key=lambda r: -r['n'])[:40]])

# ================= base map =================
NE = os.path.join(SRC, 'natural-earth')
land = jload(os.path.join(NE, 'ne_10m_land.geojson'))
# simplify first and cut afterwards, so that the cut edges stay exactly on the box (the site leaves those edges without a coastline)
lg_box = polys_only(make_valid(lg.intersection(BBOX.buffer(1.0)).simplify(0.012, preserve_topology=True)).intersection(BBOX))
land_gj = rnd(MultiPolygon([q for q in lg_box.geoms if q.area > 0.012 * 0.012 * 4]), 3)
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

# the rest of the world, coarse, for the church-history eras (drawn outside the detailed box)
# Roman roads (AWMC, ODbL): kept in their own file with their own licence
rb = box(-13, 28, 45, 54); roads = []
for f in jload(os.path.join(SRC, 'awmc-geodata', 'Cultural-Data', 'roads', 'roads.geojson'))['features']:
    if not f.get('geometry') or str(f['properties'].get('Major_or_M')) != '1':
        continue
    g = shape(f['geometry']).intersection(rb).simplify(0.015)
    for q in (g.geoms if hasattr(g, 'geoms') else [g]):
        if q.geom_type == 'LineString' and q.length > 0.03:
            roads.append([[round(x, 2), round(y, 2)] for x, y in q.coords])
roads = [list(x) for x in {json.dumps(r): r for r in roads}.values()]
print('roman roads:', len(roads))
# chapters of the Bible by the year they record
chap = {}
for ref, y in vy_raw.items():
    if y is None: continue
    bk, c, _ = ref.split('.')
    if BOOK_IDX[bk] >= BOOK_IDX['Matt'] or (bk == '1Chr' and int(c) < 10): continue
    y = astro_to_hist(y)
    a = chap.setdefault((bk, int(c)), [y, y]); a[0] = min(a[0], y); a[1] = max(a[1], y)
for (bk, c), ys in nt_ch.items():
    chap[(bk, c)] = [min(ys), max(ys)]
last = None
for bk, n_ in (('Matt', 28), ('Mark', 16), ('Luke', 24), ('John', 21), ('Acts', 28)):   # chapters without an event of their own
    for c in range(1, n_ + 1):
        if (bk, c) not in chap:
            prev = chap.get((bk, c - 1)) or next(chap[(bk, k)] for k in range(c, n_ + 1) if (bk, k) in chap)
            chap[(bk, c)] = [prev[1], prev[1]]
import itertools
NCH = {bk: max(int(r.split('.')[1]) for r in g) for bk, g in itertools.groupby(sorted(vy_raw, key=ref_sort_key), key=lambda r: r.split('.')[0])}
for b in books:                                    # epistles, Revelation and Haggai: the year of writing
    if (BOOK_IDX[b['id']] > BOOK_IDX['Acts'] or b['id'] == 'Hag') and b['w'] is not None:
        w = b['w'] if isinstance(b['w'], (list, tuple)) else [b['w'], b['w']]
        for c in range(1, NCH[b['id']] + 1): chap[(b['id'], c)] = [w[0], w[1]]
chapters = [[bk, c, a[0], a[1]] for (bk, c), a in sorted(chap.items(), key=lambda z: (BOOK_IDX[z[0][0]], z[0][1]))]
wg = unary_union([make_valid(shape(f['geometry'])) for f in jload(os.path.join(NE, 'ne_50m_land.geojson'))['features']])
wg = polys_only(make_valid(wg.simplify(0.07, preserve_topology=True)).intersection(box(-180, -57, 180, 84)).difference(box(-12.95, 2.05, 81.95, 53.95)))
wg = MultiPolygon([q for q in wg.geoms if q.area > 0.06])
world_gj = rnd(wg, 2)
print('world polygons:', len(wg.geoms), '| vertices:', sum(len(q.exterior.coords) + sum(len(r.coords) for r in q.interiors) for q in wg.geoms))

eras = [{'id': e[0], 'zh': e[1], 'en': e[2], 'y0': e[3], 'y1': e[4], 'w': e[5], 'col': e[6]} for e in ERAS]
sizes = {}
sizes['core'] = jdump({'eras': eras, 'books': books, 'events': events, 'routes': routes, 'people': people, 'sources': sources, 'chapters': chapters}, os.path.join(OUT, 'core.json'))
with open(os.path.join(OUT, 'places.json'), 'w', encoding='utf-8') as fh:
    fh.write('[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in places) + '\n]\n')
sizes['places'] = os.path.getsize(os.path.join(OUT, 'places.json'))
sizes['polities'] = jdump({'polities': polities, 'regions': regions}, os.path.join(OUT, 'polities.json'))
sizes['base'] = jdump({'land': land_gj, 'rivers': rivers, 'lakes': lakes, 'borders': borders}, os.path.join(OUT, 'base.json'))
sizes['roads'] = jdump({'licence': 'ODbL 1.0, Ancient World Mapping Center', 'roads': roads}, os.path.join(OUT, 'roads.json'))
sizes['world'] = jdump({'land': world_gj}, os.path.join(OUT, 'world.json'))

# ---- places and people by chapter (opening the map from a passage), guided tours
by_ch = {}
def first_verse(d, key, osis, ident):
    b, c, v = osis.split('.')
    d.setdefault(f'{b}.{c}', {'p': {}, 'w': {}})[key].setdefault(ident, [int(v), 0])
    e = d[f'{b}.{c}'][key][ident]
    e[0] = min(e[0], int(v)); e[1] += 1
for a in anc:
    if a['id'] in PL:
        for v in a.get('verses') or []:
            first_verse(by_ch, 'p', v['osis'], a['id'])
for p_ in people_raw:
    pid_ = pid2slug[p_['id']]
    if pid_ in PE and pid_ not in ('god_1324', 'holy_spirit_7400'):
        for v in p_['fields'].get('verses') or []:
            if v in vid2osis:
                first_verse(by_ch, 'w', vid2osis[v], pid_)
chap_idx = {}
for ch, d in sorted(by_ch.items(), key=lambda z: (BOOK_IDX[z[0].split('.')[0]], int(z[0].split('.')[1]))):
    ps = [[i, x[0]] for i, x in sorted(d['p'].items(), key=lambda z: z[1][0])]
    ws = [i for i, x in sorted(sorted(d['w'].items(), key=lambda z: -z[1][1])[:14], key=lambda z: z[1][0])]
    chap_idx[ch] = [ps, ws]
sizes['chap'] = jdump({'n': NCH, 'c': chap_idx}, os.path.join(OUT, 'chap.json'))
print('chapters with places:', sum(1 for x in chap_idx.values() if x[0]), 'of', sum(NCH.values()))
import tours
tours.build(PL, {r['id'] for r in routes})
assert len(UB) == 66
print('sizes (KB):', {k: round(v / 1024) for k, v in sizes.items()})
