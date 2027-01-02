export function controls(el,c,r,s,draw,rotate){
 let x=0,y=0,k=1,move=false,w=1,h=1,shot=false,ratio=1
 const panel=document.createElement('aside')
 panel.style.cssText='position:fixed;right:10px;top:50%;transform:translateY(-50%);display:grid;gap:5px;z-index:4'
 panel.innerHTML=['＋','－','平移','置中'].map((v,i)=>'<button style="padding:0;width:43px;height:43px;font-size:'+(i<2?21:13)+'px" aria-label="'+(['放大','縮小','平移','置中'][i])+'">'+v+'</button>').join('')
 document.body.append(panel)
 const [plus,minus,toggle,home]=panel.children
 const pts=new Map()
 function reset(){x=y=0;k=1;pts.clear()}
 function render(){
 if(shot){c.zoom=1;c.clearViewOffset();r.render(s,c);return}      // 錄環景影片：畫面是影片的大小，不讓開上下的欄位
 const header=document.querySelector('header'),footer=document.querySelector('footer')
 const shift=Math.max(-h*.09,Math.min(h*.09,(header.offsetHeight-footer.offsetHeight)*.5))
 c.zoom=k;c.setViewOffset(w,h,-x,-y-shift,w,h)
 r.render(s,c)
 }
 function resize(){
 if(shot)return
 w=el.clientWidth;h=el.clientHeight
 if(!w||!h)return
 reset();c.clearViewOffset();c.aspect=w/h;c.updateProjectionMatrix();r.setSize(w,h,false);draw()
 }
 el.style.cssText='position:fixed;inset:0;width:100%;height:100%;touch-action:none;cursor:grab'
 function adjust(f,ax=w/2,ay=h/2,dx=0,dy=0){
 const next=Math.max(.5,Math.min(10,k*f)),ratio=next/k
 x=ratio*x+(1-ratio)*(ax-w/2)+dx
 y=ratio*y+(1-ratio)*(ay-h/2+c.view.offsetY+y)+dy
 k=next;draw()
 }
 plus.onclick=()=>adjust(1.4);minus.onclick=()=>adjust(1/1.4)
 home.onclick=()=>document.querySelector('footer button').click()
 toggle.setAttribute('aria-pressed','false')
 toggle.onclick=()=>{move=!move;toggle.setAttribute('aria-pressed',String(move));toggle.textContent=move?'旋轉':'平移';el.style.cursor=move?'move':'grab'}
 el.oncontextmenu=e=>e.preventDefault()
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,e)}
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>pts.delete(e.pointerId)
 el.onpointermove=e=>{
 const a=pts.get(e.pointerId);if(!a)return
 pts.set(e.pointerId,e)
 const dx=e.x-a.x,dy=e.y-a.y
 if(pts.size===2){
 const b=[...pts.values()].find(p=>p.pointerId!==e.pointerId)
 const dist=p=>Math.max(5,Math.hypot(p.x-b.x,p.y-b.y))
 adjust(dist(e)/dist(a),(a.x+b.x)/2,(a.y+b.y)/2,dx/2,dy/2)
 }else if(pts.size===1){
 if(move||e.shiftKey||e.buttons===2){x+=dx;y+=dy;draw()}else rotate(dx,dy)
 }}
 el.onwheel=e=>{e.preventDefault();adjust(Math.exp(-e.deltaY*.0015),e.x,e.y)}
 el.ondblclick=e=>adjust(1.6,e.x,e.y,w/2-e.x,h/2-e.y)
 window.onresize=resize
 // 給 hall-film.js 用：錄影時換成影片的大小，轉完再換回來
 window.hallFilm={canvas:el,camera:c,scene:s,start(W,H){ratio=r.getPixelRatio();shot=true;this.was=[c.fov,c.near,c.far];this.fog=s.fog&&s.fog.clone();r.setPixelRatio(1);r.setSize(W,H,false);c.aspect=W/H;c.updateProjectionMatrix();draw()},paint(){r.render(s,c)},stop(){shot=false;[c.fov,c.near,c.far]=this.was;if(this.fog)s.fog=this.fog;r.setPixelRatio(ratio);resize()}}
 return {reset,resize,render}
}
