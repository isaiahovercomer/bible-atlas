const hallRegistry=require('./hall-registry-expectations.json');
const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),port=9093,base='http://127.0.0.1:'+port,id='121.523440434376,25.102559614509';
const server=spawn(process.execPath,['tests/lamp_dev.mjs',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{let browser;try{
 for(let j=0;j<60;j++){try{if((await fetch(base+'/lamp/')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===59)throw Error('dev server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const context=await browser.newContext({viewport:{width:390,height:780},locale:'zh-TW',hasTouch:true,serviceWorkers:'block'}),page=await context.newPage(),err=[];page.on('pageerror',e=>err.push(e.message));
 await page.goto(base+'/lamp/');await page.waitForFunction('Social.S.on',{},{timeout:45000});
 const result=await page.evaluate(i=>({h:halls.find(x=>x.id===i),model:MODEL[i],count:halls.length}),id);assert.equal(result.count,hallRegistry.ids.length);assert.equal(result.h.x,121.5234678);assert.equal(result.h.y,25.1025041);assert.equal(result.h.model,'taipei-sixtythree');assert.equal(result.h.names.length,1);assert.ok(result.h.names[0].includes('六十三'));assert.equal(result.model.angle,270);assert.equal(result.model.img,'preview-taipei-sixtythree.webp?v=1');
 await page.getByText('進入臺灣').first().click();await page.waitForFunction('ready',{},{timeout:60000});
 await page.locator('#cat').click();await page.locator('#cat-q').fill('六十三會所');await page.locator('[data-go="'+id+'"]').click();
 await page.waitForFunction(i=>city&&[...city.tiles.values()].some(t=>t.g&&t.g.children.some(m=>m.userData.hall===i)),id,{timeout:90000});
 const H=await page.evaluate(i=>city.hallTop(i).H,id);assert.ok(H>=21&&H<=24,'map height '+H);assert.deepEqual(err,[]);await page.screenshot({path:path.join(process.env.DONGHAI_ARTIFACT_DIR,'t63-map-390.png')});await page.evaluate(i=>Social.open(i),id);await page.waitForSelector('#hall:visible');assert.ok((await page.locator('#hall-in').innerText()).includes('六十三會所'));console.log('390px actual map catalog and TaipeiSixtythree model loaded; hall height',H);await context.close();
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();