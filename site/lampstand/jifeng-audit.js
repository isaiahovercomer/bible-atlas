import * as T from '../vendor/three/three.module.min.js'
// 2014-09 street and 2026-03/11 close photographs. Frontage only; rear and sizes estimated.
export function jifeng(context=false){
 const s=new T.Group(),mm=new Map(),tile='#c5c1b5',white='#e9e6da',red='#a62a39',green='#699481',grey='#707a79',metal='#bdc0bb',glass='#687e7e';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.83}));return mm.get(c)}
 function box(n,x,y,z,w,h,d,c,p=s){const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));o.name=n;o.position.set(x,y+h/2,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function lettering(n,word,x,y,z,w,h,ink,vertical=false){let m=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.ceil(w*180);cv.height=Math.ceil(h*180);const g=cv.getContext('2d');g.font='bold '+Math.floor(Math.min(cv.height*.88/(vertical?word.length:1),cv.width*.92/(vertical?1:word.length)))+'px '+(word.startsWith('THE')?'Arial,sans-serif':'"DFKai-SB","Microsoft JhengHei",serif');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.name=n;q.userData.text=word;s.add(q);return q}
 function ring(n,x,y,z,r,c){const o=new T.Mesh(new T.TorusGeometry(r,.035,8,40),mat(c));o.name=n;o.position.set(x,y,z);s.add(o)}
 box('jf-core',0,0,-3.5,9,9.5,17.6,tile)
 // Coarse facade mosaic, visible three levels and roof return; no asserted neighboring steelwork.
 for(let j=1;j<=2;j++){const y=3.25+(j-1)*3.05;
  for(const x of [-2.18,2.18]){box('jf-upper-window',x,y+.82,5.34,3.42,1.8,.15,glass);for(let i=0;i<=9;i++)box('jf-white-window-bar',x-1.66+i*.369,y+.83,5.48,.038,1.79,.05,white);for(let i=0;i<4;i++)box('jf-window-crossbar',x,y+.85+i*.56,5.49,3.35,.052,.054,white)}
  const L=new T.Group();L.name='jf-reddish-lattice';s.add(L);for(let k=0;k<15;k++){const x=-4.2+k*.6;box('jf-lattice-upright',x,y+.17,5.52,.14,.52,.17,'#a9685a',L)}for(const h of [y+.13,y+.65])box('jf-lattice-rail',0,h,5.52,8.65,.13,.18,'#a9685a',L);
  for(let k=0;k<14;k++)box('jf-mosaic-joint',-4.4+k*.67,y+2.7,5.39,.024,.31,.028,'#a9a99f');
 }
 // Above the left balcony, muted green awning; right upper eave reddish tiles.
 box('jf-left-green-awning',-2.15,6.18,5.86,3.66,.12,1.18,green);
 const e=box('jf-red-tile-eave',2.18,9.04,5.75,3.84,.16,1.05,'#a45d4c');e.rotation.x=.19;
 box('jf-roof-edge',0,9.48,-3.5,9.2,.22,17.7,'#aaa99f');
 box('jf-rooftop-extension',2.22,9.7,1.0,4.5,2.03,4.6,tile);
 box('jf-rooftop-rail-window',2.23,10.22,3.34,3.48,.89,.12,glass);
 for(let i=0;i<12;i++)box('jf-rooftop-white-bars',.6+i*.3,10.23,3.45,.055,.87,.06,white);
 box('jf-rooftop-cap',2.22,11.73,1,4.68,.18,4.8,'#b5b4aa')
 // One blue shutter and one real entrance, distinct units.
 box('jf-blue-shutter',-2.19,.12,5.48,3.79,2.78,.14,'#6b91a9');
 for(let i=0;i<20;i++)box('jf-shutter-slat',-2.19,.18+i*.131,5.565,3.72,.029,.035,'#587c95');
 const E=new T.Group();E.name='jf-mesh-entrance';s.add(E);box('jf-door-glazing',2.19,.12,5.47,3.82,2.77,.13,glass,E);
 for(const x of [.31,2.19,4.06])box('jf-door-aluminium-frame',x,.10,5.59,.11,2.81,.16,metal,E);
 for(const y of [.12,1.54,2.82])box('jf-door-horizontal-frame',2.19,y,5.59,3.83,.085,.16,metal,E);
 for(let i=0;i<9;i++){const x=.4+i*.41;for(let j=0;j<5;j++){const y=.27+j*.49;rod('jf-diamond-wire',[x,y,5.68],[Math.min(4.02,x+.40),y+.38,5.68],.013,metal,E);rod('jf-diamond-wire',[x,y+.38,5.685],[Math.min(4.02,x+.40),y,5.685],.013,metal,E)}}
 box('jf-central-pier',0,0,5.51,.40,3.15,.36,tile);box('jf-speckled-spandrel',0,2.93,5.5,8.85,.36,.24,'#777b6e');
 // Aged curved green canopy fascia, cream bilingual sign and red end panels.
 const C=new T.Group();C.name='jf-green-curved-canopy';s.add(C);
 const pts=[[-4.65,5.54],[4.65,5.54],[4.65,6.28],[3.8,6.68],[0,6.85],[-3.8,6.68],[-4.65,6.28]];
 const shape=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));const geom=new T.ExtrudeGeometry(shape,{depth:.22,bevelEnabled:false});geom.rotateX(-Math.PI/2);const canopy=new T.Mesh(geom,mat('#758c76'));canopy.position.y=4.16;canopy.name='jf-rounded-green-roof';C.add(canopy);
 box('jf-cream-main-board',0,3.28,6.69,8.75,.85,.18,'#eee7d9');for(const x of [-3.88,3.88]){box('jf-main-red-end',x,3.28,6.80,.98,.85,.09,red);ring('jf-main-white-emblem',x,3.70,6.865,.28,white)}
 lettering('jf-main-name','台中市召會 吉峰會所',0,3.86,6.81,6.48,.48,red);lettering('jf-english','THE CHURCH IN TAICHUNG',0,3.46,6.82,5.55,.17,red);
 // Forecourt path, two plastered low walls and updated flat green canopy seen in 2026.
 box('jf-forecourt',0,-.17,8.20,9.1,.17,5.7,'#b9b2a5');
 for(let i=0;i<12;i++)for(let j=0;j<7;j++)box('jf-pavement',-4.12+i*.75,.005,5.82+j*.74,.735,.02,.724,['#b8b0a2','#cfc6b5','#ae9b8c'][(i+j*2)%3]);
 box('jf-left-low-wall',-2.98,0,10.71,3.05,.88,.38,'#ddd9ca');box('jf-right-low-wall',3.48,0,10.71,2.18,.88,.38,'#ddd9ca');
 box('jf-freestanding-silver-frame',-2.92,.87,10.76,1.54,2.64,.20,metal);box('jf-freestanding-white',-3.30,.96,10.886,.72,2.46,.06,'#eee7d9');box('jf-freestanding-red',-2.55,.96,10.886,.76,2.46,.06,red);
 lettering('jf-freestanding-title','台中市召會',-3.3,2.18,10.924,.61,2.17,red,true);
 lettering('jf-freestanding-hall','吉峰會所',-2.55,1.93,10.925,.62,1.64,white,true);ring('jf-freestanding-emblem',-2.55,3.03,10.93,.22,white);
 const A=new T.Group();A.name='jf-green-flat-canopy';s.add(A);
 const roof=box('jf-green-translucent-roof',-2.22,3.63,8.76,4.55,.10,4.3,green,A);roof.material=new T.MeshStandardMaterial({color:green,transparent:true,opacity:.68,roughness:.44});
 for(const x of [-4.31,-.12])for(const z of [6.92,10.62])box('jf-canopy-post',x,0,z,.095,3.66,.095,'#7c7567',A);
 for(let k=0;k<5;k++)box('jf-canopy-crossbeam',-2.22,3.59,6.92+k*.925,4.51,.075,.09,'#6e756a',A);
 if(context){const G=new T.Group();G.name='jf-context';s.add(G);box('jf-left-adjoining-context',-6.6,0,-3.0,4.1,9.2,17.5,'#aaa9a0',G);box('jf-right-adjoining-context',6.7,0,-3.0,4.3,8.0,17.5,'#b4b4ac',G);box('jf-lane',0,-.25,15.8,24,.10,7.1,'#898b87',G)}
 return {s,mats:[...mm.values()]}
}
