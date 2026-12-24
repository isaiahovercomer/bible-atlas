"""Extract the polities of the Bible lands from Cliopatria (CC BY 4.0) into a small cache file.

usage: python3 scripts/build_clio.py sources/cliopatria/cliopatria.geojson
Writes cache/clio_polities.json : [{n, fy, ty, g}] clipped to the map area and simplified.
"""
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from texts_zh import CLIO
from shapely.geometry import shape, mapping, box, MultiPolygon
from shapely.ops import unary_union
from shapely.validation import make_valid

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BBOX = box(-13, 2, 82, 54)
MAX_FROM = 330


def polys_only(g):
    if g.is_empty:
        return None
    if g.geom_type in ('Polygon', 'MultiPolygon'):
        return g
    if g.geom_type == 'GeometryCollection':
        ps = [x for x in g.geoms if x.geom_type in ('Polygon', 'MultiPolygon')]
        return unary_union(ps) if ps else None
    return None


def rnd(geom, nd=2):
    def r(c):
        if isinstance(c[0], (int, float)):
            return [round(c[0], nd), round(c[1], nd)]
        return [r(x) for x in c]
    m = mapping(geom)
    return {'type': m['type'], 'coordinates': r(m['coordinates'])}


d = json.load(open(sys.argv[1], encoding='utf-8'))
raw = []
for f in d['features']:
    pr = f['properties']
    n = pr['Name']
    if n not in CLIO or pr['FromYear'] > MAX_FROM or not f.get('geometry'):
        continue
    if n == 'Greek City-States' and pr['FromYear'] > -340:
        continue
    g = shape(f['geometry'])
    if not g.is_valid:
        g = make_valid(g)
    g = polys_only(g.intersection(BBOX))
    if g is None:
        continue
    area = pr.get('Area') or 0
    tol = 0.02 if area < 60000 else (0.1 if n.startswith('Roman') else 0.05)
    g = polys_only(g.simplify(tol, preserve_topology=True))
    if g is None or g.is_empty:
        continue
    if g.geom_type == 'MultiPolygon':
        keep = [p for p in g.geoms if p.area > (0.15 if n.startswith('Roman') else 0.02)]
        if not keep:
            continue
        g = MultiPolygon(keep) if len(keep) > 1 else keep[0]
    raw.append((n, pr['FromYear'], pr['ToYear'], g))
raw.sort(key=lambda x: (x[0], x[1]))
# consecutive snapshots of one polity that barely differ are merged into one longer span
out, last = [], {}
for n, fy, ty, g in raw:
    prev = last.get(n)
    if prev and fy <= prev['ty'] + 2:
        try:
            diff = prev['_g'].symmetric_difference(g).area
        except Exception:
            diff = 1e9
        if diff < 0.03 * max(g.area, 0.01):
            prev['ty'] = max(prev['ty'], ty)
            continue
    rec = {'n': n, 'fy': fy, 'ty': ty, 'g': rnd(g), '_g': g}
    out.append(rec); last[n] = rec
for r in out:
    r.pop('_g')
out.sort(key=lambda x: (x['n'], x['fy']))
p = os.path.join(ROOT, 'cache', 'clio_polities.json')
with open(p, 'w', encoding='utf-8') as fh:
    fh.write('[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in out) + '\n]\n')
print('features kept:', len(out), '| size KB:', os.path.getsize(p) // 1024)
for nm in ('Kingdom of Israel', 'Kingdom of Judah', 'Neo-Assyrian Empire', 'Neo-Babylonian Empire', 'Median Kingdom', 'Judea', 'Macedonian Empire', 'New Kingdom of Egypt'):
    print(nm, [(x['fy'], x['ty']) for x in out if x['n'] == nm])
