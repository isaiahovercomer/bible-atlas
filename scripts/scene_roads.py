# 歧路：選錯以後，那條路走下去的下場。由 scene_acts.py 載入，save() 時掛到每一關選錯的選項上。寫法見 docs/ROADS.md。
# R(關卡, 選項的中文, (名), 角色, 演出, 危機, [下場…], o=地上的中心點)。座標都從中心點算起：x 向右、z 向鏡頭；角色站在 z≈0，鏡頭從 z≈7 看過來。
# 神不出現、不說話；不見血；不把聖經沒有記的說成是聖經的事。每條路都先有人想救、想撐，才失敗。
import os
ROADS = {}
def who_(s):
    r = {}
    for p in s.split():
        k, v = p.split(':', 1); r[k] = v
    return r
def R(lv, opt_, title, cast, act, q, fates, o=(0, 20), props=None, **k):
    ROADS[(lv, opt_)] = {'title': T(*title), 'cast': {**who_(cast), **(props or {})}, 'act': flat(act), **({'q': q} if q else {}), 'fates': [{'title': T(*f[0]), 'say': T(*f[1]), 'play': flat(f[2])} for f in fates], 'o': list(o), **k}
def flat(l):
    r = []
    for x in l: r += flat(x) if isinstance(x, list) else [x]
    return r
# 危機：選一樣／拚命按／忍住不動
def PICK(ask, a, b, s=9): return {'kind': 'pick', 'ask': T(*ask), 'opts': [T(*a), T(*b)], 's': s}
def MASH(ask, btn, need=15, s=7): return {'kind': 'tap', 'ask': T(*ask), 'btn': T(*btn), 'need': need, 's': s}
def STILL(ask, s=5): return {'kind': 'still', 'ask': T(*ask), 's': s}
# 鏡頭
def V_(x, y, z, ax=0, ay=1, az=0, s=2.4): return {'cam': {'to': [x, y, z], 'at': [ax, ay, az], 's': s}}
def X_(x, y, z, ax=0, ay=1, az=0): return {'cam': {'from': [x, y, z], 'to': [x, y, z], 'at': [ax, ay, az], 's': .05}}
def PAN(a, b, at, s=6): return {'cam': {'from': list(a), 'to': list(b), 'at': list(at), 's': s}, 'nb': 1}
def ON(k, r=2, a=.5, h=1.5, s=1.6): return {'cam': {'near': [k, r, a, h], 's': s}}
def ONX(k, r=2, a=.5, h=1.5): return {'cam': {'near': [k, r, a, h], 's': .05, 'cut': 1}}
# 人
def AT_(**k): return [{'show': list(k)}, {'put': {a: list(v) for a, v in k.items()}}]
def GO(k, x, z, sp=1.5, **q): return {'go': k, 'to': [x, z], 'sp': sp, **q}
def RUN(k, x, z, sp=4, **q): return {'go': k, 'to': [x, z], 'sp': sp, 'run': 1, **q}
def DO(k, a, s=None, **q): return {'do': k, 'a': a, **({'s': s} if s else {}), **q}
def SIT(*k): return [{'do': x, 'a': 'Crouch_Idle', 'loop': 1, 'nb': 1} for x in k]
def CRY(*k): return [{'do': x, 'a': '_cry', 'loop': 1, 'nb': 1} for x in k]
def FALL(k, how='hit', **q): return {'fall': k, 'how': how, **q}
def TURN(k, at, s=.4): return {'turn': k, 'at': at if isinstance(at, str) else list(at), 's': s}
def HOLD(k, it): return {'hold': k, 'it': it}
def HIDE(*k): return {'hide': list(k)}
def BOW(k, v=1): return {'bow': k, 'k': v}
def SAY(k, z, e, ms=2200): return {'talk': k, 'text': T(z, e), 'ms': ms}
def ALL(*l): return {'par': [flat(x if isinstance(x, list) else [x]) for x in l]}
# 天地
def SKY(**k): return {'world': k}
def NOW(**k): return {'world': k, 'now': 1}
def W_(ms): return {'w': ms}
def SND(n, v=1): return {'snd': n, 'v': v}
def SHAKE(s=1, a=.08): return {'shake': s, 'amp': a}
def FX_(k, at, n=30, r=1, **q): return {'fx': k, 'at': at if isinstance(at, str) else list(at), 'n': n, 'r': r, **q}
def TINT(c, op=.45): return {'tint': c, 'op': op}
def LATER(z, e, *l, ms=1900): return [{'black': T(z, e), 'ms': ms}, *l, {'black': 0}]
def ROCKS(x, z, n=12, **k): return {'rocks': [x, z], 'n': n, **k}
def BOLT(x, z): return {'bolt': [x, z]}
def PROP(name, /, **q): return {'prop': name, **q}
def C_(z, e, ms=None): return {'cap': T(z, e), 'ms': ms or max(2200, 900 + len(z) * 95)}
def NT(l=.44): return [NOW(lum=round(l + .14, 2), sun=0, moon=1, stars=1, clouds=.4), TINT(NIGHT, .2)]
def DAY(l=1, s=1): return [NOW(lum=l, sun=s, moon=0, stars=0), TINT(0)]
def GLOOM(l=.62, s=.3): return [NOW(lum=round(l + .1, 2), sun=s, moon=0, stars=0, clouds=1), TINT(ASH, .3)]
RED, NIGHT, COLD, ASH, GOLD = '#8a2a16', '#26345a', '#5a7894', '#6a6058', '#d8a24a'
for _n in (1, 2): exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'roads_{_n}.py'), encoding='utf8').read())
def put_roads(i, d):
    n = 0; used = set()
    for b in d.get('flow', []) + [d.get('beats', {}).get('pick', {})]:
        for o in b.get('opts', []) + b.get('parts', []):
            r = ROADS.get((i, o['zh']))
            if r and not b.get('any') and not o.get('ok'): o['road'] = r; used.add((i, o['zh'])); n += len(r['fates'])
    left = [k for k in ROADS if k[0] == i and k not in used]; assert not left, left
    if n: d['lost'] = n
    return n
