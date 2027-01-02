const hallRegistry=require('./hall-registry-expectations.json');
const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),port=8845,base='http://127.0.0.1:'+port,old='120.6426455,24.1042354',current='120.6410593,24.1040476';
const server=spawn(process.execPath,['tests/lamp_dev.mjs',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{let browser;try{
 for(let j=0;j<60;j++){try{if((await fetch(base+'/lamp/')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===59)throw Error('dev server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const context=await browser.newContext({viewport:{width:390,height:780},locale:'zh-TW',hasTouch:true,serviceWorkers:'block'}),page=await context.newPage(),err=[];page.on('pageerror',e=>err.push(e.message));
 await page.addInitScript(({old})=>{if(location.pathname==='/lamp/')localStorage.setItem('lampstand.tw.visits',JSON.stringify({[old]:'2026/12/01'}))},{old});
 await page.goto(base+'/lamp/');await page.waitForFunction('Social.S.on',{},{timeout:45000});
 const result=await page.evaluate(({old,current})=>({raw:halls.length,active:activeHalls.length,old:MODEL[old],model:MODEL[current],rawVisit:visits[old],currentVisit:visits[current],display:displayVisit(current),saved:JSON.parse(localStorage.getItem('lampstand.tw.visits'))[old]}),{old,current});
 assert.equal(result.raw,hallRegistry.ids.length);assert.equal(result.active,hallRegistry.activeCount);assert.equal(result.old,undefined);assert.equal(result.model.id,'rende');assert.equal(result.rawVisit,'2026/12/01');assert.equal(result.currentVisit,undefined);assert.equal(result.display,'2026/12/01');assert.equal(result.saved,'2026/12/01');
 await page.getByText('進入臺灣').first().click();await page.waitForFunction('ready',{},{timeout:60000});
 await page.locator('#cat').click();await page.locator('#cat-q').fill('烏日會所');assert.equal(await page.locator('[data-go="'+old+'"]').count(),0);assert.equal(await page.locator('[data-go="'+current+'"]').count(),1);await page.locator('[data-go="'+current+'"]').click();
 await page.waitForFunction(id=>city&&[...city.tiles.values()].some(t=>t.g&&t.g.children.some(m=>m.userData.hall===id)),current,{timeout:90000});
 assert.equal(await page.evaluate(id=>city.hallTop(id),old),null);
 await page.locator('#book').click();await page.locator('#q').fill('烏日會所');assert.ok((await page.locator('#list').innerText()).includes('歷史記錄'));await page.getByRole('button',{name:'查看歷史記錄'}).click();assert.ok((await page.locator('#hall-in').innerText()).includes('你的舊編號紀錄'));assert.equal(await page.locator('#here').count(),0);assert.equal(await page.locator('#pray').count(),0);
 await page.getByRole('button',{name:'查看仁德會所・現址'}).click();assert.ok((await page.locator('#hall-in').innerText()).includes('仁德'));assert.ok((await page.locator('#hall-in').innerText()).includes('105巷60號'));assert.deepEqual(err,[]);
 await page.goto(base+'/lampstand/hall-wuri.html');assert.ok((await page.locator('main').innerText()).includes('2013年9月25日門牌整編'));assert.ok((await page.locator('main').innerText()).includes('信義街105巷60號'));assert.equal(await page.locator('canvas').count(),0);assert.equal(await page.getByRole('link',{name:/查看仁德會所3D入口/}).count(),1);
 await page.goto(base+'/lampstand/gallery.html');assert.equal(await page.locator('article#wuri').count(),0);assert.equal(await page.locator('article#rende').count(),1);assert.ok((await page.locator('article#rende').innerText()).includes('烏日會所'));console.log('390px physical map, old-name search, unchanged local visit, historical record view, corrected link, gallery de-duplication passed');
 await context.close()
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();