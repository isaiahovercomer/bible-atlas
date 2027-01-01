import * as T from '../vendor/three/three.module.min.js'
// 39 工業二路. 2025-11 street views from nos. 35, 41 and 45, official distinct doorplates.
export function renhua(context=false){
 const s=new T.Group(),mm=new Map(),white='#e0e2df',blue='#596d82',green='#7f9a88',grey='#a4a9a4',metal='#c1c5c1',dark='#525959',east='#bf4437',west='#bd754d';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.83,metalness:c===metal?.18:0}));return mm.get(c)}
 let tex={};if(typeof document!=='undefined')for(const [key,base,colors] of [[white,'#7a8280',['#dfdfdb','#e5e6e1','#d9ddd9']],[blue,'#546577',['#647790','#5b6e84','#546780','#61748b']]]){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle=base;g.fillRect(0,0,128,128);const N=key===white?8:32,k=128/N;for(let i=0;i<N;i++)for(let j=0;j<N;j++){g.fillStyle=colors[(i*3+j*7)%colors.length];g.fillRect(j*k+1,i*k+1,k-1,k-1)}const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;tex[key]=t}
 function material(c,w,h){if(!tex[c])return mat(c);const t=tex[c].clone();t.repeat.set(Math.max(1,w/.95),Math.max(1,h/.95));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.86})}
 function box(n,x,y,z,w,h,d,c,p=s,rot=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=rot;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function lettering(n,word,x,y,z,w,h,ink,group=s,rot=0,vertical=false){let m=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.ceil(w*220);cv.height=Math.ceil(h*220);const g=cv.getContext('2d');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.height*.87/(vertical?word.length:1),cv.width*.93/(vertical?1:word.length)))+'px "DFKai-SB","Microsoft JhengHei",serif';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=rot;q.name=n;q.userData={text:word,color:ink};group.add(q);return q}
 function arch(n,x,y,z,w,h,c,p=s){const pts=[];for(let i=0;i<=12;i++){let a=Math.PI*i/12;pts.push(new T.Vector3(x+w*.5*Math.cos(a),y+h*Math.sin(a),z))}const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),16,.018,6,false),mat(c));o.name=n;p.add(o)}
 // Narrow No.39 frontage only; upper third level plus roof shelter. 41 is separately recorded.
 const F=5.2,levels=[0,3.0,6.05];for(let j=0;j<3;j++){const L=new T.Group();L.name='rh-visible-level';L.userData.level=j+1;s.add(L);box('rh-hall-core',0,levels[j],-3.6,5.0,j===2?3.12:3.09,17.6,white,L)}
 for(const x of [-2.36,2.36])box('rh-vertical-blue-mosaic',x,2.95,F+.09,.29,6.45,.19,blue);
 for(const y of [2.94,5.95,9.05])box('rh-blue-band',0,y,F+.10,5.02,.50,.20,blue);
 box('rh-main-front-apron',0,-.15,5.93,5.12,.15,1.48,'#aaa9a0');box('rh-sloped-concrete-threshold',-.62,.015,5.72,3.60,.14,1.04,'#a8a6a0');
 // Metal rolling shutter with plain slats; separate right steel door with barred upper light.
 box('rh-silver-shutter',-.58,.12,F+.12,3.34,2.69,.13,'#9b9e96');
 for(let i=0;i<26;i++)box('rh-rolling-shutter-slat',-.58,.17+i*.10,F+.215,3.30,.035,.045,'#747b76');
 box('rh-stainless-lintel',0,2.76,F+.13,4.62,.20,.19,metal);
 const E=new T.Group();E.name='rh-personnel-door';s.add(E);box('rh-metal-door',1.73,.11,F+.14,1.02,2.65,.12,metal,E);box('rh-door-upper-dark-window',1.73,1.91,F+.22,.85,.70,.06,dark,E);
 for(let i=0;i<=6;i++)box('rh-door-white-vertical-bar',1.325+i*.135,1.91,F+.265,.045,.70,.04,white,E);
 box('rh-door-horizontal-rail',1.73,1.87,F+.26,.94,.06,.05,white,E);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=1.31+i*.118,y=.25+j*.19;rod('rh-dimpled-door-detail',[x,y,F+.219],[x+.06,y+.05,F+.22],.009,'#a9aeaa',E)}
 box('rh-door-handle',1.94,1.27,F+.27,.06,.19,.06,dark,E);box('rh-39-plate-back',2.11,2.72,F+.24,.29,.18,.03,'#34516c');lettering('rh-39-doorplate','39',2.11,2.81,F+.264,.25,.15,white);
 // Characteristic upper white projecting cage windows and the smaller old arch openings below each.
 for(let j=0;j<2;j++){const y=3.58+j*3.02;const C=new T.Group();C.name='rh-white-cage';C.userData.level=j+2;s.add(C);
  box('rh-window-dark-recess',-.07,y+.49,F+.075,3.97,1.49,.10,'#50625b',C);
  const zx=F+.57,x0=-2.04,w=3.98;
  for(let i=0;i<=25;i++)rod('rh-cage-vertical',[x0+w*i/25,y+.49,zx],[x0+w*i/25,y+1.99,zx],.023,white,C);
  for(const h of [y+.47,y+.55,y+1.95,y+2.01])rod('rh-cage-rail',[x0,h,zx],[x0+w,h,zx],.034,white,C);
  for(const x of [x0,x0+w])for(let i=0;i<=4;i++)rod('rh-cage-return',[x,y+.49,F+.10+i*.115],[x,y+1.98,F+.10+i*.115],.022,white,C)
  box('rh-green-upper-window-awning',-.05,y+2.00,F+.39,4.14,.085,.87,green,C);
  box('rh-lower-inset-window',-.09,y+.06,F+.12,2.82,.40,.07,dark,C);
  for(let i=0;i<5;i++){const x=-1.31+i*.61;arch('rh-original-arched-grille',x,y+.25,F+.18,.52,.26,grey,C);rod('rh-original-grille-upright',[x,y+.06,F+.18],[x,y+.43,F+.18],.019,grey,C)}
  box('rh-window-sill',-.06,y+.41,F+.33,4.11,.075,.58,'#a6b0a4',C);
 }
 // Separate roof canopy on 39, no invented fourth formal story.
 box('rh-roof-parapet',0,9.12,F+.07,4.95,.67,.22,white);box('rh-roof-blue-cap',0,9.77,F+.1,5.1,.12,.35,blue);
 const R=new T.Group();R.name='rh-roof-shelter';s.add(R);box('rh-shelter-rear-panel',0,9.2,1.2,4.72,1.89,.13,'#b5bcb9',R);
 box('rh-shelter-right-corrugated-wall',2.27,9.3,3.14,.13,1.93,3.76,'#b6c0bc',R);
 for(let i=0;i<17;i++)box('rh-roof-wall-rib',2.348,9.35,1.4+i*.22,.023,1.85,.029,grey,R);
 for(const x of [-2.22,2.22])box('rh-roof-support',x,9.25,4.82,.10,1.91,.10,dark,R);
 const roof=box('rh-raised-grey-metal-roof',0,11.17,3.15,5.13,.15,4.42,'#a9b8b6',R);roof.rotation.x=0;for(let i=0;i<8;i++)box('rh-roof-underside-joist',-2.35+i*.67,11.04,3.15,.055,.10,4.25,dark,R);
 // Vertical double-faced sign at the right edge of #39 and seam with #41.
 const P=new T.Group();P.name='rh-projecting-sign';P.position.set(2.40,0,F+1.20);s.add(P);
 box('rh-sign-dark-metal-casing',0,3.55,0,.27,4.02,1.13,'#73797a',P);
 for(const [side,x,rot,ink,bg] of [['east',-.153,-Math.PI/2,east,'#e6ddc9'],['west',.153,Math.PI/2,west,'#e7e0cb']]){
  box('rh-'+side+'-cream-face',x,3.61,0,.034,3.89,1.02,bg,P);box('rh-'+side+'-red-label',x*1.13,3.61,0,.027,.42,1.02,side==='east'?'#b94d42':'#ba7353',P);
  lettering('rh-'+side+'-title','台中市召會',x*1.28,5.60,0,.88,2.84,ink,P,rot,true);lettering('rh-'+side+'-hall','仁化會所',x*1.28,3.82,0,.94,.32,'#f0e9d8',P,rot);
  const emblem=new T.Mesh(new T.TorusGeometry(.235,.023,8,40),mat(ink));emblem.position.set(x*1.30,7.14,0);emblem.rotation.y=rot;emblem.name='rh-'+side+'-emblem';P.add(emblem)
 }
 for(const y of [3.62,6.99]){rod('rh-sign-black-bracket',[2.40,y,F+.22],[2.40,y,F+1.13],.037,dark);rod('rh-sign-brace',[2.40,y-.20,F+.22],[2.40,y,F+1.13],.029,dark)}
 // Context only. 41 has matching shared facade but is an independently registered door; use optional external context.
 if(context){const X=new T.Group();X.name='rh-context';s.add(X);box('rh-37-neighbor',-4.74,0,-3.6,4.35,9.2,17.6,'#d6c3bb',X);for(let j=0;j<3;j++)box('rh-37-pink-band',-4.74,2.9+j*3.0,F+.11,4.35,.43,.19,'#b18b7c',X);
 const C=new T.Group();C.name='rh-41-uncertain';X.add(C);box('rh-41-context-volume',5.0,0,-3.6,4.94,9.2,17.6,white,C);
 for(const y of [2.94,5.95,9.05])box('rh-41-context-blue-band',5,y,F+.10,4.94,.50,.20,blue,C);
 for(const y of [3.7,6.7]){box('rh-41-arched-window',5,y,F+.1,3.9,1.5,.16,dark,C);for(let i=0;i<5;i++){const x=3.44+i*.77;arch('rh-41-context-arches',x,y+1.02,F+.47,.72,.38,metal,C);for(let j=0;j<=6;j++)rod('rh-41-context-grille',[x-.34+j*.113,y,F+.47],[x-.34+j*.113,y+1.35,F+.47],.019,metal,C)}}
 box('rh-41-wood-front',5,.10,F+.14,4.65,2.70,.13,'#91694e',C);box('rh-41-recessed-dark-opening',4.38,.13,F+.25,2.75,2.40,.05,dark,C);box('rh-41-white-fabric-awning',5,2.83,F+.71,4.98,.19,1.06,'#dfdbca',C);box('rh-41-green-column',2.79,0,F+.27,.37,2.88,.38,green,C);box('rh-41-green-column',7.27,0,F+.27,.37,2.88,.38,green,C);
 box('rh-road',0,-.22,10.29,31,.11,8.4,'#797c7b',X);box('rh-road-median',0,-.16,17.6,31,.19,5.4,'#849473',X)}
 return {s,mats:[...mm.values()]}
}
