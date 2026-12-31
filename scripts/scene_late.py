# 第 20–40 關（以撒、雅各、約瑟）。寫法比前面精簡：座標都從中心點 O 算起（x 向右、z 向鏡頭），和歧路一樣；「me」就是主角。
# 由 scene_acts.py 載入。LV(...) 建一關；beats：RD 讀、HR 神說話、CH 有答案的選擇、AN 沒有對錯的選擇、GT 走到、PR 拚力氣／忍住、OR 排次序、GA 量到剛好、WK 搬、TC 點人點物、LK 看四方。
import json, os, re
O = (0, 14); LATE = {}; LATE_AT = {}
MV = {'to', 'from', 'at', 'fa', 'pillar', 'glow', 'thorns', 'leap', 'rocks', 'bolt'}
def me(k): return 'adam' if k == 'me' else k
def sh(q):
    if isinstance(q, list): return [sh(x) for x in q]
    if not isinstance(q, dict): return q
    r = {}; mv = lambda v: [round(v[0] + O[0], 3), round(v[1] + O[1], 3)] if len(v) == 2 else [round(v[0] + O[0], 3), v[1], round(v[2] + O[1], 3)]
    for k, v in q.items():
        if 'prop' in q and k in ('put', 'round') and isinstance(v, list): r[k] = mv(v)
        elif 'prop' in q and k == 'fly': r[k] = [mv(x) for x in v]
        elif k in MV and isinstance(v, (list, tuple)) and isinstance(v[0], (int, float)): r[k] = mv(list(v))
        elif k in ('put', 'bput', 'bgo'): r[k] = {me(a): [round(p[0] + O[0], 3), round(p[1] + O[1], 3), *p[2:]] for a, p in v.items()}
        elif k == 'near': r[k] = [me(v[0]), *v[1:]]
        elif k in ('show', 'hide', 'fall', 'embrace') and isinstance(v, (list, str)): r[k] = [me(x) for x in v] if isinstance(v, list) else me(v)
        elif k in ('go', 'do', 'turn', 'hold', 'lie', 'bow', 'talk', 'slide', 'wear', 'dress') and isinstance(v, str): r[k] = me(v); 
        elif k in MV and isinstance(v, str): r[k] = me(v)
        else: r[k] = sh(v)
    return r
P = lambda l: sh(flat(l))
def who2(s):
    r = []
    for p in s.split():
        k, v = p.split(':'); a = {'k': k, 'kind': 'person', 'x': 0, 'z': -60, 'ry': 0, 'as': v.split('*')[0]}
        if '*' in v: a['s'] = float(v.split('*')[1])
        r.append(a)
    return r
IM = T('（這是想像，經文沒有這樣記載）', ' (This is imagined; the Bible does not record it.)')
def VS(v): return [x if isinstance(x, str) else int(x) for x in v]
def MO(ask, a, b, idle=None): return {'ask': T(*ask), 'opts': [{**T(*o[0]), 'play': P(o[1]), **({'flag': o[2]} if len(o) > 2 else {})} for o in (a, b)], **({'idle': {'play': P(idle)}} if idle else {})}
def RD(v, pre=None, acts=None, mo=None, item=None, t='read', **k): return {'t': t, 'v': VS(v), **({'pre': P(pre)} if pre else {}), **({'acts': {str(a): P(b) for a, b in acts.items()}} if acts else {}), **({'moments': {str(a): b for a, b in mo.items()}} if mo else {}), **({'item': item} if item else {}), **k}
def HR(*a, **k): return RD(*a, t='hear', **k)
def OK(z, e, play=None, **k): return {**T(z, e), 'ok': 1, **({'play': P(play)} if play else {}), **k}
def NO(z, e, no, play, **k): return {**T(z, e), 'no': T(*no), 'play': P(play), **k}
def CH(ask, hint, opts, v=None, pre=None, post=None, **k): return {'t': 'choose', 'ask': T(*ask), 'hint': T(*hint), 'opts': opts, **({'v': VS(v)} if v else {}), **({'pre': P(pre)} if pre else {}), **({'post': P(post)} if post else {}), **k}
def AN(ask, opts, pre=None, post=None): return {'t': 'choose', 'any': 1, 'ask': T(ask[0] + IM['zh'], ask[1] + IM['en']), 'opts': [{**T(*o[0]), 'play': P(o[1]), 'flag': o[2], 'echo': T(*o[3])} for o in opts], **({'pre': P(pre)} if pre else {}), **({'post': P(post)} if post else {})}
def GT(x, z, ask, r=2.6, pre=None, **k): return {'t': 'goto', 'x': x + O[0], 'z': z + O[1], 'r': r, 'ask': T(*ask), **({'pre': P(pre)} if pre else {}), **k}
def PR(q, win, lose, pre=None, post=None, v=None): f = lambda r: {'play': P(r[0]), 'flag': r[1], 'echo': T(*r[2])}; return {'t': 'press', 'q': q, 'win': f(win), 'lose': f(lose), **({'pre': P(pre)} if pre else {}), **({'post': P(post)} if post else {}), **({'v': VS(v)} if v else {})}
def OR(ask, items, no, hint, pre=None, post=None, v=None, **k): return {'t': 'order', 'ask': T(*ask), 'items': [{**T(*i[:2]), **({'play': P(i[2])} if len(i) > 2 else {})} for i in items], 'no': T(*no), 'hint': T(*hint), **({'pre': P(pre)} if pre else {}), **({'post': P(post)} if post else {}), **({'v': VS(v)} if v else {}), **k}
def GA(ask, btn, at, under, over, good=None, pre=None, post=None, v=None, **k): return {'t': 'gauge', 'ask': T(*ask), 'btn': T(*btn), 'at': at, 'under': P(under), 'over': P(over), **({'good': P(good)} if good else {}), **({'pre': P(pre)} if pre else {}), **({'post': P(post)} if post else {}), **({'v': VS(v)} if v else {}), **k}
def WK(ask, it, at, drop, done, each=None, v=None, pre=None, xp=10): return {'t': 'work', 'ask': T(*ask), 'it': it, 'at': [[a + O[0], b + O[1]] for a, b in at], 'drop': [drop[0] + O[0], drop[1] + O[1]], 'each': [P(e) for e in (each or [[] for _ in at])], 'done': T(*done), 'xp': xp, **({'v': VS(v)} if v else {}), **({'pre': P(pre)} if pre else {})}
def TC(ask, k, each, pre=None, n=None): return {'t': 'touch', 'what': 'thing', 'k': [me(x) for x in k], 'n': n or len(k), 'told': 1, 'ask': T(*ask), 'each': {me(a): P(b) for a, b in each.items()}, **({'pre': P(pre)} if pre else {})}
def BE(ask, n, pre=None): return {'t': 'touch', 'what': 'beast', 'n': n, 'ask': T(*ask), **({'pre': P(pre)} if pre else {})}
def LK(ask, pre=None): return {'t': 'touch', 'what': 'look', 'n': 4, 'ask': T(*ask), **({'pre': P(pre)} if pre else {})}
def SKYT(ask, n=6, pre=None): return {'t': 'touch', 'what': 'sky', 'n': n, 'ask': T(*ask), **({'pre': P(pre)} if pre else {})}
def E(o, title, say_, play, **k): return {**T(*o), 'title': T(*title), 'say': T(*say_), 'play': [{'fade': 1}, {'clear': 1}, *P(play)], **k}
def HID(title, riddle, say_, play, need): return {**T(*title), 'title': T(*title), 'riddle': T(*riddle), 'say': T(*say_), 'play': [{'fade': 1}, {'clear': 1}, *P(play)], 'need': need}
ON_ = {'fade': 0}
def STAGE(*l): return [{'fade': 1}, {'clear': 1}, *l, {'fade': 0}]          # 換一個場面：黑、擺好、再亮
def IT(k, z, e, v, c): return {**T(z, e), 'k': k, 'v': v, 'c': c}
WALK = ('goto', 'touch', 'work', 'tend', 'flee', 'end')
def LV(i, n, title, ch, v0, v1, dz, year, ev, at, place, intro, flow, fin, hidden, hero=None, who='', props=None, beasts=None, world=None, also=None, items=None, onlooker=0, ref=None, start=(0, 5.5), clear=None, **k):
    zr, er = ref or (f'創{ch}:{v0}–{v1}', f'Gen. {ch}:{v0}–{v1}')
    acts = who2(who) + [{'x': -40 - j * 3, 'z': -70, **a, 'k': kk} for j, (kk, a) in enumerate((props or {}).items())]
    f = flow + [{'t': 'end', 'v': []}]
    for a, b in zip(f, f[1:]):
        if a['t'] in ('read', 'hear', 'choose', 'press', 'order', 'gauge', 'play') and b['t'] not in WALK: a['keep'] = 1
    d = {'id': i, 'book': 'Gen', 'year': year, 'ref': T(zr, er), 'piece': {'i': n - 1, 'of': 40, 'cols': 8}, 'title': T(*title), 'place': T(*place), 'intro': T(*intro), 'items': [{**x, 'x': 900, 'z': 900} for x in (items or [])], 'spots': [], 'text': {'far': T('你走遠了，往回走', 'You have gone far. Turn back'), 'fruitEnd': T('', '')}, 'end': {**T('這一段經文到此結束', 'The passage ends here'), 'links': []}, 'credits': T('', ''), 'moves': 1, 'dry': 1,
         'ch': ch, 'also': also or [], 'from': v0, 'to': v1, 'start': [start[0] + O[0], start[1] + O[1]], 'world': {'eden': 0, 'river': 0, **(world or {})}, 'clear': clear or [[-16, 16, -26, 40]], 'animals': beasts or [], 'actors': acts, 'flow': f, **k}
    if onlooker: d['onlooker'] = 1
    else: d['hero'] = {'as': hero}
    d['finale'] = {'ask': T(*fin[0]), 'pre': [], 'undo': [{'clear': 1}, *P(fin[2])], 'opts': fin[1], 'hidden': hidden}
    LATE[i] = d; LATE_AT[i] = list(at); NEW.append({'id': i, 'ev': ev, 'zh': title[0], 'en': title[1], 'rz': zr, 're': er, 'dz': dz[0], 'de': dz[1]})
def BEAST(kind, n, x, z, i, **k): return {**AN_[kind], 'id': i, 'at': [x + O[0], z + O[1]], **k}
CLR = [NOW(lum=1, sun=1, moon=0, stars=0, clouds=.6, fog=.0045), TINT(0)]
BK = {'zh': '創', 'en': 'Gen.'}
def LX(i, n, title, ch, v0, v1, *a, **k):          # 出埃及記的一關：和 LV 一樣，只換書卷
    k.setdefault('ref', (f'出{ch}:{v0}–{v1}', f'Exod. {ch}:{v0}–{v1}')); LV(i, n, title, ch, v0, v1, *a, **k); LATE[i]['book'] = 'Exod'; LATE[i]['piece'] = {'i': 0, 'of': 40, 'cols': 8}; NEW[-1]['book'] = 'Exod'
for _n in ('late_1', 'late_2', 'late_3', 'late_4', 'late_5', 'late_6', 'exo_1'):
    _p = os.path.join(os.path.dirname(os.path.abspath(__file__)), _n + '.py')
    if os.path.exists(_p): exec(open(_p, encoding='utf8').read())
