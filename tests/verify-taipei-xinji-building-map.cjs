const hallRegistry=require('./hall-registry-expectations.json');
const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),port=9085,base='http://127.0.0.1:'+port,id='121.558796643074,25.032822850641';
const server=spawn(process.execPath,['tests/lamp_dev.mjs',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{let browser;try{
 for(let j=0;j<60;j++){try{if((await fetch(base+'/lamp/')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===59)throw Error('dev server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const context=await browser.newContext({viewport:{width:390,height:780},locale:'zh-TW',hasTouch:true,serviceWorkers:'block'}),page=await context.newPage(),err=[];page.on('pageerror',e=>err.push(e.message));
 await page.goto(base+'/lamp/');await page.waitForFunction('Social.S.on',{},{timeout:45000});
 const result=await page.evaluate(i=>({h:halls.find(x=>x.id===i),model:MODEL[i],count:halls.length}),id);assert.equal(result.count,hallRegistry.ids.length);assert.equal(result.h.x,121.5588182);assert.equal(result.h.y,25.0327418);assert.equal(result.h.model,'taipei-xinji-building');assert.equal(result.h.names.length,5);assert.equal(result.h.addr.length,5);assert.equal(result.model.angle,180);assert.equal(result.model.img,'preview-taipei-xinji-building.webp?v=1');
 await page.getByText('進入臺灣').first().click();await page.waitForFunction('ready',{},{timeout:60000});
 await page.locator('#cat').click();await page.locator('#cat-q').fill('六會所');await page.locator('[data-go="'+id+'"]').click();
 await page.waitForFunction(i=>city&&[...city.tiles.values()].some(t=>t.g&&t.g.children.some(m=>m.userData.hall===i)),id,{timeout:90000});
 const H=await page.evaluate(i=>city.hallTop(i).H,id);assert.ok(H>=98&&H<=101,'map height '+H);assert.deepEqual(err,[]);await page.screenshot({timeout:90000,path:path.join(process.env.DONGHAI_ARTIFACT_DIR,'t6-map-390.png')});await page.evaluate(i=>Social.open(i),id);await page.waitForSelector('#hall:visible');assert.ok((await page.locator('#hall-in').innerText()).includes('六會所'));console.log('390px actual map catalog and TaipeiXinjiBuilding model loaded; hall height',H);await context.close();
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();