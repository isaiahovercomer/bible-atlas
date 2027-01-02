const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.DONGHAI_ARTIFACT_DIR,port=8833,base='http://127.0.0.1:'+port;
const server=spawn('python',['-X','utf8','tests/serve.py',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{let browser;try{
 for(let j=0;j<50;j++){try{if((await fetch(base+'/lampstand/zy.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===49)throw Error('server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const w of [390,1200]){
  const context=await browser.newContext({viewport:{width:w,height:w===390?780:900},deviceScaleFactor:1,locale:'zh-TW',serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/lampstand/zy.html?view=entry');await page.waitForSelector('body.ready',{state:'attached',timeout:45000});
  await page.waitForTimeout(300);assert.equal(await page.locator('canvas').count(),1);
  assert.equal(await page.locator('footer button').nth(1).getAttribute('aria-pressed'),'true');
  await page.screenshot({path:path.join(out,'zy-entry-'+w+'.png')});
  await page.getByRole('button',{name:'資料',exact:true}).click(); await page.locator('#showEvidence').click();
  const dialog=page.getByRole('dialog',{name:'忠義訓練中心實景佐證'});await dialog.waitFor({state:'visible'});
  assert.ok((await dialog.innerText()).includes('2024 年 1 月'));
  assert.equal(await dialog.getByRole('link',{name:/Google 街景/}).count(),2);
  let rect=await dialog.boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=w+1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),w);
  await page.screenshot({path:path.join(out,'zy-evidence-'+w+'.png')});
  await dialog.getByRole('button',{name:'關閉'}).click();
  for(let i of [0,3,4,2]){
   await page.locator('footer button').nth(i).evaluate(b=>b.scrollIntoView({inline:'center',block:'nearest'})); await page.locator('footer button').nth(i).click();assert.equal(await page.locator('footer button').nth(i).getAttribute('aria-pressed'),'true');
   await page.screenshot({path:path.join(out,'zy-view-'+i+'-'+w+'.png')});
   if(w===1200&&i===0&&process.env.DONGHAI_RENDER_PREVIEW==='1'){
    const raw=await page.locator('canvas').evaluate(el=>el.toDataURL('image/webp',.90));assert.ok(raw.startsWith('data:image/webp;base64,'));
    const data=Buffer.from(raw.split(',')[1],'base64');assert.ok(data.length>20000);fs.writeFileSync(path.join(root,'site/lampstand/preview-zy.webp'),data);
   }
  }
  await page.locator('footer button').nth(5).click();assert.equal(await page.locator('footer button').nth(5).innerText(),'日景');
  assert.deepEqual(errors,[]);await context.close();console.log(w+'px: 5 views, night toggle, evidence links, no overflow/errors passed');
 }
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();