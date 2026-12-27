"""替 site/people/*.glb 拍頭像，存成 <id>.webp（需要 /tmp/ara/w/th.html，內容見 docs/ARENA.md）"""
import base64,glob,os,subprocess,sys,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,'-m','http.server','8795','-d','/tmp/ara/w'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.goto('http://localhost:8795/th.html');g.wait_for_function('window.ok',timeout=60000)
    ids=sorted({os.path.basename(f)[:-4] for f in glob.glob('site/people/*.glb')}-{'moves','scene'}|set(g.evaluate('looks')))
    for i in sys.argv[1:] or ids: open(f'site/people/{i}.webp','wb').write(base64.b64decode(g.evaluate('i=>th(i)',i).split(',')[1]))
    b.close()
srv.kill()
