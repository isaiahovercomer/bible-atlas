"""把 looks.json 的人物烘成 site/people/<id>.glb，動作另成 site/people/moves.glb。
要先備好一個資料夾（預設 /tmp/ara/w）：three、ara（npm ara3d 的 dist）、data（npm ara3d-data 的 assets）、bake.html、robe.js；壓縮用 @gltf-transform/cli。
用法：python3 scripts/people/bake.py [id …|moves|all]"""
import base64, json, os, shutil, subprocess, sys, time
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); W = '/tmp/ara/w'; OUT = os.path.join(R, 'site/people'); TMP = '/tmp/ara/raw'; os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
MOVES = 'idle fight_idle sword_idle walk run punch punch_combo kick_front kick_roundhouse push sword_slash sword_combo sword_thrust hit_front hit_left hit_right hit_back knockdown get_up_face_up block cheer bow cry laugh wave talk_gestures handshake clap throw_two_hands look_around'.split()
looks = json.load(open(os.path.join(R, 'scripts/people/looks.json'))); ids = sys.argv[1:] or ['all']; ids = (list(looks) + ['moves']) if ids == ['all'] else ids
shutil.copy(os.path.join(R, 'scripts/people/robe.js'), W); srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8797', '-d', W], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
GT = ['node', '/tmp/ara/gt/node_modules/@gltf-transform/cli/bin/cli.js']
def gt(*a): r = subprocess.run(GT + list(a), capture_output=True, text=True); assert r.returncode == 0, (a, r.stderr[-600:], r.stdout[-600:])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']); g = b.new_page(); g.on('console', lambda m: print(m.text) if 'eard' in m.text else None); g.on('pageerror', lambda e: print('ERR', e)); g.goto('http://localhost:8797/bake.html'); g.wait_for_function('window.ok', timeout=60000)
    for i in ids:
        mv = i == 'moves'; d = looks['you' if mv else i]; s = g.evaluate('([p,l,c])=>bake(p,l,c)', [dict(d['p'], name=i), None if mv else d['l'], MOVES if mv else None]); f = f'{TMP}/{i}.glb'; open(f, 'wb').write(base64.b64decode(s)); o = f'{OUT}/{i}.glb'
        if mv: gt('resample', f, f + '1.glb'); gt('meshopt', f + '1.glb', o, '--level', 'medium')
        else: gt('weld', f, f + '1.glb'); gt('simplify', f + '1.glb', f + '2.glb', '--ratio', '0.38', '--error', '0.0012'); gt('resize', f + '2.glb', f + '3.glb', '--width', '768', '--height', '768'); gt('webp', f + '3.glb', f + '4.glb', '--quality', '82'); gt('meshopt', f + '4.glb', o, '--level', 'medium')
        print(i, os.path.getsize(f) >> 10, '->', os.path.getsize(o) >> 10, 'KB', flush=True)
    b.close()
srv.kill()
