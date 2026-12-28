"""走進現場第一關（創二18–25）：起名、尋找配偶、取肋骨的支線、收集、背包、結局與記錄。自帶 http server；模型改由本機 scene-assets/ 供應。"""
import json, os, subprocess, sys, time, unittest
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POS = "(i=>{const b=SCENE.beasts[i],v=b.g.position.clone();v.y+=.5*b.g.userData.h;v.project(SCENE.cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})"


def local_assets(route):
    f = os.path.join(ROOT, 'scene-assets', route.request.url.rsplit('/', 1)[1])
    route.fulfill(path=f, content_type='model/gltf-binary', headers={'access-control-allow-origin': '*'})


class Scene(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.srv = subprocess.Popen([sys.executable, os.path.join(ROOT, 'tests/serve.py'), '8791'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
        cls.p = sync_playwright().start()
        cls.b = cls.p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])

    @classmethod
    def tearDownClass(cls):
        cls.b.close(); cls.p.stop(); cls.srv.kill()

    def page(self, **kw):
        c = self.b.new_context(**kw); self.addCleanup(c.close);      # 不關掉的頁面會繼續繪圖，拖慢後面的測試
        c.route('**/scene-assets/*', local_assets); g = c.new_page()
        self.er = []; g.on('pageerror', lambda e: self.er.append(str(e))); g.on('console', lambda m: self.er.append(m.text[:200]) if m.type == 'error' and 'Security Policy' in m.text else None); return g

    def test_picture(self):                                                                                       # 一鍵截圖：3D 畫面不是空白，截圖時演出停住
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True); g.goto('http://localhost:8791/scene.html?s=gen8&q=low&auto=1&b=2'); g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('.shotb.fl:visible', timeout=90000); g.wait_for_timeout(1500); g.click('.shotb.fl'); g.wait_for_selector('#shot img', timeout=90000)
        n = g.evaluate("(async()=>{const i=document.querySelector('#shot img');await i.decode();const c=document.createElement('canvas');c.width=40;c.height=60;const x=c.getContext('2d');x.drawImage(i,0,0,40,60);const d=x.getImageData(0,0,40,50).data,s=new Set();for(let k=0;k<d.length;k+=4)s.add((d[k]>>4)+','+(d[k+1]>>4)+','+(d[k+2]>>4));return s.size})()"); self.assertGreater(n, 25)
        t = g.inner_text('#cap'); g.wait_for_timeout(6000); self.assertEqual(g.inner_text('#cap'), t); g.screenshot(path='/tmp/c_scene.png'); g.click('#shot [data-k=x]'); self.assertEqual(self.er, [])

    def test_whole_scene(self):
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True)
        g.goto('http://localhost:8791/scene.html?q=low&spd=4'); g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('#card h1')
        self.assertIn('創2:18–25', g.inner_text('#card')); g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.wait_for_selector('#vp p'); self.assertIn('那人獨居不好', g.inner_text('#vp'))       # 經文取自原文聖經資料
        g.wait_for_function("document.querySelector('#vp').classList.contains('min')", timeout=90000)   # 經文框幾秒後自己收起
        g.click('#vp .vh'); self.assertFalse(g.evaluate("document.querySelector('#vp').classList.contains('min')"))   # 點一下再打開
        g.evaluate('(()=>{const p=SCENE.items[0].g.position;SCENE.P.x=p.x-3.5;SCENE.P.z=p.z})()')        # 走到河邊：先看見河
        g.wait_for_function("SCENE.S.seen['gen2.river']===1", timeout=90000); self.assertIn('創2:10', g.inner_text('#vp')); g.wait_for_timeout(600)
        g.evaluate('SCENE.P.x+=3')                                                           # 再走近：撿到金子
        g.wait_for_function('SCENE.S.items.gold===1', timeout=90000)
        self.assertIn('金子', g.inner_text('#toast')); self.assertIn('創2:11', g.inner_text('#vp'))
        g.click('#hud [data-h=bag]'); g.wait_for_selector('#card .bag svg'); g.wait_for_timeout(450)       # 背包
        t = g.inner_text('#card'); self.assertIn('背包', t); self.assertNotIn('揹', g.inner_text('body')); self.assertIn('金子', t); self.assertIn('創世記 0/40', t)
        self.assertTrue(g.evaluate("document.fonts.check('20px \"BTM Kai\"','背包為')&&[...document.fonts].filter(f=>f.status==='loaded').length>=2"))   # 典雅的字型有載入
        self.assertEqual(g.locator('#card .lv a').count(), len(json.load(open(os.path.join(ROOT, 'site/scenes/index.json'), encoding='utf8')))); self.assertEqual(g.locator('#card .lv a.on').count(), 0)   # 關卡圖鑑：還沒走過的是灰的
        self.assertEqual(g.locator('#card svg #pzc rect').count(), 0); g.click('#card [data-a=x], #card [data-a=retry]')
        g.evaluate('SCENE.P.z=11.5;SCENE.P.x=0;SCENE.P.yaw=0;SCENE.P.pitch=-.03')                          # 走到光那裏
        g.wait_for_function("document.querySelector('#prompt').textContent.includes('起名')", timeout=90000)
        for i in range(8):                                                                   # 給八隻活物起名，第一隻自己取
            x, y = g.evaluate(POS + f'({i})'); g.touchscreen.tap(x, y); g.wait_for_selector('#card #nm'); g.wait_for_timeout(450)
            if i == 0:
                g.fill('#nm', '大牛'); g.click('#card [data-a=ok]')
            else:
                g.click('#card [data-a=sug]')
            g.wait_for_timeout(250)
        self.assertIn('大牛', g.inner_text('#labels'))
        g.wait_for_function("document.querySelector('#prompt').textContent.includes('有沒有')", timeout=90000)
        for n, i in enumerate((1, 4)):                                                       # 試兩隻：演一段想像支線，再問要不要重選
            x, y = g.evaluate(POS + f'({i})'); g.touchscreen.tap(x, y)
            g.wait_for_selector('#card .fate, #card [data-a=retry]', timeout=150000); g.wait_for_timeout(450)
            self.assertIn('聖經不是這樣記載', g.inner_text('#card'))
            if n == 0:
                g.click('#card [data-a=hint]'); g.wait_for_timeout(500)                      # 看提示
            g.click('#card [data-a=x], #card [data-a=retry]'); g.wait_for_timeout(900)
        g.click('#prompt button')
        g.wait_for_function("document.querySelector('#vp').textContent.includes('沒有找到')", timeout=90000)
        g.wait_for_selector('#labels button', timeout=90000); g.wait_for_timeout(1700)        # 沉睡：四個部位
        self.assertEqual(g.locator('#labels button').count(), 4)
        g.locator('#labels button', has_text='頭').evaluate('e=>e.click()')                                    # 選錯：醒來仍是獨自一人
        g.wait_for_selector('#card .fate, #card [data-a=retry]', timeout=150000); g.wait_for_timeout(450); self.assertIn('聖經不是這樣記載', g.inner_text('#card')); g.click('#card [data-a=x], #card [data-a=retry]')
        g.wait_for_timeout(4500); g.locator('#labels button', has_text='肋骨').evaluate('e=>e.click()')
        g.wait_for_selector('#card .tag.ok', timeout=90000); g.wait_for_timeout(450); self.assertIn('一條肋骨', g.inner_text('#card')); g.click('#card [data-a=next]')
        g.wait_for_function("document.querySelector('#card h1')?.textContent.includes('創2:18–25')", timeout=120000); self.assertIn('走錯的路', g.inner_text('#card .fin')); self.assertIn('隱藏的結局', g.inner_text('#card .fin'))      # 找錯三次以上，隱藏的結局自己出來   # 結局
        t = g.inner_text('#card'); self.assertIn('骨中的骨', t); self.assertIn('回首頁', t); self.assertIn('得到一片拼圖', t)
        g.click('#card [data-a=bag]'); g.wait_for_selector('#card .lv a.on'); self.assertEqual(g.locator('#card .lv a.on').count(), 1)   # 走過的關卡變彩色，拼圖那一片也是
        self.assertEqual(g.locator('#card svg #pzc rect').count(), 1); g.screenshot(path='/tmp/shots/bag.jpg', type='jpeg', quality=70)
        s = g.evaluate("JSON.parse(localStorage.getItem('ba.scene.v1'))")                    # 記錄存在裝置上
        self.assertEqual(s['done']['gen2']['i'], 2); self.assertEqual(s['done']['gen2']['b'], 'Gen'); self.assertEqual(s['done']['gen2']['n'], 1); self.assertEqual(s['done']['gen2']['hints'], 1); self.assertGreaterEqual(s['xp'], 120)
        self.assertEqual(self.er, [])

    def test_tree_warning(self):
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True)
        g.goto('http://localhost:8791/scene.html?q=low&spd=4'); g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('#card h1'); g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.evaluate('SCENE.P.x=9;SCENE.P.z=-17')                                              # 走近善惡知識樹：先有提示
        g.wait_for_function("document.querySelector('#hint').textContent.length>0", timeout=90000)
        g.evaluate('SCENE.P.x=9;SCENE.P.z=-21.5'); g.wait_for_selector('#card .tag.warn, #card .fate', timeout=90000); g.wait_for_timeout(450)
        self.assertIn('創2:17', g.inner_text('#card')); g.click('#card [data-a=yes]')         # 喫了：另一種結局，然後回到園中
        g.wait_for_selector('#card [data-a=back]', timeout=90000); g.wait_for_timeout(450); self.assertIn('必定死', g.inner_text('#card')); g.click('#card [data-a=x], #card [data-a=back]')
        g.wait_for_function('SCENE.P.free&&Math.abs(SCENE.P.x)<1', timeout=90000); self.assertTrue(g.evaluate("!!SCENE.S.seen['gen2.know']"))
        self.assertEqual(self.er, [])

    def test_account(self):
        import json
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True); sent = []; st = {'in': False}
        def api(route):
            u = route.request.url.split('/api/')[1]
            if u == 'auth/me': return route.fulfill(json={'authenticated': st['in'], 'user': {'displayName': '測試', 'avatarUrl': None} if st['in'] else None, 'providers': {'line': True, 'google': True}})
            if u == 'auth/logout': st['in'] = False; return route.fulfill(json={'ok': True})
            if not st['in']: return route.fulfill(status=401, json={})
            if u == 'scene/save' and route.request.method == 'GET': return route.fulfill(json={'save': {'xp': 200, 'items': {'pearl': 1}, 'seen': {}, 'done': {}}})
            if u == 'scene/save': sent.append(json.loads(route.request.post_data)['save']); return route.fulfill(json={'save': sent[-1]})
            route.fulfill(status=404, json={})
        g.context.route('**/api/**', api)
        g.goto('http://localhost:8791/scene.html?q=low&spd=4'); g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('#card h1')
        self.assertIn('api/auth/line/start?next=%2Fscene.html%3Fq%3Dlow%26spd%3D4', g.get_attribute('#card .acct a.line', 'href'))   # 沒登入：進場卡片上有登入連結，但不強制
        self.assertEqual(g.locator('#card .acct a.goog').count(), 1)
        st['in'] = True; g.reload()
        g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('#card h1'); self.assertIn('測試', g.inner_text('#card'))
        g.wait_for_function('SCENE.S.xp===200 && SCENE.S.items.pearl===1', timeout=90000)      # 帳號上的記錄合併進來
        g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.evaluate('(()=>{const p=SCENE.items[0].g.position;SCENE.P.x=p.x-.5;SCENE.P.z=p.z})()')
        g.wait_for_function('SCENE.S.items.gold===1', timeout=90000); g.wait_for_timeout(2500)
        self.assertTrue(sent and sent[-1]['items'] == {'pearl': 1, 'gold': 1} and sent[-1]['xp'] >= 210)   # 撿到東西後同步上去
        g.click('#hud [data-h=bag]'); g.wait_for_selector('#card .acct'); g.wait_for_timeout(450); g.click('#card [data-a=logout]')
        g.wait_for_selector('#card .acct a.line'); self.assertFalse(st['in'])
        self.assertEqual(self.er, [])

    def test_guide(self):
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True)
        g.goto('http://localhost:8791/scene.html?q=low&spd=4'); g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('#card h1'); g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.wait_for_function('SCENE.guide.visible', timeout=90000)                             # 立體箭頭出現，指向神說話的光
        self.assertIn('帶我去', g.inner_text('#go2')); g.screenshot(path='/tmp/shots/guide.jpg', type='jpeg', quality=70)
        g.evaluate('SCENE.P.yaw=2.5'); g.wait_for_timeout(600); self.assertTrue(g.evaluate('SCENE.guide.visible'))   # 轉向別處，箭頭仍在
        g.click('#go2')                                                                       # 帶我去：自己走到那裏，劇情接着走
        g.wait_for_function("document.querySelector('#prompt').textContent.includes('起名')", timeout=90000)
        self.assertFalse(g.evaluate('SCENE.guide.visible')); self.assertTrue(g.evaluate("document.querySelector('#go2').hidden"))
        g.evaluate('SCENE.P.z=40'); g.wait_for_function('SCENE.guide.visible', timeout=90000)  # 走遠了，箭頭帶你回來
        self.assertEqual(self.er, [])

    def test_entry_from_map(self):
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True)
        g.goto('http://localhost:8791/index.html'); g.wait_for_function('window.BA', timeout=90000); g.evaluate('BA.setYear(-4004,{event:BA.EVENTS.find(v=>v.id===2)})'); g.wait_for_selector('#card a.scenebtn', timeout=90000)      # 「神造亞當和夏娃」事件卡上有入口
        self.assertIn('scene.html?s=gen2', g.get_attribute('#card a.scenebtn', 'href'))
        g.goto('http://localhost:8791/index.html'); g.wait_for_selector('#btn-play'); g.wait_for_timeout(1500); g.click('#btn-play')   # 「探索」裏也有
        g.wait_for_selector('[data-scene=gen2]', timeout=90000); self.assertIn('那人獨居不好', g.inner_text('[data-scene=gen2]'))
        g.click('[data-scene=gen2]'); g.wait_for_url('**/scene.html?s=gen2', timeout=90000)
        self.assertEqual([e for e in self.er if 'auth' not in e.lower()], [])

    def test_gen2a_story(self):
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True)                       # 第二關：只看故事，從頭走到結局
        g.goto('http://localhost:8791/scene.html?s=gen2a&q=low&spd=4&auto=1'); g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('#card h1')
        self.assertIn('創2:7–17', g.inner_text('#card')); g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.wait_for_function("document.querySelector('#vp').textContent.includes('塵土')", timeout=90000)
        g.wait_for_function("document.querySelector('#vp').textContent.includes('伯拉河')", timeout=240000)            # 四道河
        g.wait_for_function("document.querySelector('#card h1')?.textContent.includes('創2:7–17')", timeout=300000)   # 結局
        t = g.inner_text('#card'); self.assertIn('必定死', t); self.assertIn('得到一片拼圖', t)
        s = g.evaluate("JSON.parse(localStorage.getItem('ba.scene.v1'))"); self.assertEqual(s['done']['gen2a']['i'], 1); self.assertEqual(s['items'].get('fruit'), 1)
        self.assertEqual(self.er, [])

    def test_gen2a_choices(self):
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True)                       # 從第 4 幕開始：河分為幾道
        g.goto('http://localhost:8791/scene.html?s=gen2a&q=low&spd=4&b=4'); g.wait_for_function('window.SCENE', timeout=90000)
        g.wait_for_selector('#card .tools.col button'); g.wait_for_timeout(450); self.assertEqual(g.locator('#card .tools.col button').count(), 4)
        g.locator('#card button', has_text='三道').click(); g.wait_for_selector('#card .fate, #card [data-a=retry]', timeout=150000); g.wait_for_timeout(450); self.assertIn('聖經不是這樣記載', g.inner_text('#card')); g.click('#card [data-a=x], #card [data-a=retry]')
        g.wait_for_selector('#card .tools.col button'); g.wait_for_timeout(450); g.locator('#card button', has_text='四道').click()
        g.wait_for_function("document.querySelector('#vp').textContent.includes('比遜')", timeout=90000)
        g.wait_for_function('SCENE.guide.visible', timeout=90000); self.assertIn('光', g.inner_text('#prompt'))       # 下一幕：箭頭指向光
        g.goto('http://localhost:8791/scene.html?s=gen2a&q=low&spd=4&b=9'); g.wait_for_function('window.SCENE', timeout=90000)   # 最後的選擇：喫哪一棵
        g.wait_for_selector('#card .tools.col button'); g.wait_for_timeout(450); g.locator('#card button', has_text='善惡知識樹').click()
        g.wait_for_selector('#card .tag.warn, #card .fate', timeout=90000); g.wait_for_timeout(450); self.assertIn('必定死', g.inner_text('#card')); g.click('#card [data-a=x], #card [data-a=back]')
        g.wait_for_selector('#card .tools.col button', timeout=90000); g.wait_for_timeout(450); g.locator('#card button', has_text='園中各樣樹上的果子').click()
        g.wait_for_function("document.querySelector('#card h2')?.textContent.includes('你往哪裏去')", timeout=120000); g.wait_for_timeout(450); g.locator('#card .tools.col button').first.click()      # 選一個結局
        g.wait_for_function("document.querySelector('#card h1')?.textContent.includes('創2:7–17')", timeout=90000)
        self.assertEqual(self.er, [])

    def test_gen3(self):
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True)                       # 第三關：先看兩個選擇，再只看故事走到結局
        g.goto('http://localhost:8791/scene.html?s=gen3&q=low&spd=4&b=2'); g.wait_for_function('window.SCENE', timeout=90000)
        g.wait_for_selector('#card .tools.col button'); g.wait_for_timeout(450); self.assertEqual(g.locator('#card .tools.col button').count(), 3)
        g.locator('#card button', has_text='也不可摸').click(); g.wait_for_selector('#card .fate, #card [data-a=retry]', timeout=150000); g.wait_for_timeout(450); self.assertIn('創3:3', g.inner_text('#card')); g.click('#card [data-a=x], #card [data-a=retry]')
        g.wait_for_selector('#card .tools.col button'); g.wait_for_timeout(450); g.locator('#card button', has_text='隨意喫').click()
        g.wait_for_function("document.querySelector('#vp').textContent.includes('創2:16')", timeout=90000)          # 別章的經文也取得到
        self.assertIn('隨意喫', g.inner_text('#vp'))
        g.goto('http://localhost:8791/scene.html?s=gen3&q=low&spd=4&b=17'); g.wait_for_function('window.SCENE', timeout=90000)       # 往園子走：被發火焰的劍擋住，演出來
        g.wait_for_selector('#card .tools.col button', timeout=90000); g.wait_for_timeout(450); g.locator('#card button', has_text='往園子走').click()
        g.evaluate("()=>{const f=()=>{if(document.querySelector('#cap').textContent.includes('路過不去了')&&document.body.classList.contains('cine'))window.SWORD=1;else requestAnimationFrame(f)};f()}"); g.wait_for_function("window.SWORD", timeout=90000)
        g.goto('http://localhost:8791/scene.html?s=gen3&q=low&spd=4&auto=1'); g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('#card h1'); g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.wait_for_function("document.querySelector('#vp').textContent.includes('你在那裏')", timeout=400000)
        g.wait_for_function("document.querySelector('#card h1')?.textContent.includes('創3:1–24')", timeout=500000)
        t = g.inner_text('#card') + g.evaluate("document.querySelector('#card details').textContent"); self.assertIn('發火焰的劍', t); self.assertIn('得到一片拼圖', t)
        s = g.evaluate("JSON.parse(localStorage.getItem('ba.scene.v1'))"); self.assertEqual(s['done']['gen3']['i'], 3); self.assertEqual(sorted(s['items']), ['fig', 'skin'])
        self.assertEqual(self.er, [])

    def test_gen1(self):
        g = self.page(viewport={'width': 390, 'height': 800}, locale='zh-TW', has_touch=True)                       # 創世記最開始：只看故事走完，景象跟着經文變
        g.goto('http://localhost:8791/scene.html?s=gen1&q=low&spd=4&auto=1'); g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('#card h1')
        self.assertIn('創1:1–2:3', g.inner_text('#card')); self.assertLess(g.evaluate('SCENE.world.lum'), .1)        # 起初是黑暗的深淵
        g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.wait_for_function("document.querySelector('#vp').textContent.includes('要有光')", timeout=90000); g.wait_for_function('SCENE.world.lum>.5', timeout=90000)
        g.wait_for_function("document.querySelector('#vp').textContent.includes('第四日')", timeout=300000); self.assertTrue(g.evaluate('SCENE.layers.stars[0].visible'))
        g.wait_for_function("document.querySelector('#card h1')?.textContent.includes('創1:1–2:3')", timeout=500000)
        t = g.inner_text('#card') + g.evaluate("document.querySelector('#card details').textContent"); self.assertIn('創2:3', t); self.assertIn('安息了', t); self.assertIn('得到一片拼圖', t)
        self.assertEqual(g.evaluate("JSON.parse(localStorage.getItem('ba.scene.v1')).done.gen1.i"), 0)
        g.goto('http://localhost:8791/scene.html?s=gen1&q=low&spd=4&b=4'); g.wait_for_function('window.SCENE', timeout=90000)   # 選錯日子：指出那是第幾日的事
        g.wait_for_selector('#card .tools.col button'); g.wait_for_timeout(450); g.locator('#card button', has_text='水要多多滋生').click()
        g.wait_for_selector('#card .fate, #card [data-a=retry]', timeout=150000); self.assertIn('第五日', g.inner_text('#card'))
        self.assertEqual(self.er, [])

    def test_english(self):
        g = self.page(viewport={'width': 1200, 'height': 700}, locale='en-US')
        g.goto('http://localhost:8791/scene.html?q=low&spd=4&l=en'); g.wait_for_function('window.SCENE', timeout=90000); g.wait_for_selector('#card h1')
        self.assertIn('Gen. 2:18–25', g.inner_text('#card')); g.wait_for_timeout(450); g.click('#card [data-a=go]')
        g.wait_for_selector('#vp p'); self.assertIn('not good for the man to be alone', g.inner_text('#vp'))


if __name__ == '__main__':
    unittest.main()
