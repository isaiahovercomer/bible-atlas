const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.DONGHAI_ARTIFACT_DIR,port=8881,base='http://127.0.0.1:'+port;
const server=spawn('python',['-X','utf8','tests/serve.py',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{let browser,gateFrame;try{
 for(let j=0;j<50;j++){try{if((await fetch(base+'/lampstand/hall-meidi.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===49)throw Error('server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const w of [390,1200]){
  const context=await browser.newContext({viewport:{width:w,height:w===390?780:900},deviceScaleFactor:1,locale:'zh-TW',serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/lampstand/hall-meidi.html?view=entry');await page.waitForSelector('body.ready',{state:'attached',timeout:45000});
  await page.waitForTimeout(300);assert.equal(await page.locator('canvas').count(),1);assert.equal(await page.locator('a.h-back').getAttribute('href'),'/lamp/?model=hall-meidi');
  assert.equal(await page.locator('footer button').nth(1).getAttribute('aria-pressed'),'true');
  await page.screenshot({path:path.join(out,'md-entry-'+w+'.png')});
  await page.getByRole('button',{name:'資料',exact:true}).click();await page.getByRole('button',{name:/實景佐證/}).click();
  const dialog=page.getByRole('dialog',{name:'美地社區實景佐證'});await dialog.waitFor({state:'visible'});
  assert.ok((await dialog.innerText()).includes('2025年12月'));
  assert.equal(await dialog.getByRole('link',{name:/Google 街景/}).count(),2);
  let rect=await dialog.boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=w+1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),w);
  await page.screenshot({path:path.join(out,'md-evidence-'+w+'.png')});
  await dialog.getByRole('button',{name:'關閉'}).click();
  for(let i of [0,2,3,4,5,6]){
   await page.locator('footer button').nth(i).click();assert.equal(await page.locator('footer button').nth(i).getAttribute('aria-pressed'),'true');
   await page.screenshot({path:path.join(out,'md-view-'+i+'-'+w+'.png')});
   if(w===1200&&process.env.DONGHAI_RENDER_PREVIEW==='1'&&i===0)gateFrame=await page.locator('canvas').evaluate(el=>el.toDataURL('image/png'));
   if(w===1200&&process.env.DONGHAI_RENDER_PREVIEW==='1'&&i===5){
    const raw=await page.locator('canvas').evaluate(async(el,gate)=>{const img=new Image();img.src=gate;await img.decode();const cv=document.createElement('canvas');cv.width=1200;cv.height=900;const g=cv.getContext('2d');g.fillStyle='#bbd2dc';g.fillRect(0,0,1200,900);g.fillStyle='#173342';g.fillRect(0,0,1200,132);g.fillStyle='#fff4dc';g.font='bold 49px Microsoft JhengHei,sans-serif';g.fillText('美地社區',40,65);g.fillStyle='#ffda9a';g.font='27px Microsoft JhengHei,sans-serif';g.fillText('軍榮三街193號・原創3D局部實景',42,106);g.drawImage(img,0,220,img.width,490,20,145,1160,400);g.fillStyle='#173342';g.font='bold 26px Microsoft JhengHei,sans-serif';g.fillText('2025年12月 公共圍牆及鐵花門',38,560);g.strokeStyle='#728c96';g.beginPath();g.moveTo(40,580);g.lineTo(1160,580);g.stroke();g.drawImage(el,0,165,el.width,590,36,597,575,282);g.fillStyle='#173342';g.font='bold 29px Microsoft JhengHei,sans-serif';g.fillText('2020年11月 活動門廊',635,655);g.font='26px Microsoft JhengHei,sans-serif';g.fillText('另作獨立參考',635,700);g.fillText('非完整會所或室內動線',635,747);g.fillStyle='#385b65';g.font='23px Microsoft JhengHei,sans-serif';g.fillText('其餘樓身及實際入口待核',635,798);return cv.toDataURL('image/webp',.92)},gateFrame);
    assert.ok(raw.startsWith('data:image/webp;base64,'));const data=Buffer.from(raw.split(',')[1],'base64');assert.ok(data.length>20000);fs.writeFileSync(path.join(root,'site/lampstand/preview-meidi.webp'),data);
   }
  }
  await page.locator('footer button').nth(7).click();assert.equal(await page.locator('footer button').nth(7).innerText(),'日景');
  assert.deepEqual(errors,[]);await context.close();console.log(w+'px: 7 views, night toggle, evidence links, no overflow/errors passed');
 }
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();