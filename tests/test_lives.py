"""倪柝聲、李常受的軌跡：資料、專屬頁、大地圖。  python3 -m unittest tests.test_lives"""
import json, re, unittest
from tests.test_boot import Boot as Base
D = json.load(open('site/data/lives.json')); H = 'http://localhost:8799/'


class Lives(Base):
    def test_data(self):
        for w in ('nee', 'lee'):
            l = D[w]
            for a, b in zip(l, l[1:]): self.assertLessEqual(a['b'], b['a'] + .002, (a, b))
            for q in l: self.assertLess(q['a'], q['b']); self.assertIn(q['p'], D['places']); self.assertTrue(q['s'] and q['zh'] and q['en']); self.assertTrue(all(k in D['src'] for k in q['s']))
        for q in D['works']:
            self.assertTrue(q['zh'] and q['en'] and q['s'], q); self.assertTrue(all(k in D['src'] and len(D['src'][k]) == 3 for k in q['s']), q['zh']); self.assertTrue(all(p in D['places'] for p in q.get('p', []))); self.assertIn(q['l'], ('zh', 'en', '')); self.assertFalse(q['ls'] and not q['l'])
        self.assertGreater(len(D['works']), 200)
        B = {q['id'] for q in json.load(open('site/data/books.json'))['books']}; self.assertEqual({i for q in D['works'] + D['collections'] for i in q.get('b', [])}, B)      # 兩套文集的每一種：不是在某一年，就是在合輯區
        for q in D['collections']: self.assertTrue(q['zh'] and q['en'] and q['note'] and q['ne'] and len(q['b']) == 1 and q['s'], q); self.assertIn(q['kind'], ('合輯', '日期沒有查明')); self.assertTrue(all(k in D['src'] and len(D['src'][k]) == 3 for k in q['s']), q['zh'])
        for y, p in ((1932.45, 'yantai'), (1933.8, 'shanghai'), (1934.8, 'hangzhou'), (1948.15, 'fuzhou'), (1950.15, 'hongkong')): self.assertTrue(any(q['a'] <= y < q['b'] and q['p'] == p for q in D['both']), y)
        self.assertFalse(any(q['b'] > 1950.3 for q in D['both']))

    def page(self, q='', **k): g = self.go('lives.html' + q, **k); g.wait_for_function('window.LV', timeout=30000); g.wait_for_timeout(500); return g

    def test_page(self):
        g = self.page('?y=1934&m=10'); self.assertIn('杭州', g.inner_text('#say .tg')); self.assertEqual(g.locator('.lvm.both').count(), 1); self.assertFalse(g.evaluate('document.documentElement.scrollWidth>innerWidth'))
        for b in g.locator('#mode button, #ctl button:visible, #tabs button').all(): q = b.bounding_box(); self.assertGreaterEqual(q['height'], 44); self.assertLessEqual(q['x'] + q['width'], 360)
        g.click('#mode .nee'); self.assertEqual(g.locator('.lvm').count(), 1); self.assertEqual(g.locator('#say button span').count(), 1); g.click('#mode .lee'); self.assertEqual(g.locator('#say button span.lee').count(), 1); g.click('#tg'); self.assertEqual(g.evaluate('LV.mode'), 'both'); self.assertIn('兩人同在', g.inner_text('#say'))
        b = g.locator('#line').bounding_box(); t = g.evaluate('LV.t'); g.mouse.move(300, b['y'] + 60); g.mouse.down(); g.mouse.move(100, b['y'] + 60, steps=8); g.wait_for_timeout(120); g.mouse.up(); self.assertGreater(g.evaluate('LV.t'), t + 2)
        g.click('#tabs [data-k=works]'); g.locator('.lvk', has_text='生命的認識').first.wait_for(); g.locator('.lvk', has_text='《生命的認識》').first.locator('time').first.click(); g.wait_for_timeout(300); self.assertTrue(g.is_hidden('#sheet')); self.assertIn('1953', g.inner_text('#tt'))
        g.click('#tabs [data-k=works]'); g.select_option('#flt select', 'en'); self.assertEqual(g.locator('.lvk .lg').count(), sum(q['l'] == 'en' for q in D['works'])); g.click('#tabs [data-k=both]'); self.assertEqual(g.locator('.st.bo').count(), len(D['both'])); g.locator('.st.bo').last.click(); self.assertIn('香港', g.inner_text('#say .tg')); self.assertEqual(self.er, [])

    def test_books(self):
        B = json.load(open('site/data/books.json')); self.assertGreater(len(B['books']), 1200); ids = {q['id'] for q in B['books']}
        for g in {q['g'] for q in B['books']}: self.assertLessEqual({q['id'] for q in B['books'] if q['g'] == g}, set(json.load(open(f'site/data/bk/{g}.json'))))
        for w in D['works']: self.assertLessEqual(set(w.get('b', [])), ids, w['zh'])
        g = self.go('books.html#/w/lee/1971'); g.wait_for_selector('.yr[open] .row'); g.locator('.row', has_text='召會生活的專特').first.click(); g.wait_for_selector('.toc li i'); self.assertIn('1971 年 8 月 10 日', g.inner_text('.fact')); self.assertTrue(g.get_attribute('.read', 'href').startswith('https://www.ministrybooks.org/'))
        for b in g.locator('#bar > *').all(): self.assertGreaterEqual(b.bounding_box()['height'], 44)
        self.assertFalse(g.evaluate('document.documentElement.scrollWidth>innerWidth')); g.click('#bar [data-f="1"]'); g.click('#bar a:last-child'); g.wait_for_timeout(400); g.goto('http://localhost:8799/books.html#/w/lee'); g.fill('.find input', '亞克朗'); g.click('.find button'); g.wait_for_selector('.near .row'); self.assertEqual(self.er, [])
        g = self.go('lives.html?y=1971&m=8&w=lee&tab=works'); g.wait_for_selector('.lvk a.bk'); self.assertIn('books.html', g.get_attribute('.lvk a.bk', 'href'))
        n = lambda w: sum(q['w'] == w for q in D['collections']); self.assertEqual(g.locator('.lvc').count(), n('lee')); self.assertEqual(g.locator('.lvc.nee').count(), 0); self.assertIn('合輯與日期沒有查明', g.inner_text('#cols'))
        c = g.locator('.lvc', has_text='聖經筆記').first; c.scroll_into_view_if_needed(); c.locator('.kd').click(); g.wait_for_timeout(200); self.assertTrue(g.get_attribute('.lvc a.bk', 'href').startswith('books.html#/r/')); g.click('#mode .both'); g.wait_for_timeout(200); self.assertEqual(g.locator('.lvc').count(), len(D['collections'])); self.assertEqual(self.er, [])

    def over(self, g, a, b): return g.evaluate("([a,b])=>{const p=document.querySelector(a).getBoundingClientRect(),q=document.querySelector(b).getBoundingClientRect();return Math.max(0,Math.min(p.right,q.right)-Math.max(p.left,q.left))*Math.max(0,Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top))}", [a, b])

    def test_nothing_piles_up(self):                                     # 點地點，說明開在抽屜裏，不蓋住上面的卡片和那個地點的記號；每一塊都收得起來
        g = self.page('?y=1940&m=5', w=360, h=780); self.assertLess(g.locator('#say').bounding_box()['height'], 60); g.locator('.leaflet-marker-icon.both').dispatch_event('click'); g.wait_for_timeout(1200)
        self.assertEqual(g.locator('.leaflet-popup').count(), 0); self.assertTrue(g.is_visible('#sheet')); self.assertIn('上海', g.inner_text('#flt')); self.assertEqual(self.over(g, '#sheet', '#say'), 0); self.assertEqual(self.over(g, '.lvm.both', '#say'), 0); self.assertEqual(self.over(g, '.lvm.both', '#sheet'), 0)
        h = g.locator('#sheet').bounding_box()['height']; g.click('#grab'); g.wait_for_timeout(400); self.assertGreater(g.locator('#sheet').bounding_box()['height'], h + 100); g.click('#flt .x'); self.assertTrue(g.is_hidden('#sheet'))
        g.click('#say button'); self.assertIn('參加倪柝聲的訓練', g.inner_text('#say')); g.click('#say button'); self.assertNotIn('參加倪柝聲的訓練', g.inner_text('#say')); g.click('#tf'); self.assertTrue(g.is_hidden('#line')); g.click('#tf'); g.click('#full')
        for x in ('#hd', '#time', '#say', '#tabs'): self.assertTrue(g.is_hidden(x))
        g.click('#full'); self.assertTrue(g.is_visible('#time')); g.evaluate('void LV.map.setView([31,100],2)'); g.wait_for_timeout(600)
        self.assertFalse(g.evaluate("(()=>{const l=[...document.querySelectorAll('.pd i')].map(e=>e.getBoundingClientRect());return l.some((a,i)=>l.some((b,j)=>j>i&&Math.hypot(a.x+a.width/2-b.x-b.width/2,a.y+a.height/2-b.y-b.height/2)<14))})()")); self.assertEqual(self.er, [])

    def shoot(self, g):
        g.locator('.shotb:visible').first.click(); g.wait_for_selector('#shot img', timeout=60000); g.wait_for_timeout(300); q = g.evaluate("(async()=>{const i=document.querySelector('#shot img');await i.decode();const c=document.createElement('canvas');c.width=40;c.height=60;const x=c.getContext('2d');x.drawImage(i,0,0,40,60);const d=x.getImageData(0,0,40,60).data,s=new Set();for(let k=0;k<d.length;k+=4)s.add((d[k]>>4)+','+(d[k+1]>>4)+','+(d[k+2]>>4));return [i.naturalWidth,i.naturalHeight,s.size]})()"); return q

    def test_picture(self):
        g = self.page('?y=1934&m=10'); w, h, n = self.shoot(g); self.assertGreaterEqual(w, 720); self.assertGreater(h, w); self.assertGreater(n, 25); g.click('#shot [data-m="1"]'); g.wait_for_selector('#shot [data-m="1"][aria-pressed=true]', timeout=60000)
        with g.expect_download() as d: g.click('#shot .go')
        self.assertTrue(d.value.suggested_filename.endswith('.png')); g.click('#shot [data-k=x]'); g.wait_for_timeout(300); self.assertEqual(g.locator('#shot').count(), 0); self.assertEqual(self.er, [])
        g = self.big('?y=1934', '3', h=720); g.wait_for_selector('.lvm', timeout=30000); g.wait_for_timeout(1500); self.assertGreater(self.shoot(g)[2], 25); self.assertEqual(self.er, [])

    def test_page_english(self):
        g = self.page('?y=1938&m=7&l=en'); s = g.inner_text('body'); self.assertIn('Nee and Lee', s); self.assertIn('London', s); g.click('#tabs [data-k=stay]'); g.wait_for_timeout(200); self.assertFalse(re.search('[\u4e00-\u9fff]', g.inner_text('body').replace('中文', '')))
        g.click('#tabs [data-k=works]'); g.wait_for_selector('#cols'); s = g.evaluate("[...document.querySelectorAll('#cols, .lvcn, .lvc')].map(e => e.textContent).join(' ')"); self.assertIn('Collections and undated titles', s); self.assertIn('Hymns', s); self.assertFalse(re.search('[\u4e00-\u9fff]', s)); self.assertEqual(self.er, [])

    def big(self, q, view='2', **k):
        g = self.go(q, user={'displayName': '測試'}, slow=lambda g: g.add_init_script(f"localStorage['ba.view']='{view}'"), **k); g.wait_for_selector('#boot', state='detached', timeout=60000); return g

    def test_big_map(self):
        for v in ('2', '3'):
            g = self.big('?y=1934', v); g.wait_for_selector('#lives:not([hidden]) .gd', timeout=30000); g.wait_for_timeout(600); self.assertEqual(g.locator('#lives .s.nee').count() > 1, True); self.assertGreater(g.locator('#lives .au').count(), 1)
            g.evaluate('BA.lives.go(9)'); g.wait_for_timeout(1500); self.assertIn('兩人同在杭州', g.inner_text('#lives .say')); self.assertEqual(g.locator('.lvm.both').count(), 1)
            g.evaluate("document.querySelector('.lvm.both').closest('.lvw0').click()") if v == '3' else g.locator('.leaflet-marker-icon.both').dispatch_event('click'); g.wait_for_timeout(700); self.assertIn('伴郎', g.inner_text('.lvpop')); self.assertEqual(g.locator('.lvpop h3').count(), 2)
            g.evaluate('BA.setYear(1970,{})'); g.wait_for_timeout(400); self.assertEqual(g.locator('.lvm').count(), 2); self.assertEqual(g.locator('#lives .au').count(), 0); g.evaluate('BA.setYear(-1000,{})'); g.wait_for_timeout(400); self.assertTrue(g.is_hidden('#lives')); self.assertEqual(g.locator('.lvm').count(), 0); self.assertEqual(self.er, [])

    def test_doors(self):
        g = self.big('?y=-1000'); g.click('#btn-menu'); g.click('#btn-lives'); g.wait_for_function('window.LV', timeout=30000); self.assertIn('1932', g.inner_text('#tt')); g.click('#home'); g.wait_for_function('window.BA', timeout=30000); self.assertEqual(g.evaluate('BA.S.year'), 1932); self.assertEqual(self.er, [])


for n in dir(Base):
    if n.startswith('test_') and n not in Lives.__dict__: setattr(Lives, n, None)
del Base
if __name__ == '__main__': unittest.main()
