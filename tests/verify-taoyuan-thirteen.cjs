const {chromium}=require('playwright-core'),{spawn}=require('node:child_process'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.DONGHAI_ARTIFACT_DIR,port=9154,base='http://127.0.0.1:'+port;
const server=spawn('python',['-X','utf8','tests/serve.py',String(port)],{cwd:root,stdio:'ignore',windowsHide:true});
(async()=>{let browser;try{
 for(let j=0;j<50;j++){try{if((await fetch(base+'/lampstand/hall-taoyuan-thirteen.html')).ok)break}catch{}await new Promise(r=>setTimeout(r,200));if(j===49)throw Error('server not ready')}
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROME,headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for(const w of [390,1200]){
  const context=await browser.newContext({viewport:{width:w,height:w===390?780:900},deviceScaleFactor:1,locale:'zh-TW',serviceWorkers:'block'});
  const page=await context.newPage(),errors=[],cardFrames=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/lampstand/hall-taoyuan-thirteen.html?view=entry');await page.waitForSelector('body.ready',{state:'attached',timeout:45000});
  await page.waitForTimeout(300);assert.equal(await page.locator('canvas').count(),1);assert.equal(await page.locator('a.h-back').getAttribute('href'),'/lamp/?model=hall-taoyuan-thirteen');
  assert.equal(await page.locator('footer button').nth(1).getAttribute('aria-pressed'),'true');
  await page.screenshot({path:path.join(out,'ty13-entry-'+w+'.png')});
  await page.getByRole('button',{name:'資料',exact:true}).click();await page.getByRole('button',{name:/實景佐證/}).click();
  const dialog=page.getByRole('dialog',{name:'桃園十三會所（寶慶）實景佐證'});await dialog.waitFor({state:'visible'});
  assert.ok((await dialog.innerText()).includes('2026年1月'));
  assert.equal(await dialog.getByRole('link',{name:/2026年1月/}).count(),3);
  let rect=await dialog.boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=w+1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),w);
  await page.screenshot({path:path.join(out,'ty13-evidence-'+w+'.png')});
  await dialog.getByRole('button',{name:'關閉'}).click();
  for(let i of [0,1,2,3,4,5,6,7,8]){
   await page.locator('footer button').nth(i).click();assert.equal(await page.locator('footer button').nth(i).getAttribute('aria-pressed'),'true');
   await page.screenshot({path:path.join(out,'ty13-view-'+i+'-'+w+'.png')});
   if(w===1200&&[0,2,3].includes(i)&&process.env.DONGHAI_RENDER_PREVIEW==='1') cardFrames.push(await page.locator('canvas').evaluate(el=>el.toDataURL('image/png')));
  }
  if(w===1200&&process.env.DONGHAI_RENDER_PREVIEW==='1'){
   const raw=await page.evaluate(async frames=>{
    const imgs=await Promise.all(frames.map(async src=>{const i=new Image();i.src=src;await i.decode();return i}));
    const cv=document.createElement('canvas');cv.width=1200;cv.height=900;const g=cv.getContext('2d');g.fillStyle='#bbd2dc';g.fillRect(0,0,1200,900);
    g.fillStyle='#193244';g.fillRect(0,0,1200,108);g.fillStyle='#fff5df';g.font='bold 34px Noto Sans CJK TC,Microsoft JhengHei,sans-serif';g.fillText('桃園十三會所（寶慶）',36,49);g.fillStyle='#ffda9a';g.font='21px Noto Sans CJK TC,Microsoft JhengHei,sans-serif';g.fillText('寶慶路428號2樓｜2026現況與歷史直牌對照',36,85);
    g.drawImage(imgs[0],330,80,540,760,18,128,590,748);
    for(let j=1;j<=2;j++){const x=630+(j-1)*280;g.fillStyle='#f2ebde';g.fillRect(x,142,260,650);g.drawImage(imgs[j],405,145,390,625,x+12,157,236,510);g.fillStyle='#243642';g.font='bold 21px Noto Sans CJK TC,Microsoft JhengHei,sans-serif';g.fillText(j===1?'北面｜2026年1月':'南面｜2015年4月',x+12,707);g.font='17px Noto Sans CJK TC,Microsoft JhengHei,sans-serif';g.fillText(j===1?'現況文字已核':'2026現況部分遮擋',x+12,743)}
    g.fillStyle='#334c57';g.font='18px Noto Sans CJK TC,Microsoft JhengHei,sans-serif';g.fillText('中國江山共用住宅大樓｜會所門牌為2樓',30,880);
    return cv.toDataURL('image/webp',.90)},cardFrames);assert.ok(raw.startsWith('data:image/webp;base64,'));const data=Buffer.from(raw.split(',')[1],'base64');assert.ok(data.length>20000);fs.writeFileSync(path.join(root,'site/lampstand/preview-taoyuan-thirteen.webp'),data);
  }
  await page.locator('footer button').nth(9).click();assert.equal(await page.locator('footer button').nth(9).innerText(),'日景');
  assert.deepEqual(errors,[]);await context.close();console.log(w+'px: 9 views, night toggle, evidence links, no overflow/errors passed');
 }
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();