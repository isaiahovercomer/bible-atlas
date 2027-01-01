window.LampLoot=(()=>{
 const gear={oil:['燈油','補給',45],bread:['旅途乾糧','補給',30],boots:['平安的鞋','裝備',15],shield:['信心的盾牌','防具',7],sword:['那靈的劍','武器',3]}
 const dialog=document.createElement('dialog')
 dialog.id='lampDrop'
 document.body.append(dialog)
 const mount=document.createElement('div');dialog.append(mount);const root=mount.attachShadow({mode:'open'})
 dialog.style.cssText='width:min(410px,94vw);max-height:94dvh;background:#071a28;color:#edf6fb;border:1px solid #af9159;border-radius:24px;padding:0;overflow:auto;box-shadow:0 24px 80px #02091288'
 const styles=`<style>*{box-sizing:border-box}section{font:15px/1.55 system-ui;text-align:center;background:radial-gradient(ellipse at 50% 37%,#214359,transparent 60%),#071a28;padding:20px;color:#ecf5fa}h2{font:600 21px/1.4 serif;letter-spacing:.07em;margin:12px 0 4px}small{color:#b2ceda;display:block;font-size:12px}b{color:#ffdc8e;letter-spacing:.12em}button,a{cursor:pointer;border:1px solid #718990;background:#122f44;color:#fff;padding:10px 17px;border-radius:30px;font:600 14px system-ui;text-decoration:none;display:inline-block}button:disabled{opacity:.6}button:hover,a:hover{border-color:#ffcb68}#exit{float:right;padding:6px 11px;font-size:12px}#go{background:#ffdc91;color:#122639;border:0;padding:12px 27px;font-size:16px}canvas{display:block;max-width:100%;width:auto;margin:4px auto;touch-action:none;cursor:grab;height:min(37dvh,300px);object-fit:contain}#card{height:min(49dvh,412px);cursor:auto}#tag{text-align:left;padding:6px 0;font-size:12px;letter-spacing:.22em;color:#ffdb90}p{margin:8px 0 12px}details{margin-top:13px;color:#bcd2db;font-size:12px}summary{cursor:pointer}.line{display:flex;align-items:center;justify-content:space-between;text-align:left;border-bottom:1px solid #ffffff1a;padding:9px 0;gap:8px}.line button{padding:7px 13px;text-align:left;font-weight:400}#item{padding:8px;background:#ffffff0b;border:1px solid #ffffff21;border-radius:12px;margin:8px 0 14px}#item strong{color:#ffdc91}#item small{margin-top:3px}</style>`
 const el=id=>root.getElementById(id)
 let epoch=0
 function clear(){epoch++;dialog.close();root.replaceChildren()}
 dialog.oncancel=()=>{epoch++;root.replaceChildren()}
 function page(tag,html){
  epoch++;root.innerHTML=styles+'<section><button id="exit">關閉</button><div id="tag"></div>'+html+'</section>'
  el('exit').onclick=clear;el('tag').textContent=tag
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  return epoch
 }
 function lamp(c,a){
  const yellow='#ffe99f'
  function path(pts,color,w){
   c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.lineWidth=w;c.strokeStyle=color;c.lineCap='round';c.lineJoin='round';c.stroke()
  }
  function oval(x,y,w,h,color){
   c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=color;c.fill()
  }
  const gold=c.createLinearGradient(-120,0,113,0)
  ;['#c28035','#fff3b8','#dd9636','#fff5bd','#b46e22','#ffe597','#e7a947'].forEach((v,i)=>gold.addColorStop(i/6,v))
  c.save()
  for(let i=0;i<72;i++){
   let v=Math.PI*i/36+a*.28
   path([[Math.cos(v)*156,Math.sin(v)*144],[Math.cos(v)*(i%6?159:165),Math.sin(v)*(i%6?147:153)]],i%6?'#eec77666':'#ffde89',1.6)
  }
  oval(0,104,83,10,'#07121c55')
  for(let [y,w] of [[100,52],[92,45],[83,30],[76,19]]){oval(0,y,w,9,'#935223');oval(0,y-3,w,8,gold)}
  function pipe(pts,w){
   path(pts,'#9b561d',w+3);path(pts,gold,w);path(pts.map(([x,y])=>[x-1.5,y-1.7]),'#fff1a8',1.6)
  }
  pipe([[0,79],[0,-68]],12)
  for(let y of [56,35,14,-8,-30])oval(0,y,10,5,gold)
  const arms=Array.from({length:7},(_,i)=>i-3).sort((x,y)=>(x-y)*Math.sin(a))
  for(let k of arms){
   const x=k*37*Math.cos(a),z=k*37*Math.sin(a),y=-65+z*.18
   if(k)pipe(Array.from({length:28},(_,i)=>{let t=i*Math.PI/54;return [x*Math.sin(t),y+(24+Math.abs(k)*31)*Math.cos(t)]}),8)
   oval(x,y,13,6,gold);oval(x,y-5,15,4,'#fff0a2')
   c.save();c.translate(x,y-11);c.shadowBlur=22;c.shadowColor='#ffc336'
   c.beginPath();c.moveTo(0,4);c.bezierCurveTo(-16,-2,-2,-15,2,-28);c.bezierCurveTo(6,-14,15,-1,0,4);c.fillStyle='#ffba41';c.fill()
   oval(0,-4,4,8,'#fff9c6');c.restore()
  }
  c.restore()
 }
 function open({a,rows=[],today,claim,demo=false}){
  const current=rows.find(x=>x.hall===a.id&&x.day===today)
  if(current)return showCard(a,current,rows,false)
  let key=page(demo?'體驗模式  /  不記入護照':'實地探訪  /  金燈臺','<h2 id="name"></h2><small id="day"></small><canvas id="wheel" width="720" height="640" aria-label="七枝金燈臺，左右滑動或按下方按鈕旋轉"></canvas><p id="msg" role="status">向左或向右刷動金燈臺</p><button id="go">轉動金燈臺</button><details><summary>領取規則與機率</summary>每處每日一次，臺灣時間零時重置。首次轉動收錄圖卡，每次獲得一件物品。<br>'+Object.values(gear).map(([n,,v])=>n+' '+v+'%').join(' · ')+'<br>物品目前供收藏，尚未開放使用或戰鬥。</details>')
  el('name').textContent=a.names[0]
  el('day').textContent=demo?'試轉不會解鎖地圖或發放物品':'請在兩分鐘內轉動 · 每處每日一次'
  const wheel=el('wheel'),c=wheel.getContext('2d')
  function draw(angle){c.setTransform(2,0,0,2,360,320);c.clearRect(-180,-160,360,320);lamp(c,angle)}
  let busy=false,start=null
  draw(0)
  function turn(dir){
   if(busy||key!==epoch)return
   busy=true;start=null;el('go').disabled=true;el('msg').textContent='金燈臺轉動中…'
   const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1560
   const motion=new Promise(done=>{
    const begin=performance.now();setTimeout(done,duration+150)
    function frame(t){
     if(epoch!==key||!wheel.isConnected)return done()
     const p=duration?Math.max(0,Math.min(1,(t-begin)/duration)):1
     draw(dir*6*Math.PI*(1-(1-p)**3))
     if(p<1)requestAnimationFrame(frame);else done()
    }
    requestAnimationFrame(frame)
   })
   const result=demo?Promise.resolve({drop:{hall:a.id,item:pick(),day:'體驗版'},spins:[]}):Promise.resolve().then(claim)
   Promise.allSettled([motion,result]).then(([,out])=>{
    if(key!==epoch)return
    if(out.status==='rejected'){
     busy=false;el('msg').textContent=out.reason?.message==='422'?'已逾時，請關閉並重新定位。':'未確認領取，請重試或重新同步護照。'
     el('go').disabled=out.reason?.message==='422';return
    }
    const {drop,spins}=out.value
    showCard(a,drop,spins,demo,rows.some(r=>r.hall===a.id)?'回訪補給':'首次收藏')
   })
  }
  wheel.onpointerdown=e=>{if(!busy&&e.isPrimary){start=e.clientX;wheel.setPointerCapture(e.pointerId)}}
  wheel.onpointermove=e=>{if(start!==null&&e.isPrimary&&!busy)draw((e.clientX-start)*.013)}
  wheel.onpointercancel=()=>{start=null;if(!busy)draw(0)}
  wheel.onpointerup=e=>{if(start===null||!e.isPrimary)return;let d=e.clientX-start;start=null;if(Math.abs(d)>27)turn(Math.sign(d));else draw(0)}
  el('go').onclick=()=>turn(1)
 }
 function pick(){let n=Math.random()*100;return Object.keys(gear).find(k=>(n-=gear[k][2])<0)||'oil'}
 function showCard(a,drop,rows,demo,label='探訪收藏',back){
  const key=page(demo?'試轉圖卡  /  不記入護照':label,'<canvas width="720" height="936" id="card"></canvas><div id="item" role="status"></div><a id="save">儲存圖卡</a> <button id="more"></button>')
  const card=el('card'),c=card.getContext('2d')
  const [name,type]=gear[drop.item]
  const visits=rows.filter(r=>r.hall===a.id)
  const first=visits[0]?.day||drop.day
  el('item').innerHTML='<strong>'+type+'　'+name+' × 1</strong><small>'+(demo?'體驗物品，不會保留':drop.day+' 領取 · 累計轉動 '+visits.length+' 次')+'</small>'
  el('more').textContent=demo?'再試一次':back?'回背包':'完成'
  el('more').onclick=demo?()=>open({a,demo}):back||clear
  card.setAttribute('aria-label',a.names[0]+' 探訪圖卡')
  const serial=Array.from(a.id).reduce((n,v)=>(n*31+v.charCodeAt(0))>>>0,0)
  const img=new Image()
  function paint(photo){
   if(key!==epoch)return
   const g=c.createLinearGradient(0,0,0,936)
   g.addColorStop(0,'#0d2539');g.addColorStop(.6,'#172f40');g.addColorStop(1,'#071825')
   c.fillStyle=g;c.fillRect(0,0,720,936)
   if(photo)c.drawImage(img,30,104,660,600)
   else{
    c.save();c.translate(360,386);c.scale(1.75,1.75);lamp(c,(serial%25-12)*.015);c.restore()
   }
   c.strokeStyle='#eacd89';c.lineWidth=2;c.strokeRect(23,23,674,890);c.strokeRect(32,32,656,872)
   for(let i=0;i<4;i++){c.save();c.translate(i%2?688:32,i>1?904:32);c.rotate(Math.PI/4);c.fillStyle='#ffdd88';c.fillRect(-8,-8,16,16);c.restore()}
   function line(str,y,size,color='#ffda87',font='serif'){
    c.textAlign='center';c.fillStyle=color
    do{c.font='600 '+size--+'px '+font}while(c.measureText(str).width>604&&size>17)
    c.fillText(str,360,y,604)
   }
   line('看 見 金 燈 臺   ✦   '+(demo?'體 驗 卡':'探 訪 卡'),88,29)
   line(a.names[0],750,48,'#fff0ce')
   line(a.addr[0],804,26,'#c4d8e0','sans-serif')
   line((demo?'非打卡紀錄':'首次收藏  '+first)+'   ·   '+serial.toString(36).toUpperCase().padStart(7,'0'),868,23,'#eccd88','sans-serif')
   try{el('save').href=card.toDataURL('image/png');el('save').download=a.names[0]+(demo?'試轉':'探訪')+'.png'}catch{el('save').hidden=true}
  }
  paint(false)
  if(a.model){img.onload=()=>paint(true);img.src=({fx:'fx5.jpg',tp:'preview-tp.webp?v=1',zy:'preview-zy.webp?v=1',xj:'preview-xj.webp?v=1',nantou:'nt.jpg'})[a.model]||'preview-'+a.model+'.webp'}
 }
 function book(rows,halls){
  const all=new Map(halls.map(h=>[h.id,h])),latest=new Map(rows.map(r=>[r.hall,r]))
  page('探訪護照  /  個人收藏','<h2>我的背包</h2><small>收藏 '+latest.size+' 處 · 轉動 '+rows.length+' 次</small><div id="bag"></div><h2>會所圖卡</h2><div id="list"></div>')
  for(const [id,[name,type]] of Object.entries(gear)){
   const n=rows.filter(x=>x.item===id).length
   el('bag').insertAdjacentHTML('beforeend','<div class="line"><small>'+type+'</small>'+name+'<b>× '+n+'</b></div>')
  }
  if(!rows.length)el('list').textContent='到達會所後定位，再刷動金燈臺收藏第一張卡。'
  for(const [id,row] of [...latest].reverse()){
   const a=all.get(id);if(!a)continue
   const b=document.createElement('button')
   b.textContent=a.names[0];b.onclick=()=>showCard(a,row,rows,false,'探訪收藏',()=>book(rows,halls));el('list').append(b)
  }
 }
 return {open,book,clear}
})()
