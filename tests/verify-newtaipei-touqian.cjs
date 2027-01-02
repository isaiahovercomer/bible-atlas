const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.DONGHAI_ARTIFACT_DIR,port=9068,base='http://127.0.0.1:'+port;
const server=spawn('python',['-X','utf8','tests/serve.py',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{let browser;try{
 for(let j=0;j<50;j++){try{if((await fetch(base+'/lampstand/hall-newtaipei-touqian.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===49)throw Error('server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const w of [390,1200]){
  const context=await browser.newContext({viewport:{width:w,height:w===390?780:900},deviceScaleFactor:1,locale:'zh-TW',serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/lampstand/hall-newtaipei-touqian.html?view=entry');await page.waitForSelector('body.ready',{state:'attached',timeout:45000});
  await page.waitForTimeout(300);assert.equal(await page.locator('canvas').count(),1);assert.equal(await page.locator('a.h-back').getAttribute('href'),'/lamp/?model=hall-newtaipei-touqian');
  assert.equal(await page.locator('footer button').nth(1).getAttribute('aria-pressed'),'true');
  await page.screenshot({path:path.join(out,'nt58-entry-'+w+'.png')});
  await page.getByRole('button',{name:'資料',exact:true}).click();await page.getByRole('button',{name:/實景佐證/}).click();
  const dialog=page.getByRole('dialog',{name:'新北五十八會所（頭前）實景佐證'});await dialog.waitFor({state:'visible'});
  assert.ok((await dialog.innerText()).includes('2025年'));
  assert.equal(await dialog.getByRole('link',{name:/2025年4月/}).count(),5);
  let rect=await dialog.boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=w+1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),w);
  await page.screenshot({path:path.join(out,'nt58-evidence-'+w+'.png')});
  await dialog.getByRole('button',{name:'關閉'}).click();
  let fullCard;for(let i of [0,1,2,3,4,5,6]){
   await page.locator('footer button').nth(i).click();assert.equal(await page.locator('footer button').nth(i).getAttribute('aria-pressed'),'true');
   await page.screenshot({path:path.join(out,'nt58-view-'+i+'-'+w+'.png')});
   if(w===1200&&process.env.DONGHAI_RENDER_PREVIEW==='1'){
    if(i===0)fullCard=await page.locator('canvas').evaluate(el=>el.toDataURL('image/png'));
    if(i===1){
      const raw=await page.locator('canvas').evaluate(async (el,full)=>{const cv=document.createElement('canvas');cv.width=el.width;cv.height=el.height;const g=cv.getContext('2d');const tower=new Image();tower.src=full;await tower.decode();g.drawImage(tower,0,0);g.fillStyle='#193244';g.fillRect(22,cv.height-137,625,115);g.fillStyle='#fff5df';g.font='bold 25px Noto Sans CJK TC,Microsoft JhengHei,sans-serif';g.fillText('新北五十八會所（頭前）',44,cv.height-95);g.font='21px Noto Sans CJK TC,Microsoft JhengHei,sans-serif';g.fillStyle='#ffda9a';g.fillText('駅森19層｜思源路408號2樓',44,cv.height-55);const bx=cv.width-375;g.fillStyle='#193244';g.fillRect(bx,140,350,478);g.fillStyle='#fff5df';g.font='bold 22px Microsoft JhengHei,sans-serif';g.fillText('福美街・58會所入口',bx+16,172);g.drawImage(el,el.width*.29,el.height*.14,el.width*.42,el.height*.68,bx+9,185,332,408);g.font='16px Microsoft JhengHei,sans-serif';g.fillStyle='#ffda9a';g.fillText('官方照片核對：棕底白字',bx+16,609);return cv.toDataURL('image/webp',.90)},fullCard);
      assert.ok(raw.startsWith('data:image/webp;base64,'));const data=Buffer.from(raw.split(',')[1],'base64');assert.ok(data.length>20000);fs.writeFileSync(path.join(root,'site/lampstand/preview-newtaipei-touqian.webp'),data);
    }
   }
  }
  await page.locator('footer button').nth(7).click();assert.equal(await page.locator('footer button').nth(7).innerText(),'日景');
  assert.deepEqual(errors,[]);await context.close();console.log(w+'px: 7 views, night toggle, evidence links, no overflow/errors passed');
 }
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();