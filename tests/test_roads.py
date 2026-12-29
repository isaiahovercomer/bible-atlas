"""每一條歧路、兩種下場都演一遍：不可以出錯，演完場景要還原。  python3 -m unittest tests.test_roads   （只跑一關：ROADS=gen4）"""
import json, os, unittest
from tests.test_scene import Scene, ROOT
IDS = [q['id'] for q in json.load(open(os.path.join(ROOT, 'site/scenes/index.json'), encoding='utf8'))]; ONLY = os.environ.get('ROADS', '').split()
JS = """async i => { document.querySelector('#card').style.display='none'; const d=SCENE.SC, bad=[]; let n=0; const all=[]; for (const [a,b] of [...(d.flow||[]),(d.beats||{}).pick||{}].entries()) for (const [j,o] of (b.opts||b.parts||[]).entries()) if (o.road) all.push([a+'.'+j,o]);
  const st = () => JSON.stringify([Object.entries(SCENE.ACT).sort((p,q)=>p[0]<q[0]?-1:1).map(([k,o])=>[k,o.g.visible&&k!=='adam',o.g.position.toArray().map(v=>+v.toFixed(2))]), SCENE.beasts.map(b=>b.g.visible), SCENE.P.x, SCENE.P.z, SCENE.world.to.lum, SCENE.world.to.deep, SCENE.ST.brambles.length]);
  SCENE.P.lock = { pos: SCENE.cam.position.clone(), at: SCENE.cam.position.clone().setY(0) }; for (const b of SCENE.beasts) { b.roam=0; b.to=null; } await new Promise(r=>setTimeout(r,300));
  for (const [id,o] of all) for (let f=0; f<o.road.fates.length; f++) { const s0=st(), e0=(window.ERRS||[]).length; try { await SCENE.ROADS.lost(o,id,'x',f); n++; } catch(e) { bad.push(id+' '+o.zh+' '+f+': '+e.stack.slice(0,200)); } if (st()!==s0) bad.push(id+' '+o.zh+' '+f+' 沒有還原 '+s0.slice(0,300)+' / '+st().slice(0,300)); }
  return [n, bad]; }"""


class Roads(Scene): pass


def one(i):
    def f(self):
        g = self.page(viewport={'width': 240, 'height': 420}, locale='zh-TW'); con = []; g.on('console', lambda m: con.append(m.text[:300]) if m.type == 'error' and 'load resource' not in m.text else None); g.set_default_timeout(900000)
        g.goto(f'http://localhost:8791/scene.html?q=low&spd=12&s={i}&b=99' if i != 'gen2' else 'http://localhost:8791/scene.html?q=low&spd=12&s=gen2&b=9'); g.wait_for_function('window.SCENE', timeout=90000)
        n, bad = g.evaluate(JS, i); self.assertEqual(bad, []); self.assertEqual(con, []); self.assertEqual(self.er, []); d = json.load(open(os.path.join(ROOT, f'site/scenes/{i}.json'), encoding='utf8')); self.assertEqual(n, d.get('lost', 0)); self.assertGreater(n, 3)
    return f


for k in [k for k in dir(Scene) if k.startswith('test_')]: setattr(Roads, k, None)
for i in IDS:
    if not ONLY or i in ONLY: setattr(Roads, f'test_{i}', one(i))
del Scene
if __name__ == '__main__': unittest.main()
