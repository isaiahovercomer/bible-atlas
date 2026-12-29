"""今天的國家 ↔ 地圖上的地方：site/data/country.json。{國碼: {zh,en,p:[地名 id],b:[西,南,東,北]}}
聖經地點用底圖的現代國界判斷；召會歷史的地點（h-…）逐一寫明。國名照姊妹網站「主恢復全球開展代禱地圖」。用法：python3 -I scripts/build_country.py /tmp/po/iso.json"""
import json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B = json.load(open(R + '/site/data/base.json'))['borders']; P = json.load(open(R + '/site/data/places.json')); OK = json.load(open(sys.argv[1]))
ISO = dict(zip('Israel|Palestine|Italy|Vatican City|San Marino|Greece|Turkey|Egypt|Syria|Iraq|Jordan|Lebanon|Cyprus|Turkish Republic of Northern Cyprus|Malta|Iran|Saudi Arabia|Yemen|Libya|Sudan|Ethiopia|Albania|North Macedonia|Spain|Tunisia|Croatia|Montenegro|Bosnia and Herzegovina|Bulgaria|Romania|Ukraine|Russia|Armenia|Azerbaijan|Georgia|Kuwait|Oman|United Arab Emirates|Qatar|Bahrain|Eritrea|Somalia|Djibouti|South Sudan|India|Pakistan|Afghanistan|France|Germany|United Kingdom|Ireland|Switzerland|Algeria|Morocco|Portugal|Turkmenistan|Uzbekistan|Kosovo|Serbia|Slovenia|Austria'.split('|'), 'ISR|ISR|ITA|ITA|ITA|GRC|TUR|EGY|SYR|IRQ|JOR|LBN|CYP|CYP|MLT|IRN|SAU|YEM|LBY|SDN|ETH|ALB|MKD|ESP|TUN|HRV|MNE|BIH|BGR|ROU|UKR|RUS|ARM|AZE|GEO|KWT|OMN|ARE|QAT|BHR|ERI|SOM|DJI|SSD|IND|PAK|AFG|FRA|DEU|GBR|IRL|CHE|DZA|MAR|PRT|TKM|UZB|XKX|SRB|SVN|AUT'.split('|')))
EN = {}; [EN.setdefault(v, k) for k, v in ISO.items()]; EN.update(CHN='China', TWN='Taiwan', HKG='Hong Kong', USA='United States', CAN='Canada', SGP='Singapore', MYS='Malaysia', PHL='Philippines', JPN='Japan', KOR='South Korea', BRA='Brazil', NZL='New Zealand', AUS='Australia', NGA='Nigeria', GHA='Ghana', DNK='Denmark', IDN='Indonesia', THA='Thailand')
H = {'ITA': 'milan rome_v trent', 'TUR': 'nicaea constantinople chalcedon', 'DEU': 'wittenberg herrnhut heidelberg frankfurt cologne germany stuttgart', 'FRA': 'paris', 'GBR': 'oxford plymouth keswick london wales westminster', 'IRL': 'dublin', 'CHE': 'zurich geneva', 'TUN': 'carthage', 'TWN': 'taipei kaohsiung taichung', 'HKG': 'hongkong', 'CHN': 'fuzhou guling zhangzhou shanghai yantai hangzhou hankou tianjin qingdao gulangyu nanjing xiamen wuxi jinan huangxian shantou beiping kaifeng chongqing quanzhou jianou',
 'MYS': 'sitiawan penang', 'SGP': 'singapore', 'PHL': 'manila mindanao', 'JPN': 'japan tokyo', 'KOR': 'korea seoul', 'USA': 'losangeles anaheim sanfrancisco erie newyork seattle cleveland sacramento chicago irving atlanta miami boston washingtondc houston whittier altadena lasvegas pasadena', 'CAN': 'canada vancouver toronto', 'BRA': 'brazil saopaulo', 'NZL': 'newzealand', 'AUS': 'australia', 'NGA': 'nigeria', 'GHA': 'ghana', 'DNK': 'copenhagen', 'IDN': 'jakarta', 'THA': 'bangkok', 'RUS': 'moscow'}
# 拔摩今屬希臘；敘利亞的安提阿今天在土耳其境內，但聖經稱它屬敘利亞，這裏照聖經的地區
BY = {'a8f60f3': 'GRC', 'ae41ab4': 'SYR'}
hand = {**BY, **{'h-' + k: c for c, l in H.items() for k in l.split()}}
def rings(g): return [r for q in (g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]) for r in q]
G = [(ISO[c['en']], rings(c['g'])) for c in B if c['en'] in ISO]
def inside(x, y, rs):
    n = False
    for r in rs:
        for (x1, y1), (x2, y2) in zip(r, r[1:]):
            if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: n = not n
    return n
def far(x, y, rs):
    m = 9e9
    for r in rs:
        for (x1, y1), (x2, y2) in zip(r, r[1:]):
            dx, dy = x2 - x1, y2 - y1; t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / ((dx * dx + dy * dy) or 1))); m = min(m, (x - x1 - t * dx) ** 2 + (y - y1 - t * dy) ** 2)
    return m ** .5
out = {}; none = []
for p in P:
    c = hand.get(p['id'])
    if not c and p['id'].startswith('h-'): none.append(p['zh']); continue
    if not c and p['t'] in 'rw' and p['id'] not in ('afc8e7a',):          # 地區和水域常跨國：只有落在國界裏面的才算
        c = next((i for i, rs in G if inside(p['x'], p['y'], rs)), None)
    if not c: c = next((i for i, rs in G if inside(p['x'], p['y'], rs)), None) or (lambda q: q[1] if q[0] < .25 else None)(min((far(p['x'], p['y'], rs), i) for i, rs in G)) if p['t'] != 'w' else c
    if not c: none.append(p['zh']); continue
    out.setdefault(c, []).append(p)
D = {}
for c, l in out.items():
    if c not in OK: print('對方沒有', c); continue
    xs = sorted(p['x'] for p in l); ys = sorted(p['y'] for p in l); D[c] = {'zh': OK[c], 'en': EN[c], 'p': [p['id'] for p in sorted(l, key=lambda p: -p['n'])], 'b': [xs[0], ys[0], xs[-1], ys[-1]]}
json.dump(D, open(R + '/site/data/country.json', 'w'), ensure_ascii=False, separators=(',', ':')); print(len(D), {k: (v['zh'], len(v['p'])) for k, v in D.items()}); print('沒有國家：', none[:40]); print(os.path.getsize(R + '/site/data/country.json') >> 10, 'KB')
