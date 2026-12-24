"""Derive Recovery Version (Chinese + English) names for Bible places and people.

Method: TIPNR (STEPBible) gives each proper noun its Strong numbers and references; the user's own
interlinear data aligns every Recovery Version word to a Strong number. So the rendering of a name is read
straight from the Recovery Version text instead of being translated.
"""
import re, collections, glob, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

zh = load_rcv('rcv-zh')
en = load_rcv('rcv-en')
print('verses zh/en:', len(zh), len(en))

# ---------- TIPNR ----------
path = glob.glob(os.path.join(SRC, 'stepbible-data', 'Proper Nouns', 'TIPNR*'))[0]
ents = []          # {kind, key, names:set(norm), bases:set, refs:[osis], brief}
cur = None
REF_RE = re.compile(r'\b([1-3]?[A-Z][a-z]{1,2})\.(\d+)\.(\d+)')
for line in open(path, encoding='utf-8'):
    line = line.rstrip('\n')
    if line.startswith('$=========='):
        kind = line.strip('$= \t')
        cur = {'kind': kind, 'key': None, 'names': set(), 'bases': set(), 'refs': [], 'brief': ''}
        ents.append(cur)
        continue
    if cur is None:
        continue
    cols = line.split('\t')
    if cur['key'] is None and '@' in cols[0] and '=' in cols[0]:
        uniq = cols[0].split('=')[0]
        nm, ref = uniq.split('@', 1)
        cur['key'] = nm + '@' + ref.split('-')[0]
        cur['names'].add(norm(nm))
        m = re.search(r'maps/@(-?[\d.]+),(-?[\d.]+)', line)
        if m:
            cur['latlon'] = (float(m.group(1)), float(m.group(2)))
    elif cols[0].startswith('– Named') or cols[0].startswith('– Greek') or cols[0].startswith('– Hebrew') or cols[0].startswith('– Aramaic'):
        if len(cols) >= 5:
            for b in STRONG_RE.findall(cols[2]):
                cur['bases'].add(b)
            for piece in cols[3].split(';'):
                cur['names'].add(norm(piece.split('=')[0]))
            for b, c, v in REF_RE.findall(cols[4]):
                if b in STEP2OSIS:
                    cur['refs'].append(f'{STEP2OSIS[b]}.{c}.{v}')
    elif cols[0].startswith('@Brief='):
        cur['brief'] = cols[0][len('@Brief='):].strip()
ents = [e for e in ents if e['key'] and e['bases']]
by_key = {e['key']: e for e in ents}
by_name = collections.defaultdict(list)
for e in ents:
    for n in e['names']:
        if n:
            by_name[n].append(e)
print('TIPNR entities:', len(ents), collections.Counter(e['kind'] for e in ents).most_common(4))


EN_STOP = {'and', 'in', 'of', 'the', 'to', 'from', 'at', 'unto', 'for', 'with', 'by', 'on', 'into', 'o', 'even', 'also', 'then', 'now', 'but', 'so', 'that', 'as', 'toward', 'against', 'until', 'through', 'upon', 'out', 'who', 'was', 'is', 'were', 'when', 'all', 'or', 'nor', 'a', 'an'}
GEO_SUFFIX = ['曠野', '平原', '大河', '山', '河', '海', '谷', '溪', '泉', '井', '門', '池', '島']
PRE_STRIP = '在到從往向至'


LEAD = ['靠近', '都是', '一隻', '住在', '來到', '直到', '就是', '攻打', '離開', '經過', '回到', '兒子', '名叫']
TRAIL = ['的兒子', '的兒', '兒子', '作記', '作王', '的全平', '的']


def strip_fn(z):
    """Remove function words that the word alignment glued onto a name."""
    changed = True
    while changed and len(z) > 2:
        changed = False
        for w in LEAD:
            if z.startswith(w) and len(z) - len(w) >= 2:
                z = z[len(w):]; changed = True
        if len(z) > 2 and z[0] in '在到從往向至是用':
            z = z[1:]; changed = True
    if '王' in z and not z.endswith('王') and z.split('王')[-1]:
        z = z.split('王')[-1]
    for w in TRAIL:
        if z.endswith(w) and len(z) - len(w) >= 1:
            z = z[:-len(w)]
    if z.endswith('河邊'):
        z = z[:-1]
    return z


def sample(refs, k=240):
    refs = sorted(set(refs), key=ref_sort_key)
    if len(refs) <= k:
        return refs
    step = len(refs) / k
    return [refs[int(i * step)] for i in range(k)]


def zh_text(toks):
    """Concatenate CJK text of a verse; return (text, [(start, end, bases)])"""
    out, spans, pos = [], [], 0
    for t, b in toks:
        c = clean_zh(t)
        if c:
            spans.append((pos, pos + len(c), b))
            out.append(c)
            pos += len(c)
    return ''.join(out), spans


def render_zh_core(refs, base_set):
    refs = sample(refs)
    texts = []
    exact = collections.Counter()
    cands = set()
    for r in refs:
        toks = zh.get(r)
        if not toks:
            continue
        text, spans = zh_text(toks)
        texts.append(text)
        i = 0
        while i < len(spans):
            s0, e0, b = spans[i]
            if b and base_set.intersection(b):
                j = i
                while j + 1 < len(spans) and spans[j + 1][2] and base_set.intersection(spans[j + 1][2]):
                    j += 1
                e0 = spans[j][1]
                exact[text[s0:e0]] += 1
                lo, hi = max(0, s0 - 2), min(len(text), e0 + 3)
                for x in range(lo, hi):
                    for L in range(2, 8):
                        y = x + L
                        if y <= hi and x < e0 and y > s0:
                            cands.add(text[x:y])
                i = j + 1
            else:
                i += 1
    if not exact:
        return None, 0
    top_exact, n_exact = exact.most_common(1)[0]
    if len(texts) < 3:
        nm = top_exact
        while len(nm) > 2 and nm[0] in PRE_STRIP:
            nm = nm[1:]
        if len(nm) > 2 and nm[-1] == '的':
            nm = nm[:-1]
        return nm, n_exact
    cov = {c: sum(1 for t in texts if c in t) for c in cands}
    mx = max(cov.values()) if cov else 0
    one = [c for c, n in exact.items() if len(c) == 1]
    best = None
    if cov:
        pool = [c for c, n in cov.items() if n == mx and strip_fn(c) == c] or [c for c, n in cov.items() if n == mx]
        best = max(pool, key=lambda c: (len(c), exact.get(c, 0)))
    if len(top_exact) == 1 and (not best or mx < 0.6 * len(texts)):
        return top_exact, n_exact
    if not best:
        return top_exact, n_exact
    # a longer exact rendering that contains the common core wins when it is itself frequent (亞伯 -> 亞伯拉罕)
    for ex, _n in exact.most_common(4):
        if len(ex) > len(best) and best in ex and cov.get(ex, sum(1 for t in texts if ex in t)) >= 0.5 * mx:
            best = ex
            break
    for suf in GEO_SUFFIX:
        ext = best + suf
        n = sum(1 for t in texts if ext in t)
        if n >= 0.6 * mx:
            best = ext
            break
    return best, mx


base_refs = collections.defaultdict(list)
for _r, _toks in zh.items():
    for _t, _b in _toks:
        if _b:
            for _x in _b:
                base_refs[_x].append(_r)
_gcache = {}


def global_zh(base):
    if base not in _gcache:
        refs = sorted(set(base_refs.get(base, [])), key=ref_sort_key)
        _gcache[base] = render_zh_core(refs, {base}) if len(refs) >= 3 else (None, 0)
    return _gcache[base]


def render_zh(refs, base_set):
    z, n = render_zh_core(refs, base_set)
    if len(set(refs)) < 5:
        best, bn = None, 0
        texts = [zh_text(zh[r])[0] for r in set(refs) if r in zh]
        for b in base_set:
            g, gn = global_zh(b)
            if g:
                g = strip_fn(g)
                c = sum(1 for t in texts if g in t)
                if c and (c, len(g)) > (bn, len(best or '')):
                    best, bn = g, c
        if best and len(base_set) == 1:
            return best, max(n, 3)
        if best and (not z or len(z) > len(best) + 3 or len(z) == 1):
            return best, max(n, 3)
    return z, n


def render_en(refs, base_set):
    c_en = name_by_strong(en, sample(refs), base_set, clean_en, joiner=' ')
    agg = collections.Counter()
    for name, n in c_en.items():
        words = name.split()
        while words and words[0].lower() in EN_STOP:
            words = words[1:]
        while words and words[-1].lower() in EN_STOP:
            words = words[:-1]
        nm = ' '.join(words).strip(" '")
        if nm.endswith("'s"):
            nm = nm[:-2]
        if nm and nm[0].isupper():
            agg[nm] += n
    return agg.most_common(1)[0][0] if agg else None


def bases_from_english(refs, names):
    """Fallback: find the English name inside the Recovery Version verse and read its Strong numbers."""
    want = {norm(n) for n in names if n}
    heads = {norm(n.split()[-1]) for n in names if n and ' ' in n}
    found = collections.Counter()
    for r in sample(refs, 80):
        for t, b in en.get(r) or []:
            if not b:
                continue
            nt = norm(clean_en(t))
            if nt and (nt in want or nt in heads):
                for x in b:
                    found[x] += 1
    return {x for x, n in found.items() if n >= max(1, 0.3 * max(found.values()))} if found else set()


BAD_ZH = {'的', '人', '地', '城', '王', '之', '在', '到', '從', '和', '與', '是', '那', '這', '他', '她', '你', '我'}

# ---------- Places (OpenBible) ----------
anc = jl(os.path.join(SRC, 'openbible-geocoding', 'data', 'ancient.jsonl'))
places = {}
stat = collections.Counter()
for a in anc:
    refs = [v['osis'] for v in a.get('verses') or []]
    ld = a.get('linked_data') or {}
    key = (ld.get('s3b25cf') or {}).get('id')
    ent = by_key.get(key) if key else None
    how = 'tipnr-link'
    if not ent:
        base_name = re.sub(r'\s+\d+$', '', a['friendly_id'])
        cands = by_name.get(norm(base_name), [])
        best, ov = None, 0
        rs = set(refs)
        for c in cands:
            o = len(rs.intersection(c['refs']))
            if o > ov:
                best, ov = c, o
        ent, how = best, 'tipnr-name'
    z = e_ = None
    nz = 0
    if ent:
        z, nz = render_zh(refs or ent['refs'], ent['bases'])
        e_ = render_en(refs or ent['refs'], ent['bases'])
    if not z:
        names = [re.sub(r'\s+\d+$', '', a['friendly_id'])] + list((a.get('translation_name_counts') or {}).keys())
        bs = bases_from_english(refs, names)
        how = 'english'
        if bs:
            z, nz = render_zh(refs, bs)
            e_ = render_en(refs, bs)
    if not z or z in BAD_ZH:
        z, how = None, 'none'
    stat[how] += 1
    places[a['id']] = {'zh': z, 'enRcv': e_, 'n': nz, 'how': how, 'brief': (ent or {}).get('brief', '')}
print('places:', len(places), dict(stat))

byid_en = {a['id']: re.sub(r'\s+\d+$', '', a['friendly_id']) for a in anc}
byid_full = {a['id']: a['friendly_id'] for a in anc}
# ---------- People (Theographic) ----------
verses = jload(os.path.join(SRC, 'theographic', 'json', 'verses.json'))
vid2osis = {v['id']: v['fields']['osisRef'] for v in verses}
vyear = {v['fields']['osisRef']: v['fields'].get('yearNum') for v in verses}
jdump(vyear, os.path.join(CACHE, 'verse_year.json'))
pn_en = {}
people = jload(os.path.join(SRC, 'theographic', 'json', 'people.json'))
pout = {}
pstat = collections.Counter()
for p in people:
    f = p['fields']
    refs = sorted({vid2osis[v] for v in f.get('verses') or [] if v in vid2osis}, key=ref_sort_key)
    nm = norm(f.get('name'))
    pn_en[p['id']] = f.get('name') or ''
    cands = by_name.get(nm, [])
    best, ov = None, 0
    rs = set(refs)
    for c in cands:
        if 'PERSON' not in c['kind'] and 'OTHER' not in c['kind']:
            continue
        o = len(rs.intersection(c['refs']))
        if o > ov:
            best, ov = c, o
    z = e_ = None
    nz = 0
    if best:
        z, nz = render_zh(refs, best['bases'])
        e_ = render_en(refs, best['bases'])
    if not z:
        bs = bases_from_english(refs, [f.get('name')])
        if bs:
            z, nz = render_zh(refs, bs)
            e_ = render_en(refs, bs)
    if z in BAD_ZH:
        z = None
    pstat['ok' if z else ('no-tipnr' if not best else 'no-zh')] += 1
    f['_refs'] = len(refs)
    pout[p['id']] = {'zh': z, 'enRcv': e_, 'n': nz}
print('people:', len(pout), dict(pstat))
# ---- second pass: strip glued function words, using the whole text as evidence
corpus = '|'.join(zh_text(t)[0] for t in zh.values())
trimmed = 0
for coll, enname in ((places, lambda i: byid_en.get(i, '')), (pout, lambda i: pn_en.get(i, ''))):
    for i, d in coll.items():
        z = d['zh']
        if not z:
            continue
        z0 = z
        z = strip_fn(z)
        if len(z) > 2 and z[0] == '的':
            z = z[1:]
        if len(z) > 3 and z[1] == '的':
            z = z[2:]
        if len(z) > 2 and z[0] in '和與並及' and re.search('(?<![和與並及])' + re.escape(z[1:]), corpus):
            z = z[1:]
        if len(z) > 2 and z[-1] == '人' and re.search(re.escape(z[:-1]) + '(?!人)', corpus):
            z = z[:-1]
        if len(z) == 1 and len(norm(enname(i))) > 4:
            z = None
        if z != z0:
            trimmed += 1
            d['zh'] = z
            d['trim'] = z0
print('trimmed/dropped:', trimmed)
jdump({'places': places, 'people': pout}, os.path.join(CACHE, 'names.json'))

# ---------- manual overrides (validated against the Recovery Version text itself) ----------
PLACE_FIX = {'City of David': '大衛城', 'Nile': '尼羅河', 'Euphrates': '伯拉河', 'Great Sea': '大海', 'Most Holy Place 1': '至聖所',
             'Most Holy Place 2': '至聖所', 'Jordan Valley': '約但河平原', 'Wilderness of Sinai': '西乃曠野', 'Mount Gilboa': '基利波山',
             'Mount Seir 1': '西珥山', 'Netophah': '尼陀法', 'Zin': '尋', 'Rhodes': '羅底', 'Valley of Elah': '以拉谷',
             'Tigris': '希底結河', 'Emmaus': '以馬忤斯', 'Gethsemane': '客西馬尼', 'Adramyttium': '亞大米田', 'Dalmatia': '撻馬太',
             'Rhegium': '利基翁', 'Valley of Sorek': '梭烈谷', 'Jeshanah': '耶沙拿', 'Rogelim': '羅基琳', 'Sibraim': '西伯蓮', 'Cana': '迦拿', 'Marah': '瑪拉', 'Mount Nebo': '尼波山',
             'Caesarea Philippi': '該撒利亞腓立比', 'Carchemish': '迦基米施', 'Ur 1': '吾珥', 'Mount Moriah': '摩利亞山', 'Pisgah': '毘斯迦'}
PLACE_FALLBACK = {'Malta': '米利大', 'Puteoli': '部丟利', 'Syracuse': '敘拉古', 'Miletus': '米利都', 'Troas': '特羅亞', 'Berea': '庇哩亞',
                  'Athens': '雅典', 'Colossae': '歌羅西', 'Laodicea': '老底嘉', 'Smyrna': '士每拿', 'Pergamum': '別迦摩', 'Thyatira': '推雅推喇',
                  'Sardis': '撒狄', 'Philadelphia': '非拉鐵非', 'Iconium': '以哥念', 'Lystra': '路司得', 'Derbe': '特庇', 'Perga': '別加',
                  'Paphos': '帕弗', 'Salamis': '撒拉米', 'Caesarea Philippi': '該撒利亞腓立比', 'Bethsaida': '伯賽大', 'Cana': '迦拿',
                  'Nain': '拿因', 'Bethphage': '伯法其', 'Ararat': '亞拉臘', 'Ur': '吾珥', 'Babel': '巴別', 'Rameses': '蘭塞', 'Pithom': '比東',
                  'Marah': '瑪拉', 'Elim': '以琳', 'Rephidim': '利非訂', 'Mount Nebo': '尼波山', 'Pisgah': '毘斯迦', 'Shittim': '什亭',
                  'Mount Ebal': '以巴路山', 'Mount Gerizim': '基利心山', 'Mount Moriah': '摩利亞山', 'Kishon': '基順河', 'Jabbok': '雅博河',
                  'Carchemish': '迦基米施', 'Zarephath': '撒勒法', 'Decapolis': '低加坡里', 'Golgotha': '各各他', 'Beyond the River': '大河西'}
PEOPLE_FIX = {'Holy Spirit': '聖靈', 'Nun': '嫩', 'Og': '噩', 'Herod Antipas': '希律'}
bad = []
for i, d in places.items():
    fid = byid_full[i]
    z = PLACE_FIX.get(fid) or (PLACE_FALLBACK.get(fid) if not d['zh'] else None) or (PLACE_FALLBACK.get(byid_en[i]) if not d['zh'] else None)
    if z:
        if z in corpus:
            d['zh'], d['how'], d['n'] = z, 'manual', max(d['n'], 3)
        else:
            bad.append((fid, z))
for i, d in pout.items():
    z = PEOPLE_FIX.get(pn_en.get(i))
    if z and z in corpus:
        d['zh'] = z
print('overrides not found in Recovery Version text (skipped):', bad)
jdump({'places': places, 'people': pout}, os.path.join(CACHE, 'names.json'))

# ---------- review lists ----------
want = set(PLACE_FALLBACK) | {'Golgotha', 'Ur', 'Babel', 'Patmos', 'Og'}
print('CHECK:', '; '.join(f"{byid_full[i]}={d['zh']}" for i, d in places.items() if byid_en[i] in want))
print('places without zh:', sum(1 for v in places.values() if not v['zh']), '| people without zh:', sum(1 for v in pout.values() if not v['zh']))
