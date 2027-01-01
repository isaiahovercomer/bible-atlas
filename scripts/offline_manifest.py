"""離線包的清單 site/offline.json：[檔名, 內容的指紋, 大小]。每次發版前跑一次（python3 -I scripts/offline_manifest.py <interlinear-bible 的資料夾>）。
創世記的恢復本經文在 interlinear-bible 網站上，用 _rcv-zh/Gen/N.json 這樣的名字存。"""
import hashlib, json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = R + '/site'; out = []
SKIP = re.compile(r'^(_|lamp/|dem/|data/(?:base|world|polities)\.json|lampstand/|admin|offline\.json|sw\.js|auth-admin\.(?!js|css)|icons/og|vendor/three/LICENSE|.*\.txt$)')
for d, _, fs in os.walk(S):
    for f in fs:
        p = os.path.relpath(os.path.join(d, f), S).replace(os.sep, '/')
        if SKIP.match(p): continue
        b = open(os.path.join(d, f), 'rb').read(); out.append([p, hashlib.md5(b).hexdigest()[:8], len(b)])
for bk, c in sorted({(j['book'], c) for f in os.listdir(S + '/scenes') if f.endswith('.json') and f != 'index.json' for j in [json.load(open(f'{S}/scenes/{f}'))] for c in [j['ch'], *j.get('also', [])]}):
    for l in ('zh', 'en'): b = open(f'{sys.argv[1]}/data/rcv-{l}/{bk}/{c}.json', 'rb').read(); out.append([f'_rcv-{l}/{bk}/{c}.json', hashlib.md5(b).hexdigest()[:8], len(b)])
v = re.search(r"VERSION = '([\d.]+)'", open(S + '/app.js').read()).group(1); json.dump({'v': v, 'files': sorted(out)}, open(S + '/offline.json', 'w'), separators=(',', ':'), ensure_ascii=False); print(v, len(out), '個', round(sum(x[2] for x in out) / 1048576, 1), 'MB')
