import * as T from '../vendor/three/three.module.min.js'
// Park-facing entrance, public photo 2018/07 and 2026/11; west 477 lane, 2025/12.
export function taiping(context=false,mapAligned=false){
 const s=new T.Group(),mm=new Map(),tile='#c7bba7',cream='#dfd7c8',white='#eae8e0',dark='#434849',glass='#667b7e',iron='#515a57',red='#ac3b3e',metal='#b6bcb8',green='#628d75';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.82,metalness:c===metal?.25:0}));return mm.get(c)}
 let tex;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=128;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#b0a99b';g.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#c6bdab','#c8c0af','#c4baa8','#cbc3b3'][(i*5+j*3)%4];g.fillRect(j*16+1,i*16+1,15,15)}tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4}
 function material(c,w,h){if(c!==tile||!tex)return mat(c);const t=tex.clone();t.repeat.set(Math.max(1,w/1.25),Math.max(1,h/1.25));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.9})}
 function box(n,x,y,z,w,h,d,c,p=s,rot=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=rot;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),6),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function tube(n,pts,r,color,p=s){const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),24,r,6,false),mat(color));o.name=n;p.add(o);return o}
function lettering(n,word,x,y,z,w,h,ink,group=s,rot=0,vertical=false){let m=new T.MeshBasicMaterial({color:ink,transparent:true});if(typeof document!=='undefined'){const cv=document.createElement('canvas');const k=Math.min(340,3400/Math.max(w,h));cv.width=Math.ceil(w*k);cv.height=Math.ceil(h*k);const g=cv.getContext('2d');g.font='bold '+Math.floor(Math.min(cv.height*.88/(vertical?word.length:1),cv.width*.94/(vertical?1:word.length)))+'px '+(word.startsWith('THE')?'Arial,sans-serif':'"DFKai-SB","Microsoft JhengHei",serif');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=rot;q.name=n;q.userData.text=word;group.add(q);return q}
 // Four visible levels, lawfully registered number of floors not inferred. Tower rises above roof.
 const front=7.25,rear=-7.25;
 box('tpn-main-body',-1.0,0,0,7.85,13.9,14.5,tile);
 box('tpn-roof-parapet',-1,13.9,0,7.9,.43,14.55,cream);
 box('tpn-back-roof-canopy',-1.05,14.34,-1.2,7.85,.19,10.8,'#ded8c3');
 const roof=s.getObjectByName('tpn-back-roof-canopy');roof.rotation.x=.048;
 for(let j=0;j<4;j++){const F=new T.Group();F.name='tpn-floor';F.userData.level=j+1;F.position.y=j===0?0:3.65+(j-1)*3.4;s.add(F);if(!j)continue;
  for(const [x,w] of [[-3.45,1.57],[-.66,3.08]]){box('tpn-front-window',x,.91,front+.045,w,1.52,.10,glass,F);for(let q=0;q<=(w>2?3:2);q++)box('tpn-front-white-frame',x-w/2+q*w/(w>2?3:2),.91,front+.115,.075,1.52,.075,white,F);box('tpn-front-window-lintel',x,2.43,front+.12,w+.11,.08,.10,white,F);box('tpn-front-window-sill',x,.82,front+.19,w+.15,.08,.22,white,F)}
  // West rear: long group of white frames and larger alternating tan/blue/gray panes.
  for(const [x,w] of [[-3.95,.89],[-1.1,4.58],[1.88,.79]]){box('tpn-rear-window',x,.77,rear-.06,w,1.55,.14,glass,F);const panes=w>2?4:1;
   for(let q=0;q<panes;q++)if((q+j)%3===1)box('tpn-rear-curtain',x-w/2+(q+.5)*w/panes,.81,rear-.14,w/panes-.055,1.48,.02,'#bda980',F);
   for(let q=0;q<=panes;q++)box('tpn-rear-white-frame',x-w/2+q*w/panes,.74,rear-.19,.063,1.59,.08,white,F);
   box('tpn-rear-sill',x,.67,rear-.15,w+.15,.10,.26,white,F)}
  if(j<3){for(const x of [-2.5,-.7]){box('tpn-rear-ac',x,.34,rear-.34,.72,.58,.54,white,F);box('tpn-rear-ac-grille',x,.47,rear-.64,.50,.33,.045,dark,F)}}
 }
 // Grey striped right-side stair tower with open rectangular cap and narrow slit windows.
 const tower=new T.Group();tower.name='tpn-tower';s.add(tower);
 box('tpn-tower-body',3.93,0,5.76,2.63,17.67,4.39,'#a3a3a0',tower);
 for(let i=0;i<74;i++)box('tpn-tower-horizontal-groove',3.93,.18+i*.232,7.98,2.62,.023,.035,'#787e7d',tower);
 for(let j=0;j<4;j++){box('tpn-tower-slit',4.72,2.55+j*3.37,8.01,.35,1.24,.09,dark,tower);box('tpn-tower-slit-frame',4.72,2.56+j*3.37,8.09,.06,1.23,.06,white,tower)}
 const cap=new T.Group();cap.name='tpn-open-tower-cap';tower.add(cap);
 for(const x of [2.69,5.17])box('tpn-cap-post',x,17.65,5.76,.25,2.10,4.38,cream,cap);
 box('tpn-cap-roof',3.93,19.65,5.76,2.76,.24,4.49,cream,cap);
 let circle=new T.Mesh(new T.CircleGeometry(.55,36),mat(red));circle.position.set(3.56,16.54,8.015);circle.name='tpn-emblem-round';tower.add(circle);const ring=new T.Mesh(new T.RingGeometry(.42,.46,32),mat(white));ring.position.set(3.56,16.54,8.023);tower.add(ring);
 // Round emblem indicated, not reproduced precisely.
 lettering('tpn-tower-title','台中市召會',3.54,11.72,8.07,1.03,7.45,'#fff7e8',tower,0,true);
 lettering('tpn-tower-hall','太平會所',3.54,5.85,8.07,.58,2.25,'#fff8ea',tower,0,true);
 box('tpn-roof-signboard',-1.24,13.85,7.41,5.89,1.27,.26,'#eee6d6');
 lettering('tpn-front-roof-text','神愛世人',-1.24,14.52,7.56,5.56,1.10,red);
 // Front recess, stone entrance frame, dark-green awning under the main three window rows.
 const E=new T.Group();E.name='tpn-front-entry';s.add(E);
 box('tpn-front-ground-recess',-1.05,.08,7.36,7.65,3.50,.11,dark,E);
 box('tpn-entrance-glass',-1.50,.12,7.46,5.38,2.98,.15,glass,E);
 for(let q=0;q<=4;q++)box('tpn-entrance-mullion',-4.19+q*1.345,.12,7.60,.11,2.98,.10,metal,E);
 for(const y of [.16,2.34,3.07])box('tpn-entrance-crossbar',-1.5,y,7.63,5.37,.085,.08,metal,E);
 for(const x of [-4.40,1.40])box('tpn-front-stone-pier',x,0,7.84,.54,3.47,.72,cream,E);
 box('tpn-stone-entrance-head',-1.50,3.28,7.84,6.23,.42,.78,cream,E);
 box('tpn-front-green-awning',-1.36,3.68,8.08,6.65,.23,1.42,'#425b4b',E);
 box('tpn-front-low-planter',3.93,0,8.31,2.65,1.72,.70,'#a8a59b',E);
 for(let i=0;i<6;i++){let q=new T.Mesh(new T.IcosahedronGeometry(.55,1),mat('#638055'));q.position.set(2.94+i*.38,1.82+i%2*.13,8.29);E.add(q)}
 // Vertical projecting sign on left of the park-side entrance (historical/current images).
 box('tpn-front-projecting-board',-4.66,4.0,8.45,.26,6.72,1.16,white);
 for(const x of [-4.80,-4.52]){lettering('tpn-front-projecting-name','台中市召會',x,7.75,8.48,.95,5.04,red,s,x>-4.66?Math.PI/2:-Math.PI/2,true);lettering('tpn-front-projecting-arrow','→',x,4.25,8.48,.92,.48,red,s,x>-4.66?Math.PI/2:-Math.PI/2)}
 // Official 55 rear entrance: broad shutter LEFT in west-facing view, independent white pedestrian door RIGHT.
 const R=new T.Group();R.name='tpn-rear-entrance';s.add(R);
 box('tpn-rear-garage',.39,.08,rear-2.0,5.62,2.66,.17,'#c4c7c5',R);
 for(let j=0;j<26;j++)box('tpn-shutter-line',.39,.15+j*.102,rear-2.11,5.60,.022,.035,'#9da4a2',R);
 box('tpn-garage-left-jamb',3.38,0,rear-1.98,.41,3.0,.50,cream,R);box('tpn-garage-right-jamb',-2.59,0,rear-1.98,.41,3.0,.50,cream,R);
 box('tpn-garage-head',.36,2.83,rear-1.98,6.37,.47,.57,cream,R);
 box('tpn-rear-personnel-door',-3.67,.05,rear-1.98,1.47,2.38,.16,white,R);
 for(let i=0;i<4;i++)box('tpn-personnel-panel',-3.67,.33+i*.48,rear-2.085,1.31,.028,.04,'#d4d8d3',R);
 box('tpn-personnel-handle',-3.20,1.02,rear-2.14,.055,.28,.09,dark,R);
 box('tpn-rear-address-blue',-2.59,1.94,rear-2.25,.35,.24,.055,'#365593',R);
 lettering('tpn-rear-address','55',-2.59,2.06,rear-2.288,.32,.19,white,R,Math.PI);
 box('tpn-rear-grid-glass',-3.67,2.49,rear-2.02,1.48,1.85,.15,'#5c9096',R);
 for(let j=0;j<=4;j++){box('tpn-rear-grid-vertical',-4.41+j*.37,2.47,rear-2.13,.068,1.88,.085,white,R);box('tpn-rear-grid-horizontal',-3.67,2.47+j*.47,rear-2.13,1.48,.068,.085,white,R)}
 box('tpn-rear-awning',-.59,4.32,rear-1.06,8.28,.09,2.93,'#74ba9e',R);
 for(let j=0;j<=7;j++)box('tpn-rear-awning-crossmembers',-4.73+j*8.28/7,4.26,rear-1.06,.072,.12,2.93,metal,R);
 for(let j=0;j<4;j++)box('tpn-rear-awning-rails',-.59,4.26,rear-2.53+j*.98,8.28,.12,.074,metal,R);
 for(const x of [-4.70,-2.65,3.53])box('tpn-rear-awning-support',x,3.23,rear-2.47,.12,1.13,.13,metal,R);
 // Projecting two-tone rear sign, verified in oblique 61號 image (not on canopy fascia).
 const P=new T.Group();P.name='tpn-rear-projecting-sign';s.add(P);
 box('tpn-rear-sign-white',-2.60,5.10,rear-1.46,.20,.86,2.28,white,P);
 box('tpn-rear-sign-red',-2.60,4.48,rear-1.46,.20,.62,2.28,red,P);
 for(const x of [-2.72,-2.48]){
  lettering('tpn-rear-projecting-name','台中市召會',x,5.54,rear-1.46,2.12,.62,red,P,x>-2.60?Math.PI/2:-Math.PI/2);
  lettering('tpn-rear-projecting-hall','太平會所',x,4.80,rear-1.46,2.08,.48,white,P,x>-2.60?Math.PI/2:-Math.PI/2)
 }
 box('tpn-forecourt',-1,-.095,8.6,10.4,.10,2.7,'#b1aca1');
 box('tpn-rear-paving',-.6,-.095,rear-1.5,8.55,.10,3.0,'#a7aaa5');
 // Neighboring left modernized blue-pane facade and right galvanized roof are context only.
 if(context){const C=new T.Group();C.name='tpn-context';s.add(C);box('tpn-street',0,-.18,16.4,35,.10,13,'#696e70',C);box('tpn-park-green-strip',0,-.06,23.2,35,.16,5,'#7f9569',C);box('tpn-west-lane',-.50,-.17,-12.55,34,.10,5.7,'#697071',C);
  box('tpn-left-neighbor',-8.25,0,0,6.4,14.7,14.3,'#ccc7bc',C);for(let j=1;j<4;j++){box('tpn-neighbor-blue-glass',-8.25,j*3.4+.52,7.2,5.6,2.30,.13,'#799cae',C);for(let k=0;k<6;k++)box('tpn-neighbor-glass-grid',-11.05+k*1.12,j*3.4+.52,7.29,.06,2.30,.08,metal,C)}
  box('tpn-right-neighbor',8.89,0,.7,6.7,10.4,13.9,'#b8bab1',C);box('tpn-neighbor-green-roof',8.89,10.4,.7,6.8,2.0,13.92,'#8fa99a',C)
 }
 // The existing check-in coordinate is near the tower rather than the center. Offset only the map model.
 if(mapAligned){const g=new T.Group();s.position.set(-4.0,0,-8.0);g.add(s);return{s:g,mats:[]}}
 return{s,mats:[]}
}