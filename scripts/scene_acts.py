"""把分鏡（docs/STORYBOARD.md）的演出寫進關卡劇本。經文、題目、選項在 scripts/scene_base/ 改。  python3 -I scripts/scene_acts.py"""
import json, os
R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'site/scenes/')
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scene_base/')      # 經文、題目、選項在這裏改；演出在下面改；然後重跑
load = lambda i: json.load(open(BASE + i + '.json', encoding='utf8'))
ENDS = {}
def save(i, d):
    enrich(i, d)      # 經文進行中的「這一刻」和隱藏的結局：scripts/scene_moments.py
    f = d.get('flow', []); r = sum(len(b.get('opts', [])) for b in f if b['t'] == 'choose') + sum(len(b.get('guardOpts', [])) for b in f); mm = sum(len(m['opts']) + 1 for b in f + [d.get('beats', {}).get('say', {})] for m in b.get('moments', {}).values())
    if 'beats' in d: r = len(d['animals']) + sum(not p.get('ok') for p in d['beats']['pick']['parts'])
    n = put_roads(i, d); r += mm; d['roads'] = r; ENDS[i] = {'ends': len(d['finale']['opts']) + len(d['finale'].get('hidden', [])) if 'finale' in d else 0, 'roads': r, 'lost': n}
    open(R + i + '.json', 'w', encoding='utf8').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n')
T = lambda z, e: {'zh': z, 'en': e}
def end(z, e, title, say, play, **k): return {**T(z, e), 'title': T(*title), 'say': T(*say), 'play': play, **k}
cam = lambda **k: {'cam': k}
g2 = load('gen2'); AN = {a['f']: {k: v for k, v in a.items() if k not in ('at',)} for a in g2['animals']}
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scene_moments.py'), encoding='utf8').read())
NS = {'T': T, '__file__': os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scene_roads.py')}; exec(open(NS['__file__'], encoding='utf8').read(), NS); put_roads = NS['put_roads']      # 選錯以後的歧路
def live(f, x, z): return {**AN[f], 'at': [x, z]}

# ---------------------------------------------------------------- gen1
d = load('gen1'); f = d['flow']; d['onlooker'] = 1; d['stand0'] = 1
f[0]['acts'] = {'1': [cam(**{'abs': 1, 'from': [0, 3.3, 34], 'to': [0, 3.5, 14], 'at': [0, 3.2, -60], 's': 13}), {'snd': 'gust'}], '2': [{'snd': 'gust'}, {'w': 2500}, {'snd': 'gust'}]}; f[0]['keep'] = 1
f[1]['acts'] = {'3': [cam(**{'abs': 1, 'to': [0, 4.4, 14], 'at': [60, 26, -90], 's': 5}), {'glow': [70, 8, -110], 'size': 60, 's': 5, 'grow': 6}, {'world': {'lum': 1.15}}],
                '4': [{'world': {'lum': .75}}, cam(**{'abs': 1, 'to': [0, 4.4, 12], 'at': [-50, 12, -90], 's': 5})],
                '5': [{'world': {'lum': .16}}, {'w': 3800}, {'world': {'lum': .85}}]}; f[1]['keep'] = 1
f[2]['acts'] = {'6': [{'fx': 'mist', 'at': [0, 2, -14], 'n': 70, 'r': 34, 'rep': 3, 'ev': 1800}, cam(**{'abs': 1, 'to': [0, 7, 14], 'at': [0, 9, -60], 's': 8})],
                '7': [{'fx': 'mist', 'at': [0, 6, -14], 'n': 60, 'r': 34, 'rep': 2, 'ev': 1600}, cam(**{'abs': 1, 'to': [0, 15, 16], 'at': [0, 34, -60], 's': 8})]}; f[2]['keep'] = 1
f[3]['acts'] = {'9': [cam(**{'abs': 1, 'to': [-4, 17, 34], 'at': [14, 2, -50], 's': 5}), {'snd': 'rumble'}, {'shake': 6, 'amp': .12}, {'fx': 'splash', 'at': [22, 1, -4], 'n': 60, 'r': 2, 'rep': 4, 'ev': 900}, {'w': 2500}, {'snd': 'rumble'}],
                '10': [cam(**{'abs': 1, 'to': [-2, 7, 30], 'at': [18, 1, -40], 's': 8})]}; f[3]['keep'] = 1
o = f[4]['opts']; f[4]['keep'] = 1
flash = lambda *c: [{'glow': [6, 3, 0], 'size': 26, 's': 1.6, 'op': .5}, *c]
o[0]['play'] = flash({'world': {'river': 1}}, cam(**{'to': [24, 5, 8], 'at': [36, 1, -4], 's': 1.6}), {'birds': 'cross', 'at': [10, -14], 'h': 7, 'dir': [1, .08, .25]}, {'leap': [35, 0, -3], 'size': 2.6, 'nb': 1}, {'leap': [37, 0, 1], 'size': 1.1, 'dir': -1, 'c': '0xe0a060', 'nb': 1}, {'w': 1500}, {'leap': [34, 0, -8], 'size': .7, 'nb': 1}, {'w': 2600})
o[0]['undo'] = [{'birds': 'off'}, cam(**{'to': [-2, 7, 30], 'at': [18, 1, -40], 's': 1.5})]
o[2]['play'] = flash(cam(**{'to': [0, 2.6, 13], 'at': [0, 1.2, -4], 's': 1.6}), {'beasts': 'run', 'at': [0, 2]}, {'fx': 'dust', 'at': [-8, .1, -3], 'n': 30, 'r': 3, 'rep': 5, 'ev': 700}, {'snd': 'rumble', 'v': .4}, {'w': 5200}, {'beasts': 'hide'})
o[2]['undo'] = [cam(**{'to': [-2, 7, 30], 'at': [18, 1, -40], 's': 1.5})]
o[1]['play'] = [cam(**{'to': [0, .55, 12.6], 'at': [0, .1, 9.4], 's': 3}), {'fx': 'dust', 'at': [0, 0, 9.6], 'n': 14, 'r': .3}, {'snd': 'rustle'}, {'w': 900}]
f[5]['acts'] = {'11': [{'fx': 'petals', 'at': [0, .2, 8], 'n': 30, 'r': 2, 'rep': 3, 'ev': 1300}, {'snd': 'rustle'}, cam(**{'to': [0, 1.5, 9], 'at': [-3, 2.4, -20], 's': 8})],
                '12': [{'snd': 'rustle'}, cam(**{'to': [-5, 2.6, 4], 'at': [-22, 4, -16], 's': 7})], '13': [{'fx': 'petals', 'at': [-8, .3, -2], 'n': 30, 'r': 2}]}
f[6].pop('stand', None); f[6]['acts'] = {'14': [cam(**{'from': [-4, 1.7, 14], 'to': [-1, 2, 9], 'at': [30, 19, -48], 's': 9}), {'glow': [44, 30, -70], 'size': 24, 's': 6, 'grow': 3}], '15': [{'birds': 'cross', 'at': [-14, -26], 'h': 13, 'dir': [1, .06, -.1]}], '16': [{'w': 200}]}; f[6]['keep'] = 1
f[7].pop('stand', None); f[7]['acts'] = {'17': [cam(**{'to': [0, 1.8, 11], 'at': [-26, 27, -42], 's': 6})], '18': [cam(**{'to': [2, 1.8, 12], 'at': [-14, 34, -42], 's': 10})]}
f[8].pop('stand', None); f[8]['world']['lift'] = 0; f[8]['v'] = [20, 21]
f[8]['acts'] = {'20': [cam(**{'from': [25, 3.6, 13], 'to': [26.5, 3, 9], 'at': [38, 1, 0], 's': 5}), {'leap': [37, 0, 1], 'size': .8, 'nb': 1}, {'w': 900}, {'leap': [35, 0, -3], 'size': 1.1, 'c': '0xe0a060', 'dir': -1, 'nb': 1}, {'birds': 'cross', 'at': [18, -16], 'h': 6, 'dir': [.8, .1, .5]}],
                '21': [{'leap': [37.5, 0, -2], 'size': 3.4, 'c': '0x5c7682', 'nb': 1}, {'w': 2600}, {'leap': [36, 0, 3], 'size': .8, 'nb': 1}, {'birds': 'circle', 'at': [34, -6], 'h': 9, 'r': 11}]}; f[8]['keep'] = 1
new = {'t': 'touch', 'what': 'water', 'n': 3, 'keep': 1, 'ask': T('點一點水面，看看甚麼躍起來', 'Tap the water and see what leaps up')}
new2 = {'t': 'read', 'v': [22, 23], 'acts': {'22': [cam(**{'to': [24, 6, 14], 'at': [36, 3, -8], 's': 7}), {'leap': [36, 0, -4], 'size': 2.6, 'nb': 1}, {'w': 1500}, {'leap': [37, 0, 2], 'size': 1.1, 'nb': 1}]}}
f[9].pop('stand', None); f[9]['stand'] = [0, 11.5, 0, -.03]
f[9]['acts'] = {'24': [cam(**{'from': [7, 1.2, 9], 'to': [-1, 1.4, 11], 'at': [0, 1, 0], 's': 8}), {'beasts': 'run', 'at': [-2, 4]}, {'fx': 'dust', 'at': [-6, .1, -1], 'n': 26, 'r': 3, 'rep': 5, 'ev': 700}, {'w': 3800}, {'beasts': 'back'}], '25': [cam(**{'to': [0, 1.9, 11.5], 'at': [0, .9, 0], 's': 4})]}
t2 = {'t': 'touch', 'what': 'beast', 'n': 3, 'ask': T('點一隻活物，看看牠作甚麼', 'Tap a creature and see what it does')}
o = f[10]['opts']
o[0]['play'] = [cam(**{'to': [3.5, 1.5, 9.5], 'at': [0, .8, 1], 's': 2}), {'par': [[{'bto': 'Cow', 'to': [-2.4, 3], 'nb': 1}], [{'bto': 'Donkey', 'to': [-1.2, 3.4], 'nb': 1}], [{'bto': 'Deer', 'to': [.4, 3], 'nb': 1}], [{'bto': 'Horse_White', 'to': [1.8, 2.6], 'nb': 1}]]}, {'w': 3200}]; o[0]['undo'] = [{'beasts': 'back'}]
o[1]['play'] = [cam(**{'to': [0, 1.7, 10.5], 'at': [0, 1.2, 4.5], 's': 2}), {'fx': 'gather', 'at': [0, .6, 4.5], 'n': 90, 'r': 3}, {'glow': [0, 1.2, 4.5], 'size': 7, 's': 4}, {'w': 1500}]; f[10]['keep'] = 1
f[11].pop('show', None); f[11]['acts'] = {'26': [{'fx': 'light', 'at': [-1, .1, 4.5], 'n': 40, 'r': .6, 'rep': 3, 'ev': 800}, {'fx': 'light', 'at': [1, .1, 4.5], 'n': 40, 'r': .6, 'rep': 3, 'ev': 800}, cam(**{'to': [2.6, 1.6, 8.4], 'at': [0, 1.1, 4.5], 's': 6})],
    '27': [{'glow': [0, 1.1, 4.5], 'size': 8, 's': 3}, {'w': 900}, {'show': ['man', 'woman']}, cam(**{'to': [-2.6, 1.6, 8.2], 'at': [0, 1.15, 4.5], 's': 8}), {'par': [[{'turn': 'man', 'at': 'woman', 's': 1.2}], [{'turn': 'woman', 'at': 'man', 's': 1.4}]]}, {'par': [[{'do': 'man', 'a': 'Interact'}], [{'w': 500}, {'do': 'woman', 'a': 'Interact'}]]}]}; f[11]['keep'] = 1
f[12]['acts'] = {'28': [{'beasts': 'gather', 'at': [0, 4.5], 'r': 4.6}, cam(**{'to': [4.5, 3.4, 11.5], 'at': [0, .9, 4], 's': 7}), {'w': 2400}, {'turn': 'man', 'at': 'f:Deer'}, {'bto': 'Deer', 'to': [-2.3, 5.4], 'face': [-1.1, 4.5]}, {'turn': 'man', 'at': 'f:Deer'}, {'do': 'man', 'a': 'Interact'}],
    '29': [{'turn': 'woman', 'at': [6, 2]}, {'go': 'woman', 'to': [2.6, 5.6]}, {'do': 'woman', 'a': 'PickUp_Table'}, {'fx': 'petals', 'at': [2.8, .5, 5.8], 'n': 14, 'r': .3}], '30': [{'beasts': 'calm'}, {'birds': 'circle', 'at': [0, 2], 'h': 7, 'r': 10}], '31': [cam(**{'to': [3, 7, 19], 'at': [0, 1.4, 0], 's': 8})]}; f[12]['pre'] = [{'show': ['man', 'woman']}]; f[12].pop('light', None); f[12]['keep'] = 1
o = f[13]['opts']; f[13]['keep'] = 1
o[0]['play'] = [{'world': {'lum': .1, 'sun': 0, 'moon': 1, 'stars': 1}}, cam(**{'to': [2, 2, 14], 'at': [-24, 28, -40], 's': 2.4}), {'w': 3400}]; o[0]['undo'] = [{'world': {'lum': 1, 'sun': 1, 'moon': 0, 'stars': 0}}, cam(**{'to': [3, 7, 19], 'at': [0, 1.4, 0], 's': 2})]
o[1]['play'] = [{'quiet': 1}, {'beasts': 'calm'}, {'birds': 'off'}, {'world': {'lum': .88}}, cam(**{'to': [3, 3, 16], 'at': [0, 1.2, 0], 's': 4}), {'w': 1500}]
f[14]['pre'] = [{'show': ['man', 'woman']}]; f[14]['acts'] = {'2:1': [{'par': [[{'go': 'man', 'to': [-.6, 3.2]}], [{'go': 'woman', 'to': [.6, 3.2]}]]}], '2:2': [cam(**{'to': [6, 15, 34], 'at': [0, 2, -10], 's': 16}), {'par': [[{'do': 'man', 'a': 'Sitting_Idle', 'loop': 1}], [{'do': 'woman', 'a': 'Sitting_Idle', 'loop': 1}]]}]}
for a in d['actors']: a['z'] = 4.5; a['x'] = -.55 if a['k'] == 'man' else .55
if not any(b['t'] == 'touch' for b in f): f.insert(9, new); f.insert(10, new2); f.insert(12, t2)
d['finale'] = {'ask': T('第七日，四圍都安靜下來。你停在哪裏看？', 'It is the seventh day, and all around is still. Where do you stay to look?'), 'opts': [
    end('水邊', 'By the water', ('水邊的安靜', 'Stillness by the water'), ('水面上只有一圈一圈的波紋。', 'On the water there are only rings, one within another.'), [{'birds': 'off'}, cam(**{'from': [24, 4, 14], 'to': [26.4, 2.2, 8], 'at': [38, .4, -8], 's': 8}), {'leap': [36.5, 0, -1], 'size': .7, 'nb': 1}, {'w': 2400}, {'leap': [37.4, 0, -6], 'size': 1.1, 'c': '0xe0a060', 'dir': -1, 'nb': 1}, {'w': 3000}]),
    end('活物中間', 'Among the living creatures', ('活物中間', 'Among the living creatures'), ('活物在那人身旁低頭喫草。', 'The living creatures graze close by the man.'), [{'show': ['man', 'woman']}, {'beasts': 'gather', 'at': [0, 3.2], 'r': 3.6}, cam(**{'from': [7, 1.1, 9], 'to': [2.6, 1, 8.2], 'at': [0, .8, 3], 's': 9}), {'w': 3600}, {'beasts': 'calm'}, {'turn': 'woman', 'at': 'f:Deer'}, {'w': 1800}]),
    end('高處', 'From on high', ('從高處看全地', 'The whole earth from on high'), ('旱地、海、樹木、活物，都在光中。', 'The dry land, the seas, the trees and the living creatures are all in the light.'), [{'birds': 'circle', 'at': [6, -6], 'h': 24, 'r': 20}, cam(**{'from': [6, 15, 34], 'to': [-18, 46, 52], 'at': [8, 0, -14], 's': 10, 'orbit': .5}), {'w': 9500}])]}
save('gen1', d)

# ---------------------------------------------------------------- gen2a
d = load('gen2a'); f = d['flow']; d['animals'] = [live('Deer', 12, 2), live('woolly-sheep', -7, 16), live('Horse_White', -14, -4), live('purple-bird', 5, 9)]; d['birds'] = {'at': [0, -12], 'h': 11, 'r': 17}; d['start'] = [0, 31]
f[0] = {'t': 'read', 'v': [7], 'pre': [{'hide': 'adam'}, {'put': {'adam': [0, 31, 3.1416]}}, cam(**{'from': [2.2, 2.6, 33.2], 'to': [.9, 1.5, 32], 'at': [0, .2, 30], 's': 13})],
    'acts': {'7': [{'fx': 'gather', 'at': [0, .05, 30.1], 'n': 170, 'r': 2.8}, {'snd': 'rustle'}, {'fx': 'dust', 'at': [0, 0, 30.1], 'n': 20, 'r': .8, 'rep': 4, 'ev': 700}, {'w': 3000}, {'lie': 'adam'}, {'show': 'adam'}, {'fx': 'dust', 'at': [0, .1, 30.1], 'n': 30, 'r': .7}, {'w': 1500}, {'snd': 'breath'}, {'fx': 'light', 'at': [0, .25, 29.5], 'n': 46, 'r': .3, 'rep': 2, 'ev': 700}, {'glow': [0, .3, 29.6], 'size': 2.2, 's': 3}, {'w': 2400}, {'fade': 1}, {'lie': 'adam', 'off': 1}, {'cam': 0}, {'fade': 0}, {'cap': T('你睜開了眼睛。', 'You open your eyes.'), 'ms': 2200}]}}
f[1]['post'] = 1
if f[2].get('t') == 'goto' and f[3]['t'] != 'touch':
    f.insert(3, {'t': 'touch', 'what': 'water', 'n': 2, 'ask': T('點一點河水', 'Tap the water of the river'), 'post': [{'bto': 'Deer', 'to': [25.5, -3], 'run': 1, 'nb': 1}, cam(**{'to': [23, 1.7, 1.5], 'at': [27.5, .5, -3.5], 's': 2.5}), {'w': 2000}, {'bto': 'Deer', 'to': [27.6, -4], 'face': [32, -4], 'idle': 'Eating'}, {'cap': T('一隻鹿也來喝水。', 'A deer comes to drink too.'), 'ms': 2400}]})
c = f[4]; c['pre'] = [cam(**{'to': [22, 74, 14], 'at': [27, 0, -56], 's': 3})]; c['keep'] = 0
N = [T('比遜', 'Pishon'), T('基訓', 'Gihon'), T('希底結', 'Hiddekel'), T('伯拉', 'Euphrates')]
for q, n in zip(c['opts'], (2, 3, 4, 7)): q['play'] = [{'streams': n, 'ok': 1, 'names': N}, {'w': 1200}] if q.get('ok') else [{'streams': n}, {'w': 1500}, {'cap': {2: T('中間一大片地沒有水，草黃了。', 'A wide stretch in the middle has no water, and the grass turns yellow.'), 3: T('有一邊的地一直等着水，水沒有來。', 'On one side the land goes on waiting for water that does not come.'), 7: T('水分得太細，還沒有流到遠處就沒有了。', 'Divided so thin, the water is gone before it gets far.')}[n], 'ms': 2600}]; q['undo'] = [{'streams': 0}]
c['post'] = [{'streams': 0}]
t = f[6]; t['guard'] = 2; t['guardAsk'] = T('一隻鹿正在啃園裏的幼苗。你怎麼作？', 'A deer is nibbling a young plant in the garden. What do you do?')
t['guardOpts'] = [{**T('走過去，輕輕領開牠', 'Go over and gently lead it away'), 'end': T('鹿跟着你走開，過一會又回來，安靜的站在旁邊。', 'The deer goes with you; after a while it comes back and stands quietly by.')}, {**T('跑過去，大聲趕牠', 'Run at it and chase it off'), 'end': T('鹿跳開了。羊、馬和飛鳥也都嚇跑了，四圍一下子空了。', 'The deer bounds away. The sheep, the horse and the birds take fright too, and all around is empty.')}]
h = f[7]; h['pre'] = [{'put': {'adam': [0, 13, 3.1416]}}, cam(**{'to': [2.4, 1.9, 17.5], 'at': [0, 1.5, 9], 's': 2.5}), {'pillar': [0, 6]}]; h['keep'] = 0
h['acts'] = {'16': [{'quiet': 1}, {'beasts': 'gather', 'at': [0, 11], 'r': 7}, {'w': 2600}, cam(**{'to': [-3, 2.6, 12], 'at': [7, 4, 11.8], 's': 5}), {'glow': [7, 4.5, 12], 'size': 9, 's': 4, 'op': .6}], '17': [cam(**{'to': [1, 3, -4], 'at': 'tree:know', 's': 5}), {'glow': [9, 5, -24], 'size': 12, 's': 5, 'op': .5}, {'w': 3500}, {'quiet': 0}, {'beasts': 'back'}]}
c = f[9]; A, B = c['opts']; c['pre'] = [{'put': {'adam': [5.6, 14.6, 2.6]}}, cam(**{'to': [2.6, 1.8, 17], 'at': [6, 1.9, 13], 's': 2})]
A['play'] = [{'go': 'adam', 'to': [6.6, 13.1]}, {'turn': 'adam', 'at': [7, 12]}, cam(**{'to': [4.1, 1.7, 14.4], 'at': [6.7, 1.5, 12.9], 's': 2}), {'par': [[{'do': 'adam', 'a': 'Interact'}], [{'w': 800}, {'snd': 'rustle'}, {'fx': 'leaves', 'at': [6.9, 2.4, 12.6], 'n': 8, 'r': .5}, {'hold': 'adam', 'it': 'fruit', 'c': '0xe8862a'}]]}, {'turn': 'adam', 'at': [4, 16]}, {'par': [[{'do': 'adam', 'a': 'Interact'}], [{'w': 900}, {'snd': 'crunch'}, {'w': 450}, {'snd': 'crunch'}]]}, {'hold': 'adam', 'it': None}, {'birds': 'circle', 'at': [6, 12], 'h': 6, 'r': 7}, {'bto': 'purple-bird', 'to': [5.4, 14.6], 'nb': 1}, {'bto': 'woolly-sheep', 'to': [4.4, 13.4], 'nb': 1}, {'cap': T('飛鳥和羊也過來，喫落在地上的果子。', 'A bird and a sheep come too, for the fruit that has fallen.'), 'ms': 2800}]
B['play'] = [{'fade': 1}, {'put': {'adam': [6.5, -18.5, 2.7]}}, cam(**{'from': [2.6, 1.9, -16.4], 'to': [3.6, 1.7, -18.4], 'at': [7.6, 2, -21.5], 's': 7}), {'fade': 0}, {'quiet': 1}, {'go': 'adam', 'to': [7.9, -21.9], 'sp': 1.1}, {'turn': 'adam', 'at': [9, -24]}, {'beasts': 'flee', 'at': [8, -22]}, {'birds': 'flee', 'at': [8, -22], 'h': 6, 'dir': [-.7, .4, .5]}, {'snd': 'gust'}, {'do': 'adam', 'a': 'Interact', 's': 1.1, 'stay': 1}, {'world': {'lum': .22, 'sun': .1}}, {'fx': 'leaves', 'at': [9, 5, -23], 'n': 60, 'r': 4, 'rep': 3, 'ev': 700}, {'w': 3400}]
B['undo'] = [{'fade': 1}, {'world': {'lum': 1, 'sun': 1}}, {'quiet': 0}, {'beasts': 'back'}, {'birds': 'circle', 'at': [0, -12], 'h': 11, 'r': 17}, {'put': {'adam': [5.6, 14.6, 2.6]}}, cam(**{'from': [2.6, 1.8, 17], 'at': [6, 1.9, 13], 's': .1}), {'fade': 0}]
t['guardOpts'][0]['echo'] = T('你輕輕領開了鹿', 'you led the deer gently away'); t['guardOpts'][1]['echo'] = T('你大聲趕走了鹿', 'you chased the deer off')
d['finale'] = {'ask': T('園子交在你手裏。這一天，你往哪裏去？', 'The garden is in your hands. Where do you go today?'), 'pre': [{'put': {'adam': [0, 13, 3.1416]}}, cam(**{'to': [-2.6, 1.9, 17.4], 'at': [0, 1.4, 11], 's': 2})], 'opts': [
    end('去看你耕種的幼苗', 'To the young plants you tended', ('幼苗旁邊', 'Beside the young plants'), ('幼苗開了花。你在旁邊坐下來。', 'The young plants are in flower. You sit down beside them.'), [{'fade': 1}, {'put': {'adam': [-1, 4, .4]}}, {'fx': 'petals', 'at': [0, .3, 6], 'n': 30, 'r': 2, 'rep': 4, 'ev': 1200}, cam(**{'from': [4.4, 1.6, 9.4], 'to': [3, 1.3, 7.8], 'at': [-.6, .8, 4.6], 's': 8}), {'fade': 0}, {'go': 'adam', 'to': [-.6, 5]}, {'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}, {'if': 'chased', 'then': [{'beasts': 'flee', 'at': [0, 5]}, {'quiet': 1}, {'w': 3200}], 'else': [{'bto': 'Deer', 'to': [.9, 4.4], 'face': [-.6, 5]}, {'bto': 'woolly-sheep', 'to': [-2.2, 5.6], 'face': [-.6, 5], 'nb': 1}, {'w': 2400}]}],
        sayIf={'gentle': T('你坐下來，那隻鹿走過來，臥在你身旁。', 'You sit down, and the deer comes and stays at your side.'), 'chased': T('你坐下來等了很久，沒有一隻活物走近。', 'You sit and wait a long time, but no creature comes near.')}),
    end('到河邊去', 'To the river', ('河邊', 'By the river'), ('河水流過，滋潤園子，往四方去了。', 'The river flows by, waters the garden, and goes on its way.'), [{'fade': 1}, {'put': {'adam': [22, 6, 1.57]}}, cam(**{'from': [20, 2.4, 11], 'to': [22.6, 1.8, 9.4], 'at': [29, .5, 3], 's': 8}), {'fade': 0}, {'go': 'adam', 'to': [27.2, 4.4]}, {'do': 'adam', 'a': 'Crouch_Idle', 'loop': 1}, {'fx': 'splash', 'at': [28.6, .3, 4.2], 'n': 14, 'r': .2}, {'snd': 'water'}, {'leap': [36, 0, 0], 'size': .8, 'nb': 1}, {'w': 2800}]),
    end('到園子當中的樹下', 'To the trees in the middle of the garden', ('兩棵樹之間', 'Between the two trees'), ('園子當中，生命樹和善惡知識樹都在你眼前。', 'In the middle of the garden the tree of life and the tree of the knowledge of good and evil are both before you.'), [{'fade': 1}, {'put': {'adam': [0, -8, 3.1416]}}, cam(**{'from': [0, 2, -1], 'to': [0, 3.6, -2.6], 'at': [0, 3.8, -24], 's': 9}), {'fade': 0}, {'go': 'adam', 'to': [0, -13]}, {'glow': [-9, 6, -22], 'size': 14, 's': 6, 'op': .5}, {'turn': 'adam', 'at': [-9, -22]}, {'w': 2600}, {'turn': 'adam', 'at': [9, -24]}, {'w': 2000}])]}
f[1].pop('post', None); save('gen2a', d)

# ---------------------------------------------------------------- gen2
d = g2; P = {p['k']: p for p in d['beats']['pick']['parts']}
P['head']['play'] = [{'go': 'adam', 'to': [26.6, 6], 'run': 1, 'sp': 9}, cam(**{'to': [24, 2, 9], 'at': [28.5, .4, 5], 's': 2.4}), {'do': 'adam', 'a': 'Crouch_Idle', 'loop': 1}, {'cap': T('你醒來，走到河邊。水裏映出來的，只有你自己。', 'You wake and go to the river. The only one the water shows is yourself.'), 'ms': 3400}, {'put': {'adam': [0, 11.5, 3.1416]}}]
P['hand']['play'] = [{'turn': 'adam', 'at': [3, 12]}, {'do': 'adam', 'a': 'Interact'}, {'turn': 'adam', 'at': [-3, 12]}, {'par': [[{'do': 'adam', 'a': 'Interact'}], [cam(**{'to': [-1.6, 1.4, 13.6], 'at': [-.5, 1.2, 11.5], 's': 2})]]}, {'cap': T('你醒來，伸出手，沒有人握住。', 'You wake and reach out your hand. No one takes it.'), 'ms': 3200}]
P['foot']['play'] = [cam(**{'to': [2, 7, 17], 'at': 'adam', 's': 3}), {'par': [[{'go': 'adam', 'to': [-3, -6], 'sp': 2.4}], [{'fx': 'dust', 'at': 'adam', 'h': .05, 'n': 6, 'r': .2, 'rep': 9, 'ev': 700}]]}, {'cap': T('你醒來，走了很遠。地上只有一個人的腳印。', 'You wake and walk a long way. On the ground there are the footprints of one man.'), 'ms': 3400}, {'put': {'adam': [0, 11.5, 3.1416]}}]
d['birds'] = {'at': [0, -14], 'h': 12, 'r': 18}
d['finale'] = {'ask': T('你們二人一同往哪裏去？', 'Where do the two of you go together?'), 'opts': [
    end('到河邊去', 'To the river', ('水邊的二人', 'Two by the water'), ('水裏映出來的，是兩個人。', 'The water shows two of you.'), [{'fade': 1}, {'put': {'adam': [21, 7, 1.57], 'bride': [21, 5.4, 1.57]}}, cam(**{'from': [19, 2.6, 13], 'to': [21.6, 1.9, 10.8], 'at': [28, .6, 4], 's': 8}), {'fade': 0}, {'par': [[{'go': 'adam', 'to': [27, 5.4]}], [{'go': 'bride', 'to': [27, 4.2]}]]}, {'par': [[{'do': 'adam', 'a': 'Crouch_Idle', 'loop': 1}], [{'do': 'bride', 'a': 'Crouch_Idle', 'loop': 1}]]}, {'leap': [36, 0, -2], 'size': .8, 'nb': 1}, {'w': 3000}]),
    end('到你起過名字的活物那裏', 'To the creatures you have named', ('說起那些名字', 'Telling the names'), ('你把起過的名字，一個一個告訴她。', 'One by one you tell her the names you have given.'), [{'fade': 1}, {'put': {'adam': [-.5, 5, 3.1416], 'bride': [.5, 5, 3.1416]}}, {'beasts': 'gather', 'at': [0, 2], 'r': 4.4}, cam(**{'from': [4.6, 2.4, 10], 'to': [2.4, 1.8, 8.6], 'at': [0, 1, 2], 's': 8}), {'fade': 0}, {'turn': 'adam', 'at': 'f:Cow'}, {'do': 'adam', 'a': 'Interact'}, {'turn': 'bride', 'at': 'f:Deer'}, {'turn': 'adam', 'at': 'f:Deer'}, {'do': 'adam', 'a': 'Interact'}, {'do': 'bride', 'a': 'Interact'}, {'w': 1200}]),
    end('在樹下坐下來', 'To sit beneath the tree', ('樹下的二人', 'Two beneath the tree'), ('起過名字的那一天，坐在這裏的只有一個人。', 'On the day the names were given, only one sat here.'), [{'fade': 1}, {'put': {'adam': [-5.6, -15.4, .3], 'bride': [-4.4, -15.6, .1]}}, {'beasts': 'back'}, cam(**{'from': [-1, 1.6, -9], 'to': [-3.4, 1.3, -11], 'at': [-5, 1.1, -16], 's': 9}), {'fade': 0}, {'par': [[{'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}], [{'do': 'bride', 'a': 'Sitting_Idle', 'loop': 1}]]}, {'fx': 'petals', 'at': [-5, 3, -15], 'n': 20, 'r': 2, 'rep': 4, 'ev': 1300}, {'birds': 'circle', 'at': [-9, -22], 'h': 9, 'r': 8}, {'w': 4200}])]}
save('gen2', d)

# ---------------------------------------------------------------- gen3
d = load('gen3'); f = d['flow']; d['animals'] = [live('Deer', -3, -10), live('woolly-sheep', -14, -6), live('Fox', 14, -14), live('Horse_White', -20, 4)]; d['birds'] = {'at': [2, -20], 'h': 11, 'r': 15}
d['actors'] = [a for a in d['actors'] if a['k'] != 'bush'] + [{'k': 'bush', 'kind': 'bush', 'x': -13, 'z': -14, 'h': 2.5}]; d['keep'] = [[-13, -14], [-12, -9], [-16, -18], [24, 8], [13, 6]]
for a in d['actors']:
    if a['k'] == 'woman': a.update(x=6.2, z=-20.2, ry=2.4); a.pop('color', None); a['color'] = '0xcfa283'
    if a['k'] == 'sword': a.update(x=13, z=6)
def add(i, t, **k):
    b = f[i]; assert b['t'] in t, (i, b['t']); b.update(k); return b
add(0, ('goto',), show=['woman', 'serpent'])
add(1, ('read',), look=None, pre=[{'put': {'adam': [3.6, -16.4, 2.4]}}, cam(**{'to': [3.6, 1.8, -17.6], 'at': [8, 2.4, -23.2], 's': 2.5})], keep=1,
    acts={'2': [{'turn': 'woman', 'at': 'serpent'}, cam(**{'to': [9.6, 1.6, -20.2], 'at': [7.2, 1.5, -21.4], 's': 4}), {'do': 'woman', 'a': 'Idle_Talking', 's': 3.4}], '3': [{'turn': 'woman', 'at': [9, -24]}, {'do': 'woman', 'a': 'Interact'}, cam(**{'to': [5, 1.7, -17.4], 'at': [7.8, 2.6, -22.6], 's': 4}), {'glow': [9, 5, -24], 'size': 9, 's': 3, 'op': .4}]})
b = add(2, ('choose',), pre=[cam(**{'to': [3.6, 1.8, -17.6], 'at': [8, 2.2, -23.2], 's': 1.6})], keep=1)
b['opts'][0]['play'] = [cam(**{'to': [6.4, 2.5, -20.8], 'at': [8.3, 2.55, -23], 's': 2}), {'w': 2400}]
b['opts'][1]['play'] = [cam(**{'to': [8.2, 1.65, -19.2], 'at': 'woman', 's': 2}), {'turn': 'woman', 'at': [8.2, -19.2]}, {'do': 'woman', 'a': 'Idle_Talking', 's': 2.6}, {'turn': 'woman', 'at': 'serpent'}]
b['opts'][2]['play'] = [cam(**{'to': [2, 7, -2], 'at': [0, 2, -24], 's': 3}), {'glow': [-9, 6, -22], 'size': 14, 's': 4, 'op': .6}, {'glow': [-20, 4, -14], 'size': 10, 's': 4, 'op': .5}, {'glow': [18, 4, -14], 'size': 10, 's': 4, 'op': .5}, {'birds': 'cross', 'at': [-14, -20], 'h': 8, 'dir': [1, .05, .1]}, {'w': 2600}]
for q in b['opts'][:2]: q['undo'] = [cam(**{'to': [3.6, 1.8, -17.6], 'at': [8, 2.2, -23.2], 's': 1.4})]
fr = {'c': '0xb8402a', 'it': 'fruit'}
add(3, ('read',), look=None, keep=1, pre=[{'put': {'adam': [4.8, -18.4, 2.6], 'woman': [6.2, -20.2, 2.4]}}], acts={
    '4': [cam(**{'to': [6.2, 2.3, -21], 'at': [8.3, 2.5, -23], 's': 3})], '5': [cam(**{'to': [8.9, 1.9, -20.4], 'at': 'woman', 's': 5})],
    '6': [{'quiet': 1}, {'turn': 'woman', 'at': [9, -24]}, cam(**{'to': [4.3, 1.75, -20.9], 'at': [7.3, 1.5, -21.6], 's': 3}), {'go': 'woman', 'to': [7.7, -21.9], 'sp': 1}, {'turn': 'woman', 'at': [9, -24]}, {'par': [[{'do': 'woman', 'a': 'Interact'}], [{'w': 850}, {'snd': 'rustle'}, {'fx': 'leaves', 'at': [8.1, 2.3, -22.5], 'n': 8, 'r': .4}, {'hold': 'woman', **fr}]]}, {'par': [[{'do': 'woman', 'a': 'Interact'}], [{'w': 1000}, {'snd': 'crunch'}]]}, {'turn': 'woman', 'at': 'adam'}, cam(**{'to': [8.4, 1.7, -17.8], 'at': [5.8, 1.35, -19.4], 's': 3}), {'go': 'woman', 'to': [5.5, -19.3]}, {'turn': 'adam', 'at': 'woman'}, {'par': [[{'do': 'woman', 'a': 'Interact'}], [{'w': 500}, {'do': 'adam', 'a': 'Interact'}], [{'w': 1300}, {'hold': 'woman', 'it': None}, {'hold': 'adam', **fr}]]}, {'par': [[{'do': 'adam', 'a': 'Interact'}], [{'w': 1000}, {'snd': 'crunch'}]]}, {'hold': 'adam', 'it': None}]})
add(4, ('read',), keep=0, dusk=0, pre=[{'world': {'lum': .62, 'sun': .55}}, {'snd': 'gust'}, {'birds': 'flee', 'at': [7, -22], 'h': 6, 'dir': [-.6, .5, .4]}, {'beasts': 'flee', 'at': [6, -20]}, {'fx': 'leaves', 'at': [6.5, 4.6, -20.5], 'n': 60, 'r': 4, 'rep': 3, 'ev': 900}, {'put': {'adam': [4.8, -18.4], 'woman': [5.5, -19.3]}}, cam(**{'to': [8, 2, -16.4], 'at': [5.2, 1.1, -18.9], 's': 3})],
    acts={'7': [{'par': [[{'turn': 'adam', 'at': [2, -19], 's': .5}], [{'turn': 'woman', 'at': [9, -17], 's': .5}]]}, {'w': 700}, {'par': [[{'go': 'adam', 'to': [3.9, -17.6]}], [{'go': 'woman', 'to': [6.6, -18.3]}]]}, {'par': [[{'do': 'adam', 'a': 'Fixing_Kneeling', 's': 4}], [{'w': 300}, {'do': 'woman', 'a': 'Fixing_Kneeling', 's': 4}], [{'fx': 'leaves', 'at': [5.2, 1, -17.9], 'n': 10, 'r': 1, 'rep': 4, 'ev': 800}, {'snd': 'rustle'}, {'w': 1500}, {'snd': 'rustle'}]]}, {'wear': ['adam', 'woman'], 'it': 'apron'}, cam(**{'to': [6.6, 1.4, -15.4], 'at': [5.2, 1, -18], 's': 3}), {'w': 1500}]})
ap = {'wear': ['adam', 'woman'], 'it': 'apron'}
add(5, ('read',), keep=1, pre=[ap, {'put': {'adam': [-3, -13, 0], 'woman': [-4.3, -13.6, 0]}}, cam(**{'to': [-8.4, 2, -15.8], 'at': [-2.6, 1.2, -12.4], 's': 2})], acts={'8': [{'snd': 'gust'}, {'fx': 'leaves', 'at': [-3, 3.4, -14], 'n': 26, 'r': 4, 'rep': 3, 'ev': 900}, {'pillar': [16, -2]}, {'pillar': [9, -6], 's': 9}, {'par': [[{'turn': 'adam', 'at': [9, -6]}], [{'turn': 'woman', 'at': [9, -6]}]]}, {'w': 1500}]})
def hide(ax, az, wx, wz, clip, cx, end):
    crouch = 'Crouch_Idle'
    return [{'par': [[{'go': 'adam', 'to': [ax, az], 'run': 1}], [{'go': 'woman', 'to': [wx, wz], 'run': 1, 'sp': 3.4}], [cam(**{'to': cx, 'at': 'adam', 's': 3.5})]]}, {'par': [[{'turn': 'adam', 'at': [0, -8]}], [{'turn': 'woman', 'at': [0, -8]}]]}, {'par': [[{'do': 'adam', 'a': clip or crouch, 'loop': 1, 'nb': 1}], [{'do': 'woman', 'a': crouch, 'loop': 1, 'nb': 1}]]}, {'snd': 'rustle'}, {'cap': end, 'ms': 3000}, {'pillar': [ax + 5.2, az + 6], 's': 4}, {'w': 4200}]
if f[6]['t'] == 'goto':
    f[6] = {'t': 'choose', 'any': 1, 'ask': T('「就藏在園裏的樹木中」（創3:8）。你藏在哪裏？', '“hid themselves from the presence of Jehovah God among the trees of the garden” (Gen. 3:8). Where do you hide?'), 'opts': [
        {**T('大樹的後面', 'Behind the great tree'), 'play': hide(-10.6, -24.2, -9.2, -24.8, None, [-14.4, 1.6, -21.4], T('樹幹擋在你前面。光繞過樹幹，停下來了。', 'The trunk is before you. The light comes round it and stops.'))},
        {**T('矮樹叢裏', 'In the thicket'), 'play': hide(-14.2, -15.2, -13.6, -16.2, None, [-17, 1.6, -11.6], T('枝葉遮住了你。光從葉子中間透進來，停下來了。', 'The branches cover you. The light comes through the leaves and stops.'))},
        {**T('跑遠一點，伏在草裏', 'Run farther and crouch in the grass'), 'play': hide(-24, -6, -25.4, -6.6, None, [-22, 1.4, -1.8], T('你跑得很遠。光也在那裏停下來了。', 'You have run far. There too the light stops.'))}]}
f[6]['keep'] = 0
B0 = [ap, {'put': {'adam': [-12, -9, 1.2], 'woman': [-13.2, -9.7, 1.2]}}]
add(7, ('hear', 'read'), keep=1, pre=[ap, {'do': 'adam', 'a': 'Crouch_Idle', 'loop': 1}, {'pillar': [-6, -6]}, {'put': {'adam': [-12, -9, 1.2], 'woman': [-13.2, -9.7, 1.2]}}, {'do': 'woman', 'a': 'Crouch_Idle', 'loop': 1}, cam(**{'to': [-18.5, 2, -10.2], 'at': [-10.6, .9, -8.65], 's': 2})])
b = add(8, ('choose',), keep=1, pre=[])
b['opts'][0]['play'] = [{'quiet': 1}, cam(**{'to': [-10.4, 1.1, -7.2], 'at': [-12.2, .8, -9.2], 's': 3}), {'cap': T('你沒有出聲。四圍靜下來，光停在那裏，沒有離開。', 'You make no sound. All is still. The light stays there and does not leave.'), 'ms': 3800}]
b['opts'][0]['undo'] = [cam(**{'to': [-18.5, 2, -10.2], 'at': [-10.6, .9, -8.65], 's': 1.6})]
b['opts'][1]['play'] = [{'quiet': 0}, {'par': [[{'go': 'adam', 'to': [-10.6, -8.3], 'sp': 1}], [{'w': 900}, {'go': 'woman', 'to': [-11.8, -9.5], 'sp': 1}]]}, {'do': 'adam', 'a': 'Idle_Talking', 's': 2.6}]
S0 = {'put': {'adam': [-10.6, -8.3, 1.2], 'woman': [-11.8, -9.5, 1.2]}}
add(9, ('hear', 'read'), keep=1, pre=[ap, S0, {'pillar': [-5.6, -6]}, cam(**{'to': [-15, 1.9, -10.6], 'at': [-9.6, 1.2, -8.1], 's': 2})], acts={'12': [{'turn': 'adam', 'at': 'woman'}, {'do': 'adam', 'a': 'Interact'}, {'turn': 'adam', 'at': [-5.6, -6]}, cam(**{'to': [-9.4, 1.6, -10.8], 'at': 'woman', 's': 3})], '13': [{'turn': 'woman', 'at': [-5.6, -6]}, {'do': 'woman', 'a': 'Idle_Talking', 's': 2.4}, {'turn': 'woman', 'at': 'serpent'}, {'do': 'woman', 'a': 'Interact'}]})
add(10, ('hear', 'read'), keep=1, pre=[ap, S0, {'show': 'serpent'}, {'pillar': [4, -20]}, cam(**{'to': [5.4, 1.9, -19.4], 'at': [8.6, 1.7, -23.4], 's': 2})], acts={'14': [{'w': 1500}, {'shake': .8, 'amp': .07}, {'serpent': 'down', 'to': [-6, -13]}, cam(**{'to': [4.6, .75, -17.6], 'at': [6, .1, -21], 's': 3}), {'w': 2500}], '15': [cam(**{'to': [2, 1.2, -13.6], 'at': [1.4, .1, -18], 's': 6})]})
add(11, ('hear', 'read'), keep=0, pre=[ap, S0, {'pillar': [-5.6, -6]}, cam(**{'to': [-9.4, 1.6, -10.8], 'at': 'woman', 's': 2})], acts={'17': [cam(**{'to': [-7.6, 1.5, -10.4], 'at': 'adam', 's': 3})], '18': [{'thorns': [-9.4, -6.9], 'n': 16, 'r': 1.7}, {'snd': 'rustle'}, cam(**{'to': [-7.4, .9, -4.9], 'at': [-9.8, .5, -7.4], 's': 4})], '19': [{'go': 'adam', 'to': [-10.2, -7.5]}, {'par': [[{'do': 'adam', 'a': 'Fixing_Kneeling', 's': 5}], [{'w': 600}, {'fx': 'dust', 'at': [-9.7, .05, -7.2], 'n': 14, 'r': .3, 'rep': 5, 'ev': 800}], [cam(**{'to': [-7.6, 1.3, -6], 'at': 'adam', 's': 4})]]}]})
add(12, ('read',), keep=0, pre=[ap, S0, cam(**{'to': [-8.8, 1.7, -10.2], 'at': [-11.2, 1.2, -8.9], 's': 2})], acts={'20': [{'par': [[{'turn': 'adam', 'at': 'woman'}], [{'turn': 'woman', 'at': 'adam'}]]}, {'do': 'adam', 'a': 'Interact'}]})
b = add(13, ('choose',), pre=[ap, S0, cam(**{'to': [-8.2, 1.7, -6.2], 'at': [-11.2, 1, -8.9], 's': 2})])
b['opts'][0]['play'] = [{'snd': 'rustle'}, {'fx': 'leaves', 'at': [-10.6, .8, -8.3], 'n': 26, 'r': .3}, {'fx': 'leaves', 'at': [-11.8, .8, -9.5], 'n': 26, 'r': .3}, {'cap': T('葉子乾了，一片片落下來。', 'The leaves dry and fall, one by one.'), 'ms': 3000}]
b['opts'][1]['play'] = [{'pillar': [-7.4, -11.4]}, {'glow': [-11.2, 1.1, -8.9], 'size': 6, 's': 3}, {'fx': 'light', 'at': [-11.2, .3, -8.9], 'n': 60, 'r': 1}, {'w': 1200}, {'wear': ['adam', 'woman'], 'it': 'coat'}, {'par': [[{'turn': 'adam', 'at': 'woman'}], [{'turn': 'woman', 'at': 'adam'}]]}, {'w': 1600}, {'pillar': 0}]
ct = {'wear': ['adam', 'woman'], 'it': 'coat'}
add(14, ('hear', 'read'), keep=1, pre=[ct, S0, {'pillar': [-5.6, -6]}, cam(**{'to': [-15, 1.9, -10.6], 'at': [-9.6, 1.2, -8.1], 's': 2})], acts={'23': [{'par': [[{'go': 'adam', 'to': [-2, 0], 'sp': 1.7}], [{'w': 500}, {'go': 'woman', 'to': [-3.4, -.6], 'sp': 1.7}], [cam(**{'to': [-7, 3.2, 2], 'at': 'adam', 's': 5})]]}]}); f[14]['keep'] = 0
f[15]['pre'] = None; f[15].pop('pre'); f[15].pop('move', None)
add(16, ('read',), look=None, show=None, keep=1, pre=[ct, {'put': {'adam': [24, 8, -1.6], 'woman': [25, 9.5, -1.6]}}, cam(**{'from': [28, 2.3, 10.4], 'to': [27, 2.1, 9.8], 'at': [13, 2.4, 6], 's': 4})], acts={'24': [{'par': [[{'turn': 'adam', 'at': [13, 6]}], [{'turn': 'woman', 'at': [13, 6]}]]}, {'glow': [13, 6, 2.8], 'size': 9, 's': 3}, {'glow': [13, 6, 9.2], 'size': 9, 's': 3}, {'w': 1300}, {'show': 'sword'}, {'snd': 'flame'}, {'fx': 'light', 'at': [13, .4, 6], 'n': 80, 'r': 1.5}, {'w': 2500}, {'snd': 'flame'}]})
for b in (f[16],): b.pop('show', None); b.pop('look', None)
for i in (1, 3): f[i].pop('look', None)
if f[17]['t'] == 'end':
    f.insert(17, {'t': 'choose', 'any': 1, 'ask': T('園子在你身後。你往哪裏走？', 'The garden is behind you. Which way do you go?'), 'pre': [{'show': 'sword'}, ct], 'opts': [
        {**T('回頭，往園子走', 'Turn back toward the garden'), 'play': [{'par': [[{'go': 'adam', 'to': [17.6, 6.8], 'sp': 1.7}], [cam(**{'to': [22.6, 2.2, 8.4], 'at': [15.5, 1.7, 6.3], 's': 4})]]}, {'snd': 'flame'}, {'glow': [14, 2.2, 6], 'size': 9, 's': 2}, {'fx': 'light', 'at': [15.4, .4, 6.4], 'n': 70, 'r': .8}, {'shake': .7, 'amp': .06}, {'do': 'adam', 'a': 'Hit_Chest'}, {'go': 'adam', 'to': [21, 7.6], 'sp': 2.4}, {'turn': 'adam', 'at': [13, 6]}, {'cap': T('發火焰的劍四面轉動。路過不去了。', 'The flaming sword turns in every direction. The way is closed.'), 'ms': 3200}]},
        {**T('往東邊去', 'Go on to the east'), 'play': [{'par': [[{'go': 'adam', 'to': [27.4, 14], 'sp': 1.4}], [{'go': 'woman', 'to': [26.3, 15], 'sp': 1.4}], [cam(**{'to': [21, 5.5, 3], 'at': [25, 1, 12], 's': 7})]]}, {'cap': T('你們一同往前走。園子在身後，越來越遠。', 'You go on together. Behind you the garden is farther and farther away.'), 'ms': 3200}]}]})
for q, e in zip(f[6]['opts'], (T('你藏在大樹後面', 'you hid behind the great tree'), T('你藏在矮樹叢裏', 'you hid in the thicket'), T('你跑到遠處，伏在草裏', 'you ran far and crouched in the grass'))): q['echo'] = e
f[17]['opts'][0]['echo'] = T('你回過頭，往園子走', 'you turned back toward the garden'); f[17]['opts'][1]['echo'] = T('你往東邊去了', 'you went on to the east')
d['finale'] = {'ask': T('他們離開了園子。末了，你看着甚麼？', 'They have left the garden. What do you look at last?'), 'opts': [
    end('前面的路', 'The road ahead', ('往東的路', 'The road east'), ('兩個人一前一後走着，前面是要耕種的地。', 'The two walk on. Before them lies the ground they are to till.'), [ct, {'fade': 1}, {'put': {'adam': [23, 14, .3], 'woman': [21.8, 13, .3]}}, cam(**{'from': [20, 2.2, 8], 'to': [21, 4.4, 10], 'at': [25, 1, 26], 's': 9}), {'fade': 0}, {'par': [[{'go': 'adam', 'to': [25.5, 27], 'sp': 1.3}], [{'go': 'woman', 'to': [24, 26], 'sp': 1.3}], [{'w': 1500}, {'snd': 'gust'}]]}]),
    end('身後的園子', 'The garden behind', ('把守的火焰', 'The guarding flame'), ('發火焰的劍四面轉動。通往生命樹的路，有把守的了。', 'The flaming sword turns in every direction. The way to the tree of life is guarded.'), [{'fade': 1}, {'show': 'sword'}, {'world': {'lum': .4, 'sun': .2}}, cam(**{'from': [24, 2.2, 10], 'to': [20, 2, 8.4], 'at': [13, 2.4, 6], 's': 9}), {'fade': 0}, {'snd': 'flame'}, {'w': 3000}, {'snd': 'flame'}, {'fx': 'light', 'at': [13, .4, 6], 'n': 60, 'r': 1.4}, {'w': 2400}]),
    end('他們身上的衣服', 'The clothes they wear', ('皮子的衣服', 'The coats of skin'), ('風很冷。他們身上穿着神給他們作的皮衣。', 'The wind is cold. They are wearing the coats of skin that God made for them.'), [ct, {'fade': 1}, {'put': {'adam': [24, 14, 3.6], 'woman': [25.1, 14.3, 3.6]}}, {'world': {'lum': .6, 'sun': .4}}, cam(**{'from': [21, 1.6, 9.6], 'to': [22.8, 1.35, 11.6], 'at': [24.6, 1, 14.2], 's': 9}), {'fade': 0}, {'snd': 'gust'}, {'fx': 'leaves', 'at': [22, 2, 13], 'n': 24, 'r': 3, 'rep': 3, 'ev': 1200}, {'par': [[{'turn': 'adam', 'at': 'woman'}], [{'turn': 'woman', 'at': 'adam'}]]}, {'do': 'adam', 'a': 'Interact'}, {'par': [[{'do': 'adam', 'a': 'Sitting_Idle', 'loop': 1}], [{'do': 'woman', 'a': 'Sitting_Idle', 'loop': 1}]]}, {'w': 2200}])], 'undo': [{'world': {'lum': 1, 'sun': 1}}]}
save('gen3', d)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scene_new.py'), encoding='utf8').read())      # 第 5 關以後的劇本
NL = {**NS, 'NEW': NEW, 'AN_': AN}; exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scene_late.py'), encoding='utf8').read(), NL)      # 第 20–40 關
for _i, _d in NL['LATE'].items(): HIDDEN[_i] = _d['finale']['hidden']; save(_i, _d)
# 主結局（climax.py）
_c = {}; exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'climax.py'), encoding='utf8').read(), _c)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'climax_exo.py'), encoding='utf8').read(), _c)
for _i, _x in _c['CX'].items():
    _d = json.load(open(R + _i + '.json', encoding='utf8'))
    if _d.get('finale'): NL['O'] = _x.get('o', (0, 14)); _d['finale'].update(climax=NL['sh'](_x['play']), mood=_x['mood']); json.dump(_d, open(R + _i + '.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    else: print('no finale', _i)
ix = json.load(open(R + 'index.json', encoding='utf8')); ix = [q for q in ix if q['id'] not in [n['id'] for n in NEW]] + NEW
# 首頁地圖上的圖釘：緯度、經度；第三個是 1 的，經文沒有說明地點或位置不詳，只是約略標示
AT = {**{k: [34.9, 42.5, 1] for k in ('gen1', 'gen2a', 'gen2', 'gen3', 'gen4', 'gen6')}, 'gen7': [39.7, 44.3, 1], 'gen8': [39.7, 44.3, 1], 'gen11': [32.54, 44.42], 'gen12': [36.86, 39.03], 'gen12b': [29.85, 31.25, 1], 'gen13': [31.92, 35.24], 'gen14': [33.25, 35.65], 'gen15': [31.54, 35.10], 'gen16': [30.7, 34.45, 1], 'gen17': [31.54, 35.10], 'gen18': [31.54, 35.10], 'gen18b': [31.54, 35.10], 'gen19': [31.03, 35.50, 1]}
AT.update(NL['LATE_AT'])
import re as _re
BKS = '創出'; ix.sort(key=lambda q: (BKS.index(q['rz'][0]), *map(int, _re.match(r'.(\d+):(\d+)', q['rz']).groups()),))      # 照經文的次序；拼圖一卷一幅，片號跟着走
GEN = [q for q in ix if q['rz'][0] == '創']; assert len(GEN) == 50, len(GEN)
for i, q in [(k, q) for b in BKS for k, q in enumerate(q for q in ix if q['rz'][0] == b)]:
    PZ = {'創': {'of': 50, 'cols': 10}, '出': {'of': 40, 'cols': 8}}[q['rz'][0]]
    q.update(ENDS[q['id']]); q['at'] = AT[q['id']]; q['n'] = i + 1; _d = json.load(open(R + q['id'] + '.json', encoding='utf8')); _d['piece'] = {'i': i, **PZ}; open(R + q['id'] + '.json', 'w', encoding='utf8').write(json.dumps(_d, ensure_ascii=False, separators=(',', ':')) + '\n')
open(R + 'index.json', 'w', encoding='utf8').write('[\n  ' + ',\n  '.join(json.dumps(q, ensure_ascii=False) for q in ix) + '\n]\n'); print('ok', ENDS)
