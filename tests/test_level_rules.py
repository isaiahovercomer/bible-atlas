"""設計原則裏能用程式檢查的部分（docs/LEVEL-DESIGN.md）。新的關卡過不了就還不算完成。  python3 tests/test_level_rules.py"""
import glob, json, os, unittest
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = {d['id']: d for d in (json.load(open(f, encoding='utf8')) for f in sorted(glob.glob(ROOT + '/site/scenes/*.json')) if not f.endswith('index.json'))}
MOVES = {'cam', 'go', 'do', 'bto', 'put', 'fx', 'prop', 'world', 'glow', 'beasts', 'turn', 'thorns', 'birds', 'lie', 'slide', 'pillar', 'streams'}


def flags(o, out):
    if isinstance(o, list): [flags(x, out) for x in o]
    elif isinstance(o, dict):
        if isinstance(o.get('flag'), str): out.add(o['flag'])
        [flags(x, out) for x in o.values()]
    return out


def acted(c): return any(MOVES & set(q) or ('par' in q and any(acted(x) for x in q['par'])) or ('then' in q and (acted(q['then'] or []) or acted(q.get('else') or []))) for q in c or [])


class Rules(unittest.TestCase):
    def each(self, f):
        for i, d in S.items():
            with self.subTest(i): f(i, d)

    def test_hands_on(self):      # 原則一：經文不可連續過六節以上，玩的人卻沒有事作
        def f(i, d):
            run = 0
            for b in d.get('flow', []):
                if b['t'] in ('read', 'hear'):
                    for v in b['v']: run += 1; self.assertLessEqual(run, 6, (b['t'], v)); run = 0 if str(v) in b.get('moments', {}) else run
                elif b['t'] != 'play': run = 0
        self.each(f)

    def test_moments(self):       # 原則二：至少兩處在經文進行中觸發的選擇
        self.each(lambda i, d: self.assertGreaterEqual(sum(len(b.get('moments', {})) for b in d.get('flow', []) + [d.get('beats', {}).get('say', {})]), 2))

    def test_every_road_is_acted(self):      # 原則三：每個選項都演出來，不是只有一句話
        def f(i, d):
            for b in d.get('flow', []) + [d.get('beats', {}).get('say', {})]:
                for m in b.get('moments', {}).values():
                    for o in m['opts']: self.assertTrue(o['play'] and any('cap' in q for q in o['play']), o['zh'])
                for o in b.get('opts', []): self.assertTrue(o.get('ok') or acted(o.get('play')) or o.get('warn'), o['zh'])
            for o in d['finale']['opts'] + d['finale']['hidden']: self.assertTrue(acted(o['play']), o['zh'])
        self.each(f)

    def test_endings(self):       # 原則四、五：三種看得見的結局、兩種隱藏的；隱藏的要由途中的舉動引出，而且有謎語
        def f(i, d):
            self.assertGreaterEqual(len(d['finale']['opts']), 3); self.assertGreaterEqual(len(d['finale']['hidden']), 2); have = flags(d, set()) | {'still', 'erred', 'gentle', 'chased'}
            for o in d['finale']['hidden']: self.assertTrue(o['riddle']['zh'] and o['riddle']['en']); self.assertTrue(o['need']); self.assertLessEqual(set(o['need']), have)
            t = [o['title']['zh'] for o in d['finale']['opts'] + d['finale']['hidden']]; self.assertEqual(len(t), len(set(t)))
        self.each(f)

    def test_lengths(self):       # 原則八：手機上一眼看完
        def f(i, d):
            for b in d.get('flow', []) + [d.get('beats', {}).get('say', {})]:
                for m in b.get('moments', {}).values(): self.assertLessEqual(len(m['ask']['zh']), 28); [self.assertLessEqual(len(o['zh']), 16, o['zh']) for o in m['opts']]
            for o in d['finale']['opts'] + d['finale']['hidden']: self.assertLessEqual(len(o['say']['zh']), 56, o['say']['zh'])
        self.each(f)

    def test_cues_exist(self):    # 劇本裏寫的粒子、道具、手裏的東西、人物，程式裏都要有；寫錯一個字，那條路就會演到一半斷掉
        import re
        act, props, paint = (open(f'{ROOT}/site/{n}', encoding='utf8').read() for n in ('scene-act.js', 'scene-props.js', 'rules/paint.js'))
        i = act.index('const FX = {'); fx = set(re.findall(r'^    (\w+)\(p,', act[i:], re.M)); kinds = set(re.findall(r'\bK\.(\w+) = ', props)); things = set(re.findall(r"k === '(\w+)'", props)) | {'fruit'}
        looks = {l.split(' ')[0] for l in paint.split('`')[1].split('\n')} | {f[:-4] for f in os.listdir(ROOT + '/site/people')} | {'hero'}
        def f(i, d):
            ids = {a['k'] for a in d.get('actors', [])} | {'adam', 'woman', 'bride'}
            def walk(o, who):
                if isinstance(o, list): [walk(x, who) for x in o]
                if not isinstance(o, dict): return
                if 'fates' in o:
                    for k, v in o.get('cast', {}).items():
                        if isinstance(v, dict): self.assertIn(v['kind'], kinds, (o['title']['zh'], k))
                        elif v[0] == '#': self.assertIn(v[1:], kinds, (o['title']['zh'], k))
                        elif v[0] != '*': self.assertIn(v.split('*')[0], looks, (o['title']['zh'], k))
                    who = who | set(o.get('cast', {}))
                if isinstance(o.get('fx'), str): self.assertIn(o['fx'], fx)
                if o.get('hold') and isinstance(o.get('it'), str): self.assertIn(o['it'], things)
                if isinstance(o.get('dress'), str): self.assertIn(o['as'], looks)
                for c in ('go', 'do', 'turn', 'hold', 'bow', 'fall', 'talk', 'lie', 'slide', 'prop', 'show', 'hide', 'put'):
                    if c in o and 'zh' not in o:
                        for k in (o[c] if isinstance(o[c], (list, dict)) else [o[c]]):
                            if isinstance(k, str): self.assertIn(k, who, (c, o))
                for v in o.values(): walk(v, who)
            walk(d.get('flow', []) + [d['finale']], ids)
            for a in d.get('actors', []):
                if a.get('as'): self.assertIn(a['as'], looks, a['k'])
        self.each(f)


if __name__ == '__main__': unittest.main()
