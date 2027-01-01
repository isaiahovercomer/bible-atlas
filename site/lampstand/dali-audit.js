import * as T from '../vendor/three/three.module.min.js'
// Number 26, not the darker number 24. 2025-11 street, 2020-06 sign photo, 2018-02 historical street.
export function dali(context=false){
 const s=new T.Group(),mm=new Map(),cream='#c9c0a7',grey='#747c7b',metal='#b8bcb1',dark='#555b59',green='#748575',brown='#986c56',white='#e3ded2',red='#b36560';
 function mat(c){if(!mm.has(c))mm.set(c,new T.MeshStandardMaterial({color:c,roughness:.86}));return mm.get(c)}
 let tex;if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=256;cv.height=128;const g=cv.getContext('2d');g.fillStyle='#aca78e';g.fillRect(0,0,256,128);for(let y=0;y<8;y++)for(let x=0;x<16;x++){g.fillStyle=['#c9c0a7','#c5bca3','#cfc6ae','#c8c0a9'][(x*7+y*3)%4];g.fillRect(x*16+1,y*16+1,15,15)}tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4}
 function material(c,w,h){if(c!==cream||!tex)return mat(c);const t=tex.clone();t.repeat.set(Math.max(1,w/.9),Math.max(1,h/.9));t.needsUpdate=true;return new T.MeshStandardMaterial({map:t,roughness:.91})}
 function box(n,x,y,z,w,h,d,c,p=s,rot=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),material(c,w,h));o.name=n;o.position.set(x,y+h/2,z);o.rotation.y=rot;o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function rod(n,a,b,r,c,p=s){const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),8),mat(c));o.position.copy(A.add(B).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());o.name=n;p.add(o);return o}
 function lettering(n,word,x,y,z,w,h,ink,group,rot=0,vertical=false){let m=new T.MeshBasicMaterial({color:ink});if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=Math.ceil(w*240);cv.height=Math.ceil(h*240);let g=cv.getContext('2d');g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(cv.height*.86/(vertical?word.length:1),cv.width*.92/(vertical?1:word.length)))+'px "DFKai-SB","Microsoft JhengHei",serif';if(vertical){for(let j=0;j<word.length;j++)g.fillText(word[j],cv.width/2,cv.height*(j+.5)/word.length)}else g.fillText(word,cv.width/2,cv.height/2,cv.width*.97);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})}const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=rot;q.name=n;q.userData.text=word;group.add(q);return q}
 // Row-house frontage and roof footprint are approximated; visible three rows.
 const levels=[0,3.03,6.20];for(let i=0;i<3;i++){const L=new T.Group();L.name='da-visible-level';L.userData.level=i+1;s.add(L);box('da-main-volume',0,levels[i],-2.6,7.55,i===2?2.68:3.15,15.9,cream,L)}
 box('da-forecourt',0,-.17,6.62,7.7,.17,2.75,'#b5ae9e');for(let i=0;i<18;i++)for(let j=0;j<7;j++)box('da-tile-apron',-3.53+i*.415,.006,5.38+j*.4,.40,.018,.385,['#cfc6b6','#b4afa7','#a99487','#b8a59b'][(i*7+j*3)%4]);
 // Width-separated steel roller shutters, not the adjacent golden door at number 24.
 box('da-wide-grey-shutter',-.46,.13,5.43,5.23,2.55,.18,grey);box('da-narrow-grey-shutter',2.82,.13,5.43,1.24,2.55,.18,grey);
 for(const [x,w] of [[-.46,5.23],[2.82,1.24]]){for(let i=0;i<25;i++)box('da-shutter-rib',x,.17+i*.095,5.54,w-.06,.032,.032,'#636a67');for(let row=0;row<5;row++)for(let i=0;i<Math.floor(w/.27);i++)box('da-shutter-upper-slot',x-w/2+.16+i*.27,2.08+row*.096,5.564,.17,.037,.035,'#343b3a')}
 box('da-shutter-pillar',2.13,0,5.45,.16,2.76,.2,dark);box('da-shutter-left-border',-3.17,0,5.46,.22,2.76,.2,dark);box('da-narrow-right-edge',3.55,0,5.46,.24,2.81,.22,metal)
 const A=new T.Group();A.name='da-green-awning';s.add(A);box('da-awning-corrugated-roof',0,2.86,6.29,7.78,.12,1.86,green,A);box('da-awning-front-fascia',0,2.72,7.18,7.8,.20,.13,green,A);
 for(let i=0;i<23;i++)box('da-awning-sheet-ribs',-3.74+i*.34,2.987,6.29,.035,.037,1.82,'#65756a',A);
 for(const x of [-3.63,3.64]){box('da-awning-support',x,0,7.08,.08,2.86,.09,'#70766e',A);rod('da-awning-diagonal',[x,2.35,5.45],[x,2.77,7.11],.031,metal,A)}
 // Upper facade: small left window with red-brown frame; right projecting floral metal cage.
 box('da-left-window-frame',-2.72,3.80,5.42,1.56,1.73,.13,brown);box('da-left-window-glass',-2.72,3.92,5.51,1.34,1.49,.08,'#869391');
 for(const x of [-3.13,-2.72,-2.31])box('da-left-window-metal',x,3.92,5.57,.033,1.49,.035,metal)
 const B=new T.Group();B.name='da-second-floor-floral-grille';s.add(B);
 box('da-right-window-background',.95,3.98,5.39,4.40,1.62,.12,'#685f57',B);
 box('da-balcony-red-brown-sill',.95,3.83,5.79,4.63,.17,.84,brown,B);
 for(let i=0;i<=19;i++){const x=-1.30+i*.237;rod('da-floral-vertical',[x,4.06,6.21],[x,5.70,6.21],.022,metal,B)}
 for(const y of [4.06,4.24,5.43,5.69])rod('da-grille-horizontal',[-1.3,y,6.21],[3.2,y,6.21],.025,metal,B);
 for(const x of [-.85,.1,1.05,2,2.9]){for(let j=0;j<4;j++){const a=j*Math.PI/2;const pts=[];for(let k=0;k<=12;k++){const t=k*Math.PI*2/12;let px=.055*Math.cos(t),py=.105+.075*Math.sin(t);pts.push(new T.Vector3(x+px*Math.cos(a)-py*Math.sin(a),5.05+px*Math.sin(a)+py*Math.cos(a),6.225))}const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),12,.013,5,false),mat(metal));o.name='da-flower-motif';B.add(o)}}
 for(const x of [-1.3,3.2])for(let i=0;i<4;i++)rod('da-grille-return',[x,4.08,5.56+i*.21],[x,5.7,5.56+i*.21],.022,metal,B);
 box('da-balcony-green-roof',.95,5.75,5.96,4.76,.1,1.18,green,B);for(let i=0;i<19;i++)box('da-balcony-roof-rib',-1.29+i*.24,5.86,5.96,.027,.035,1.17,'#5e7264',B);
 // Window-level air conditioners; not a garage or invented secondary door.
 for(const [x,y] of [[-2.84,3.26],[-1.65,3.42],[-2.65,7.42],[.40,7.86]]){box('da-ac-case',x,y,5.60,.60,.45,.36,'#c2c2b3');const f=new T.Mesh(new T.CircleGeometry(.145,24),mat('#717571'));f.position.set(x,y+.225,5.79);s.add(f)}
 // Top row shows dark recess left and small windows above brown coping; no roof sign.
 const U=new T.Group();U.name='da-recessed-top-windows';s.add(U);
 for(const [x,w] of [[-2.55,1.29],[.2,2.2]]){box('da-top-window-recess',x,7.18,5.40,w,1.03,.13,'#57594f',U);for(let i=0;i<=7;i++)box('da-top-window-bars',x-w/2+.08+i*(w-.16)/7,7.22,5.49,.03,.95,.04,grey,U)}
 box('da-top-parapet',.7,6.15,5.49,6.03,1.0,.24,cream,U);box('da-top-brown-cap',.7,7.13,5.61,6.10,.10,.26,brown,U);
 const roof=box('da-roof-eave',0,8.68,5.85,7.85,.16,1.92,'#c0c2b7');roof.rotation.x=.07;for(let i=0;i<8;i++)box('da-roof-steel-joist',-3.54+i*1.01,8.53,5.85,.055,.11,1.85,grey)
 box('da-satellite-roof',0,8.79,-2.6,7.72,.17,15.92,'#ad775b');
 // Current 2025 projecting sign at eastern/left edge, red lettering weathered; 2020 close view confirms text.
 const P=new T.Group();P.name='da-projecting-sign';P.position.set(-3.63,0,6.75);s.add(P);
 box('da-board-frame',0,3.24,0,.17,3.98,1.13,metal,P);box('da-white-board',.101,3.29,0,.035,3.88,1.06,'#e1ddd2',P);box('da-red-foot',.128,3.29,0,.026,.43,1.06,red,P);
 lettering('da-title','台中市召會',.153,5.25,0,.88,2.82,red,P,Math.PI/2,true);lettering('da-hall-name','大里會所',.153,3.51,0,.98,.32,white,P,Math.PI/2);
 const emblem=new T.Mesh(new T.TorusGeometry(.25,.019,8,32),mat(red));emblem.position.set(.151,6.82,0);emblem.rotation.y=Math.PI/2;emblem.name='da-sign-emblem';P.add(emblem)
 for(const y of [3.45,6.88]){rod('da-sign-bracket',[-3.63,y,6.75],[-3.63,y,5.38],.035,grey);rod('da-sign-triangular-brace',[-3.63,y,6.75],[-3.63,y-.23,5.39],.025,grey)}
 if(context){const C=new T.Group();C.name='da-context';s.add(C);box('da-24-neighbor',7.2,0,-2.6,6.7,10.1,15.9,'#73787a',C);box('da-28-neighbor',-8.6,0,-2.6,9.6,13.3,16.3,'#a6a8aa',C);box('da-lane',0,-.24,10.9,33,.11,7.3,'#777d7b',C);box('da-park-context',0,-.22,20.0,34,.13,11,'#7e936a',C)}
 return {s,mats:[...mm.values()]}
}
