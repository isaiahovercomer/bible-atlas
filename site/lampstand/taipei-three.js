import * as T from '../vendor/three/three.module.min.js'
// 2025-01 Street View, Peace East Road lane 141 nos. 1 and 3.
// The street frontage is observed; all dimensions, hidden walls and roof are estimates.
export function taipeiThree(context=false){
 const s=new T.Group(),mat=new Map(),tile='#e4e3d9',concrete='#b9b9ae',iron='#2a3438',glass='#45535a',brown='#735851'
 function material(c){if(!mat.has(c))mat.set(c,new T.MeshStandardMaterial({color:c,roughness:.84}));return mat.get(c)}
 function box(name,x,y,z,w,h,d,c,parent=s){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),material(c));m.name=name;m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m
 }
 function sign(name,word,x,y,z,w,h,ink,vertical=false){
  let m=new T.MeshBasicMaterial({color:ink,transparent:true})
  if(typeof document!=='undefined'){
   const cv=document.createElement('canvas');cv.width=vertical?320:1024;cv.height=vertical?1024:256;const g=cv.getContext('2d')
   g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='bold '+(vertical?210:200)+'px "Noto Serif CJK TC","Microsoft JhengHei",serif'
   Array.from(word).forEach((v,i)=>g.fillText(v,vertical?160:(i+.5)*cv.width/word.length,vertical?(i+.5)*cv.height/word.length:128))
   const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace; m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})
  }
  const f=new T.Mesh(new T.PlaneGeometry(w,h),m);f.name=name;f.userData.text=word;f.position.set(x,y,z);s.add(f);return f
 }
 box('tp-site-foundation',-1,-.14,2,19.8,.14,30.8,'#bfc1b8')
 box('tp-main-upper',-2.3,7.0,-2.8,15.4,17.1,21.6,tile)
 box('tp-rear-ground',-2.4,0,-4.9,15.3,7,17.8,tile)
 // Open forecourt and elevated slab, not a solid front wall.
 box('tp-porch-roof',-3.1,6.3,9.4,13.7,.75,5.1,tile)
 box('tp-porch-column',-9.4,0,10.8,.88,6.35,1.2,tile)
 box('tp-porch-recess',-3,0,4.32,12.9,6.4,.12,'#bcb8a7')
 box('tp-recess-door',-1.95,.1,4.43,4.9,2.9,.14,'#433932')
 for(let i=0;i<=3;i++)box('tp-door-mullion',-4.4+i*1.63,.1,4.54,.055,2.9,.07,iron)
 for(let i=0;i<3;i++)box('tp-porch-light',-6+i*3.4,6.22,9.44,1.35,.06,.30,'#d3d2b8')
 // Left upper facade: tall dark window recesses separated by thin white tile fins.
 for(let i=0;i<5;i++){
  const y=7.1+i*3.22
  box('tp-window-brown',-6.8,y,8.08,5.5,2.94,.16,brown)
  for(let j=0;j<5;j++)box('tp-window',-9+j*1.1,y+.65,8.19,.74,1.92,.12,glass)
  for(let j=0;j<=5;j++)box('tp-vertical-fin',-9.45+j*1.05,y,8.49,.18,3.22,.65,tile)
 }
 // Recessed stack of angular, white-tiled balconies to the right of the window fins.
 for(let i=0;i<4;i++){
  const y=8.0+i*3.84
  box('tp-balcony-recess',-.8,y+.28,8.08,5.2,2.75,.19,'#b7b2a0')
  box('tp-balcony-glass',-.8,y+.48,8.22,3.9,2.15,.12,glass)
  const balcony=new T.Shape();balcony.moveTo(-3.42,8.1);balcony.lineTo(1.82,8.1);balcony.lineTo(1.82,10.12);balcony.lineTo(.82,11.32);balcony.lineTo(-2.55,11.32);balcony.lineTo(-3.42,10.25);balcony.closePath()
  const g=new T.ExtrudeGeometry(balcony,{depth:.24,bevelEnabled:false});g.rotateX(Math.PI/2)
  const slab=new T.Mesh(g,material(tile));slab.name='tp-balcony-slab';slab.position.y=y+.24;s.add(slab)
  box('tp-balcony-parapet',-.86,y+.24,11.28,3.37,1.12,.18,tile)
  for(const [x,z,a] of [[-2.99,10.78,-.68],[1.32,10.72,.70]]){
   const side=box('tp-balcony-chamfer',x,y+.24,z,1.46,1.12,.18,tile);side.rotation.y=a
  }
 }
 const tower=box('tp-tower',4.75,0,7.98,4.9,29.0,7.3,tile)
 for(let y=.45;y<29;y+=.25)box('tp-tower-tile-horizontal',4.75,y,11.64,4.88,.012,.014,'#b9bdb5')
 for(let x=2.4;x<7.2;x+=.21)box('tp-tower-tile-vertical',x,0,11.65,.012,28.98,.012,'#c3c5bc')
 // West-facing bronze scripture; the tower's north narrow side has a brown band.
 sign('tp-tower-lettering','耶穌是主',4.75,25.9,11.67,1.32,4.5,'#8d7448',true)
 box('tp-tower-north-band',2.28,10.2,8.34,.065,18.3,1.64,'#766457')
 function plaque(name,zh,en,y){
  box('tp-plaque-'+name,4.75,y,11.67,2.45,.85,.065,'#383029')
  let m=new T.MeshBasicMaterial({color:'#bc9e68'})
  if(typeof document!=='undefined'){
   const cv=document.createElement('canvas');cv.width=1400;cv.height=460;const g=cv.getContext('2d')
   g.fillStyle='#30291f';g.fillRect(0,0,1400,460)
   g.strokeStyle='#af8e54';g.lineWidth=12;g.strokeRect(20,20,1360,420)
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#d4b36c'
   g.font='bold 96px "Noto Serif CJK TC","Microsoft JhengHei",serif';g.fillText(zh,700,123,1310)
   g.font='bold 67px Georgia,serif';en.forEach((v,i)=>g.fillText(v,700,251+i*90,1260))
   const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t})
  }
  const f=new T.Mesh(new T.PlaneGeometry(2.39,.79),m);f.name='tp-plaque-'+name+'-text'
  f.userData.text=zh;f.userData.english=en.join(' / ');f.position.set(4.75,y+.425,11.714);s.add(f)
 }
 plaque('upper','臺灣福音工作全時間訓練中心',['Taiwan Gospel Work','Full Time Training Center'],2.89)
 plaque('lower','臺北市召會第三聚會所',['The Church in Taipei','Meeting Hall 3'],1.91)
 // The exterior stair rises from left to the elevated entrance; red lettering on the landing parapet.
 const stair=new T.Group();stair.name='tp-exterior-stair';s.add(stair)
 for(let i=0;i<16;i++)box('tp-stair-tread',-8.6+i*.44,.08,10.08,.46,(i+1)*.19,2.5,'#c9c9bf',stair)
 box('tp-stair-landing',.02,0,10.08,3.85,3.04,2.5,'#c9c9bf',stair)
 const slope=new T.Shape();slope.moveTo(-8.85,.28);slope.lineTo(-1.78,3.05);slope.lineTo(-1.78,4.19);slope.lineTo(-8.85,1.42);slope.closePath()
 const slopeM=new T.Mesh(new T.ExtrudeGeometry(slope,{depth:.26,bevelEnabled:false}),material(tile));slopeM.name='tp-stair-sloped-parapet';slopeM.position.z=11.35;s.add(slopeM)
 box('tp-stair-landing-parapet',.20,3.04,11.48,4.05,1.13,.25,tile)
 sign('tp-stair-sign','神愛世人',.20,3.61,11.64,3.84,.88,'#b82924')
 for(let i=0;i<25;i++) {const p=new T.Mesh(new T.IcosahedronGeometry(.14,1),material(i%3===0?'#617d43':'#526f38'));p.position.set(-8.67+i*.28,1.45+i*.109,11.46);p.scale.set(1.2,.55,1.0);s.add(p)}
 for(let i=0;i<18;i++){const p=new T.Mesh(new T.IcosahedronGeometry(.15,1),material(i%3===0?'#617d43':'#526f38'));p.position.set(-1.64+i*.21,4.23,11.39);p.scale.set(1,.58,1);s.add(p)}
 for(let x=-1.80;x<2.19;x+=.16)box('tp-landing-tile-grout',x,3.04,11.612,.009,1.12,.009,'#babdb4')
 for(let y=3.12;y<4.14;y+=.16)box('tp-landing-tile-grout',.2,y,11.613,4.04,.009,.009,'#babdb4')
 // Front yard with two separate gates and concrete piers.
 box('tp-courtyard',-.85,-.10,12.7,19,.10,8.9,'#bfc1b8')
 for(let i=0;i<29;i++)box('tp-paving-joint',-.9,0,8.6+i*.30,18.9,.012,.018,'#a2a29b')
 function gate(name,x,w,z){
  const g=new T.Group();g.name=name;g.position.set(x,0,z);s.add(g)
  for(let i=0;i<=Math.round(w/.30);i++)box('tp-gate-bar',-w/2+i*w/Math.round(w/.30),.06,0,.065,1.72,.09,iron,g)
  for(let y of [.07,.84,1.75])box('tp-gate-rail',0,y,0,w,.065,.11,iron,g)
  for(let i=0;i<Math.round(w/.30);i++){
   const c=new T.Mesh(new T.TorusGeometry(.135,.026,8,16),material(iron));c.position.set(-w/2+.15+i*w/Math.round(w/.30),.84,.06);g.add(c)
  }
  return g
 }
 // Viewed from the west street: auxiliary gate, wide vehicle gate, pedestrian gate, long fence.
 for(const x of [-9.8,-7.35,-6.64,-.35,.38,2.67,9.6]){
  box('tp-boundary-pier',x,0,17.2,.60,2.05,.72,concrete)
  box('tp-pier-cap',x,2.05,17.2,.76,.13,.86,'#9c9d97')
  if([-.35,.38,2.67].includes(x))box('tp-pier-lantern',x,2.18,17.2,.22,.30,.22,iron)
 }
 gate('tp-auxiliary-gate',-8.56,1.68,17.2)
 gate('tp-vehicle-gate',-3.50,5.55,17.2)
 gate('tp-pedestrian-gate',1.52,1.75,17.2)
 gate('tp-right-fence',6.10,6.22,17.2)
 box('tp-boundary-stone-base',6.10,0,17.2,6.22,.38,.56,concrete)
 for(let i=0;i<15;i++)box('tp-hedge',3.22+i*.4,.4,16.57,.5,.7,.75,['#476b3b','#6b824b'][i%2])
 for(let i=0;i<12;i++)box('tp-roof-planting',-9.35+i*1.02,24.15,7.6,1.0,.42,.9,'#4f6c3d')
 if(context){
  box('tp-context-ground',0,-.28,0,65,.11,61,'#b5b7b0');
  box('tp-street',0,-.16,22,64,.12,9.5,'#72787c');box('tp-sidewalk',0,-.08,18.6,64,.1,2.3,'#aeafa8')
  const left=box('tp-neighbor-left',-17.8,0,-1.4,13.5,37.5,22.8,'#a6afb0')
  for(let i=0;i<10;i++){const y=1.4+i*3.5;box('tp-neighbor-window',-17.8,y,10.15,9.5,2.5,.12,'#58616a');box('tp-neighbor-band',-17.8,y+2.5,10.7,11,.28,1.1,'#bec4c3')}
  box('tp-neighbor-right',14.6,0,-1.5,13,17.4,19.7,'#d7d6cd')
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)box('tp-neighbor-right-window',10.6+j*3.8,1.05+i*3.3,8.44,2.05,1.5,.14,'#738080')
 }
 return {s,mats:[]}
}