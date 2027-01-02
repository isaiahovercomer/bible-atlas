"""看見金燈臺：登入、禱告集氣、到現場打卡、排行榜、地圖上的光。需要網路（地圖圖磚）。SHOT=資料夾 時順便存畫面。"""
import os, subprocess, time, unittest
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PORT = 8821; U = f'http://localhost:{PORT}'; SHOT = os.environ.get('SHOT')


class Lamp(unittest.TestCase):
    @classmethod
    def setUpClass(c):
        c.srv = subprocess.Popen(['node', R + '/tests/lamp_dev.mjs', str(PORT)], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL); c.srv.stdout.readline(); c.p = sync_playwright().start()
        c.b = c.p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None, args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])

    @classmethod
    def tearDownClass(c): c.b.close(); c.p.stop(); c.srv.kill(); c.srv.stdout.close()

    def page(self, **k):
        x = self.b.new_context(viewport={'width': 390, 'height': 780}, locale='zh-TW', **{'service_workers': 'block', **k}); g = x.new_page(); self.er = []; g.on('pageerror', lambda e: self.er.append(str(e)[:300])); g.on('console', lambda m: self.er.append(m.text[:300]) if 'Content Security' in m.text and 'unsafe-eval' not in m.text and 'frame-ancestors' not in m.text else None); return g

    def shot(self, g, n):
        if SHOT: g.screenshot(path=f'{SHOT}/{n}.png', timeout=120000)

    def test_cruise(self):
        g = self.page(has_touch=True); g.goto(U + '/lamp/'); g.wait_for_function('Social.S.on'); g.click('#enter'); g.wait_for_function('ready', timeout=60000); g.evaluate("cancel();m.jumpTo({center:[120.65,24.157],zoom:16})")
        g.click('#pilot'); self.assertTrue(g.evaluate('Cruise.S.auto')); self.assertEqual(g.evaluate('Cruise.S.phase'), 'go'); self.assertGreater(g.evaluate("Social.of(Cruise.S.stop.id).v"), 0); self.assertIn('前往', g.inner_text('#flight'))
        g.wait_for_function("Cruise.S.phase==='stay'", timeout=60000); self.assertLess(g.evaluate("distance({x:m.getCenter().lng,y:m.getCenter().lat},Cruise.S.stop)"), 5); self.shot(g, 'cruise')
        g.keyboard.press('KeyD'); self.assertFalse(g.evaluate('Cruise.S.auto')); self.assertIn('交還自動', g.inner_text('#flight'))            # 按鍵馬上接手
        a = g.evaluate('m.getCenter().toArray()'); g.wait_for_timeout(600); self.assertEqual(a, g.evaluate('m.getCenter().toArray()'))
        g.click('#hand'); self.assertTrue(g.evaluate('Cruise.S.auto')); g.mouse.move(200, 260); g.mouse.down(); g.mouse.move(240, 320, steps=4); g.mouse.up(); self.assertFalse(g.evaluate('Cruise.S.auto'))      # 拖地圖也是
        g.keyboard.press('KeyF'); self.assertTrue(g.evaluate('Cruise.S.auto')); s = g.evaluate('Cruise.S.stop.id'); g.click('#skip'); self.assertNotEqual(s, g.evaluate('Cruise.S.stop.id'))
        g.evaluate("Social.open(Cruise.S.stop.id)"); g.wait_for_timeout(300); a = g.evaluate('m.getCenter().toArray()'); g.wait_for_timeout(500); self.assertEqual(a, g.evaluate('m.getCenter().toArray()')); self.assertTrue(g.evaluate('Cruise.S.auto')); g.evaluate("document.querySelector('dialog[open]').close()")
        g.keyboard.press('Escape'); self.assertFalse(g.evaluate('Cruise.S.open')); self.assertTrue(g.is_hidden('#flight'))
        # 還沒有人打卡：直接繞臺灣，繞完再回頭找有打卡的
        g.evaluate("Social.of=()=>null;Cruise.all()"); g.wait_for_function("['join','ring'].includes(Cruise.S.phase)"); self.assertIn('繞臺灣', g.inner_text('#flight')); g.wait_for_function("Cruise.S.phase==='ring'", timeout=90000); self.assertEqual(self.er, [])

    def test_route(self):
        import json
        g = self.page(has_touch=True); line = [[120.6816, 24.1341], [120.6806, 24.1332], [120.6795, 24.1321], [120.6789, 24.1326]]; ask = []
        g.route('**/api/lamp/route?**', lambda r: (ask.append(r.request.url), r.fulfill(content_type='application/json', body=json.dumps({'km': .3, 'line': line})))); g.goto(U + '/lamp/'); g.wait_for_function('Social.S.on'); g.click('#enter'); g.wait_for_function('ready', timeout=60000); g.evaluate("cancel();m.jumpTo({center:[120.6816,24.1341],zoom:16,pitch:50})"); g.wait_for_timeout(2500)
        g.click('#pilot'); g.click('#way'); self.assertFalse(g.evaluate('Cruise.S.auto')); g.click('#r-go'); self.assertIn('先把每一站', g.inner_text('#r-msg')); g.click('#r-round'); self.assertEqual(g.locator('.wp').count(), 5); self.assertEqual(g.evaluate('Route.S.P[0].name===Route.S.P[4].name'), True)
        g.evaluate("Route.S.P.splice(1,3)"); g.click('[data-i="0"]'); g.fill('#pick-q', '復興大樓'); g.locator('[data-h]').first.click(); g.click('[data-how=car]'); g.click('[data-i="1"]'); g.click('#pick-map'); g.mouse.click(195, 330); g.wait_for_selector('#route[open]'); self.assertTrue(g.evaluate('!!Route.S.P[1].name'))
        g.evaluate("Route.S.P[1]={x:120.6789,y:24.1326,name:'測試地點'};{const q=document.querySelector('#r-high');q.value=0;q.dispatchEvent(new Event('input'))}"); g.click('#r-go'); g.wait_for_function('Cruise.low', timeout=20000); self.assertIn('how=car', ask[-1]); self.assertIn('離地 10 公尺', g.inner_text('#flight')); g.wait_for_function('Cruise.track.s>25', timeout=90000); self.assertGreater(g.evaluate('m.getPitch()'), 68); self.shot(g, 'street')
        g.keyboard.press('KeyD'); self.assertFalse(g.evaluate('Cruise.S.auto')); s0 = g.evaluate('Cruise.track.s'); g.click('#hand'); self.assertTrue(g.evaluate('Cruise.low')); self.assertGreaterEqual(g.evaluate('Cruise.track.s'), s0); g.click('#pace'); g.evaluate("{const q=document.querySelector('#high-r');q.value=60;q.dispatchEvent(new Event('input'))}"); g.wait_for_function('!Cruise.track', timeout=120000); self.assertIn('到了：測試地點', g.inner_text('#tip')); self.assertEqual(g.evaluate('[m.getMaxPitch(),m.getMaxZoom()]'), [72, 19]); self.assertEqual(self.er, [])

    def test_add_friend(self):
        P = {}
        for n in ('近', '遠'):
            g = self.page(); g.goto(U + '/dev-login?u=推薦' + n); g.wait_for_function('Social.S.me'); g.evaluate("([n,h])=>fetch('/api/lamp/friend/suggest',{method:'POST',body:JSON.stringify({on:true,nick:n,hall:halls.find(a=>a.names[0].includes(h)).id})})", [n + '弟兄', '復興大樓' if n == '近' else '花蓮']); P[n] = g
        g = self.page(has_touch=True); g.goto(U + '/dev-login?u=找朋友'); g.wait_for_function('Social.S.me'); g.click('#more'); g.click('#m-pal'); g.click('#p-add'); g.wait_for_selector('#s-on'); self.assertIn('現在有', g.inner_text('#add-in')); self.assertNotIn('近弟兄', g.inner_text('#add-in')); g.fill('#s-nick', '新弟兄'); g.fill('#s-q', '復興大樓'); g.locator('[data-sh]').first.click(); self.shot(g, 'rec_on'); g.click('#s-on')
        g.wait_for_selector('#s-k'); t = g.inner_text('#s-p'); self.assertLess(t.index('近弟兄'), t.index('遠弟兄')); self.assertIn('和你同一個會所', t); self.shot(g, 'rec'); g.locator('#s-k').press_sequentially('遠弟'); self.assertNotIn('近弟兄', g.inner_text('#s-p')); self.assertEqual(g.input_value('#s-k'), '遠弟'); g.click('#s-p [data-ask]'); g.wait_for_selector('#s-p [data-ask]:disabled')
        g.click('[data-add=qr]'); g.wait_for_selector('.qr svg'); self.shot(g, 'qr'); png = g.locator('.qr').screenshot(); me = g.evaluate('Friends.S.F.code')
        n = P['近']; n.reload(); n.wait_for_function('Friends.S.F'); n.evaluate("Friends.add('scan')"); self.shot(n, 'scan'); n.set_input_files('#c-f', {'name': 'a.png', 'mimeType': 'image/png', 'buffer': png}); n.wait_for_selector('#i-y', timeout=20000); self.assertIn('新弟兄', n.inner_text('#pals-in')); n.click('#i-y'); n.wait_for_timeout(400); g.evaluate('Friends.load()'); g.wait_for_function("Friends.S.F.asks.some(a=>a.name==='近弟兄')")
        g.click('#q-new'); g.wait_for_function('c=>Friends.S.F.code!==c', arg=me); g.click('[data-add=rec]'); g.click('#s-off'); g.wait_for_selector('#s-on'); self.assertEqual(self.er, [])

    def test_friends(self):
        at = {'latitude': 24.13406, 'longitude': 120.68156, 'accuracy': 12}; P = []
        for n in ('甲', '乙'):
            g = self.page(has_touch=True, permissions=['geolocation'], geolocation=at); g.goto(U + '/dev-login?u=朋友' + n); g.wait_for_function('Social.S.me'); g.evaluate("fetch('/api/lamp/log',{method:'POST',body:JSON.stringify({hall:halls.find(h=>h.model==='fx').id,kind:'visit',at:(h=>({x:h.x,y:h.y,r:20}))(halls.find(h=>h.model==='fx'))})}).then(()=>Social.load())"); g.wait_for_function('Social.S.me.visits===1')
            g.evaluate("Social.open(halls.find(h=>h.model==='fx').id)"); g.click('#h-near'); g.fill('#n-nick', n + '弟兄'); g.click('#n-on'); g.wait_for_selector('#n-off'); P.append(g)
        a, b = P; self.assertIn('甲弟兄', b.inner_text('#near-in')); self.shot(b, 'near'); b.click('[data-star]'); b.wait_for_selector('[data-star]:disabled'); b.click('[data-ask]'); b.wait_for_selector('[data-ask]:disabled')
        a.wait_for_selector('[data-star]', timeout=20000); a.wait_for_function("document.querySelector('.mine').textContent.includes('1')", timeout=20000); self.assertIn('給了你一顆星', a.inner_text('#near-in')); a.evaluate("document.querySelector('#near').close()")
        a.click('#more'); a.click('#m-pal'); a.click('[data-yes]'); a.wait_for_selector('[data-set]'); self.assertIn('乙弟兄', a.inner_text('#pals-in')); self.assertFalse(a.is_checked('#p-v')); a.check('#p-v'); a.wait_for_function('Friends.S.F.share.visits'); a.click('[data-min="60"]'); a.wait_for_function("document.querySelector('#tip').textContent.includes('大概的位置')"); self.shot(a, 'pals_a')
        b.evaluate("document.querySelector('#near').close()"); b.click('#more'); b.click('#m-pal'); b.wait_for_selector('[data-see]'); self.assertIn('復興大樓', b.inner_text('#pals-in')); self.shot(b, 'pals_b'); b.click('[data-see]'); b.wait_for_function('ready', timeout=60000); b.wait_for_selector('.palpin', timeout=60000); b.wait_for_timeout(5000); self.shot(b, 'palpin')
        a.click('[data-min="always"]'); a.wait_for_function('Friends.S.F.share.always'); self.shot(a, 'always'); a.context.set_geolocation({'latitude': 24.15, 'longitude': 120.66, 'accuracy': 12}); a.evaluate("document.querySelector('#pals').close();show(1)"); self.assertTrue(a.is_visible('#sharing')); a.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); a.wait_for_timeout(2500); b.evaluate('Friends.load()'); b.wait_for_function('Friends.S.F.list[0].place.x===120.66', timeout=20000); self.shot(a, 'sharing'); a.click('#sharing'); a.click('[data-min="0"]'); a.wait_for_function('!Friends.S.F.share.until'); self.assertTrue(a.is_hidden('#sharing')); b.evaluate('Friends.load()'); b.wait_for_selector('.palpin', state='detached'); code = a.evaluate('Friends.S.F.code')
        c = self.page(); c.goto(U + '/lamp/?f=' + code); c.wait_for_selector('#account[open]'); self.assertNotIn('f=', c.url); c.goto(U + '/dev-login?u=丙'); c.wait_for_selector('#i-y'); self.assertIn('甲弟兄', c.inner_text('#pals-in')); c.click('#i-y'); c.wait_for_timeout(500); a.evaluate('Friends.load()'); a.wait_for_selector('#more.dot'); self.assertEqual(self.er, [])

    def test_flow(self):
        g = self.page(has_touch=True); g.goto(U + '/lamp/'); g.wait_for_function('Social.S.on'); g.click('#enter'); g.wait_for_function('ready', timeout=60000)
        id = g.evaluate("halls.find(a=>Math.abs(a.x-120.6814)<.0004&&Math.abs(a.y-24.1342)<.0004)?.id"); self.assertTrue(id)
        self.assertGreater(g.evaluate('Math.max(...halls.map(h=>Social.glow(h.id)))'), g.evaluate('Math.min(...halls.map(h=>Social.glow(h.id)))'))
        g.evaluate(f"Social.open('{id}')"); self.assertIn('用 LINE 登入', g.inner_text('#hall')); self.assertFalse(g.locator('#pray').count()); self.shot(g, 'hall_out')
        g.goto(U + '/dev-login?u=測試弟兄'); g.wait_for_function('Social.S.me'); g.click('#enter'); g.wait_for_function('ready', timeout=60000)
        g.evaluate(f"Social.open('{id}')"); n0 = g.evaluate(f"(Social.of('{id}')||{{p:0}}).p"); b = g.locator('#pray').bounding_box(); g.mouse.move(b['x'] + 50, b['y'] + 20); g.mouse.down(); g.wait_for_timeout(2000); g.mouse.up(); g.wait_for_timeout(300)
        self.assertIn('按住 10 秒', g.inner_text('#pray')); self.assertEqual(g.evaluate("Social.S.me.prays"), 0)      # 中途放開不算
        g.mouse.down(); g.wait_for_timeout(5000); self.shot(g, 'pray'); g.wait_for_function('Social.S.me.prays===1', timeout=15000); g.mouse.up(); g.wait_for_timeout(300); self.assertIn('阿們', g.inner_text('#hall')); self.assertEqual(g.evaluate(f"Social.of('{id}').p"), n0 + 1); self.assertFalse(g.locator('#pray').count()); self.shot(g, 'hall')
        g.evaluate("()=>{navigator.geolocation.watchPosition=f=>setInterval(()=>f({coords:{longitude:120.6814,latitude:24.1342,accuracy:5},timestamp:Date.now()}),500);navigator.geolocation.clearWatch=i=>clearInterval(i)}")
        g.click('#here'); self.assertTrue(g.evaluate("$('check').open")); g.wait_for_function("$('result').textContent.includes('打卡成功')", timeout=25000)
        self.assertIn('打卡成功', g.inner_text('#result')); g.wait_for_function('Social.S.me.visits===1', timeout=8000); g.wait_for_timeout(300); self.assertIn('經驗值 +57', g.inner_text('#result-s')); self.shot(g, 'check')
        g.evaluate("$('check').close();$('book').click()"); self.assertIn('到過 1 處', g.inner_text('#me')); self.shot(g, 'passport'); g.evaluate("$('panel').close()")
        g.click('#rankb'); g.wait_for_selector('.rk'); v = [int(x.split('\n')[0]) for x in g.locator('.rk em').all_inner_texts()]; self.assertEqual(v, sorted(v, reverse=True)); self.shot(g, 'rank'); g.click('[data-by=p]'); g.click('[data-range=all]'); g.wait_for_selector('.rk'); self.assertIn('次禱告', g.inner_text('.rk em')); g.locator('.rk').nth(1).click(); g.wait_for_timeout(2500); self.assertTrue(g.evaluate("$('hall').open")); g.evaluate("$('hall').close()")
        if SHOT:
            for n, v in (('m_tw', '[120.95,23.7],zoom:6.7,pitch:20,bearing:0'), ('m_mid', '[120.68,24.15],zoom:12,pitch:45,bearing:-20'), ('m_near', '[121.532,25.0275],zoom:15.7,pitch:62,bearing:-30')): g.evaluate(f"()=>{{route++;m.stop();m.jumpTo({{center:{v}}})}}"); g.wait_for_timeout(24000 if n == 'm_near' else 9000); self.shot(g, n)
        self.assertEqual(self.er, []); g.context.close()

    def test_account(self):
        g = self.page(); g.goto(U + '/lamp/'); g.wait_for_function('Social.S.on'); self.assertEqual(g.inner_text('#acct'), '登入'); g.click('#acct'); self.assertIn('用 Google 登入', g.inner_text('#account')); g.goto(U + '/dev-login?u=乙'); g.wait_for_function('Social.S.me'); self.assertIn('乙', g.inner_text('#acct')); g.click('#acct'); g.wait_for_selector('.idp'); t = g.inner_text('#account-in'); self.assertIn('✓ 已綁定', t); self.assertEqual(g.get_attribute('.idp a', 'href'), '/api/auth/google/start?mode=link&next=%2Flamp%2F'); g.click('#a-out'); g.wait_for_function("document.querySelector('#acct').textContent==='登入'")
        g.evaluate("()=>{const e=new Event('beforeinstallprompt');e.prompt=async()=>{window.asked=1};dispatchEvent(e)}"); self.assertTrue(g.is_visible('#install')); g.click('#install'); g.wait_for_function('window.asked'); self.assertEqual(self.er, []); g.context.close()

    def test_reviews_and_people(self):
        from PIL import Image; import tempfile; d = tempfile.mkdtemp(); f = d + '/a.jpg'; im = Image.effect_mandelbrot((2400, 1800), (-2, -1.2, .8, 1.2), 90).convert('RGB'); x = im.getexif(); x[0x010e] = 'SECRETPLACE'; im.save(f, exif=x)
        g = self.page(has_touch=True); g.goto(U + '/dev-login?u=丙'); g.wait_for_function('Social.S.me'); g.evaluate('Social.open(halls[8].id)'); g.click('#rv-new'); g.click('#w-ok'); self.assertIn('請先點星星', g.inner_text('#write')); g.click('[data-star="4"]'); g.click('[data-tag="好停車"]'); g.fill('#w-text', '門口有招牌 <b>很好找</b>\n從側門進'); g.set_input_files('#w-file', f); g.wait_for_selector('#write .pics img'); self.assertEqual(g.input_value('#w-text')[:3], '門口有'); g.fill('#w-nick', '丙弟兄'); self.shot(g, 'write'); g.click('#w-ok'); g.wait_for_selector('.rvw'); t = g.inner_text('#rv')
        for w in ('4.0', '丙弟兄', '<b>很好找</b>', '好停車'): self.assertIn(w, t)
        r = g.evaluate("fetch(document.querySelector('#rv .pics img').src).then(r=>r.blob()).then(b=>Promise.all([b.type,b.text(),createImageBitmap(b).then(i=>i.width)]))"); self.assertEqual(r[0], 'image/jpeg'); self.assertNotIn('SECRETPLACE', r[1]); self.assertEqual(r[2], 1280)
        g.wait_for_timeout(500); self.shot(g, 'review'); g.click('#rv [data-pic]'); g.wait_for_selector('#pic-in', state='visible'); g.evaluate("$('pic').close()"); g.click('[data-do=edit]'); g.click('[data-star="5"]'); g.click('#w-ok'); g.wait_for_function("document.querySelector('.rvt b').textContent==='5.0'"); g.goto(U + '/dev-login?u=丁'); g.wait_for_function('Social.S.me'); g.evaluate('Social.open(halls[8].id)'); g.wait_for_selector('.rvw'); self.assertFalse(g.locator('[data-do=del]').count()); g.click('[data-do=report]'); g.click('[data-do=report]'); g.wait_for_timeout(500); self.assertTrue(g.locator('.rvw').count()); g.evaluate("$('hall').close()")
        g.click('#enter'); g.wait_for_selector('#rankb', state='visible', timeout=60000); g.click('#rankb'); g.click('[data-who=people]'); g.click('[data-range=all]'); g.wait_for_selector('.rk'); t = g.inner_text('#rank-list'); self.assertIn('常旅客', t); self.assertNotIn('丁\n', t); self.assertIn('還沒有打卡', t); g.evaluate("fetch('/api/lamp/log',{method:'POST',body:JSON.stringify({hall:halls[3].id,kind:'visit'})})"); g.wait_for_timeout(300); g.fill('#p-nick', '丁姊妹'); g.click('#p-on'); g.wait_for_selector('.rk.self'); self.assertIn('丁姊妹', g.inner_text('.rk.self')); self.shot(g, 'people'); g.click('#p-off'); g.wait_for_function("!document.querySelector('.rk.self')"); self.assertEqual(self.er, []); g.context.close()

    def test_models(self):
        g = self.page(has_touch=True); g.goto(U + '/lamp/'); g.wait_for_function('Social.S.on'); L = g.evaluate("Promise.all(Object.entries(MODEL).flatMap(([id,m])=>[halls.some(h=>h.id===id)?'':'名單外 '+id,...[m.page,m.img].filter(Boolean).map(async p=>(await fetch('/lampstand/'+p)).ok?'':p)])).then(a=>a.filter(Boolean))"); self.assertEqual(L, []); self.assertGreater(g.evaluate('Object.keys(MODEL).length'), 50)
        g.evaluate("localStorage.setItem('lampstand.tw.visits',JSON.stringify({'120.587518886005,24.180253881114':'2026/12/31'}))"); g.reload(); g.wait_for_function('Social.S.on'); self.assertEqual(g.evaluate("halls.find(h=>visits[h.id]).names[0]"), '台中市召會東海會所'); g.click('#enter'); g.wait_for_function('ready', timeout=60000)
        g.click('#cat'); self.assertEqual(g.locator('.mods button').count(), g.evaluate('halls.filter(h=>MODEL[h.id]).length')); g.wait_for_timeout(1200); self.shot(g, 'cat_model'); g.click('[data-tab=area]'); self.assertIn('全臺灣', g.inner_text('#cat-list')); self.shot(g, 'cat_area'); g.click('[data-tab=hall]'); self.assertIn('南大區', g.inner_text('#cat-list')); self.assertEqual(g.inner_text('#cat-n'), '366 處會所'); g.fill('#cat-q', '南一照顧區'); self.assertIn('復興大樓', g.inner_text('#cat-list')); self.shot(g, 'catalog'); g.fill('#cat-q', '復興大樓'); g.locator('[data-go]').first.click(); g.wait_for_function("city&&[...city.tiles.values()].some(T=>T.g&&T.g.children.some(m=>m.userData.hall))", timeout=90000); g.wait_for_timeout(9000); self.shot(g, 'fx'); fx = g.evaluate("halls.find(h=>h.model==='fx').id"); self.assertGreater(g.evaluate('i=>city.hallTop(i).H', fx), 20)
        g.evaluate("Social.open(halls.find(h=>h.model==='fengyuan').id)"); g.wait_for_timeout(700); self.assertIn('細看 3D 模型', g.inner_text('#hall')); self.assertIn('照顧區', g.inner_text('#hall')); g.click('#orbit'); g.wait_for_timeout(600); self.assertFalse(g.evaluate("$('hall').open")); g.wait_for_timeout(15000); self.shot(g, 'orbit'); self.assertEqual(self.er, []); g.context.close()

    def test_admin(self):
        g = self.page(); g.goto(U + '/lamp/admin.html'); g.wait_for_selector('.msg:has-text("登入")'); g.goto(U + '/dev-login?u=戊'); g.wait_for_function('Social.S.me'); g.evaluate("fetch('/api/lamp/review',{method:'POST',body:JSON.stringify({hall:halls[1].id,stars:2,text:'<img src=x onerror=boom()> 不好停車'})})"); g.goto(U + '/lamp/admin.html'); g.wait_for_selector('.msg:has-text("沒有管理權限")')
        g.goto(U + '/dev-login?u=站長'); g.wait_for_function('Social.S.me'); g.set_viewport_size({'width': 1200, 'height': 860}); g.goto(U + '/lamp/admin.html'); g.wait_for_selector('.bars'); self.shot(g, 'adm_home'); g.click('[data-t=halls]'); g.wait_for_selector('th[data-s=v]'); self.assertRegex(g.inner_text('main'), r'\b3\d\d 處'); g.fill('#q', '復興'); g.wait_for_timeout(900); self.assertEqual(g.input_value('#q'), '復興'); self.shot(g, 'adm_halls')
        g.click('[data-t=people]'); g.wait_for_selector('th[data-s=places]'); g.wait_for_timeout(300); self.shot(g, 'adm_people'); g.locator('[data-user]').first.click(); g.wait_for_selector('[data-drop]'); self.assertIn('人員：', g.inner_text('main')); n = g.locator('[data-drop]').count(); self.assertEqual(n, 50); t = g.inner_text('.bar + .w + .bar'); g.locator('[data-drop]').first.click(); g.locator('[data-drop]').first.click(); g.wait_for_function("t=>document.querySelector('.w + .bar').innerText!==t", arg=t); self.shot(g, 'adm_records')
        with g.expect_download() as dl: g.click('#csv')
        b = open(dl.value.path(), encoding='utf-8').read(); self.assertTrue(b.startswith('\ufeff')); self.assertGreater(b.count('\n'), 60); g.click('[data-t=pals]'); g.wait_for_selector('th[data-s=stars]'); self.shot(g, 'adm_pals'); g.click('[data-t=reviews]'); g.wait_for_selector('[data-a=hide]'); self.assertFalse(g.locator('td img[src=x]').count()); g.locator('[data-a=hide]').first.click(); g.wait_for_selector('[data-a=restore]'); self.shot(g, 'adm_reviews'); g.set_viewport_size({'width': 390, 'height': 780}); self.assertLessEqual(g.evaluate('document.documentElement.scrollWidth'), 390); self.assertEqual(self.er, []); g.context.close()

    def test_no_server(self):
        g = self.page(); g.route('**/api/**', lambda r: r.fulfill(status=404, content_type='text/html', body='x')); g.goto(U + '/lamp/'); g.wait_for_timeout(1500); self.assertFalse(g.evaluate('Social.S.on')); g.evaluate('Social.open(halls[0].id)'); self.assertIn('我在現場', g.inner_text('#hall')); self.assertEqual(self.er, []); g.context.close()

    def test_own_mist(self):
        """霧是各人自己的：甲打卡，甲那裏散開；乙只看得到燈臺亮着，霧還在。"""
        a = self.page(); a.goto(U + '/dev-login?u=霧甲'); a.wait_for_function('Social.S.me'); self.assertTrue(a.evaluate("Social.pray(halls[40].id)"))
        a.goto(U + '/lamp/'); a.wait_for_function('Social.S.me&&Social.S.me.prays'); self.assertGreater(a.evaluate('reach(halls[40].id)'), 0); self.assertIn('我照亮了臺灣', a.inner_text('#tally')); self.assertIn('禱告 1 次', a.inner_text('#tally')); self.shot(a, 'mist_a')
        b = self.page(); b.goto(U + '/dev-login?u=霧乙'); b.wait_for_function('Social.S.me'); self.assertEqual(b.evaluate('reach(halls[40].id)'), 0); self.assertTrue(b.evaluate('burning(halls[40].id)')); self.assertIn('還在霧裏', b.inner_text('#tally')); self.assertIn('大家一起點亮', b.inner_text('#tally')); self.shot(b, 'mist_b')
        b.click('#enter'); b.wait_for_function('ready', timeout=60000); b.evaluate("cancel();m.jumpTo({center:[halls[40].x,halls[40].y],zoom:9.6,pitch:0})"); b.wait_for_timeout(2500); self.shot(b, 'mist_b2'); self.assertEqual(self.er, [])


    def test_rough_fix(self):
        """室內：誤差大、更新慢，中間還夾一筆很粗的，仍然打得成；離得遠的不行；兩處太近就讓人選。"""
        g = self.page(); g.goto(U + '/dev-login?u=室內'); g.wait_for_function('Social.S.me'); fake = "a=>{let n=0;navigator.geolocation.watchPosition=f=>{const i=setInterval(()=>f({coords:{longitude:a.x+(a.dx||0),latitude:a.y,accuracy:n++%3===1?900:a.r},timestamp:Date.now()}),a.ms);setTimeout(()=>f({coords:{longitude:a.x+(a.dx||0),latitude:a.y,accuracy:a.r},timestamp:Date.now()}),100);return i};navigator.geolocation.clearWatch=i=>clearInterval(i)}"
        spot = g.evaluate("(()=>{const h=halls.find(h=>halls.every(k=>k===h||distance(k,h)>900));return {x:h.x,y:h.y,id:h.id,n:h.names[0]}})()")
        g.evaluate(fake, {**spot, 'dx': .004, 'r': 60, 'ms': 7000}); g.click('#gps'); g.wait_for_function("$('result').textContent.includes('還有')"); g.wait_for_timeout(6500); self.assertNotIn('打卡成功', g.inner_text('#result')); g.evaluate('stop()')
        g.evaluate(fake, {**spot, 'r': 95, 'ms': 7000}); g.evaluate('stop();$("start").onclick()'); g.wait_for_timeout(2500); self.shot(g, 'rough'); g.wait_for_function("$('result').textContent.includes('打卡成功')", timeout=9000)
        two = g.evaluate("(()=>{for(const h of halls)for(const k of halls)if(h!==k&&distance(h,k)<120)return {x:h.x,y:h.y,id:k.id};return null})()"); print('pair', two)
        if two:
            g.evaluate(fake, {**two, 'r': 130, 'ms': 7000}); g.evaluate('stop();$("start").onclick()'); g.wait_for_selector('#c-pick button'); self.shot(g, 'pick2'); g.click(f'#c-pick [data-id="{two["id"]}"]'); g.wait_for_function("$('result').textContent.includes('打卡成功')", timeout=9000); g.wait_for_function('Social.S.me.halls[%s]' % __import__('json').dumps(two['id']))
        self.assertEqual(self.er, [])


    def test_wheel(self):
        """直接在地圖上撥金燈臺：沒打卡的也能轉；打過卡的停下來掉出物品、收下圖卡；上下拖仍是移動地圖；圖鑑；舊的集卡網址。"""
        g = self.page(has_touch=True); g.goto(U + '/dev-login?u=轉燈'); g.wait_for_function('Social.S.me'); g.evaluate("localStorage.setItem('lampstand.tw.told',Date.now())"); g.click('#enter'); g.wait_for_function('ready', timeout=60000); h = g.evaluate("halls.find(h=>MODEL[h.id]&&MODEL[h.id].page==='hall-puli').id")
        g.evaluate("id=>{cancel();const h=halls.find(h=>h.id===id);m.jumpTo({center:[h.x,h.y],zoom:16.4,pitch:52,bearing:-18})}", h); box = "id=>Loot.boxes.find(b=>b.id===id)"; g.wait_for_function('gold&&(' + box + ')', arg=h, timeout=60000); g.wait_for_timeout(2500); M = g.locator('#map').bounding_box()
        def swipe(dx, dy): b = g.evaluate(box, h); x, y = M['x'] + b['x'] - dx / 2, M['y'] + b['y'] - b['tall'] * .6 - dy / 2; g.mouse.move(x, y); g.mouse.down(); [g.mouse.move(x + dx * i / 8, y + dy * i / 8) for i in range(1, 9)]; g.mouse.up()
        c0 = g.evaluate('m.getCenter().toArray()'); swipe(120, 6); g.wait_for_function('Loot.W&&Loot.W.plan'); self.assertEqual(g.evaluate('m.getCenter().toArray()'), c0); self.assertTrue(g.is_hidden('#wheel')); g.wait_for_function('!Loot.W', timeout=90000); self.assertEqual(g.evaluate('Social.S.me.spins.length'), 0); self.assertFalse(g.locator('dialog[open]').count())
        swipe(8, 90); g.wait_for_timeout(300); self.assertNotEqual(g.evaluate('m.getCenter().toArray()'), c0); self.assertFalse(g.evaluate('Boolean(Loot.W)')); self.assertTrue(g.evaluate('m.dragPan.isEnabled()')); g.evaluate("c=>m.jumpTo({center:c})", c0); g.wait_for_timeout(500)
        g.evaluate("id=>fetch('/dev-older').then(()=>{const h=halls.find(h=>h.id===id);return Social.visit(id,{x:h.x,y:h.y,r:20})})", h); g.wait_for_function('id=>Loot.can(id)', arg=h); g.wait_for_timeout(1200); self.shot(g, 'wheel1'); swipe(120, 4); g.wait_for_function("Loot.W&&Loot.W.state==='spin'"); g.wait_for_timeout(700); self.shot(g, 'wheel2'); g.wait_for_function("Loot.W.state==='drop'", timeout=90000); g.wait_for_timeout(300); self.shot(g, 'wheel3')
        g.wait_for_selector('#w-ok', timeout=60000); g.wait_for_timeout(900); self.shot(g, 'wheel4'); self.assertGreaterEqual(g.evaluate('Social.S.me.spins[0].items.length'), 2); g.click('#w-card'); g.wait_for_selector('#card-s[href^="data:image/png"]'); g.wait_for_timeout(800); self.shot(g, 'card'); self.assertFalse(g.evaluate('id=>Loot.can(id)', h)); self.assertTrue(g.is_hidden('#wheel'))
        g.click('#card-b'); g.wait_for_selector('.dex button'); g.wait_for_timeout(500); self.shot(g, 'dex'); self.assertRegex(g.inner_text('.sum'), r'會所圖卡 1 / \d{3}'); g.click('[data-dex=item]'); self.shot(g, 'dex2')
        h2 = g.evaluate("halls.find(h=>MODEL[h.id]&&MODEL[h.id].page==='hall-beigang').id"); g.evaluate("id=>fetch('/dev-older').then(()=>{const h=halls.find(h=>h.id===id);return Social.visit(id,{x:h.x,y:h.y,r:20})})", h2); g.wait_for_function('id=>Loot.can(id)', arg=h2); g.evaluate('id=>{Loot.open(id)}', h2); g.wait_for_selector('#wheel-go:visible', timeout=60000); g.wait_for_timeout(4500); self.shot(g, 'wheel5'); g.click('#wheel-go'); g.wait_for_selector('#w-ok', timeout=90000); g.click('#w-ok'); g.wait_for_function('!Loot.W', timeout=20000)
        g.goto(U + '/lamp/?bag=1'); g.wait_for_selector('#loot[open]'); self.assertEqual(self.er, [])


    def test_slow_frames(self):
        """街圖的設定還沒備妥，啟動就先跑了（分頁在背景、手機很慢時會這樣）：照樣要做完，迷霧和燈臺要畫得出來。"""
        g = self.page(); g.add_init_script("{const t=setInterval(()=>{let M;try{M=(0,eval)('m')}catch{return}if(!M)return;clearInterval(t);const o=M.getSource.bind(M);M.getSource=k=>{const r=o(k);if(k==='ofm'&&r)r.tiles=undefined;return r}},5)}")
        g.goto(U + '/lamp/'); g.wait_for_function('ready', timeout=20000); g.click('#enter'); g.wait_for_function("$('fog').width>300&&dim.length+clusters.length>0&&!!m.getLayer('streets')", timeout=20000); self.assertEqual(self.er, [])

    def test_back_to_the_same_place(self):
        """從地圖點開會所、進去看模型：按「回地圖」或手機的返回，都回到剛才看的地方，會所卡還開著；從外面來的，也回到那個會所，不是地球。"""
        g = self.page(has_touch=True); at = "[mode,+m.getZoom().toFixed(2),+m.getCenter().lng.toFixed(3),+m.getCenter().lat.toFixed(3),$('hall').open&&$('hall-in').querySelector('h2').textContent]"
        g.goto(U + '/lamp/'); g.click('#enter'); g.wait_for_function('ready', timeout=60000); g.wait_for_timeout(1500)
        def put(): g.evaluate("cancel();m.jumpTo({center:[120.6,24.2],zoom:13.3});Social.open(Object.keys(MODEL).find(k=>MODEL[k].page==='hall-donghai'))"); return g.evaluate(at)
        def same(a): g.wait_for_function("typeof ready!=='undefined'&&ready&&mode===1&&$('hall').open", timeout=60000); g.wait_for_timeout(400); self.assertEqual(g.evaluate(at), a); self.assertNotIn('model=', g.url)
        a = put(); self.assertIn('東海', a[4]); g.click('#hall a.mdl'); g.wait_for_url('**/hall-donghai*'); g.click('.h-back'); same(a)
        a = put(); g.click('#hall a.mdl'); g.wait_for_url('**/hall-donghai*'); g.go_back(); same(a)
        a = put(); g.click('#hall a.mdl'); g.wait_for_url('**/hall-donghai*'); g.click('.h-side button:last-child'); g.click('#hallInfo a:has-text("其他會所模型")'); g.wait_for_url('**/gallery*'); g.click('.h-back'); same(a)
        g2 = self.page(has_touch=True); g2.goto(U + '/lampstand/hall-puli.html'); g2.click('.h-back'); g2.wait_for_function("typeof ready!=='undefined'&&ready&&mode===1&&$('hall').open&&$('hall-in').textContent.includes('埔里')", timeout=60000); self.assertGreater(g2.evaluate('m.getZoom()'), 15)

    def test_footprints_follow_the_account(self):
        """足跡跟着帳號：登出、換人登入都看不到前一個人的；沒登入時只有這台裝置自己的，可以清掉。左上角的圖示回首頁。"""
        g = self.page(); HALL = "halls.find(h=>h.model==='fx').id"
        g.goto(U + '/dev-login?u=足跡甲'); g.wait_for_function('Social.S.me'); g.evaluate("fetch('/api/lamp/log',{method:'POST',body:JSON.stringify({hall:" + HALL + ",kind:'visit',at:(h=>({x:h.x,y:h.y,r:20}))(halls.find(h=>h.model==='fx'))})}).then(()=>Social.load())"); g.wait_for_function('Social.S.me.visits===1&&Object.keys(visits).length===1')
        g.evaluate("localStorage.setItem('lampstand.tw.visits',JSON.stringify({[" + HALL + "]:'2026/12/31'}))"); g.reload(); g.wait_for_function('Social.S.me'); self.assertIsNone(g.evaluate("localStorage.getItem('lampstand.tw.visits')"))      # 以前混進來的會清掉
        g.click('#acct'); g.click('#a-out'); g.wait_for_function("Social.S.on&&!Social.S.me&&document.querySelector('#acct').textContent==='登入'", timeout=20000); self.assertEqual(g.evaluate('Object.keys(visits).length'), 0); self.assertIn('我照亮了 0%', g.text_content('#cover')); self.assertIsNone(g.evaluate("localStorage.getItem('lampstand.tw.mine')"))
        g.goto(U + '/dev-login?u=足跡乙'); g.wait_for_function('Social.S.me'); self.assertEqual(g.evaluate('Object.keys(visits).length'), 0)
        g.evaluate("fetch('/api/auth/logout',{method:'POST'})"); g.evaluate("localStorage.setItem('lampstand.tw.visits',JSON.stringify({[" + HALL + "]:'2026/12/31'}))"); g.context.clear_cookies(); g.goto(U + '/lamp/'); g.wait_for_function('Social.S.on&&Object.keys(visits).length===1'); self.assertIn('這台裝置照亮了', g.text_content('#cover'))
        g.click('#enter'); g.wait_for_function('ready&&mode===1', timeout=60000); g.click('#book'); self.assertIn('不屬於哪個帳號', g.inner_text('#me')); g.click('#g-clear'); g.click('#g-clear'); self.assertEqual(g.evaluate('Object.keys(visits).length'), 0); self.assertIsNone(g.evaluate("localStorage.getItem('lampstand.tw.visits')"))
        g.evaluate("$('panel').close()"); g.click('#brand'); self.assertEqual(g.evaluate('mode'), 0); self.assertTrue(g.is_visible('#welcome')); self.assertEqual(self.er, [])

    def test_server_checks_the_spot(self):
        """位置不對、來不及，伺服器都不收：畫面說明原因，這台裝置也不留足跡。"""
        g = self.page(); g.goto(U + '/dev-login?u=核對'); g.wait_for_function('Social.S.me'); go = "([n,dy])=>{const h=halls.find(h=>h.names[0].includes(n)&&hallActionAllowed(h.id));return Social.visit(h.id,{x:h.x,y:h.y+dy,r:20})}"
        ok, why = g.evaluate(go, ['東海會所', .02]); self.assertFalse(ok); self.assertIn('太遠', why); self.assertTrue(g.evaluate(go, ['東海會所', 0])[0]); ok, why = g.evaluate(go, ['高雄', 0]); self.assertFalse(ok); self.assertIn('到不了', why); self.assertEqual(g.evaluate('[Social.S.me.visits,Object.keys(visits).length]'), [1, 1]); self.assertEqual(self.er, [])

    def test_share_and_film(self):
        """會所模型的分享：LINE、Facebook 的連結對；環景影片作得出來、整整十秒；關掉就停，畫面回到原來的樣子。"""
        g = self.page(); g.goto(U + '/lampstand/hall-puli.html?share=1'); g.wait_for_selector('#hallShare[open]', timeout=60000); self.assertNotIn('share=', g.url); L = g.evaluate("[...document.querySelectorAll('#hallShare a')].map(a=>a.href)"); self.assertTrue(any('social-plugins.line.me/lineit/share?url=https%3A%2F%2Fbible-timemap.pages.dev%2Flampstand%2Fhall-puli&text=' in x and '埔里' in __import__('urllib.parse').parse.unquote(x) for x in L)); self.assertTrue(any('facebook.com/sharer/sharer.php?u=https%3A%2F%2Fbible-timemap.pages.dev%2Flampstand%2Fhall-puli' in x for x in L))
        size = "[hallFilm.canvas.width,hallFilm.canvas.height,+hallFilm.camera.fov.toFixed(2)]"; was = g.evaluate(size); g.click('.h-film button'); g.wait_for_function("document.querySelector('.h-film progress')?.value>.05", timeout=60000); g.click('#hallShare .h-close'); g.wait_for_function(f"JSON.stringify({size})==={__import__('json').dumps(__import__('json').dumps(was, separators=(',', ':')))}", timeout=20000)
        g.click('.h-side button:first-child'); g.click('.h-film button'); g.wait_for_selector('.h-film video', timeout=240000); g.wait_for_function("document.querySelector('.h-film video').duration>0"); self.assertAlmostEqual(g.evaluate("document.querySelector('.h-film video').duration"), 10, delta=.1); self.assertIn('.mp4', g.get_attribute('.h-film a[download]', 'download')); self.assertEqual(g.evaluate(size), was); self.assertEqual(self.er, [])

    def test_download_ahead(self):
        """預先下載：存好以後，模型的程式和圖都在手機裏；清掉就沒有。兩個網站互相有入口；打開一個模型不會把別的都抓下來。"""
        g = self.page(service_workers='allow'); g.goto(U + '/lamp/'); g.wait_for_function('ready', timeout=60000); self.assertTrue(g.is_visible('#also a[href="/"]')); g.evaluate('navigator.serviceWorker.ready.then(()=>1)'); g.click('#w-pack'); g.wait_for_selector('.pk input[value=models]'); g.evaluate("document.querySelectorAll('.pk input').forEach(i=>{if(i.value!=='models')i.checked=false});$('pack-in').onchange()"); g.click('#pk-go'); g.wait_for_function("$('pack-in').textContent.includes('都下載好了')", timeout=90000)
        n = g.evaluate("caches.open('seen-pack').then(c=>c.keys()).then(k=>k.length)"); self.assertGreater(n, 500); self.assertEqual(g.evaluate("Pack.plan().then(r=>r.models.need)"), 0)
        g.click('#pk-del'); g.click('#pk-del'); g.wait_for_function("$('pack-in').textContent.includes('清掉了')"); self.assertEqual(g.evaluate("caches.open('seen-pack').then(c=>c.keys()).then(k=>k.length)"), 0)
        got = []; g2 = self.page(service_workers='allow'); g2.on('request', lambda r: got.append(r.url)); g2.goto(U + '/lampstand/hall-puli'); g2.wait_for_selector('.h-spin'); g2.wait_for_timeout(5000); self.assertLess(g2.evaluate("caches.keys().then(async K=>{let n=0;for(const k of K)n+=(await(await caches.open(k)).keys()).length;return n})"), 60)
        g2.goto(U + '/'); self.assertEqual(g2.get_attribute('#btn-lamp', 'href'), 'lamp/')

    def test_near_me(self):
        """首頁按「到我附近」：飛到最近的會所，高度轉得動燈臺，山坡上也對得準；卡片可以換一處；不允許定位時說明怎麼辦。"""
        g = self.page(has_touch=True, permissions=['geolocation'], geolocation={'latitude': 24.1833, 'longitude': 120.5895, 'accuracy': 30}); g.goto(U + '/lamp/'); g.click('#here-me'); g.wait_for_selector('#near:not([hidden])', timeout=60000); self.assertFalse(g.is_visible('#seek')); self.assertIn('東海', g.inner_text('#near-list [aria-pressed=true]'))
        g.wait_for_function("m.getZoom()>16.5&&!m.isMoving()&&(h=>{const p=m.project([h.x,h.y]),c=m.getContainer();return p.x>40&&p.x<c.clientWidth-40&&p.y>60&&p.y<c.clientHeight*.6})(Near.list[0].h)", timeout=60000); self.assertGreater(g.evaluate('m.getPitch()'), 45); self.shot(g, 'near')
        g.click('#near-list button:nth-child(2)'); g.wait_for_function("Near.on===Near.list[1].h.id"); g.click('#near-x'); self.assertFalse(g.is_visible('#near')); self.assertEqual(self.er, [])
        g = self.page(has_touch=True); g.goto(U + '/lamp/'); g.evaluate("void(navigator.geolocation.getCurrentPosition=(a,b)=>b({code:1}))"); g.click('#here-me'); g.wait_for_selector('#seek-again:not([hidden])'); self.assertIn('沒有允許定位', g.inner_text('#seek')); g.click('#seek-all'); g.wait_for_function('mode===1'); self.assertFalse(g.is_visible('#seek'))

    def test_steady(self):
        """圖資卡住：燈臺照樣出來、有按鈕可以重載；圖形記憶體被收走：自己重開，回到原地。"""
        g = self.page(); stuck = [True]; g.route('**/relief/**', lambda r: None if stuck[0] else r.continue_()); g.route('**/earth/**', lambda r: None if stuck[0] else r.continue_())
        g.goto(U + '/lamp/'); g.click('#enter'); g.wait_for_function('ready', timeout=15000); g.evaluate("cancel();m.jumpTo({center:[120.6,24.1],zoom:8})"); g.wait_for_selector('#slow:visible', timeout=15000); stuck[0] = False; g.click('#slow-b'); g.wait_for_selector('#slow', state='hidden', timeout=20000); self.assertFalse(g.evaluate('Steady.waiting()'))
        g.evaluate("m.jumpTo({zoom:8.4});window.mark=1;m.getCanvas().getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()"); g.wait_for_function("!window.mark&&typeof ready!=='undefined'&&ready&&m.getZoom()>8.3", timeout=60000); self.assertEqual(g.evaluate('mode'), 1)
        g.click('#more'); self.assertTrue(g.is_visible('#m-again'))


class Siege(Lamp):
    """敵人攻打金燈臺：彈窗、半天一次、守護卡、禱告、對戰、後台開關。另開一台伺服器，不影響別的測試。"""
    @classmethod
    def setUpClass(c):
        os.environ['SIEGE'] = 'mid'
        try: super().setUpClass()
        finally: del os.environ['SIEGE']

    def test_siege(self):
        g = self.page(has_touch=True); g.goto(U + '/dev-login?u=守望'); g.wait_for_function('Social.S.me&&Siege.S.foes.length'); g.click('#enter'); g.wait_for_function('ready', timeout=60000)
        g.wait_for_selector('#alarm[open]', timeout=60000); self.assertIn('正在被攻打', g.inner_text('#alarm')); self.shot(g, 'alarm'); g.evaluate("$('alarm').close()"); t = g.evaluate("+localStorage.getItem('lampstand.tw.told')"); self.assertGreater(t, 0)
        g.evaluate("Siege.load()"); g.wait_for_timeout(1200); self.assertFalse(g.locator('#alarm[open]').count())                                                    # 半天內不再跳
        g.evaluate("localStorage.setItem('lampstand.tw.told',Date.now()-13*36e5);Siege.load()"); g.wait_for_selector('#alarm[open]', timeout=30000); g.evaluate("$('alarm').close()")
        g.evaluate("cancel();Siege.sheet('g1')"); g.wait_for_selector('#g-duel:not([disabled])'); self.assertIn('不是聖經的記載', g.inner_text('#guard-in')); self.assertTrue(g.is_disabled('#g-oil')); g.click('#g-pray'); g.wait_for_function("$('guard-in').textContent.includes('穩固了')"); g.wait_for_selector('#g-oil:not([disabled])'); g.click('#g-oil'); g.wait_for_selector('#g-oil[disabled]'); self.shot(g, 'guard')
        g.click('#g-duel'); g.wait_for_function('Siege.D', timeout=90000); g.keyboard.down('Space'); g.wait_for_function('Siege.D&&Siege.D.hits>2', timeout=90000); self.shot(g, 'duel'); g.keyboard.up('Space'); g.click('#d-end'); g.wait_for_function('!Siege.D'); self.assertTrue(g.is_hidden('#duel')); self.assertEqual(self.er, [])
        a = self.page(); a.goto(U + '/dev-login?u=站長'); a.wait_for_function('Social.S.me'); a.goto(U + '/lamp/admin.html'); a.wait_for_selector('.bars'); a.click('[data-t=siege]'); a.wait_for_selector('#sw'); self.assertIn('關閉遊戲', a.inner_text('main')); self.shot(a, 'adm_siege'); a.click('#sw'); a.wait_for_selector('#sw:has-text("打開遊戲")'); g.wait_for_timeout(16000); g.evaluate('Siege.load()'); g.wait_for_function('!Siege.S.foes.length'); self.assertTrue(g.is_hidden('#siege')); self.assertEqual(self.er, [])


for _n in [n for n in dir(Lamp) if n.startswith('test_')]: setattr(Siege, _n, None)


if __name__ == '__main__': unittest.main()
