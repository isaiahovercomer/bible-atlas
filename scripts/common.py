"""Shared helpers for the Bible atlas data build."""
import json, os, re, glob, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'sources')
RCV = os.path.join(ROOT, 'user-repos', 'interlinear-bible', 'data')
OUT = os.path.join(ROOT, 'site', 'data')
CACHE = os.path.join(ROOT, 'cache')
os.makedirs(OUT, exist_ok=True)
os.makedirs(CACHE, exist_ok=True)

OSIS = ("Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan "
        "Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess "
        "1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev").split()
STEP = ("Gen Exo Lev Num Deu Jos Jdg Rut 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan "
        "Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Mat Mrk Luk Jhn Act Rom 1Co 2Co Gal Eph Php Col 1Th 2Th "
        "1Ti 2Ti Tit Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Rev").split()
STEP2OSIS = dict(zip(STEP, OSIS))
BOOK_IDX = {b: i for i, b in enumerate(OSIS)}


def jl(path):
    with open(path, encoding='utf-8') as f:
        return [json.loads(l) for l in f if l.strip()]


def jload(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def jdump(obj, path):
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))
    return os.path.getsize(path)


def norm(s):
    return re.sub(r'[^a-z]', '', (s or '').lower())


def astro_to_hist(y):
    """Theographic uses astronomical years (0 = 1 BC). Return historical year: negative = BC, no year 0."""
    y = int(y)
    return y - 1 if y <= 0 else y


def parse_start(s):
    s = str(s)
    neg = s.startswith('-')
    y = int(s.lstrip('-').split('-')[0])
    return astro_to_hist(-y if neg else y)


def ref_sort_key(osis):
    b, c, v = osis.split('.')
    return (BOOK_IDX.get(b, 99), int(c), int(v))


STRONG_RE = re.compile(r'[HG]\d{4}')


def bases(strongs):
    out = []
    for s in strongs or []:
        m = STRONG_RE.match(s)
        if m:
            out.append(m.group(0))
    return tuple(out)


def load_rcv(version):
    """Return {osisRef: [(text, bases_tuple_or_None), ...]} for every verse of a Recovery Version edition."""
    cache = os.path.join(CACHE, f'{version}.json')
    if os.path.exists(cache):
        return jload(cache)
    out = {}
    for book in OSIS:
        for p in glob.glob(os.path.join(RCV, version, book, '*.json')):
            d = jload(p)
            ch = d['ch']
            for v in d['verses']:
                toks = []
                for t in v.get('tok') or []:
                    b = bases(t.get('s'))
                    toks.append([t.get('t', ''), list(b) if b else None])
                out[f"{book}.{ch}.{v['n']}"] = toks
    jdump(out, cache)
    return out


CJK = re.compile(r'[\u4e00-\u9fff]+')


def clean_zh(t):
    t = re.sub(r'\[[^\]]*\]', '', t)
    t = re.sub(r'[（(][^）)]*[）)]', '', t)
    return ''.join(CJK.findall(t))


def clean_en(t):
    t = re.sub(r'\[[^\]]*\]', '', t)
    return re.sub(r"[^A-Za-z\-' ]", '', t).strip()


def name_by_strong(verse_toks, refs, base_set, clean, joiner='', limit=60):
    """Most common rendering of the tokens carrying any Strong number in base_set, within the given verses.
    Contiguous matching tokens (allowing one 1-char gap token) are joined."""
    cnt = collections.Counter()
    for r in refs[:limit]:
        toks = verse_toks.get(r)
        if not toks:
            continue
        i = 0
        n = len(toks)
        while i < n:
            t, b = toks[i]
            if b and base_set.intersection(b):
                parts = [clean(t)]
                j = i + 1
                while j < n:
                    t2, b2 = toks[j]
                    if b2 and base_set.intersection(b2):
                        parts.append(clean(t2)); j += 1
                    elif (j + 1 < n and toks[j + 1][1] and base_set.intersection(toks[j + 1][1])
                          and len(clean(t2)) <= 1 and t2.strip() not in ('，', '、', ',', ';', '；', '。')):
                        parts.append(clean(t2)); j += 1
                    else:
                        break
                name = joiner.join(p for p in parts if p).strip()
                if name:
                    cnt[name] += 1
                i = j
            else:
                i += 1
    return cnt
