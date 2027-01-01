const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),port=8870,base='http://localhost:'+port;
const server=spawn(process.execPath,['tests/lamp_dev.mjs',String(port)],{cwd:root,env:{...process.env,EMPTY:'1'},stdio:'ignore',windowsHide:true});
const blocked=['120.6855348,24.1417008','120.7190972,24.3027269','120.79595,24.273202'],current='120.6410593,24.1040476';
(async()=>{let browser;try{
 for(let j=0;j<60;j++){try{if((await fetch(base+'/lamp/')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===59)throw Error('dev server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const w of [390,1200]){
 const context=await browser.newContext({viewport:{width:w,height:w===390?780:900},locale:'zh-TW',serviceWorkers:'block',permissions:['geolocation'],geolocation:{latitude:24.272429,longitude:120.791719,accuracy:10}});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',async r=>{if(r.url().endsWith('/api/lamp/log'))console.log('synthetic log HTTP',r.status(),(await r.json()).error||'ok')});
 await page.goto(base+'/dev-login?u=guard'+w);await page.waitForFunction('Social.S.on&&Social.S.me',{},{timeout:45000});
 await page.getByText('進入臺灣').first().click();await page.waitForFunction('ready',{},{timeout:60000});
 for(const id of blocked){await page.evaluate(i=>Social.open(i),id);await page.waitForSelector('#hall:visible');const card=page.locator('#hall-in');assert.ok((await card.innerText()).includes('暫停新增打卡'));assert.equal(await card.locator('#here,#pray,#h-spin,#h-near').count(),0);assert.equal(await card.getByRole('link',{name:'導航 ↗',exact:true}).count(),0);assert.equal(await card.getByRole('link',{name:'實景參考位置 ↗',exact:true}).count(),1);assert.ok(await card.locator('.mdl').isVisible());await page.screenshot({path:path.join(process.env.DONGHAI_ARTIFACT_DIR,'guard-card-'+id.split(',')[0]+'-'+w+'.png')});await page.evaluate(()=>document.getElementById('hall').close())}
 await page.locator('#book').click();await page.locator('#q').fill('石岡');const article=page.locator('#list article').first();assert.ok((await article.innerText()).includes('暫停新打卡'));assert.ok((await article.getByRole('link',{name:'實景參考位置 ↗'}).getAttribute('href')).includes('/search/'));assert.equal(await article.getByRole('link',{name:'導航 ↗',exact:true}).count(),0);await page.evaluate(()=>document.getElementById('panel').close());
 // A blocked point may be viewed, but cannot be stored as a new visit (including offline pending).
 const denied=await page.evaluate(i=>Social.visit(i),blocked[2]);assert.ok(denied.includes('暫停'));assert.equal(await page.evaluate(i=>!!visits[i],blocked[2]),false);
 const oldLogs=await page.evaluate(()=>JSON.stringify(Social.S.me.halls));
 await page.locator('#gps').click();await page.locator('#start').click();await page.waitForFunction(()=>document.querySelector('#result').textContent.includes('暫停在此打卡'),{},{timeout:30000});
 await page.screenshot({path:path.join(process.env.DONGHAI_ARTIFACT_DIR,'guard-gps-'+w+'.png')});
 assert.equal(await page.evaluate(()=>JSON.stringify(Social.S.me.halls)),oldLogs);assert.equal(await page.evaluate(i=>!!visits[i],blocked[2]),false);await page.evaluate(()=>document.getElementById('check').close());
 await page.evaluate(i=>Social.open(i),current);await page.waitForSelector('#hall:visible');assert.equal(await page.locator('#hall-in').getByRole('link',{name:'導航 ↗',exact:true}).count(),1);assert.ok(await page.locator('#here').isVisible());assert.ok(await page.locator('#pray').isVisible());await page.evaluate(()=>document.getElementById('hall').close());
 // Positive-control synthetic location at the current仁德 address; not real GPS or production.
 const coords=await page.evaluate(i=>{const h=visitHalls.find(a=>a.id===i);return {latitude:h.y,longitude:h.x,accuracy:8}},current);await context.setGeolocation(coords);
 await page.locator('#gps').click();await page.locator('#start').click();await page.waitForFunction(()=>document.getElementById('result').textContent.includes('打卡成功'),{},{timeout:30000});await page.waitForFunction(i=>Social.S.me.halls[i]?.v===1,current,{timeout:20000});assert.ok(await page.evaluate(i=>!!visits[i],current));assert.deepEqual(errors,[]);
 await context.close();console.log(w+'px: blocked 3 status cards, passport, denied direct/GPS, normal simulated check-in and log passed');
 }
 // Old viewer page route kept for customers with older sessions; only use the local dev server.
 const legacyContext=await browser.newContext({viewport:{width:390,height:780},locale:'zh-TW',serviceWorkers:'block'});
 const oldPage=await legacyContext.newPage(),oldErrors=[];oldPage.on('pageerror',e=>oldErrors.push(e.message));
 await oldPage.goto(base+'/lampstand/index.html');await oldPage.waitForFunction('typeof legacyHallActionAllowed === "function"',{},{timeout:45000});
 await oldPage.evaluate(()=>{summary();list();document.getElementById('panel').showModal()});await oldPage.locator('#q').fill('石岡');
 const oldRow=oldPage.locator('#list article').first();assert.ok((await oldRow.innerText()).includes('暫停新打卡'));assert.equal(await oldRow.getByRole('link',{name:'導航 ↗',exact:true}).count(),0);assert.ok((await oldRow.getByRole('link',{name:'實景參考位置 ↗'}).getAttribute('href')).includes('/search/'));
 await oldPage.locator('#q').fill('仁德');assert.ok(await oldPage.locator('#list article').filter({hasText:'仁德會所'}).getByRole('link',{name:'導航 ↗',exact:true}).count());
 await legacyContext.close();console.log('legacy 390px passport and policy passed');
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();
