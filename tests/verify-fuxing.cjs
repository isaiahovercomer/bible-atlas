const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.DONGHAI_ARTIFACT_DIR,port=8841,base='http://127.0.0.1:'+port;
const server=spawn('python',['-X','utf8','tests/serve.py',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{let browser;try{
 for(let j=0;j<50;j++){try{if((await fetch(base+'/lampstand/fx.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===49)throw Error('server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const w of [390,1200]){
  const context=await browser.newContext({viewport:{width:w,height:w===390?780:900},deviceScaleFactor:1,locale:'zh-TW',serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/lampstand/fx.html?view=entry');await page.waitForSelector('body.ready',{state:'attached',timeout:45000});
  await page.waitForTimeout(300);assert.equal(await page.locator('canvas').count(),1);
  assert.equal(await page.locator('footer button').nth(1).getAttribute('aria-pressed'),'true');
  await page.screenshot({path:path.join(out,'fx-entry-'+w+'.png')});
  await page.getByRole('button',{name:'實景佐證',exact:true}).click();
  const dialog=page.getByRole('dialog',{name:'復興大樓實景佐證'});await dialog.waitFor({state:'visible'});
  assert.ok((await dialog.innerText()).includes('2025 年 10 月'));
  assert.equal(await dialog.getByRole('link',{name:/Google 街景/}).count(),2);
  let rect=await dialog.boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=w+1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),w);
  await page.screenshot({path:path.join(out,'fx-evidence-'+w+'.png')});
  await dialog.getByRole('button',{name:'關閉'}).click();
  for(let i of [0,2,3,4,5,6,7]){
   await page.locator('footer button').nth(i).click();assert.equal(await page.locator('footer button').nth(i).getAttribute('aria-pressed'),'true');
   await page.screenshot({path:path.join(out,'fx-view-'+i+'-'+w+'.png')});
   if(w===1200&&[0,6,7].includes(i)&&process.env.DONGHAI_RENDER_PREVIEW==='1'){
    const raw=await page.locator('canvas').evaluate((el,i)=>{const cv=document.createElement('canvas');cv.width=el.width;cv.height=el.height;const g=cv.getContext('2d');g.drawImage(el,0,0);g.fillStyle='#193244';g.fillRect(22,22,440,102);g.fillStyle='#fff5df';g.font='bold 31px Microsoft JhengHei,sans-serif';g.fillText(i===6?'耶穌是主｜街側':i===7?'神愛世人｜鐵路側':'臺中復興大樓',44,64);g.font='24px Microsoft JhengHei,sans-serif';g.fillStyle='#ffda9a';g.fillText(i===7?'2023實景・紅褐書法字／白密豎格':'2025實景・紅褐書法字／白密豎格',44,103);return cv.toDataURL('image/webp',.90)},i);assert.ok(raw.startsWith('data:image/webp;base64,'));
    const data=Buffer.from(raw.split(',')[1],'base64');assert.ok(data.length>20000);fs.writeFileSync(path.join(root,'site/lampstand/'+(i===6?'preview-fx-front-sign.webp':i===7?'preview-fx-rear-sign.webp':'preview-fx.webp')),data);
   }
  }
  await page.getByRole('button',{name:'夜景',exact:true}).click();assert.equal(await page.locator('footer button').nth(8).innerText(),'日景');
  assert.deepEqual(errors,[]);await context.close();console.log(w+'px: 8 views, night toggle, evidence links, no overflow/errors passed');
 }
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();