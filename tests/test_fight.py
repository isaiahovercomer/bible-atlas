"""試煉：說明卡、出手、撿到武器、倒下再起、繞過去、關掉、背包。  python3 -m unittest tests.test_fight"""
import json, unittest
from tests.test_scene import Scene as Base
HOOK = "window.FIGHT_TEST=(F,a)=>{window.FF=F;window.FA=a}"


class Fight(Base):
    def go(self, q, save=None, told=True, trial=None, size=(360, 640), loc='zh-TW'):
        g = self.page(viewport={'width': size[0], 'height': size[1]}, locale=loc, has_touch=True); self.con = []
        g.on('console', lambda m: self.con.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
        js = HOOK + (";localStorage['ba.scene.trial.told']='1'" if told else '') + (f";localStorage['ba.scene.trial']='{trial}'" if trial is not None else '')
        if save: js += f";if(!localStorage['ba.scene.v1'])localStorage['ba.scene.v1']=JSON.stringify({json.dumps(save)})"
        g.add_init_script(js); g.goto('http://localhost:8791/scene.html?q=low&' + q); g.wait_for_function('window.SCENE', timeout=90000); return g

    def clean(self): self.assertEqual(self.con, []); self.assertEqual(self.er, [])

    def test_first_time_and_pick_up(self):
        g = self.go('s=gen4&b=1', told=False); g.wait_for_selector('#card .v', timeout=90000); t = g.inner_text('#card')
        self.assertIn('我們並不是與血肉之人摔跤', t); self.assertIn('經文沒有這樣記載', t); g.wait_for_timeout(450); g.click('#card [data-a=x]')
        g.wait_for_function('window.FF&&FF.on&&FF.foes.length===2', timeout=60000); self.assertTrue(g.is_visible('#fight .big')); self.assertFalse(g.is_visible('#go2'))
        for s in ('.big', '[data-f=dodge]', '[data-f=skip]'):
            b = g.locator('#fight ' + s).bounding_box(); self.assertGreaterEqual(b['height'], 42); self.assertLessEqual(b['x'] + b['width'], 360)
        sp = g.evaluate('FF.sp'); g.locator('#fight .big').dispatch_event('pointerdown'); self.assertLess(g.evaluate('FF.sp'), sp)
        xp = g.evaluate('SCENE.S.xp'); g.evaluate("FF.foes.forEach(o=>o.hp=1);window.T=setInterval(()=>FA.attack(),200)")
        g.wait_for_function('FF.kills===2', timeout=60000); g.evaluate('clearInterval(T)'); g.wait_for_function(f'SCENE.S.xp>{xp}', timeout=30000)
        g.wait_for_function("document.querySelector('#prompt').textContent.includes('牧人的杖')", timeout=30000)       # 地上的杖
        g.evaluate('SCENE.P.x-=Math.sin(SCENE.P.yaw)*3.4;SCENE.P.z-=Math.cos(SCENE.P.yaw)*3.4'); g.wait_for_function("SCENE.S.items.w_staff===1", timeout=30000)
        g.wait_for_function('!FF.on', timeout=30000); self.assertFalse(g.is_visible('#fight')); g.wait_for_timeout(600)
        if not g.evaluate("getComputedStyle(document.querySelector('#card')).display!=='none'&&!!document.querySelector('#card .bag')"): g.click('#hud [data-h=bag]')
        g.wait_for_selector('#card .bag'); self.assertIn('牧人的杖', g.inner_text('#card')); self.clean()

    def test_fall_then_go_round(self):
        g = self.go('s=gen13&b=6'); g.wait_for_function('window.FF&&FF.on&&FF.foes.length', timeout=60000); hp = g.evaluate('FF.foes.map(o=>o.max/o.T.hp)[0]')
        g.evaluate('FF.hp=1;FF.foes.forEach(o=>{o.cd=0;o.x=SCENE.P.x+1;o.z=SCENE.P.z+1;o.T={...o.T,wind:.2}})')
        g.wait_for_function('FF.falls===1&&!FF.down&&FF.foes.length>0', timeout=60000); self.assertEqual(g.evaluate('FF.hp'), g.evaluate('FF.max'))   # 站起來，血量補滿，對手弱一點
        self.assertLess(g.evaluate('FF.foes.map(o=>o.max/o.T.hp)[0]'), hp); g.locator('#fight [data-f=skip]').dispatch_event('pointerdown'); g.wait_for_function('!FF.on&&!FF.foes.length', timeout=30000); self.assertFalse(g.is_visible('#fight')); self.clean()

    def test_turned_off(self):
        g = self.go('s=gen4'); g.wait_for_selector('#card .trial'); self.assertIn('開', g.inner_text('#card .trial b')); g.wait_for_timeout(450); g.click('#card .trial'); g.wait_for_selector('#card .trial[aria-pressed=false]'); self.clean()
        g = self.go('s=gen4&b=1', trial=0); g.wait_for_timeout(5000); self.assertTrue(g.evaluate('!window.FF')); self.clean()
        g = self.go('s=gen17'); g.wait_for_selector('#card h1'); self.assertEqual(g.locator('#card .trial').count(), 0); self.clean()       # 神顯現的關卡沒有對手

    def test_every_wave(self):
        plan = {'gen4': 2, 'gen6': 2, 'gen7': 2, 'gen8': 1, 'gen11': 2, 'gen12': 2, 'gen12b': 2, 'gen13': 2, 'gen14': 2, 'gen16': 1, 'gen18': 1}; src = open('site/scene-fight.js', encoding='utf8').read()
        import re; rows = dict(re.findall(r'(\w+): \[([\d, ]+)\]', re.search(r'PLAN = \{(.*?)\};', src).group(1))); self.assertEqual({k: len(v.split(',')) for k, v in rows.items()}, plan)
        for k, v in rows.items():
            flow = json.load(open(f'site/scenes/{k}.json', encoding='utf8'))['flow']
            for i in v.split(','):
                with self.subTest(k=k, i=i):
                    g = self.go(f's={k}&b={int(i)}', loc='en-US'); g.wait_for_function('window.FF&&FF.on&&FF.foes.length>1', timeout=90000); self.assertNotRegex(g.inner_text('#fight'), '[\u4e00-\u9fff]'); g.evaluate('FF.skip=1'); g.wait_for_function('!FF.on', timeout=30000); g.wait_for_timeout(1500); self.clean(); g.context.close()


for n in dir(Base):       # 只跑這裏的，不重跑第一關的
    if n.startswith('test_'): setattr(Fight, n, None)
del Base
if __name__ == '__main__': unittest.main()
