"""每一關從頭「只看故事」走到結局；再把每個選項和每個結局的演出都演一遍，不可以出錯。  python3 -m unittest tests.test_scene_plays"""
import json, os, unittest
from tests.test_scene import Scene, ROOT
IDS = [q['id'] for q in json.load(open(os.path.join(ROOT, 'site/scenes/index.json'), encoding='utf8'))]
ALL = """async () => { document.querySelector('#card').style.display='none'; const S=SCENE.ST, d=await fetch('scenes/ID.json').then(r=>r.json()), bad=[]; let n=0; if (d.dry) await S.play([{cam:{to:[1,1.8,19],at:[0,1,14],s:.1}}]);
  const go = async (w,c) => { try { await S.play(c||[]); n++; } catch(e) { bad.push(w+': '+e.message); } };
  for (const [i,b] of (d.flow||[]).entries()) if (b.opts) { await go(i+'.pre',b.pre); for (const [j,o] of b.opts.entries()) { await go(i+'.'+j,o.play); await go(i+'.'+j+'.undo',o.undo||b.undo); } await go(i+'.post',b.post); }
  for (const b of [...(d.flow||[]), ((d.beats||{}).say)||{}]) for (const [v,m] of Object.entries(b.moments||{})) { for (const [j,o] of m.opts.entries()) await go('m'+v+'.'+j,o.play); if (m.idle) await go('m'+v+'.x',m.idle.play); }
  for (const [j,o] of [...d.finale.opts,...d.finale.hidden].entries()) { await go('end.'+j,o.play); await go('end.undo',d.finale.undo); } return [n,bad]; }"""


class Plays(Scene):
    def start(self, q):
        g = self.page(viewport={'width': 320, 'height': 560}, locale='zh-TW', has_touch=True); self.con = []
        g.on('console', lambda m: self.con.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
        g.goto('http://localhost:8791/scene.html?q=low&' + q); g.wait_for_function('window.SCENE', timeout=90000); return g


def story(i):
    def f(self):
        g = self.start(f's={i}&spd=6&auto=1'); g.wait_for_selector('#card h1'); g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.wait_for_selector('#card .fin', timeout=400000); t = g.inner_text('#card'); self.assertRegex(t, '這一趟的結局|隱藏的結局'); self.assertIn('看別的結局', t); self.assertIn('回首頁', t); nx = g.get_attribute('#card .tools.end .go', 'href'); self.assertRegex(nx, r'scene\.html\?s=(gen|exo)'); self.assertEqual(nx.split('s=')[1], (IDS + IDS[:1])[IDS.index(i) + 1]); self.assertEqual(g.locator('#card .fin li').count(), 5); self.assertIn('看別的結局', t)
        s = json.loads(g.evaluate("localStorage.getItem('ba.scene.v1')")); self.assertIn(i, s['done']); self.assertEqual(sum(k.startswith(f'{i}.end.') for k in s['seen']), 1)
        g.wait_for_timeout(450); g.click('#card [data-a=other]'); g.wait_for_selector('#card .tools.col button', timeout=90000); g.wait_for_timeout(450); g.locator('#card .tools.col button').nth(1).click()      # 看別的結局
        g.wait_for_selector('#card .fin', timeout=120000); self.assertEqual(g.locator('#card .fin li.on').count(), 2); self.assertEqual(self.con, []); self.assertEqual(self.er, [])
    return f


def roads(i):
    def f(self):
        g = self.start(f's={i}&spd=12&b=99' if i != 'gen2' else 's=gen2&spd=12&b=9'); g.set_default_timeout(500000); n, bad = g.evaluate(ALL.replace('ID', i)); self.assertEqual(bad, []); self.assertGreater(n, 3); self.assertEqual(self.con, [])
    return f


for k in [k for k in dir(Scene) if k.startswith('test_')]: setattr(Plays, k, None)
for i in IDS: setattr(Plays, f'test_story_{i}', story(i)); setattr(Plays, f'test_roads_{i}', roads(i))
del Scene
if __name__ == '__main__': unittest.main()
