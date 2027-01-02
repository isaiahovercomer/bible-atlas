const hallRegistry=require('./hall-registry-expectations.json');
const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),port=8931,base='http://127.0.0.1:'+port,id='121.4645052,24.9858467';
const server=spawn(process.execPath,['tests/lamp_dev.mjs',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{let browser;try{
 for(let j=0;j<60;j++){try{if((await fetch(base+'/lamp/')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===59)throw Error('dev server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const context=await browser.newContext({viewport:{width:390,height:780},locale:'zh-TW',hasTouch:true,serviceWorkers:'block'}),page=await context.newPage(),err=[];page.on('pageerror',e=>err.push(e.message));
 await page.goto(base+'/lamp/');await page.waitForFunction('Social.S.on',{},{timeout:45000});
 const result=await page.evaluate(i=>({h:halls.find(x=>x.id===i),model:MODEL[i],count:halls.length}),id);assert.equal(result.count,hallRegistry.ids.length);assert.equal(result.h.x,121.4645052);assert.equal(result.h.y,24.9858467);assert.equal(result.h.model,'newtaipei-jincheng');assert.equal(result.model.angle,334);assert.equal(result.model.img,'preview-newtaipei-jincheng.webp?v=1');
 await page.getByText('進入臺灣').first().click();await page.waitForFunction('ready',{},{timeout:60000});
 await page.locator('#cat').click();await page.locator('#cat-q').fill('金城會所');await page.locator('[data-go="'+id+'"]').click();
 try{await page.waitForFunction(i=>city&&[...city.tiles.values()].some(t=>t.g&&t.g.children.some(m=>m.userData.hall===i)),id,{timeout:90000})}catch(e){console.error('city diagnostic',await page.evaluate(i=>({ready,loaded:!!city,top:city?.hallTop(i),tiles:city?.tiles?.size,models:typeof MODEL!=='undefined'?!!MODEL[i]:false}),id),err);await page.screenshot({path:path.join(process.env.DONGHAI_ARTIFACT_DIR,'map-timeout.png')});throw e}
 const H=await page.evaluate(i=>city.hallTop(i).H,id);assert.ok(H>=37&&H<=43,'map height '+H);assert.deepEqual(err,[]);await page.screenshot({path:path.join(process.env.DONGHAI_ARTIFACT_DIR,'nt12-map-390.png')});await page.evaluate(i=>Social.open(i),id);await page.waitForSelector('#hall:visible');assert.ok((await page.locator('#hall-in').innerText()).includes('金城會所'));console.log('390px actual map catalog and NewTaipeiJincheng model loaded; hall height',H);await context.close();
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();