import * as T from '../vendor/three/three.module.min.js'
// Historical reconstruction from July 2014 signed frontage; neither 2017 nor 2025 shows this sign.
export function shigang(context=false){
 const s=new T.Group(),mm=new Map(),tile='#c8c3b5',cream='#ddd8cb',dark='#3a3d3b',metal='#858c8b',frame='#4a4a42',glass='#777e76',red='#923c33';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.82}));return mm.get(c)}
 let tx;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle='#a5a49c';g.fillRect(0,0,128,128);for(let i=0;i<16;i++)for(let j=0;j<16;j++){g.fillStyle=['#c2bdb0','#d3cfc0','#c9c5b6'][(i*3+j*5)%3];g.fillRect(i*8+.5,j*8+.5,7,7)}tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping}
 function group(n,p=s){const g=new T.Group();g.name=n;p.add(g);return g}
 function box(n,x,y,z,w,h,d,c,p=s){let m=mat(c);if(c===tile&&tx){let t=tx.clone();t.repeat.set(Math.max(w,d)/1.4,h/1.4);t.needsUpdate=true;m=new T.MeshStandardMaterial({map:t,roughness:.86})}const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.name=n;o.position.set(x,y+h/2,z);o.receiveShadow=o.castShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function lettering(n,word,x,y,z,w,h,ink,p=s){let m=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.ceil(w*250);cv.height=Math.ceil(h*250);const g=cv.getContext('2d');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.height*.90,cv.width*.95/word.length))+'px "DFKai-SB","Microsoft JhengHei",serif';g.fillText(word,cv.width/2,cv.height/2,cv.width*.98);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}let o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.name=n;o.userData.text=word;o.position.set(x,y,z);p.add(o);return o}
 const W=5.9,D=15.8,F=7.9,H=6.8;
 box('sg-body',0,0,0,W,H,D,cream);
 box('sg-tile-front',0,0,F,W,3.70,.15,tile);
 box('sg-tile-piers',-2.82,.1,F+.12,.31,6.3,.25,tile);box('sg-tile-piers',2.82,.1,F+.12,.31,6.3,.25,tile);
 const U=group('sg-window-row');
 box('sg-upper-recess',0,4.12,F+.055,5.23,2.19,.10,'#878378',U);
 for(let i=0;i<5;i++){const x=-2.08+i*1.04;box('sg-upper-window',x,4.48,F+.14,1.01,1.37,.10,glass,U);for(const xx of [x-.50,x+.50])box('sg-mullion',xx,4.39,F+.21,.045,1.56,.055,cream,U);for(const y of [4.40,5.43,5.92])box('sg-horizontal-frame',x,y,F+.21,1.02,.055,.055,cream,U);if(i!==0){for(let k=0;k<6;k++){rod('sg-window-mesh',[x-.48,4.48+k*.14,F+.26],[x+.48,4.48+(k+3)*.14,F+.26],.008,metal,U);rod('sg-window-mesh',[x+.48,4.48+k*.14,F+.26],[x-.48,4.48+(k+3)*.14,F+.26],.008,metal,U)}}}
 box('sg-roof-fascia',0,6.36,F+.04,W+.14,.52,.32,'#c2c2b8');box('sg-roof-cap',0,6.82,.0,W+.11,.16,D+.32,'#a4a9a5');
 const E=group('sg-front-entry');box('sg-shutter',-1.38,.06,F+.21,2.90,3.06,.12,'#828b8c',E);for(let i=0;i<30;i++)box('sg-shutter-slat',-1.38,.10+i*.10,F+.29,2.86,.022,.035,'#646f70',E);
 box('sg-open-dark-bay',1.34,.08,F+.18,2.63,3.00,.13,'#444944',E);for(const x of [.14,1.35,2.63])box('sg-entry-frame',x,.09,F+.28,.067,3.05,.07,metal,E);
 for(const x of [.65,1.87]){box('sg-historic-cloth',x,2.10,F+1.05,1.14,1.48,.03,'#d8d8d0',E);for(let k=0;k<8;k++)box('sg-cloth-fold',x-.47+k*.135,2.11,F+1.07,.025,1.42,.01,'#c7ccc9',E)}
 const A=group('sg-corrugated-awning');box('sg-awning-roof',0,3.59,F+1.5,W+.19,.11,3.20,'#848f8e',A);box('sg-awning-fascia',0,3.42,F+3.10,W+.24,.20,.13,metal,A);
 for(let i=0;i<24;i++)box('sg-awning-rib',-2.86+i*.25,3.70,F+1.5,.035,.035,3.17,'#6f7777',A);
 for(const x of [-2.75,0,2.75]){rod('sg-awning-horizontal',[x,3.52,F],[x,3.52,F+3.05],.045,frame,A);rod('sg-awning-diagonal',[x,2.8,F+.10],[x,3.52,F+2.95],.045,frame,A)}
 // Documented projecting rectangular sign facing eastward along the roadway; only the photographed face is lettered.
 const S=group('sg-roof-sign-frame');const x=2.82;
 for(const z of [F+.22,F+1.88]){rod('sg-rust-post',[x,3.63,z],[x,6.72,z],.041,frame,S);for(let y=3.85;y<6.6;y+=.38)rod('sg-frame-brace',[x-.07,y,z],[x+.13,y+.25,z],.022,frame,S)}
 const P=group('sg-historic-sign-panel',S);P.position.set(x-.20,5.25,F+1.18);P.rotation.y=-Math.PI/2;
 box('sg-sign-board',0,-.68,0,2.05,1.36,.12,'#e9e6db',P);box('sg-sign-red-strip',0,-.58,.071,1.91,.48,.03,red,P);
 lettering('sg-sign-name','台中市召會',0,.24,.073,1.87,.62,red,P);lettering('sg-sign-hall','石岡會所',0,-.34,.095,1.84,.39,'#f6f2e9',P);
 box('sg-pavement',0,-.13,F+1.45,W+.25,.12,3.25,'#a3a49d');
 if(context){const C=group('sg-neighbor-context');C.userData.isHall=false;box('sg-adjacent-east-building',-6.0,0,0,6.0,9.2,D,tile,C);box('sg-neighbor-east-top',-6,6.85,.9,5.8,2.35,D-1.8,'#bfc4c4',C);box('sg-adjacent-west-building',6,0,0,6,6.8,D,cream,C);for(const x of [-6,6]){box('sg-neighbor-upper-window',x,4.44,F+.08,5.2,1.61,.12,glass,C);box('sg-neighbor-shutter',x,.08,F+.12,5.2,3.10,.14,metal,C);box('sg-neighbor-awning',x,3.57,F+1.47,6.0,.12,3.2,metal,C)}box('sg-street',0,-.18,F+6.8,22,.12,7.4,'#797d7b',C)}
 return {s,mats:[...mm.values()]}
}