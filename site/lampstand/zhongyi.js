import * as T from '../vendor/three/three.module.min.js'
// 2024-01 Google Street View on Zhongyang N. Rd Sec. 4 nos.272/276. Back and exact dimensions remain estimates.
export function zhongyi(context=false){
 const s=new T.Group(),mats=new Map(),tile='#dfded4',grout='#b8b8ae',green='#314b42',glass='#52716a',dark='#34443e',metal='#828986',grey='#9c9f98'
 function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.85,metalness:c===metal?.45:0}));return mats.get(c)}
 function box(n,x,y,z,w,h,d,c,p=s){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.name=n;m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),dif=B.clone().sub(A);const m=new T.Mesh(new T.CylinderGeometry(r,r,dif.length(),8),mat(c));m.name=n;m.position.copy(A.add(B).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dif.normalize());p.add(m);return m}
 function letter(n,word,x,y,z,w,h){let m=new T.MeshBasicMaterial({color:'#171e1b',transparent:true})
 if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=256;cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#232722';g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.min(210,Math.floor(1024/word.length*.92))+'px "DFKai-SB","Noto Serif CJK TC",serif';Array.from(word).forEach((ch,i)=>g.fillText(ch,128,(i+.5)*1024/word.length,245));const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}
 const f=new T.Mesh(new T.PlaneGeometry(w,h),m);f.name=n;f.userData.text=word;f.position.set(x,y,z);s.add(f);return f}
 const front=new T.Group();front.name='zy-front-wing';s.add(front)
 box('zy-building-core',0,0,-3,42.1,17.35,20,tile)
 // Eight repeated recessed structural bays, three rows of dark green window/guard/louvres.
 for(let row=0;row<3;row++)for(let j=0;j<8;j++){
  const x=-13.9125+j*3.975,y=3.54+row*3.32,g=new T.Group();g.name='zy-window-bay';g.position.set(x,y,7.22);front.add(g)
  box('zy-recess-dark',0,0,0,3.68,2.5,.13,'#5b6055',g)
  for(let k of [-1,1]){
   box('zy-window-glazing',k*.91,.60,.16,1.65,1.58,.13,glass,g)
   box('zy-window-mullion',k*.91,.60,.25,.07,1.58,.09,green,g)
   box('zy-window-frame',k*.91,2.14,.25,1.65,.065,.09,green,g)
   const lx=k*(j%2===0?1.23:1.17)
   for(let r=0;r<9;r++)box('zy-louvre',lx,.61+r*.175,.31,.68,.085,.10,green,g)
  }
  for(let i=0;i<6;i++)box('zy-balcony-rail',0,.055+i*.133,1.05,3.68,.055,.09,green,g)
  for(let i=0;i<11;i++)box('zy-balcony-post',-1.80+i*.36,.025,1.06,.05,.75,.07,green,g)
 }
 // White tile columns and horizontal bands form deep recesses, not flat painted windows.
 for(let j=0;j<=8;j++){
  const x=-15.9+j*3.975,baseY=[2,3].includes(j)?3.28:0;box('zy-front-pier',x,baseY,7.95,.48,17.35-baseY,1.7,tile,front)
  for(let y=baseY+.05;y<17.3;y+=.15)box('zy-pier-tile-joint',x,y,8.81,.475,.010,.012,grout,front)
 }
 for(let y of [3.26,6.58,9.90,13.22,16.78]){
  box('zy-floor-band',0,y,7.96,31.8,.48,1.7,tile,front)
  for(let i=0;i<3;i++)box('zy-horizontal-tile-joint',0,y+.08+i*.15,8.82,31.75,.009,.01,grout,front)
 }
 // Upper small window strips recessed behind four vertical white fins in each bay.
 for(let j=0;j<8;j++){const x=-13.9125+j*3.975
  box('zy-top-window-strip',x,13.80,7.32,3.68,2.56,.13,dark,front)
  for(let i=0;i<3;i++){box('zy-top-window',x-1.24+i*1.24,14.08,7.45,.86,1.80,.12,glass,front);box('zy-top-fin',x-1.82+i*1.24,13.82,8.0,.22,2.75,1.3,tile,front)}
 }
 // End wings: high blank grey stone panels; lower dark glass/recessed right-hand balconies.
 for(const k of [-1,1]){
  const x=k*18.45;box('zy-end-wing',x,0,7.91,5.08,17.34,1.72,tile)
  box('zy-end-blank-panel',x,10.52,8.80,3.85,5.77,.06,'#b7b9b2')
  for(const y of [3.60,6.94]){
   if(k<0){box('zy-left-horizontal-window',x,y,8.81,3.78,2.3,.12,glass);box('zy-left-window-lower',x,y,8.93,3.78,.82,.1,green)}
   else {box('zy-right-recess',x,y,8.81,3.78,2.3,.14,dark);for(let j=0;j<6;j++)box('zy-right-balcony-rail',x,y+.08+j*.15,9.02,3.78,.055,.09,green)}
  }
  box('zy-end-ground-grille',x,.45,8.82,3.78,2.55,.10,dark)
  for(let i=0;i<15;i++)box('zy-end-grille-rail',x,.47+i*.16,8.95,3.76,.036,.045,metal)
 }
 // The dark broad roof canopy sits over an open strip, with short supporting columns. Purpose not inferred.
 const canopy=new T.Group();canopy.name='zy-roof-canopy';s.add(canopy)
 box('zy-roof-cornice',0,17.35,-.4,42.75,.46,15.0,tile,canopy)
 box('zy-roof-open-strip',0,17.81,6.52,42.05,.92,.22,dark,canopy)
 for(let i=0;i<10;i++)box('zy-roof-support',-19.1+i*4.25,17.81,6.64,.36,.92,.47,tile,canopy)
 box('zy-dark-roof',0,18.73,-.84,43.7,.23,15.65,'#505955',canopy)
 // Repeated dark roof sections are visible; material or panel function is not inferred.
 for(let i=0;i<16;i++)box('zy-roof-dark-segment',-20.35+i*2.712,18.98,5.8,2.61,.12,2.18,'#3c4548',canopy)
 for(let i=0;i<11;i++)box('zy-roof-underside-rib',-20+i*4,18.6,6.79,.15,.21,1.05,metal,canopy)
 // Ground front has shaded windows rather than vehicle-size holes. The entry is offset to the left.
 for(let j of [0,3,4,5,6,7]){
  const x=-13.9125+j*3.975;box('zy-ground-window-frame',x,.54,7.65,3.54,2.2,.25,'#606760')
  box('zy-ground-closed-shade',x,.70,7.82,3.28,1.80,.14,'#c8c9ba')
  box('zy-ground-shade-cover',x,2.48,8.03,3.39,.24,.31,'#a9aba0')
  box('zy-ground-window-sill',x,.42,8.16,3.53,.20,.42,grey)
 }
 const entry=new T.Group();entry.name='zy-entry';entry.position.set(-7.93,0,8.25);s.add(entry)
 box('zy-entry-glass-back',0,.16,.1,6.65,2.85,.16,'#29433c',entry)
 for(let i=0;i<4;i++){
  const x=-2.49+i*1.66;box('zy-entry-door',x,.17,.22,1.57,2.64,.13,'#35564c',entry)
  box('zy-door-frame',x-.79,.12,.3,.07,2.70,.10,green,entry);box('zy-door-handle',x+.58,1.02,.37,.065,.59,.09,metal,entry)
  box('zy-door-transom',x,2.76,.32,1.57,.055,.09,green,entry)
 }
 for(const k of [-1,1]){box('zy-entry-letter-pier',k*3.78,0,.24,.84,3.06,.5,tile,entry);box('zy-entry-wall-light',k*4.40,1.63,.5,.16,.63,.13,'#705e45',entry)}
 box('zy-entry-white-fascia',0,3.04,.60,8.74,.76,.50,'#f2f1e7',entry)
 letter('zy-training-label','臺灣福音工作',-11.57,1.72,8.75,.30,1.91)
 letter('zy-training-subtitle','全時間訓練中心',-11.90,1.54,8.75,.26,1.58)
 letter('zy-hall-label','臺北市召會',-4.20,1.80,8.75,.34,1.77)
 letter('zy-hall-subtitle','第六十聚會所',-4.61,1.58,8.75,.26,1.49)
 // Elevated green translucent canopy across the left half, braced from higher piers.
 const hood=new T.Group();hood.name='zy-green-canopy';s.add(hood)
 box('zy-canopy-front-beam',-7.55,6.69,11.18,20.7,.27,.35,green,hood)
 for(let i=0;i<8;i++){
  const x=-16.60+i*2.55;box('zy-canopy-panel',x,6.77,9.75,2.44,.12,2.78,'#5a7770',hood);box('zy-canopy-rib',x-1.22,6.71,9.75,.14,.19,3.03,green,hood)
 }
 for(let i=0;i<3;i++)rod('zy-canopy-tie',[-13.5+i*5.25,8.02,8.74],[-13.5+i*5.25,6.85,11.12],.055,metal,hood)
 // Front garden and public boundary. Separate pedestrian gate and silver accordion vehicle gate.
 box('zy-yard',0,-.12,10.6,43,.13,7.35,'#b9b8a8')
 for(let i=0;i<16;i++)box('zy-paving-joint',0,.015,7.15+i*.44,42.9,.009,.019,'#9f9e91')
 function post(x,globe){
  box('zy-tiled-boundary-pier',x,0,14.3,.95,1.90,.86,tile)
  for(let j=0;j<15;j++)box('zy-post-tile-seam',x,.12+j*.108,14.74,.94,.009,.012,grout)
  box('zy-post-base',x,0,14.3,1.02,.28,.91,grey);box('zy-post-cap',x,1.90,14.3,1.07,.20,.98,'#828681')
  if(globe){const stem=box('zy-globe-lamp-stem',x,2.10,14.3,.13,.18,.13,metal);const ball=new T.Mesh(new T.SphereGeometry(.26,20,12),mat('#efe6c5'));ball.name='zy-globe-lamp';ball.position.set(x,2.48,14.3);s.add(ball)}
 }
 const posts=[-20.5,-16.6,-13.7,-3.35,.25,5.3,10.4,15.5,20.5];posts.forEach((x,i)=>post(x,[1,2,3,4,6,8].includes(i)))
 const pedestrian=new T.Group();pedestrian.name='zy-pedestrian-gate';pedestrian.position.set(-15.15,0,14.3);s.add(pedestrian)
 for(let i=0;i<9;i++)box('zy-pedestrian-vertical',-1.0+i*.25,.05,0,.055,1.35,.08,green,pedestrian)
 for(const y of [.04,1.36])box('zy-pedestrian-horizontal',0,y,0,2.05,.065,.10,green,pedestrian)
 const gate=new T.Group();gate.name='zy-retractable-gate';gate.position.set(-8.53,0,14.30);s.add(gate)
 for(let i=0;i<14;i++){const x=-4.65+i*.715;box('zy-gate-lower-panel',x,.04,0,.51,.53,.34,'#707773',gate);rod('zy-gate-upright',[x,.53,0],[x,1.55,0],.038,metal,gate);const loop=new T.Mesh(new T.TorusGeometry(.23,.026,8,20,Math.PI),mat(metal));loop.name='zy-gate-rounded-loop';loop.position.set(x,1.51,.015);gate.add(loop)
  for(let j=0;j<6;j++)box('zy-gate-perforation',x-.18+(j%2)*.22,.10+Math.floor(j/2)*.13,.18,.055,.052,.015,'#444d48',gate)
  if(i<13){rod('zy-gate-scissor',[x,.55,0],[x+.715,1.22,0],.031,metal,gate);rod('zy-gate-scissor',[x,1.22,0],[x+.715,.55,0],.031,metal,gate)}
 }
 for(const [x,w] of [[-18.55,3.0],[-1.55,2.7],[2.78,4.1],[7.85,4.1],[12.95,4.1],[18.0,4.0]]){
  box('zy-boundary-wall',x,0,14.3,w,.84,.54,tile)
  box('zy-boundary-cap',x,.84,14.3,w,.14,.66,grey)
  for(let i=0;i<Math.round(w/.28);i++)box('zy-boundary-grille',x-w/2+.15+i*.28,.98,14.30,.035,.60,.055,green)
  for(let i=0;i<Math.floor(w/.48);i++)box('zy-hedge',x-w/2+.23+i*.48,.22,13.55,.50,.67,.78,['#527042','#627b46'][i%2])
 }
 // Sparse slender trees in front garden; avoid obscuring the entrance sign.
 for(const x of [-18.5,2.1,11.3,18.5]){
  box('zy-tree-trunk',x,.04,11.65,.17,4.95,.17,'#736f55')
  for(let level=0;level<4;level++)for(let branch=0;branch<4;branch++){
   const a=branch*Math.PI/2+level*.73,y=2.5+level*.72,r=1.25-level*.18
   rod('zy-tree-branch',[x,y,11.65],[x+Math.cos(a)*r,y+.32,11.65+Math.sin(a)*r],.035,'#736f55')
   for(let n=0;n<5;n++){const u=n/4,angle=a+n*.95;const t=new T.Mesh(new T.IcosahedronGeometry(.23+.045*(n%3),1),mat((n+level)%2?'#84964b':'#65843e'));t.position.set(x+Math.cos(a)*r*.35+Math.cos(angle)*r*.58+u*.14,y+.35+Math.sin(n*2)*.18,11.65+Math.sin(a)*r*.35+Math.sin(angle)*r*.58);t.scale.set(1.22,.59,1.12);s.add(t)}
  }
 }
 if(context){
  box('zy-context-ground',0,-.27,0,94,.11,70,'#b7b7ae')
  box('zy-public-street',0,-.08,22.1,94,.08,13.4,'#747a7d')
  box('zy-sidewalk',0,-.045,15.45,94,.06,1.6,'#b4b6ad')
  box('zy-curb-left',-26.5,.02,16.27,39.5,.055,.18,'#b65a48')
  box('zy-curb-right',20.0,.02,16.27,53.0,.055,.18,'#b65a48')
  box('zy-road-centre-line',0,.015,22.45,94,.018,.11,'#cfba69')
  box('zy-road-centre-line',0,.015,22.73,94,.018,.11,'#cfba69')
  const neighbors=new T.Group();neighbors.name='zy-neighbor-context';s.add(neighbors)
  box('zy-neighbor-left',-29.3,0,-2,15,14.3,17,'#b6b5aa',neighbors)
  box('zy-neighbor-right',29.0,0,-2,14,16.1,17,'#b6a28f',neighbors)
  for(let y=1.15;y<13;y+=3.2)for(let x of [-33,-29,-25,25,29,33])box('zy-context-window',x,y,6.6,2.25,1.4,.14,'#75807a',neighbors)
 }
 return {s,mats:[]}
}