import * as T from '../vendor/three/three.module.min.js'
// 樹仁路89號. 2024/06 and 2025/11 street images, 2026/11/21 actual corner photograph.
export function wufeng(context=false,mapAligned=false){
 const s=new T.Group(),mm=new Map(),tile='#c7b8a4',cream='#d8cdbb',white='#e4e1d5',dark='#4c5050',glass='#7c8989',iron='#737b78',red='#a93640',metal='#b8bdb7',green='#728f78',gold='#ab8548',goldDark='#765c35',band='#777b78';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.82,metalness:c===metal?.25:0}));return mm.get(c)}
 let tex;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=128;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#b0a99b';g.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#c1b29f','#c4b5a3','#c0b09e','#c7b9a7'][(i*5+j*3)%4];g.fillRect(j*16+1,i*16+1,15,15)}tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4}
 function material(c,w,h){if(c!==tile||!tex)return mat(c);const t=tex.clone();t.repeat.set(Math.max(1,w/1.25),Math.max(1,h/1.25));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.9})}
 function box(n,x,y,z,w,h,d,c,p=s,rot=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=rot;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),6),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function tube(n,pts,r,color,p=s){const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),24,r,6,false),mat(color));o.name=n;p.add(o);return o}
function lettering(n,word,x,y,z,w,h,ink,group=s,rot=0,vertical=false){let m=new T.MeshBasicMaterial({color:ink,transparent:true});if(typeof document!=='undefined'){const cv=document.createElement('canvas');const k=Math.min(340,3400/Math.max(w,h));cv.width=Math.ceil(w*k);cv.height=Math.ceil(h*k);const g=cv.getContext('2d');g.font='bold '+Math.floor(Math.min(cv.height*.88/(vertical?word.length:1),cv.width*.94/(vertical?1:word.length)))+'px '+(word.startsWith('THE')?'Arial,sans-serif':'"DFKai-SB","Microsoft JhengHei",serif');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=rot;q.name=n;q.userData.text=word;group.add(q);return q}
 const cz=1.40,R=6.2,A=Math.PI/4;
 const arc=(r,t)=>[r*Math.sin(t),cz+r*Math.cos(t)];
 function poly(r){const pts=[[-10.5,-.32],[0,-10.82],[10.5,-.32]];for(let i=0;i<=20;i++)pts.push(arc(r,A-i*2*A/20));return pts}
 function prism(n,pts,y,h,c,p=s){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z))),g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const o=new T.Mesh(g,material(c,14,h));o.name=n;o.position.y=y;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function arcMesh(n,r,y,h,a0,a1,m,p=s){const v=[],uv=[],ix=[],N=40;for(let j=0;j<=N;j++){const a=a0+(a1-a0)*j/N,[x,z]=arc(r,a);v.push(x,y,z,x,y+h,z);uv.push(j/N,0,j/N,1);if(j<N){let k=j*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,m);o.name=n;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function arcLine(n,r,y,a0,a1,d,c,p=s){return tube(n,Array.from({length:21},(_,i)=>{let [x,z]=arc(r,a0+(a1-a0)*i/20);return[x,y,z]}),d,c,p)}
 // Entire verified corner building, 5 visible rows; neighboring storefronts are context.
 prism('wf-core',[...poly(R)],0,13.5,tile);
 prism('wf-top-setback',[...poly(5.15)],13.5,3.32,tile);
 const levels=[0,3.67,6.95,10.23,13.51];
 for(let j=0;j<5;j++){const F=new T.Group();F.name='wf-floor';F.userData.level=j+1;F.position.y=levels[j];s.add(F);if(j===0)continue;
  const top=j===4,r=top?5.22:R+.035;
  arcMesh('wf-curve-window',r,.91,1.80,-.49,.49,mat(glass),F);
  // Light, dark and grey curtains on the rounded panels; no interior depicted.
  for(let k=0;k<8;k++){let a=-.48+k*.12,b=a+.12;if((j+k)%4===0)arcMesh('wf-curtain-segment',r+.018,.95,1.72,a+.012,b-.012,mat(['#b7b3b1','#9ba4a3','#c5c1b6'][(j+k)%3]),F)}
  for(let q=0;q<=8;q++){const a=-.49+q*.98/8,[x,z]=arc(r+.055,a);rod('wf-curved-white-frame',[x,.90,z],[x,2.71,z],.039,white,F)}
  arcLine('wf-glass-upper-rail',r+.065,2.72,-.50,.50,.045,white,F);arcLine('wf-glass-lower-rail',r+.065,.88,-.50,.50,.045,white,F);
  // Cream tile spandrels with a projecting charcoal-grey horizontal band.
  arcMesh('wf-curved-spandrel',R+.105,0,.86,-A,A,material(tile,11,.86),F);
  arcMesh('wf-grey-horizontal-trim',R+.23,2.93,.22,-A,A,mat(band),F);arcLine('wf-rounded-band-cap',R+.22,3.13,-A,A,.105,band,F);
  // Windows on the two short street-elevation legs of the 89 corner. Other far bays excluded.
  for(const side of [-1,1]){
   const rot=side*Math.PI/4;const N=[Math.sin(rot),Math.cos(rot)];const ax=side*4.38,az=5.78;
   const bx=ax+side*3.9*Math.SQRT1_2,bz=az-3.9*Math.SQRT1_2;
   box('wf-side-fine-tile-panel',bx+N[0]*.035,.04,bz+N[1]*.035,7.8,2.87,.10,tile,F,rot);
   box('wf-side-horizontal-grey-band',bx+N[0]*.16,2.93,bz+N[1]*.16,7.8,.22,.30,band,F,rot);
   box('wf-side-continuous-sill-band',bx+N[0]*.15,.63,bz+N[1]*.15,7.8,.16,.31,band,F,rot);
   for(let i=0;i<2;i++){const x=ax+side*(1.38+i*2.7)*Math.SQRT1_2,z=az-(1.38+i*2.7)*Math.SQRT1_2,w=1.95;
    box('wf-side-window',x+N[0]*.12,.95,z+N[1]*.12,w,1.78,.14,glass,F,rot);
    const ux=Math.cos(rot),uz=-Math.sin(rot);
    for(let k=0;k<=8;k++){const dx=-w/2+k*w/8;box('wf-white-grille-vertical',x+ux*dx+N[0]*.30,.95,z+uz*dx+N[1]*.30,.045,1.78,.075,white,F,rot)}
    for(let k=0;k<4;k++)box('wf-white-grille-horizontal',x+N[0]*.31,.96+k*.50,z+N[1]*.31,w,.05,.065,white,F,rot);
    box('wf-window-band',x+N[0]*.25,.67,z+N[1]*.25,w+.31,.18,.40,band,F,rot);
   }
  }
 }
 // Recessed top balcony across the curved face, twin circular piers, and silver roof railing.
 const B=new T.Group();B.name='wf-top-recessed-balcony';s.add(B);
 arcMesh('wf-balcony-parapet',R+.18,13.55,.99,-A,A,material(tile,11,.99),B);
 arcLine('wf-balcony-coping',R+.20,14.55,-A,A,.115,band,B);
 for(const a of [-.55,.55]){const [x,z]=arc(R-.21,a);const o=new T.Mesh(new T.CylinderGeometry(.40,.40,2.31,20),material(tile,1.2,2.31));o.position.set(x,15.68,z);o.name='wf-round-upper-column';B.add(o)}
 arcMesh('wf-balcony-roof-edge',R+.28,16.6,.39,-A,A,material(tile,11,.39),B);
 arcLine('wf-rooftop-cornice',R+.30,16.94,-A,A,.14,band,B);
 const Rail=new T.Group();Rail.name='wf-roof-rail';s.add(Rail);
 for(let j=0;j<=14;j++){const a=-A+j*2*A/14,[x,z]=arc(R+.11,a);rod('wf-roof-rail-upright',[x,17.0,z],[x,17.92,z],.027,metal,Rail)}
 for(const y of [17.16,17.54,17.92])arcLine('wf-roof-rail-bar',R+.11,y,-A,A,.029,metal,Rail);
 // Corner entrance grille and two round stone columns. Left and right narrow grilles remain distinct.
 const E=new T.Group();E.name='wf-corner-rolling-grille';s.add(E);
 arcMesh('wf-recessed-glass',R-.21,.13,3.16,-.52,.52,mat('#333b3a'),E);
 for(let q=0;q<=44;q++){const a=-.52+q*1.04/44,[x,z]=arc(R+.075,a);rod('wf-grille-upright',[x,.14,z],[x,3.22,z],.025,iron,E)}
 for(let q=0;q<23;q++)arcLine('wf-grille-horizontal',R+.09,.17+q*.137,-.52,.52,.023,iron,E);
 for(const a of [-.53,.53]){const [x,z]=arc(R+.12,a);const o=new T.Mesh(new T.CylinderGeometry(.37,.37,3.29,24),material(tile,1.2,3.29));o.position.set(x,1.65,z);o.name='wf-front-round-stone-column';s.add(o)}
 for(const [a,name] of [[-.69,'wf-left-narrow-grille'],[.69,'wf-right-narrow-grille']]){const [x,z]=arc(R+.045,a);box(name,x,.11,z,.94,3.15,.10,dark,s,a);for(let q=0;q<=8;q++){const delta=-.46+q*.115;box('wf-narrow-vertical',x+Math.cos(a)*delta,.12,z-Math.sin(a)*delta,.03,3.14,.09,metal,s,a)}}
 arcMesh('wf-entry-sill',R+.23,.02,.16,-A,A,mat('#a3a39b'));
 // Main sign, curved exactly along the corner: red ends and cream center with bilingual red wordmark.
 let signMat=new T.MeshBasicMaterial({color:'#e6dcce'});
 if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=2048;cv.height=400;const g=cv.getContext('2d');g.fillStyle='#eee4d4';g.fillRect(0,0,2048,400);g.fillStyle=red;g.fillRect(0,0,265,400);g.fillRect(1783,0,265,400);
  for(const x of [132,1915]){g.strokeStyle='#f4e7d4';g.lineWidth=8;g.beginPath();g.arc(x,200,94,0,Math.PI*2);g.stroke();g.beginPath();g.arc(x,200,78,0,Math.PI*2);g.stroke()}
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=red;g.font='bold 231px "DFKai-SB","Microsoft JhengHei",serif';g.fillText('台 中 市 召 會',1024,137,1430);g.strokeStyle='#9a6e61';g.lineWidth=3;g.beginPath();g.moveTo(315,252);g.lineTo(1732,252);g.stroke();g.font='bold 76px Arial,sans-serif';g.fillText('THE CHURCH IN TAICHUNG',940,326,1290);g.font='bold 70px "Microsoft JhengHei",serif';g.fillText('霧峰會所',1630,326,300);
  const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;signMat=new T.MeshBasicMaterial({map:t})}
 const main=arcMesh('wf-main-sign',R+.36,3.20,1.22,-A,A,signMat);main.userData={text:'台中市召會',english:'THE CHURCH IN TAICHUNG',hall:'霧峰會所',curved:true};
 // Gold letters are on the curved corner side panels, not the roof or the facade center.
 for(const [name,word,a] of [['wf-front-left-gold','耶穌是主',-.655],['wf-front-right-gold','神愛世人',.655]]){
  const [x,z]=arc(R+.16,a);lettering(name+'-shadow',word,x,8.58,z,.77,7.42,goldDark,s,a,true);const [X,Z]=arc(R+.23,a);lettering(name,word,X,8.63,Z,.76,7.42,'#c5a367',s,a,true)
 }
 // East-facing pale return wall and separate long gold inscription verified 2025-11.
 const Q=new T.Group();Q.name='wf-east-return-wall';Q.position.set(9.25,0,-1.55);Q.rotation.y=3*Math.PI/4;s.add(Q);
 box('wf-east-return-pier',0,0,0,2.23,16.8,.44,'#d6cfc1',Q);
 lettering('wf-side-gold-verse','神愛世人',0,13.45,.26,.88,5.25,'#b89456',Q,0,true);
 lettering('wf-side-gold-name','台中市召會霧峰會所',0,7.93,.26,.76,6.10,'#b89456',Q,0,true);
 // West street projecting sign matches 2024/2026, white center / red lower label.
 const P=new T.Group();P.name='wf-west-projecting-sign';P.position.set(-5.15,0,5.0);P.rotation.y=-Math.PI/4;s.add(P);
 box('wf-projecting-board',0,4.09,.75,.22,4.74,1.24,'#e3ded4',P);box('wf-projecting-red-foot',0,4.10,.75,.23,.64,1.24,red,P);
 for(const x of [-.125,.125]){const angle=x>0?Math.PI/2:-Math.PI/2;lettering('wf-projecting-title','台中市召會',x,6.53,.75,1.00,3.57,red,P,angle,true);lettering('wf-projecting-hall','霧峰會所',x,4.42,.75,1.12,.41,white,P,angle)}
 // Right street-level verified grille openings, without asserting private garage purpose.
 for(let i=0;i<2;i++){const x=5.2+i*2.63,z=5.0-i*2.63,rot=Math.PI/4;box('wf-side-ground-opening',x,.08,z,1.86,2.83,.13,dark,s,rot);for(let j=0;j<=12;j++){const dx=-.91+j*.15;box('wf-side-ground-grille',x+dx*Math.SQRT1_2,.14,z-dx*Math.SQRT1_2,.045,2.68,.085,metal,s,rot)}}
 if(context){const C=new T.Group();C.name='wf-context';s.add(C);box('wf-left-neighbor',-10.9,0,5.0,6.3,16.8,11.0,'#b8b2a6',C,-Math.PI/4);box('wf-side-neighbor',11.4,0,-5.8,5.8,12.2,11.8,'#b3b6ab',C,Math.PI/4);box('wf-intersection',0,-.22,17.0,45,.11,19,'#697072',C);box('wf-sidewalk',0,-.07,9.05,20,.09,3.0,'#aaaba4',C);for(let i=0;i<7;i++)box('wf-crosswalk',-4.8+i*1.6,-.09,13.4,.86,.025,3.0,'#edece3',C)}
 // Original point is near the rounded corner; approximate center shifted only for map render.
 if(mapAligned){const g=new T.Group();s.position.set(2.7,0,-1.5);g.add(s);return{s:g,mats:[]}}
 return{s,mats:[]}
}