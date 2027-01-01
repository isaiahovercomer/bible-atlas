import * as T from '../vendor/three/three.module.min.js'
// 431 環中東路二段; 2022 and 2025 photographs, 2025-12 high road and Junfu 10th north side, 2024 government aerial.
export function jungong(context=false){
 const s=new T.Group(),mm=new Map(),white='#c9cbc8',slate='#394046',stone='#60676a',dark='#2c3438',brick='#a89d8c',glass='#758892',metal='#aeb5b4',ivory='#f0eee1';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.75,metalness:c===metal?.25:0}));return mm.get(c)}
 const tx={};if(typeof document!=='undefined')for(const [key,base,colors,N] of [[white,'#b1b4af',['#d3d4d0','#d0d1cf','#c6cac6'],16],[brick,'#918578',['#b4a899','#a99c8d','#978b7c','#b9a995'],8],[stone,'#525b60',['#677174','#636d70','#5e686c','#707879'],8]]){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,128,128);const k=128/N;for(let i=0;i<N;i++)for(let j=0;j<N;j++){g.fillStyle=colors[(i*3+j*7)%colors.length];g.fillRect(j*k+1,i*k+1,k-1,k-1)}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;tx[key]=t}
 function material(c,w,h){if(!tx[c])return mat(c);const t=tx[c].clone();t.repeat.set(Math.max(1,w/1.15),Math.max(1,h/1.15));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.84})}
 function box(n,x,y,z,w,h,d,c,p=s,rot=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=rot;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function lettering(n,word,x,y,z,w,h,ink,group=s,rot=0,vertical=false){let m=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.ceil(w*200);cv.height=Math.ceil(h*200);const g=cv.getContext('2d');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.height*.9/(vertical?word.length:1),cv.width*.95/(vertical?1:word.length)))+'px "DFKai-SB","Microsoft JhengHei",serif';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=rot;q.name=n;q.userData.text=word;group.add(q);return q}
 function lamp(n,x,y,z,group=s){const L=new T.Group();L.name=n;group.add(L);rod('jg-light-bracket',[x,y-.38,z-.47],[x,y+.36,z+.24],.049,dark,L);const head=box('jg-light-head',x,y+.31,z+.26,.25,.13,.37,dark,L);head.rotation.x=-.26;const bulb=box('jg-light-lens',x,y+.30,z+.32,.19,.043,.25,ivory,L);bulb.material=new T.MeshStandardMaterial({color:ivory,emissive:'#fff4d5',emissiveIntensity:0});bulb.name='jg-luminous-lens';return L}
 const F=11.0,low=4.0,step=3.45,H=21.25,roofTop=22.67,towerTop=26.0;
 // Halls stand directly east of the expressway; only 431, not 439's neighboring high billboard.
 box('jg-main-body',0,0,-1.9,14.0,H,22.5,white);
 box('jg-south-plain-return',7.04,0,-1.5,.22,H,23.2,white);
 // Five genuine recessed balcony rows above the dark ground floor. 6 visible levels total.
 for(let j=0;j<6;j++){const L=new T.Group();L.name='jg-visible-level';L.userData.level=j+1;s.add(L);if(!j)continue;const y=low+step*(j-1);
  const B=new T.Group();B.name='jg-balcony-row';B.userData.level=j+1;B.position.y=y;L.add(B);
  box('jg-balcony-wall-recess',1.58,.05,F-1.57,9.25,3.14,.18,brick,B);
  box('jg-balcony-window-left',-.61,.5,F-1.43,3.40,2.28,.13,dark,B);box('jg-balcony-window-right',3.78,.5,F-1.43,3.57,2.28,.13,dark,B);
  for(const [x,w] of [[-.61,3.40],[3.78,3.57]]){box('jg-balcony-dark-glass',x,.59,F-1.345,w-.12,2.08,.075,'#41515a',B);for(let k=0;k<3;k++)box('jg-dark-window-mullion',x-w/2+k*w/2,.52,F-1.27,.065,2.25,.04,slate,B)}
  box('jg-balcony-projecting-slab',1.58,0,F-.23,9.32,.69,2.50,white,B);
  box('jg-balcony-top-beam',1.58,3.10,F-.24,9.31,.34,2.5,white,B);
  const rail=box('jg-grey-glass-guard',1.58,.69,F+1.00,9.20,.82,.07,glass,B);rail.material=new T.MeshStandardMaterial({color:glass,transparent:true,opacity:.48,roughness:.26,metalness:.1});
  for(let k=0;k<=6;k++)box('jg-balcony-metal-rail-post',-3.02+k*1.54,.68,F+1.065,.053,.88,.075,slate,B);
  for(const v of [.69,1.5])box('jg-balcony-metal-horizontal',1.58,v,F+1.07,9.30,.058,.075,slate,B);
  if(j<=4){box('jg-balcony-ac',1.67,1.43,F-1.10,.96,.87,.44,'#c2beb0',B);const fan=new T.Mesh(new T.CircleGeometry(.31,24),mat('#5e625e'));fan.position.set(1.67,1.87,F-.873);fan.name='jg-ac-fan';B.add(fan)}
  // Tall left tower column: narrow dark glass strip with mottled stone inset between levels.
  box('jg-tower-window-surround',-3.63,y+.23,F-.04,1.65,2.90,.13,brick,L);box('jg-tower-dark-window',-3.63,y+.56,F+.07,1.41,1.66,.09,dark,L);
  box('jg-tower-glass-mullion',-3.63,y+.59,F+.13,.06,1.61,.055,metal,L);
  box('jg-slim-left-balcony-window',-1.76,y+.48,F+.04,.86,2.23,.13,dark,L);
 }
 // Tall white vertical piers, recessed ground floor and high sign tower.
 for(const [x,w] of [[-6.28,1.40],[-2.51,.72],[6.52,.93]])box('jg-white-front-pier',x,3.96,F+.52,w,17.85,1.37,white);
 box('jg-tower-front-left',-5.54,3.95,F+.33,3.05,towerTop-3.95,1.65,white);
 box('jg-tower-top-return',-3.86,H,F-.47,1.91,towerTop-H,3.23,white);
 // North side verified by 2025-12 85/59 Junfu 10th: east solid panel, central apertures, western tall panel.
 const N=new T.Group();N.name='jg-north-side';s.add(N);
 box('jg-north-east-blank',-7.16,0,-8.38,.27,H,8.85,'#d3d6d4',N);
 box('jg-north-west-panel',-7.19,0,7.49,.39,towerTop,9.13,'#d6d8d5',N);
 box('jg-north-west-grey-edge',-7.42,0,12.05,.18,towerTop,.47,stone,N);
 for(const y of [3.55,6.98,10.4,13.85,17.31,20.75,23.86])box('jg-north-horizontal-reveal',-7.47,y,7.49,.18,.17,8.96,'#c5c9c8',N);
 const W=new T.Group();W.name='jg-north-recessed-windows';N.add(W);
 for(let j=0;j<6;j++){const y=.95+j*3.36;box('jg-north-recessed-dark-window',-7.20,y,-.52,.12,j<3?1.24:1.57,6.28,j<3?'#34464c':dark,W);if(j<3){for(let k=0;k<4;k++)box('jg-north-dark-frame',-7.28,y,-3.57+k*2.02,.08,1.24,.055,slate,W)}else{box('jg-north-open-balcony-sill',-7.43,y-.09,-.52,.51,.52,6.43,white,W);box('jg-north-open-rail',-7.67,y+.43,-.52,.09,.09,6.12,slate,W)}box('jg-north-white-interfloor',-7.40,y+1.58,-.52,.39,.88,6.63,white,W)}
 for(const z of [-3.85,3.03])box('jg-north-vertical-pier',-7.40,.15,z,.37,H-.15,.39,white,W);
 box('jg-low-north-wall',-8.02,0,-.4,.31,1.18,24.55,'#d0d3cd',N);
 for(let j=0;j<3;j++)rod('jg-low-side-rail',[-8.16,1.18+j*.14,-12.4],[-8.16,1.18+j*.14,11.8],.025,metal,N);
 // North-east roof shelter and approximate rear blank wall. Front roof garden observed.
 box('jg-roof-deck',0,H,-1.8,14.32,.29,23.0,'#bbbdb8');
 box('jg-roof-parapet-back',0,H+.30,-13.1,14.2,.80,.23,white);box('jg-roof-parapet-south',7.07,H+.30,-1.8,.23,.8,22.7,white);
 const RS=new T.Group();RS.name='jg-northeast-roof-shelter';s.add(RS);
 box('jg-northeast-roof-back',-4.0,H+.22,-10.25,5.4,1.8,.19,'#d0d4d1',RS);
 for(const x of [-6.55,-1.45])for(const z of [-12.0,-7.1])box('jg-shelter-metal-post',x,H+.25,z,.095,2.0,.095,slate,RS);
 box('jg-northeast-roof-metal',-4,H+2.16,-9.55,5.55,.17,5.25,'#8e9998',RS);
 // Front tower and scripture sign: white raised calligraphy on actual dark vertical/horizontal slats.
 const S=new T.Group();S.name='jg-tower-sign';s.add(S);
 box('jg-tower-dark-sign-panel',-5.68,15.53,F+1.44,2.56,10.30,.27,slate,S);
 for(let k=0;k<16;k++)box('jg-tower-vertical-rib',-6.92+k*.164,15.53,F+1.61,.068,10.30,.14,'#51585c',S);
 lettering('jg-tower-title','台中市召會',-5.68,21.34,F+1.72,1.71,4.66,ivory,S,0,true);lettering('jg-tower-hall','軍功會所',-5.68,17.53,F+1.72,1.44,2.72,ivory,S,0,true);
 const disk=new T.Mesh(new T.CircleGeometry(.81,48),new T.MeshBasicMaterial({color:'#efe5d0'}));disk.position.set(-5.68,24.69,F+1.751);disk.name='jg-tower-round-emblem';S.add(disk);
 for(const r of [.73,.57]){const ring=new T.Mesh(new T.TorusGeometry(r,.028,8,48),mat('#96423e'));ring.position.set(-5.68,24.69,F+1.77);S.add(ring)}
 // Simplified red emblem geometry without inventing its small illegible lettering.

 lamp('jg-tower-upper-light',-5.68,25.94,F+1.68,S);lamp('jg-tower-lower-light',-5.68,15.43,F+1.66,S);
 const Q=new T.Group();Q.name='jg-roof-sign';s.add(Q);
 box('jg-roof-charcoal-panel',1.81,H+.03,F+.57,9.48,1.48,.78,slate,Q);
 for(let i=0;i<9;i++)box('jg-roof-horizontal-slat',1.81,H+.08+i*.158,F+1.03,9.42,.078,.13,'#52585b',Q);
 lettering('jg-roof-scripture','神 愛 世 人',1.81,H+.82,F+1.15,8.76,1.35,ivory,Q).userData.text='神愛世人';
 for(const x of [-1.63,.65,2.94,5.15])lamp('jg-roof-sign-light',x,H+1.66,F+.75,Q);
 const G=new T.Group();G.name='jg-rooftop-garden';s.add(G);
 function tree(n,x,y,z,h,p){rod(n+'-trunk',[x,y,z],[x+.17,y+h*.63,z],.095,'#665b4e',p);for(let k=0;k<5;k++){const o=new T.Mesh(new T.SphereGeometry(h*.23,10,7),mat(['#537651','#617d58','#466646'][k%3]));o.position.set(x+.25*Math.cos(k*2),y+h*.65+k*.09,z+.30*Math.sin(k*2));o.scale.set(1.35,.68,1.05);o.name=n+'-foliage';p.add(o)}}
 for(const [x,z,h] of [[-1.85,8.55,1.8],[4.57,8.6,2.15],[2.20,5.9,1.32]]){box('jg-roof-planter',x,H+.29,z,1.35,.45,1.04,'#777e75',G);tree('jg-roof-tree',x,H+.75,z,h,G)}
 // Entry photo 2022: gray stone recessed porch, black beam glass canopy, four glazed leaves and transom.
 box('jg-ground-grey-stone-wall',0,0,F+.19,14.12,3.96,1.33,stone);
 box('jg-left-pedestrian-door',-4.85,.16,F+.91,1.96,2.83,.14,dark);
 box('jg-left-door-sill',-4.85,.02,F+1.05,2.03,.14,.71,stone);
 box('jg-left-small-canopy',-4.76,3.12,F+1.45,2.55,.23,1.37,slate);
 lettering('jg-address','431',-3.64,2.13,F+.91,.67,.40,ivory);
 lettering('jg-entry-title','台中市召會',-2.44,2.04,F+.91,.28,1.58,ivory,s,0,true);lettering('jg-entry-hall','軍功會所',-2.04,1.79,F+.91,.22,1.16,ivory,s,0,true);
 // Narrow outer north passage gate, purpose unconfirmed.
 const gate=new T.Group();gate.name='jg-north-side-gate';s.add(gate);for(let i=0;i<=13;i++)box('jg-north-gate-upright',-7.73+i*.116,.12,F+1.02,.038,2.7,.065,slate,gate);for(const y of [.12,1.43,2.76])box('jg-north-gate-horizontal',-6.99,y,F+1.02,1.54,.065,.075,slate,gate);
 const E=new T.Group();E.name='jg-glass-entry';s.add(E);
 // Dark recess and four continuous glass panels.
 box('jg-entry-dark-recess',1.92,.19,F+.89,7.58,3.22,.09,dark,E);
 for(let i=0;i<4;i++){const x=-.79+i*1.80;let pane=box('jg-glazed-entry-leaf',x,.33,F+.96,1.68,2.57,.045,'#8a9a9b',E);pane.material=new T.MeshStandardMaterial({color:'#7f989a',transparent:true,opacity:.54,roughness:.22,metalness:.08});for(const pos of [x-.84,x+.84])box('jg-door-frame-vertical',pos,.28,F+1.01,.075,2.88,.11,metal,E);for(const y of [.31,1.65,2.90])box('jg-door-frame-horizontal',x,y,F+1.03,1.73,.082,.11,metal,E);box('jg-door-transom',x,3.00,F+1.0,1.69,.33,.09,glass,E)}
 box('jg-door-handle',.91,1.33,F+1.08,.05,.33,.09,metal,E);box('jg-door-handle',1.12,1.33,F+1.08,.05,.33,.09,metal,E);
 // 2025 May actual closed cream shutter. Optional view toggles without changing main live state claim.
 const shut=new T.Group();shut.name='jg-optional-shutter';s.add(shut);shut.visible=false;
 box('jg-cream-roller',1.92,.24,F+1.14,7.23,3.10,.14,'#d2cbb5',shut);for(let i=0;i<36;i++)box('jg-cream-shutter-slat',1.92,.26+i*.083,F+1.23,7.20,.026,.045,'#ada997',shut);
 const C=new T.Group();C.name='jg-entry-canopy';s.add(C);
 const roof=box('jg-entry-canopy-clear-glass',1.96,3.62,F+2.56,9.25,.072,3.10,'#96abab',C);roof.material=new T.MeshPhysicalMaterial({color:'#a4b6b6',transparent:true,opacity:.22,roughness:.14,metalness:.02,depthWrite:false});
 for(const x of [-2.69,-1.23,.31,1.96,3.61,5.15,6.61])box('jg-canopy-depth-beam',x,3.51,F+2.57,.115,.16,3.12,slate,C);
 for(const z of [F+1.05,F+2.56,F+4.10])box('jg-canopy-width-beam',1.96,3.51,z,9.38,.23,.15,slate,C);
 for(const x of [-2.15,1.96,6.02])rod('jg-canopy-bracing',[x,4.07,F+1.04],[x,3.67,F+2.55],.038,metal,C);
 // Tiled approach, center inset rectangle, planters and right memorial plaque with unverified small text omitted.
 box('jg-forecourt',0,-.10,F+2.6,14.7,.13,5.5,'#b4b5b1');
 box('jg-entry-step',1.92,.02,F+1.45,8.36,.17,1.42,'#909693');
 for(let i=0;i<14;i++)for(let j=0;j<6;j++)box('jg-front-pavement',-6.72+i*.99,.035,F+.36+j*.89,.976,.012,.875,['#b9bcb8','#aaafad','#c5c8c5'][(i+j)%3]);box('jg-inset-paving-frame',1.92,.05,F+3.66,3.4,.013,2.0,'#d4d7d2');box('jg-inset-paving-center',1.92,.065,F+3.66,2.65,.014,1.30,'#979d9a');
 box('jg-front-right-planter',6.06,.05,F+3.03,2.15,.60,3.29,stone);tree('jg-front-pine',5.85,.66,F+2.92,3.20,s);
 box('jg-front-left-stone-planter',-2.96,.07,F+2.40,1.06,.73,1.04,stone);for(let i=0;i<5;i++)tree('jg-small-greenery',-3.27+i*.15,.81,F+2.40,.42,s);
 box('jg-white-plaque-stone',5.62,.65,F+4.32,1.50,.63,.29,'#d2d4d1');box('jg-bronze-plaque',5.62,.82,F+4.485,1.17,.34,.022,'#b29769');
 // Context only: the south billboard belongs to 439, no replicated billboard advertising.
 if(context){const X=new T.Group();X.name='jg-context';s.add(X);box('jg-south-439-neighbor',12.2,0,-1.9,10.0,20.7,22.5,'#bcb4a8',X);box('jg-north-gravel',-14.2,-.18,-.3,12.6,.13,27,'#b4b4a8',X);box('jg-front-road',0,-.27,F+9.2,46,.14,8.3,'#777d7b',X);box('jg-expressway-deck',0,12.2,F+19.5,70,1.55,11.9,'#aaa69a',X)}
 return {s,mats:[...mm.values()]}
}
