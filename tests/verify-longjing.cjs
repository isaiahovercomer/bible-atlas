const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),port=8871,base='http://localhost:'+port,id='120.562839,24.1930949';
const server=spawn(process.execPath,['tests/lamp_dev.mjs',String(port)],{cwd:root,env:{...process.env,EMPTY:'1'},stdio:'ignore',windowsHide:true});
(async()=>{let browser;try{
 for(let j=0;j<60;j++){try{if((await fetch(base+'/lamp/')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===59)throw Error('server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const w of [390,1200]){
 const context=await browser.newContext({viewport:{width:w,height:w===390?780:900},locale:'zh-TW',serviceWorkers:'block'});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/lampstand/hall-longjing.html');
 if(w===390&&process.env.DONGHAI_RENDER_PREVIEW==='1'){
 const raw=await page.evaluate(()=>{const cv=document.createElement('canvas');cv.width=1200;cv.height=900;const g=cv.getContext('2d');g.fillStyle='#173342';g.fillRect(0,0,1200,900);g.strokeStyle='#CAA96C';g.lineWidth=3;g.roundRect(60,58,1080,784,32);g.stroke();g.textBaseline='top';function text(t,x,y,n,c,b=true){g.font=(b?'700 ':'400 ')+n+'px "Microsoft JhengHei","Noto Sans TC",sans-serif';g.fillStyle=c;g.fillText(t,x,y)}text('看見金燈臺｜場址查核',105,108,31,'#ebc780');text('龍井會所',105,194,99,'#f7f2e8');g.fillStyle='#f4d295';g.beginPath();g.roundRect(105,332,615,84,18);g.fill();text('現行公開場址待核',130,342,53,'#173342');g.beginPath();g.moveTo(105,476);g.lineTo(1090,476);g.strokeStyle='#78949d';g.lineWidth=2;g.stroke();['2016、2017 年有聚會紀錄','2026 年仍有龍井小區聚會','未確認門牌、位置與實際建築'].forEach((t,i)=>{let y=517+i*71;g.beginPath();g.arc(118,y+24,9,0,Math.PI*2);g.fillStyle='#ebc780';g.fill();text(t,149,y,43,'#f3f0e9',false)});text('保留紀錄｜不虛構外觀、不開放新打卡',105,768,32,'#f2d69e');return cv.toDataURL('image/webp',.94)});const data=Buffer.from(raw.split(',')[1],'base64');assert.ok(data.length>20000);fs.writeFileSync(path.join(root,'site/lampstand/preview-longjing.webp'),data);await page.reload()
 }
 assert.equal(await page.locator('canvas').count(),0);assert.equal(await page.getByRole('link',{name:/導航|街景/}).count(),0);assert.ok((await page.locator('main').innerText()).includes('郵寄地址'));assert.ok((await page.locator('main').innerText()).includes('2026年12月22日'));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),w);
 await page.screenshot({path:path.join(process.env.DONGHAI_ARTIFACT_DIR,'longjing-pending-'+w+'.png')});
 await page.goto(base+'/lamp/');await page.waitForFunction('Social.S.on',{},{timeout:45000});await page.getByText('進入臺灣').first().click();await page.waitForFunction('ready',{},{timeout:60000});
 await page.evaluate(i=>Social.open(i),id);await page.waitForSelector('#hall:visible');const card=page.locator('#hall-in');assert.ok((await card.innerText()).includes('不展示任何未證實住宅'));assert.equal(await card.locator('#here,#pray,#h-fly,#orbit').count(),0);assert.equal(await card.getByRole('link',{name:/^(導航|實景參考位置|附近街景) ↗$/}).count(),0);assert.ok(await card.locator('.mdl').isVisible());await page.evaluate(()=>document.getElementById('hall').close());
 await page.locator('#cat').click();await page.locator('#cat-q').fill('龍井');await page.locator('[data-go="'+id+'"]').click();await page.waitForSelector('#hall:visible');assert.ok((await card.innerText()).includes('場址待核'));await page.evaluate(()=>document.getElementById('hall').close());
 await page.locator('#book').click();await page.locator('#q').fill('龍井');const row=page.locator('#list article').filter({hasText:'龍井會所'});assert.equal(await row.getByRole('link',{name:/^(導航|實景參考位置) ↗$/}).count(),0);assert.ok(await row.getByRole('button',{name:'查看查核資料與舊紀錄'}).isVisible());
 assert.equal(await page.evaluate(i=>mappedHalls.some(a=>a.id===i),id),false);assert.deepEqual(errors,[]);await context.close();console.log(w+'px: evidence page no invented model, card/read-only directory and no mapped location passed');
 }
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();
