"""舊動作轉到新骨架 → site/people/scene.glb。準備同 bake.py，另要 /tmp/ara/w/sa 指到 scene-assets、rt.html（＝retarget.html）。"""
import base64,os,subprocess,sys,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,'-m','http.server','8797','-d','/tmp/ara/w'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8797/rt.html');g.wait_for_function('window.ok',timeout=60000);print(g.evaluate('[info,miss]'));open('/tmp/ara/raw/scene.glb','wb').write(base64.b64decode(g.evaluate('go()')));b.close()
srv.kill();G=['node','/tmp/ara/gt/node_modules/@gltf-transform/cli/bin/cli.js']
subprocess.run(G+['resample','/tmp/ara/raw/scene.glb','/tmp/ara/raw/scene1.glb'],check=True,capture_output=True);subprocess.run(G+['meshopt','/tmp/ara/raw/scene1.glb','site/people/scene.glb','--level','medium'],check=True,capture_output=True);print(os.path.getsize('site/people/scene.glb')>>10,'KB')
