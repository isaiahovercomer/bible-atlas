import * as T from '../vendor/three/three.module.min.js'
// 2025-01 panoramas 8 & 9 自強街32巷 and three 2019-01 Academia Sinica photos.
// All dimensions are estimates. The adjacent green awning belongs to a separate building.
export function yonghe(context=false){
 const s=new T.Group(),mats=new Map(),red='#af7362',stone='#985d53',dark='#4c4845',glass='#42484a',metal='#858982',concrete='#bcbab0'
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.86,metalness:c===metal?.3:0}));return mats.get(c)}
 let brickTexture
 if(typeof document!=='undefined'){
  const cv=document.createElement('canvas');cv.width=256;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#8f6257';g.fillRect(0,0,256,128)
  const colors=['#bf8170','#b67b69','#ac725f','#b27765','#be806e']
  for(let row=0;row<8;row++)for(let j=-1;j<4;j++){g.fillStyle=colors[(row*3+j+7)%5];g.fillRect(j*64+(row%2)*32+1,row*16+1,62,14)}
  brickTexture=new T.CanvasTexture(cv);brickTexture.colorSpace=T.SRGBColorSpace;brickTexture.wrapS=brickTexture.wrapT=T.RepeatWrapping;brickTexture.anisotropy=8
 }
 function box(n,x,y,z,w,h,d,c,p=s){
  let m=mat(c)
  if(c===red&&brickTexture){const tex=brickTexture.clone();tex.repeat.set(Math.max(1,w/1.0),Math.max(1,h/.57));tex.needsUpdate=true;m=new T.MeshStandardMaterial({map:tex,roughness:.91})}
  const a=new T.Mesh(new T.BoxGeometry(w,h,d),m);a.name=n;a.position.set(x,y+h/2,z);a.castShadow=a.receiveShadow=true;p.add(a);return a
 }
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);const m=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));m.name=n;m.position.copy(A.add(B).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());p.add(m);return m}
 function letter(n,word,x,y,z,w,h,ink='#bf2e32',outline=false,rotation=0,p=s){
  let m=new T.MeshBasicMaterial({color:ink,transparent:true})
  if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.height=310;cv.width=Math.ceil(cv.height*w/h);const g=cv.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.font='bold '+(word.length===1?265:Math.min(260,Math.floor(cv.width*.92/word.length)))+'px "DFKai-SB","Noto Serif CJK TC","Microsoft JhengHei",serif';g.fillStyle=ink;g.strokeStyle='#f9f3e8';g.lineWidth=15;g.lineJoin='round';if(outline){for(let i=0;i<word.length;i++){const q=cv.width*(i+.5)/word.length;g.strokeText(word[i],q,155);g.fillText(word[i],q,155)}}else g.fillText(word,cv.width/2,155,cv.width*.96);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}
  const f=new T.Mesh(new T.PlaneGeometry(w,h),m);f.name=n;f.userData.text=word;f.position.set(x,y,z);f.rotation.y=rotation;p.add(f);return f
 }
 box('yh-upper-core',0,3.30,-1.7,24,17.65,15.75,red)
 box('yh-ground-rear',0,0,-3.4,24,3.30,12.35,red)
 // Front brick recesses: three broad bays and staggered windows, as confirmed from the street.
 function recess(x,y,w,h,spec){
  box('yh-recess-sill',x,y-.13,7.02,w+.15,.18,.72,red)
  box('yh-recess-head',x,y+h,7.02,w+.15,.18,.72,red)
  for(const k of [-1,1])box('yh-recess-jamb',x+k*w/2,y,7.02,.18,h,.72,red)
  // Individual glazing units - some blank brick infill, some curtained units.
  for(const [offset,ww,hh,count] of spec){
   const cx=x+offset
   box('yh-dark-window',cx,y+.10,6.35,ww,hh,.14,glass)
   for(let j=0;j<=count;j++)box('yh-mullion',cx-ww/2+j*ww/count,y+.10,6.44,.055,hh,.10,dark)
   for(let j=0;j<count;j++)if((j+Math.round(x))%3===0)box('yh-curtain',cx-ww/2+(j+.5)*ww/count,y+.40,6.43,ww/count*.89,hh-.39,.025,'#aaa79c')
   box('yh-window-transom',cx,y+.10+hh*.72,6.47,ww,.044,.055,dark)
  }
 }
 const centers=[-7.8,0,7.8]
 // Genuine projecting brick spandrels between the recessed strips.
 for(const y of [3.30,6.75,10.05,13.12,16.00,18.76])box('yh-brick-band',0,y,6.85,24,.72,1.45,red)
 for(const x of [-11.85,-3.9,3.9,11.85])box('yh-brick-pier',x,3.30,6.86,.35,17.65,1.49,red)
 for(const x of centers){
  recess(x,4.24,7.58,2.48,[[0,5.85,2.22,7]])
  recess(x,7.48,7.58,2.15,[[x===0?-.45:.62,x===0?5.8:5.05,1.60,8]])
  recess(x,10.78,7.58,2.05,[[x===0?-.43:-.75,3.9,1.50,3],[2.3,1.40,1.32,2]])
 }
 for(let row=0;row<2;row++)for(const x of centers){
  const y=13.95+row*2.84
  for(let j=0;j<6;j++){const q=x-3.1+j*1.24;box('yh-upper-small-window',q,y,6.58,1.11,1.35,.14,glass);box('yh-upper-small-frame',q-.55,y,6.68,.065,1.35,.08,dark)}
 }
 for(const [x,y] of [[8.9,9.20],[-.9,15.7],[5.6,15.7],[-3.0,18.67],[2.3,18.67],[8.9,18.67]]){
  box('yh-window-ac',x,y-.37,7.14,1.02,.78,.93,'#a4a39a')
  box('yh-green-minihood',x,y+.43,7.22,1.23,.11,1.20,'#478554')
 }
 // Roof metal framework visible from the street (actual unseen roof arrangement not asserted).
 const roof=new T.Group();roof.name='yh-roof-framework';s.add(roof)
 for(let i=0;i<13;i++)box('yh-roof-post',-11.4+i*1.9,20.95,6.80,.075,1.10,.075,metal,roof)
 for(let y of [21.12,21.98])box('yh-roof-rail',0,y,6.80,23.3,.075,.09,metal,roof)
 // Four individual white signboxes protruding from the left edge; visible in 2019 and 2025.
 const vertical=new T.Group();vertical.name='yh-vertical-sign';vertical.position.set(-11.86,0,7.95);s.add(vertical)
 for(let i=0;i<4;i++){
  const y=15.0-i*2.1;box('yh-vertical-sign-box',-.48,y-.85,.42,1.12,1.7,1.65,'#e1ddd2',vertical)
  letter('yh-vertical-letter','神愛世人'[i],.10,y,.42,1.5,1.54,'#bc333b',false,Math.PI/2,vertical)
  letter('yh-vertical-letter-return','神愛世人'[i],-1.06,y,.42,1.5,1.54,'#bc333b',false,-Math.PI/2,vertical)
  box('yh-sign-bracket',-.02,y-.87,.0,1.10,.11,.16,metal,vertical)
 }
 // True open covered ground porch. Solid red stone at left, glass doors recessed behind.
 const porch=new T.Group();porch.name='yh-covered-porch';s.add(porch)
 box('yh-left-solid-stone',-8.45,0,5.65,7.1,3.25,3.42,stone,porch)
 box('yh-red-left-column',-4.72,0,7.25,.68,3.25,.85,stone,porch)
 box('yh-red-centre-column',3.55,0,7.25,.85,3.25,.85,stone,porch)
 box('yh-red-right-column',11.40,0,7.25,.85,3.25,.85,stone,porch)
 box('yh-porch-ceiling',4.0,3.04,5.60,16.4,.26,3.75,'#d5d1c3',porch)
 box('yh-porch-back-wall',3.7,0,3.20,16.5,3.18,.25,'#c5c7be',porch)
 box('yh-porch-wall-stripe',3.7,.86,3.36,16.4,.30,.09,stone,porch)
 box('yh-porch-left-side-wall',-4.52,0,5.0,.16,3.18,3.54,'#c4c6bc',porch)
 box('yh-porch-floor',3.5,.18,5.45,16.6,.18,4.35,concrete,porch)
 for(let i=0;i<4;i++){
  const x=-2.70+i*1.14;box('yh-entry-glass-leaf',x,.37,3.39,1.09,2.43,.14,'#4f5b54',porch)
  box('yh-door-mullion',x-.54,.34,3.48,.062,2.50,.10,metal,porch)
  box('yh-door-handle',x+.39,1.26,3.54,.060,.52,.10,metal,porch)
 }
 box('yh-lobby-glass-transom',-1.0,2.76,3.45,4.62,.40,.10,'#48534e',porch)
 for(let x of [5.70,9.20]){box('yh-right-ground-window',x,.77,3.43,2.9,1.75,.14,'#606c5d',porch);box('yh-right-window-mullion',x,.77,3.52,.07,1.75,.07,metal,porch)}
 for(let x of [-2.2,.2,5.5,8.4])box('yh-porch-light',x,3.00,5.86,1.62,.055,.17,'#ece6c9',porch)
 box('yh-front-step-lower',0.10,.04,8.07,6.15,.14,.90,concrete,porch)
 box('yh-front-step-upper',0.10,.18,7.76,6.15,.14,.90,concrete,porch)
 // Ramp alongside the two shallow steps; no hidden route or grade inferred.
 const rampShape=new T.Shape();rampShape.moveTo(0,0);rampShape.lineTo(1.6,0);rampShape.lineTo(1.6,.34);rampShape.closePath()
 const rg=new T.ExtrudeGeometry(rampShape,{depth:1.62,bevelEnabled:false});rg.rotateY(Math.PI/2);const ramp=new T.Mesh(rg,mat(concrete));ramp.name='yh-ramp';ramp.position.set(-4.60,.02,8.96);s.add(ramp)
 rod('yh-ramp-rail',[-4.86,.95,7.37],[-4.86,.63,8.90],.035,metal)
 rod('yh-ramp-post',[-4.86,.36,7.37],[-4.86,.95,7.37],.035,metal)
 rod('yh-ramp-post',[-4.86,.05,8.90],[-4.86,.63,8.9],.035,metal)
 // Red brick fascia, individual red/white-edged title letters (not a green awning).
 box('yh-main-fascia',3.65,3.34,6.85,16.55,.86,1.36,red)
 letter('yh-main-sign','新北市召會第廿一聚會所',2.40,3.80,7.66,13.58,.77,'#bf353b',true)
 const planter=box('yh-left-planter',-8.5,0,8.23,6.78,.40,1.56,red);box('yh-planter-earth',-8.5,.4,8.23,6.50,.07,1.30,'#6a7350')
 for(let i=0;i<6;i++){
  const x=-11.1+i*1.06;box('yh-plant-trunk',x,.40,8.16,.11,1.95,.11,'#635644')
  for(let j=0;j<15;j++){const p=new T.Mesh(new T.IcosahedronGeometry(.19+.02*(j%3),1),mat(['#3c653b','#5d8546','#32623c'][j%3]));p.position.set(x+Math.cos(j*2.1)*.3,1.10+j*.086,8.16+Math.sin(j*2.1)*.28);p.scale.set(1,.85,1.35);s.add(p)}
 }
 // Three temporary street-observed no-parking signs. No identifiable vehicles or people.
 const notices=new T.Group();notices.name='yh-parking-notice-group';s.add(notices)
 for(let i=0;i<3;i++){const x=4.9+i*2.43;box('yh-notice',x,.68,8.18,2.23,.82,.10,'#f4f2e8',notices);for(let k of [-1,1])box('yh-notice-leg',x+k*.88,.04,8.18,.055,1.42,.055,metal,notices)
  letter('yh-notice-caption','人員出入口',x,1.33,8.25,1.86,.15,'#b82f32',false,0,notices);letter('yh-notice-warning','請勿停車',x,1.05,8.25,1.97,.34,'#bb2d31',false,0,notices)
 }
 if(context){
  box('yh-context-ground',0,-.22,0,64,.12,56,'#b8b7ac')
  box('yh-narrow-street',0,-.08,12.15,55,.08,6.2,'#73797a')
  box('yh-red-curb-left',-8.7,.018,9.08,6.6,.045,.14,'#b95e54')
  box('yh-red-curb-right',8.45,.018,9.08,6.2,.045,.14,'#b95e54')
  const nb=new T.Group();nb.name='yh-neighbor-context';s.add(nb)
  box('yh-left-neighbor',-17.3,0,-1.7,10,16.5,14,'#bab7a5',nb)
  box('yh-left-neighbor-own-awning',-17.3,3.0,6.4,10.1,.25,2.2,'#73958a',nb)
  box('yh-right-neighbor',17.0,0,-1.8,9.5,20.1,14,'#aeafaa',nb)
 }
 return {s,mats:[]}
}