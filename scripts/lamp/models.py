"""site/lampstand/gallery.html 的模型頁對到會所名單，產生 site/lamp/models.js（會所編號 → [頁名, 可靠程度的說明, 預覽圖]）。模型頁有增減時再跑一次。"""
import html, json, os, re, subprocess
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); g = open(R + '/site/lampstand/gallery.html').read()
halls = json.loads(subprocess.check_output(['node', '-e', f"process.stdout.write(JSON.stringify(new Function(require('fs').readFileSync('{R}/site/lamp/halls.js','utf8')+';return halls')()))"]))
D = {'一': '1', '二': '2', '三': '3', '四': '4', '五': '5', '六': '6', '七': '7', '八': '8', '九': '9'}
norm = lambda s: re.sub(r'([一二三四五六七八九])段', lambda m: D[m[1]] + '段', re.sub(r'\s|之|-|[縣]', '', html.unescape(s).replace('臺', '台').replace('巿', '市')))
key = lambda s: re.sub(r'(及|、).*', '', re.sub(r'\d+樓.*|[BF]\d.*', '', re.sub(r'^.*?(?=[^市鄉鎮區里村]+(?:路|街|大道|巷))', '', norm(s)) or norm(s)))
out, miss = {}, []
for page, img, name, addr, note in re.findall(r'<a href="([^"]+)"><img[^>]*src="([^"]+)"[^>]*><strong>(.*?)</strong><p>(.*?)</p>(.*?)</a>', g, flags=re.S):
    k = key(addr); hit = [h for h in halls if any(k and k in norm(a) for a in h['addr'])] or [h for h in halls if any(norm(name.split('／')[0]) in norm(n) for n in h['names'])]
    if len(hit) == 1: out[hit[0]['id']] = [page.replace('.html', ''), re.sub(r'<.*?>', '', html.unescape(note)).strip(), img]
    else: miss.append((page, name, addr, len(hit)))
# 對照簿裏只有文字連結的四個大樓，照門牌指定
for page, addr in (('fx', '復興路三段479號'), ('xj', '信義路4段460號'), ('tp', '和平東路1段141巷1號'), ('zy', '中央北路四段280號')):
    h, = [h for h in halls if any(addr in a for a in h['addr'])]; out[h['id']] = [page, '3D 外觀推估', '']
open(R + '/site/lamp/models.js', 'w').write('// 由 scripts/lamp/models.py 產生：有 3D 模型的會所\nconst MODELS=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'); print(len(out), '對上；沒對上：', *miss, sep='\n')
