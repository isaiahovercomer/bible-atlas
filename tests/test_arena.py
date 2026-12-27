"""擂台頁與場景裏的相處。  python3 -m unittest tests.test_arena"""
import json, unittest
from tests.test_scene import Scene as Base
LV = [f'gen{x}' for x in ('1', '2a', '2', '3', '4', '6', '7', '8', '11', '12', '12b', '13', '14', '15', '16', '17', '18', '18b')]


class Arena(Base):
    def go(self, url, save=None, w=360, h=640, loc='zh-TW', kit=None):
        g = self.page(viewport={'width': w, 'height': h}, locale=loc, has_touch=True); self.con = []; g.on('console', lambda m: self.con.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
        if save: g.add_init_script(f"if(!localStorage['ba.scene.v1'])localStorage['ba.scene.v1']=JSON.stringify({json.dumps(save)});localStorage['ba.scene.trial.told']='1';localStorage['ba.scene.trial']='0'")
        if kit: g.add_init_script(f"if(!localStorage['ba.arena.v1'])localStorage['ba.arena.v1']=JSON.stringify({json.dumps(kit)})")
        g.goto('http://localhost:8791/' + url); return g

    def full(self): return {'xp': 3000, 'items': {'sv_in': 5000, 'sv_gift': 1, 'ar_told': 1, 'j_noah': 1, 'ax_noah': 3000, 'm_wool': 20}, 'seen': {}, 'done': {i: {'n': 1} for i in LV}}

    def clean(self): self.assertEqual(self.con, []); self.assertEqual(self.er, [])

    def test_new_player(self):
        g = self.go('arena.html?q=low'); g.wait_for_selector('.fo'); self.assertEqual(g.locator('.fo:not(.no)').count(), 0); g.click('[data-tab=who]'); self.assertIn('點亮 0／127', g.inner_text('#page')); g.click('.pc'); g.wait_for_selector('#modal h2'); g.click('[data-m=x]')
        g.click('[data-tab=gear]'); g.click('[data-go=draw]'); self.assertIn('4.5%', g.inner_text('#page')); g.click('[data-draw="10"]'); g.wait_for_selector('.dr div'); self.assertEqual(g.locator('.dr div').count(), 10); g.click('[data-m=wear]'); g.click('[data-tab=team]'); self.assertGreater(g.locator('.sl:not(:has-text("空着"))').count(), 2); self.clean()

    def test_beat_cain_and_befriend_abel(self):
        g = self.go('arena.html?q=low&who=cain', self.full()); g.wait_for_function('ARENA.me', timeout=60000); hp = g.evaluate('ARENA.me.hp'); g.click('[data-do=hit]'); g.click('[data-do=kick]'); self.assertLess(g.evaluate('ARENA.me.hp'), hp); self.assertGreaterEqual(hp, 50)      # 很耐打
        g.evaluate('ARENA.me.hp=1'); g.click('[data-do=hit]'); g.wait_for_function('ARENA.me.lie===1', timeout=5000); g.wait_for_function('ARENA.me.lie===0&&ARENA.me.hp===ARENA.me.max', timeout=60000)           # 倒下，又起來
        g.evaluate("void ARENA.show('see','abel')"); g.wait_for_function("ARENA.me&&ARENA.me.k==='abel'", timeout=60000); g.click('[data-do=hug]'); g.wait_for_function("ARENA.S.items.g_abel_k>0", timeout=30000); g.evaluate("ARENA.S.items.g_abel_k=40;ARENA.S.items.gf_abel=20;ARENA.me.busy=0"); g.click('[data-do=ask]'); g.click('#modal [data-m=go]'); g.wait_for_function("ARENA.S.items.j_abel===1"); self.assertIn('abel', g.evaluate('ARENA.kit.team'))
        g.evaluate("void ARENA.show('see','sarai')"); g.wait_for_function("ARENA.me&&ARENA.me.k==='sarai'", timeout=60000); self.assertEqual(g.locator('[data-do=hit]').count(), 0); self.clean()

    def test_battle(self):
        g = self.go('arena.html?q=low&spd=5&auto=1', self.full(), kit={'team': ['noah'], 'wear': {}, 'auto': 1, 'mute': 1}); g.wait_for_selector('.fo'); xp = g.evaluate('ARENA.S.xp'); g.evaluate("void ARENA.battle('cain',1)"); g.wait_for_selector('#modal h2', timeout=200000); self.assertRegex(g.inner_text('#modal'), '得勝|沒有成'); self.assertGreater(g.evaluate('ARENA.S.xp'), xp); g.click('#modal .btn.go'); g.wait_for_selector('.fo'); self.clean()

    def test_battle_by_hand(self):
        g = self.go('arena.html?q=low&spd=3&l=en', self.full(), w=800, h=380, loc='en-US'); g.wait_for_selector('.fo'); g.evaluate("void ARENA.battle('adam',1)"); g.wait_for_function('ARENA.F&&ARENA.F.sel', timeout=90000); self.assertNotRegex(g.inner_text('body'), '[\u4e00-\u9fff]'); hp = g.evaluate('ARENA.F.B.them[0].hp+ARENA.F.B.them[0].sh'); g.wait_for_timeout(600)
        x, y = g.evaluate("(()=>{const r=document.querySelector('.aim i').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()"); g.mouse.click(x, y); g.wait_for_function(f'ARENA.F.B.them[0].hp+ARENA.F.B.them[0].sh<{hp}', timeout=30000); g.click('[data-b=quit]'); g.click('#modal [data-m=go]'); g.wait_for_selector('.fo', timeout=60000); self.clean()

    def test_hero(self):
        g = self.go('arena.html?q=low&tab=team', self.full()); g.click('[data-go=hero]'); g.click('[data-cls=wa]'); self.assertEqual(g.evaluate('ARENA.kit.hero.cls'), 'wa'); a = g.evaluate("ARENA.fighter('you').atk"); g.click('[data-hero=reset]'); self.assertEqual(g.evaluate('ARENA.H.spentAt(ARENA.kit)'), 0); g.click('[data-at="0:1"]'); g.click('[data-learn="1"]'); self.assertGreater(a, 60); self.assertEqual(g.evaluate("[ARENA.kit.hero.at[0],ARENA.H.skLv(ARENA.kit,1)]"), [1, 1])
        for b in g.locator('#page button:visible').all()[:30]: self.assertGreaterEqual(b.bounding_box()['height'], 43.5)
        self.assertFalse(g.evaluate('document.documentElement.scrollWidth>innerWidth')); self.clean()

    def test_road(self):
        g = self.go('arena.html?q=low&tab=road', self.full()); g.click('[data-step=enoch]'); g.wait_for_selector('.vs'); self.assertIn('＿＿', g.inner_text('.vs')); g.click('#modal .row.col button:not([data-m=enoch])'); self.assertEqual(g.locator('#modal [disabled]').count(), 1); g.click('#modal [data-m=enoch]'); g.wait_for_selector('.mt'); self.assertIn('以諾', g.inner_text('.vs')); g.click('#modal [data-m=see]'); g.wait_for_function("ARENA.me&&ARENA.me.k==='enoch'", timeout=60000)
        self.assertEqual(g.locator('[data-do=hit]').count(), 0); g.click('[data-do=info]'); g.click('#modal .vv'); g.wait_for_selector('#modal .vs'); g.click('#modal [data-m=x]'); g.wait_for_selector('#modal .five'); g.click('#modal [data-m=x]'); self.clean()

    def test_daily_and_gear(self):
        sv = self.full(); sv['items'].update({'e_a7': 2, 'e_b1': 9, 'e_b2': 2, 'm_stone': 9, 'm_wood': 9, 'm_flour': 9, 'm_pitch': 9, 'm_water': 9}); g = self.go('arena.html?q=low&tab=day', sv); g.click('[data-sign]'); g.click('#modal [data-m=x]'); self.assertTrue(g.locator('[data-sign]').is_disabled())
        g.click('[data-send]'); g.wait_for_selector('#modal'); g.click('#modal [data-m="0"]') if g.locator('#modal [data-m="0"]').count() else g.click('#modal [data-m=x]')
        if g.locator('#modal [data-m=noah]').count(): g.click('#modal [data-m=noah]'); g.click('#modal [data-m="!"]'); self.assertEqual(g.evaluate('ARENA.kit.go.length'), 1)
        g.click('[data-tab=gear]'); g.click('[data-gear=a7]'); g.click('#modal [data-m=up]'); g.wait_for_function("ARENA.S.items.gl_a7===2"); g.click('#modal [data-m=re]'); g.wait_for_function('ARENA.kit.af.a7.length===2'); g.click('#modal [data-m=x]'); g.click('[data-fuse="0"]'); g.wait_for_selector('#modal .need'); g.click('#modal [data-m=x]'); self.assertEqual(g.evaluate('ARENA.S.items.eu_b1+(ARENA.S.items.eu_b2||0)'), 4); self.clean()

    def test_climb_four(self):
        sv = self.full(); sv['xp'] = 12000; sv['items'].update({'j_abel': 1, 'j_eve': 1, 'ax_abel': 9000, 'ax_eve': 9000}); g = self.go('arena.html?q=low&spd=6&auto=1', sv, kit={'team': ['noah', 'abel', 'eve'], 'wear': {}, 'auto': 1, 'mute': 1}); g.click('[data-climb]'); g.wait_for_function('ARENA.F'); self.assertEqual(g.evaluate('ARENA.F.B.us.length'), 4); g.wait_for_selector('#modal h2', timeout=200000); self.assertIn('得勝', g.inner_text('#modal')); self.assertEqual(g.evaluate('ARENA.H.climbOf(ARENA.S,Date.now())'), 1); self.clean()

    def test_in_the_scene(self):
        g = self.go('scene.html?s=gen4&q=low&b=1', self.full()); g.wait_for_function('window.SCENE&&SCENE.P.free', timeout=90000); g.wait_for_timeout(1500)
        pos = g.evaluate("(()=>{SCENE.ACT.cain.g.visible=true;const o=SCENE.ACT.cain.g.position,P=SCENE.P;P.x=o.x;P.z=o.z+3;P.yaw=0;P.pitch=0;return 1})()"); g.wait_for_timeout(900)
        p = g.evaluate("(()=>{const v=SCENE.ACT.cain.g.position.clone();v.y+=1;v.project(SCENE.cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})()"); g.mouse.click(*p); g.wait_for_selector('#social [data-s=hit]', timeout=20000); self.assertIn('該隱', g.inner_text('#social'))
        for b in g.locator('#social button').all(): self.assertGreaterEqual(b.bounding_box()['height'], 44)
        g.evaluate("window.T=setInterval(()=>{const b=document.querySelector('#social [data-s=hit]');if(b&&Math.abs(SCENE.ACT.cain.g.rotation.x)<.01)b.click();else clearInterval(T)},60)")
        g.wait_for_function('Math.abs(SCENE.ACT.cain.g.rotation.x)>1', timeout=30000); g.wait_for_function('Math.abs(SCENE.ACT.cain.g.rotation.x)<.01', timeout=60000); self.clean()


    def test_stories(self):
        sv = self.full(); sv['items']['g_abram_k'] = 30; g = self.go('arena.html?q=low&who=abram', sv); g.wait_for_function('ARENA.me', timeout=60000); self.assertIn('new', g.get_attribute('[data-do=story]', 'class')); g.click('[data-do=story]'); self.assertIn('走慣了的人', g.inner_text('#modal')); g.click('#modal [data-m="2"]'); g.wait_for_selector('#modal .need'); g.click('#modal [data-m=x]')
        self.assertEqual(g.evaluate("[ARENA.S.items.st_abram_0,ARENA.H.love(ARENA.S,'abram'),ARENA.S.items.m_wool]"), [2, 36, 23]); g.click('[data-do=story]'); self.assertIn('好感到 60', g.inner_text('#modal')); self.clean()

    def test_do_not_look_back(self):
        g = self.go('scene.html?s=gen19&q=low&b=11', self.full()); g.wait_for_function('window.SCENE&&SCENE.P.free&&SCENE.goal', timeout=90000); self.assertEqual(g.evaluate('SCENE.goal.z'), 43); g.wait_for_timeout(700)
        g.evaluate('SCENE.P.z=30;SCENE.P.yaw=0'); g.wait_for_function("+document.querySelector('#salt').style.opacity>.5", timeout=20000); g.wait_for_function('SCENE.RUN.flags.looked===1&&SCENE.P.z<18&&SCENE.P.free', timeout=30000)      # 回頭看：從頭再跑
        g.evaluate('SCENE.P.yaw=Math.PI;SCENE.P.z=42'); g.wait_for_function('!SCENE.goal', timeout=30000); self.clean()


for n in dir(Base):
    if n.startswith('test_'): setattr(Arena, n, None)
del Base
if __name__ == '__main__': unittest.main()
