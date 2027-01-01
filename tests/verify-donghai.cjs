
const {chromium}=require('playwright-core');
const {spawn}=require('node:child_process');
const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'..'),port=Number(process.env.DONGHAI_TEST_PORT||8828),base='http://127.0.0.1:'+port; const out=process.env.DONGHAI_ARTIFACT_DIR; if(!out)throw Error('Set DONGHAI_ARTIFACT_DIR to an existing output directory');
const server=spawn('python',['-X','utf8','tests/serve.py',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{
let browser;
try{
for(let j=0;j<50;j++){try{if((await fetch(base+'/lampstand/hall-donghai.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===49)throw Error('server not ready')}
browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME||undefined,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const errors=[];
for (const w of [390,1200]){
 const context=await browser.newContext({viewport:{width:w,height:w===390?780:900},deviceScaleFactor:1,locale:'zh-TW',serviceWorkers:'block'});
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 const res=await page.goto(base+'/lampstand/hall-donghai.html?view=entry');assert.equal(res.status(),200);
 await page.waitForSelector('body.ready',{state:'attached',timeout:45000});await page.waitForTimeout(600);
 assert.equal(await page.locator('footer button').nth(1).getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('canvas').count(),1);
 await page.screenshot({path:path.join(out,'donghai-entry-'+w+'.png')});
 if(w===1200&&process.env.DONGHAI_RENDER_PREVIEW==='1'){
 const raw=await page.locator('canvas').evaluate(el=>el.toDataURL('image/webp',.9));
 assert.ok(raw.startsWith('data:image/webp;base64,'));
 const bytes=Buffer.from(raw.split(',')[1],'base64');assert.ok(bytes.length>20000);
 fs.writeFileSync(path.join(root,'site/lampstand/preview-donghai.webp'),bytes)
 }
 await page.getByRole('button',{name:'實景佐證',exact:true}).click();
 const evidence=page.getByRole('dialog',{name:'東海會所實景佐證'});
 await evidence.waitFor({state:'visible'});
 assert.ok((await evidence.innerText()).includes('2025 年 12 月'));
 assert.ok((await evidence.innerText()).includes('室內為示意'));
 assert.ok((await evidence.getByRole('link',{name:/Google 街景/}).getAttribute('href')).includes('8Agg3fC3MvIsPVT6DVFH7w'));
 assert.ok((await evidence.getByRole('link',{name:/Google 地圖/}).getAttribute('href')).includes('24.180412'));
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),w);
 const rect=await evidence.boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=w+1);
 await page.screenshot({path:path.join(out,'donghai-evidence-'+w+'.png')});
 await evidence.getByRole('button',{name:'關閉'}).click();
 await page.getByRole('button',{name:'B1 聚會廳',exact:true}).click();
 assert.equal(await page.locator('footer button').nth(2).getAttribute('aria-pressed'),'true');
 assert.ok((await page.locator('footer small').innerText()).includes('非實測'));
 await page.screenshot({path:path.join(out,'donghai-room-'+w+'.png')});
 await page.getByRole('button',{name:'街口斜角',exact:true}).click();
 assert.equal(await page.locator('footer button').nth(4).getAttribute('aria-pressed'),'true');
 assert.ok((await page.locator('footer small').innerText()).includes('兩側道路'));
 await page.screenshot({path:path.join(out,'donghai-corner-'+w+'.png')});
 await page.getByRole('button',{name:'左側車庫',exact:true}).click();
 assert.equal(await page.locator('footer button').nth(5).getAttribute('aria-pressed'),'true');
 await page.screenshot({path:path.join(out,'donghai-garage-'+w+'.png')});
 await context.close();
 console.log(w+'px: entry, evidence links, B1, WebGL, no overflow passed');
}
assert.deepEqual(errors,[]);
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}
})();
