import * as T from '../vendor/three/three.module.min.js'
// Park Building at Gancheng stop, six legal stories; hall at fourth-floor frontage.
// 2024-11 three street positions, 2019/2011 historical evidence. Rear and exact individual entrance unknown.
export function gancheng(context=false,mapAligned=false){
 const s=new T.Group(),mm=new Map(),white='#c7c5bb',old='#a9a99f',stone='#b7b4a9',dark='#545955',glass='#586e6c',rust='#78675c',metal='#a7aba3',green='#697e70';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.87,metalness:c===metal?.24:0}));return mm.get(c)}
 let tex;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=256;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#aaa99e';g.fillRect(0,0,256,128);for(let i=0;i<8;i++)for(let j=0;j<16;j++){g.fillStyle=['#c6c5ba','#bdbdb3','#d0cfc5','#c4c4b8'][(i*3+j*5)%4];g.fillRect(j*16+1,i*16+1,15,15)}for(let i=0;i<28;i++){g.strokeStyle='rgba(92,90,80,.09)';g.lineWidth=1;g.beginPath();g.moveTo(i*13%256,i*7%128);g.lineTo(i*13%256,(i*7%128)+25);g.stroke()}tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=6}
 function material(c,w,h){if(c!==white||!tex)return mat(c);let q=tex.clone();q.repeat.set(Math.max(1,w/1.25),Math.max(1,h/.62));q.needsUpdate=true;return new T.MeshStandardMaterial({map:q,roughness:.91})}
 function box(n,x,y,z,w,h,d,c,p=s,r=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=r;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),6),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function prism(n,pts,y,h,c,p=s){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z))),g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const o=new T.Mesh(g,material(c,80,h));o.name=n;o.position.y=y;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function lettering(n,word,x,y,z,w,h,ink,group=s,rot=0,vertical=false){let m=new T.MeshBasicMaterial({color:ink,transparent:true});if(typeof document!=='undefined'){const cv=document.createElement('canvas');const k=Math.min(340,3400/Math.max(w,h));cv.width=Math.ceil(w*k);cv.height=Math.ceil(h*k);const g=cv.getContext('2d');g.font='bold '+Math.floor(Math.min(cv.height*.88/(vertical?word.length:1),cv.width*.94/(vertical?1:word.length)))+'px '+(word.startsWith('THE')?'Arial,sans-serif':'"DFKai-SB","Microsoft JhengHei",serif');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=rot;q.name=n;q.userData.text=word;group.add(q);return q}
 // Original building-outline dimensions, corrected northward from satellite. Broad facade +Z points toward Shuangshi Rd.
 const upper=[[6.4,-18.14],[6.4,-12.15],[-37,-12.69],[-37,-1.79],[-59.23,-4.51],[-63.57,-5.6],[-65.74,-4.51],[-66.83,-1.79],[-66.83,8.32],[7.48,8.72],[14.53,4.21],[15.07,-16.51],[12.9,-18.14]];
 const ground=upper.map(([x,z])=>[x,Math.min(z,5.95)]);
 prism('gc-upper-long-body',upper,3.65,17.55,white);prism('gc-ground-back',ground,0,3.65,white);
 box('gc-east-parapet',-29.65,21.05,8.74,74.2,.87,.35,white);
 // Five upper rows, with varied caged balconies, curtains/aluminum windows and broad off-white spandrels.
 const bx=Array.from({length:16},(_,i)=>-64.3+i*4.57),step=3.49;
 for(let j=0;j<6;j++){const F=new T.Group();F.name='gc-floor';F.userData.level=j+1;F.position.y= j===0?0:3.65+(j-1)*step;s.add(F);if(j===0)continue;
  for(let i=0;i<bx.length;i++){
   const x=bx[i];box('gc-window',x,.95,8.79,4.04,1.75,.14,[glass,dark,'#788d88','#4c5754'][(i+j)%4],F);
   const panes=(i+2*j)%3===0?4:3;for(let k=0;k<=panes;k++)box('gc-window-mullion',x-2.02+k*4.04/panes,.94,8.90,.055,1.76,.075,metal,F);
   box('gc-concrete-spandrel',x,.02,8.95,4.48,.81,.55,white,F);
   box('gc-window-upper-beam',x,2.83,8.95,4.50,.27,.52,white,F);
   box('gc-long-rib',x-2.29,.02,9.05,.18,3.49,.46,white,F);
   // Non-uniform cages from observed street; several are white, several aged dark or green.
   if((i+j*3)%5!==1){const C=new T.Group();C.name='gc-window-cage';C.position.set(x,0,0);F.add(C);const c=[metal,rust,dark,green][(i+j*2)%4],w=3.86,h=1.55;
    box('gc-cage-floor',0,.84,9.68,w,.12,1.12,c,C);box('gc-cage-top',0,2.41,9.68,w,.13,1.12,c,C);
    for(let k=0;k<=15;k++)box('gc-cage-vertical',-w/2+k*w/15,.91,10.22,.035,h,.055,c,C);
    for(let k=0;k<3;k++)box('gc-cage-horizontal',0,.96+k*.71,10.23,w,.047,.04,c,C);
    for(let k of [-1,1]){rod('gc-cage-side-strut',[k*w/2,.87,8.92],[k*w/2,.87,10.23],.04,c,C);rod('gc-cage-diagonal-support',[k*w/2,.65,8.92],[k*w/2,.94,10.23],.045,c,C)}
   }
   if((i*2+j)%5===0){box('gc-ac-unit',x+.9,1.16,9.23,.67,.49,.62,'#b7b7ae',F);box('gc-ac-grille',x+.9,1.23,9.57,.52,.34,.03,metal,F)}
   if((i+j*2)%11===0){for(let k=0;k<3;k++){let q=new T.Mesh(new T.IcosahedronGeometry(.23,1),mat('#55714c'));q.position.set(x-.85+k*.61,1.11,9.65);F.add(q)}}
  }
 }
 // Plain narrow end wall with small window strip visible from the south (33 Shuangshi Road).
 for(let j=0;j<5;j++)box('gc-end-small-windows',9.8,4.45+j*step,7.44,1.22,1.45,.15,glass,s,.54);
 // Recessed first-floor shop arcades and broad public bus-stop sidewalk. No claim that any street-level shop is the hall entrance.
 const A=new T.Group();A.name='gc-arcade';s.add(A);
 box('gc-arcade-roof',-29.65,3.32,7.7,74.1,.34,4.12,white,A);
 box('gc-arcade-floor',-29.65,.02,7.9,74.4,.12,4.0,'#b8b6ad',A);
 for(let i=0;i<bx.length;i++){
  const x=bx[i];box('gc-square-column',x-2.24,0,9.50,.55,3.40,.64,white,A);
  const closed=(i%4===1||i%5===0);box('gc-shop-opening',x,.14,6.18,4.02,2.93,.14,closed?dark:glass,A);
  if(closed){for(let j=0;j<22;j++)box('gc-shutter-rib',x,.18+j*.127,6.29,4.03,.03,.06,old,A)}else{for(let j=0;j<3;j++)box('gc-storeframe',x-1.98+j*1.98,.15,6.30,.07,2.96,.08,metal,A)}
  if(i%3===0){box('gc-shop-sign-plain',x,3.03,9.54,3.95,.72,.24,['#a59c7d','#586f77','#9e6452'][i%3],A)}
 }
 // Actual two faded fourth-floor signboards. Current white/red tones preserved, not bright invented signage.
 const S=new T.Group();S.name='gc-fourth-floor-signage';S.userData.level=4;s.add(S);
 for(const [x,n] of [[-12.53,'gc-left-faded-board'],[-17.1,'gc-right-faded-board']]){
  box(n,x,11.03,10.28,4.30,1.35,.22,'#dedbd1',S);
  box('gc-faded-rose-band',x,11.05,10.42,4.19,.32,.06,'#a8817c',S);
 }
 lettering('gc-main-name','台中市召會',-17.1,11.88,10.42,4.08,.80,'#a57874',S);
 lettering('gc-main-english','THE CHURCH IN TAICHUNG',-17.1,11.22,10.48,4.04,.26,'#e0d8cc',S);
 // Across-road panorama xOODG6NTl2zdu9gEQEuMYg confirms all four characters.
 lettering('gc-left-visible-text','神愛世人',-12.53,11.91,10.42,4.08,.77,'#ad807c',S);
 // 2025-06-07 Wikimedia close-up confirms the faded left lower band, historical address label.
 lettering('gc-left-floor-line','台中市召會 干城會所4F',-12.53,11.22,10.48,4.04,.26,'#e3dad0',S);
 for(const x of [-13.9,-18.0,-16.3]){box('gc-hall-window-ac',x,12.43,9.95,.74,.55,.64,'#b7b8b0',S);box('gc-hall-ac-front',x,12.50,10.28,.54,.39,.05,'#707672',S)}
 // Roofline ladder and older mounting structures observed, no interior rooftop claim.
 for(const x of [-25,-45,1]){for(let i=0;i<2;i++)rod('gc-roof-ladder-rail',[x-.18+i*.36,18.4,9.52],[x-.18+i*.36,22.45,9.52],.035,rust);for(let i=0;i<13;i++)rod('gc-ladder-rung',[x-.18,18.4+i*.32,9.52],[x+.18,18.4+i*.32,9.52],.025,rust)}
 if(context){const C=new T.Group();C.name='gc-context';s.add(C);box('gc-sidewalk',-27,-.13,13.30,97,.10,7.4,'#a8aaa5',C);box('gc-dual-carriageway',-27,-.20,27,100,.14,20.0,'#666d70',C).receiveShadow=false;box('gc-road-median',-27,-.04,37.2,100,.24,1.6,'#a9aa92',C);for(let i=0;i<9;i++)box('gc-lane-dash',-63+i*9,.014,25.4,3.2,.02,.11,'#d5d3bf',C);
  // Public transport stop and trade signs as unbranded location cues, separate from meeting-hall model.
  for(const [x,w,h,c] of [[-20,1.16,7.8,'#527e96'],[-15.2,1.01,9.7,'#657467'],[-8.0,.91,7.6,'#c4b778'],[-3.7,1.08,6.9,'#cbc27a']]){box('gc-external-trade-sign',x,3.1,11.04,.38,h,w,c,C);for(const y of [3.3,3.1+h-.22])box('gc-external-sign-mount',x,y,10.2,.22,.12,1.18,rust,C)}
  for(const x of [-3.9,-8.3]){rod('gc-bus-stop-post',[x,.02,16.2],[x,3.0,16.2],.06,metal,C);box('gc-bus-stop-panel',x,2.03,16.2,.40,.88,.08,'#ab4a43',C)}
  box('gc-south-neighbor',19.2,0,1.0,7.6,20.9,20.2,'#d2d0c5',C);box('gc-north-neighbor',-73.2,0,1.0,11.2,29.0,20.3,'#bbc0c0',C);
 }
 if(mapAligned){const g=new T.Group();s.rotation.y=Math.PI/2;g.add(s);return {s:g,mats:[]}}
 // Dedicated east-street view is oriented south-left/north-right as seen in the photographs. Keep text unmirrored.
 s.scale.x=-1;s.traverse(o=>{if(o.userData.text)o.scale.x=-1});return {s,mats:[]}
}