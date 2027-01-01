import * as T from '../vendor/three/three.module.min.js'
// The seven-storey volume is distinct from the adjacent caged windows visible along the lane.
// All dimensions except the floor count are estimates. No assumed B1 stair location.
export function donghai(interior=false){
 const s=new T.Group(),cube=new T.BoxGeometry(),inst=new Map(),v=new T.Object3D(),mats=[]
 function box(x,y,z,w,h,d,tint,rz=0){
  v.position.set(x,y+h/2,z);v.scale.set(w,h,d);v.rotation.set(0,0,rz);v.updateMatrix()
  if(!inst.has(tint))inst.set(tint,[])
  inst.get(tint).push(v.matrix.clone())
 }
 function mesh(geometry,x,y,z,tint,lit=false){
  const m=new T.Mesh(geometry,lit?new T.MeshBasicMaterial({color:tint}):new T.MeshStandardMaterial({color:tint,side:T.DoubleSide}))
  m.position.set(x,y,z);s.add(m);return m
 }
 const steel='#485453',light='#ecede4',pane='#3a5058',rose='#ca9990',tile='#d8aca5',white='#f5efe3'
 function fan(x,y,z,r){
  mesh(new T.CircleGeometry(r,28),x,y,z,'#56605e')
  for(let i=-4;i<5;i++)box(x,y+i*r/5,z+.012,2*Math.sqrt(r*r-(i*r/5)**2),.012,.012,'#d1ccc1')
  mesh(new T.CircleGeometry(.18*r,12),x,y,z+.025,'#c4c4b7')
 }
 function ac(x,y,z){
  box(x,y,z,.88,.61,.45,'#ede9d9')
  box(x,y-.063,z,.97,.055,.58,steel)
  fan(x-.12,y+.3,z+.234,.242)
  for(let i=0;i<5;i++)box(x+.27,y+.16+i*.055,z+.238,.21,.013,.01,'#98978e')
 }
 function windowBay(x,y,z,w,h,grill){
  box(x,y,z,w,h,.13,pane)
  for(let dx of [-w/2,0,w/2])box(x+dx,y,z+.074,.05,h,.085,light)
  for(let dy of [0,h*.74,h])box(x,y+dy,z+.08,w+.09,.042,.07,light)
  if(grill){
   for(let j=0;j<=w/.155;j++)box(x-w/2+j*.155,y,z+.36,.029,h,.036,grill)
   for(let f of [0,.21,.78,1])box(x,y+f*h,z+.37,w+.05,.055,.045,grill)
   for(let dx of [-w/2,w/2])for(let dy of [0,h])box(x+dx,y+dy,z+.21,.045,.055,.36,grill)
  }
 }

 // The entrance was independently checked in the December 2025 street panorama.
 // Signs are re-drawn as geometry and text, not sourced image textures; dimensions remain estimates.
 function streetSign(name,lines,x,y,z,w,h,rotation,vertical){
  let material=new T.MeshStandardMaterial({color:'#f9f5ec',roughness:.8,side:T.DoubleSide})
  if(typeof document!=='undefined'){
   const c=document.createElement('canvas');c.width=vertical?360:1536;c.height=vertical?1536:416;
   const g=c.getContext('2d');g.fillStyle='#f8f2e8';g.fillRect(0,0,c.width,c.height)
   g.strokeStyle='#b33e36';g.lineWidth=16;g.strokeRect(8,8,c.width-16,c.height-16)
   const font=' "DFKai-SB","AR PL UKai TW","Noto Serif TC","Noto Serif CJK TC",serif'
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#b33e36'
   if(vertical){
    g.font='bold 194px'+font;
    Array.from(lines[0]).forEach((ch,i)=>g.fillText(ch,c.width/2,130+213*i,280))
    g.fillRect(8,1160,c.width-16,368);g.fillStyle='#f8f2e8';g.font='bold 78px'+font;
    g.fillText('東海',180,1261,310);g.fillText('會所',180,1388,310)
   }else{
    g.font='bold 220px'+font;Array.from(lines[0]).forEach((ch,i)=>g.fillText(ch,218+i*365,145,310));
    g.fillRect(90,272,1356,7);g.font='bold 78px'+font;g.fillText(lines[1].split(' ')[0],420,343,690);g.fillText(lines[1].split(' ')[1],1110,343,600)
   }
   const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;material=new T.MeshStandardMaterial({map:tex,roughness:.86,side:T.DoubleSide})
  }
  const face=new T.Mesh(new T.PlaneGeometry(w,h),material)
  face.name=name;face.userData.lines=lines;face.position.set(x,y,z);face.rotation.y=rotation;s.add(face)
  const frame=new T.Mesh(new T.BoxGeometry(w+.035,h+.035,.12),new T.MeshStandardMaterial({color:'#a83d34',roughness:.78}))
  frame.position.copy(face.position);frame.rotation.y=rotation;frame.position.x-=Math.sin(rotation)*.064;frame.position.z-=Math.cos(rotation)*.064;s.add(frame)
  return face
 }
 function entranceLeaf(name,x,z){
  const g=new T.Group();g.name=name;g.position.set(x,0,z)
  const silver=new T.MeshStandardMaterial({color:'#9c9c90',roughness:.45,metalness:.42}),dark=new T.MeshStandardMaterial({color:'#333632',roughness:.9})
  function member(w,h,d,x,y,z,mat=silver){
   const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);g.add(m)
  }
  member(1.87,2.47,.08,0,1.26,-.07,dark)
  for(const dx of [-.9,.9])member(.065,2.54,.12,dx,1.27,0)
  for(const dy of [.04,2.5])member(1.86,.068,.12,0,dy,0)
  for(let i=0;i<7;i++)member(.028,2.29,.035,-.78+i*.26,1.18,.055)
  for(let i=0;i<8;i++)member(1.75,.026,.04,0,.17+i*.27,.06)
  for(let i=0;i<5;i++){
   const a=-.78+i*.31;
   const arch=new T.CatmullRomCurve3([new T.Vector3(a,2.09,.08),new T.Vector3(a+.155,2.43,.08),new T.Vector3(a+.31,2.09,.08)])
   g.add(new T.Mesh(new T.TubeGeometry(arch,10,.016,4,false),silver))
  }
  member(.08,.19,.11,name.endsWith('left')?.73:-.73,1.07,.12)
  s.add(g);return g
 }
 if(!interior){
  // Rose-tiled block and set-back entrance under the curved, pale green canopy.
  box(1.6,0,-1,13.2,22.8,15.8,tile)
  box(1.6,3.35,7.23,13.2,19.45,.84,tile)
  box(1.6,22.8,-1,13.48,.24,16.3,rose)
  for(let j=1;j<7;j++)box(1.6,j*3.24,7.7,13.25,.16,.04,'#f3e9dc')
  box(3.1,23,-2,5.7,2.38,6.5,'#d0aaa1')
  box(3.1,25.38,-2,6,.17,6.8,light)
  for(let j=0;j<110;j++)box(1.6,3.4+j*.176,7.66,13.2,.012,.016,'#ae817d')
  for(let j=0;j<=52;j++)box(-5+j*.253,3.38,7.66,.012,19.42,.017,'#ba918e')
  for(let j=0;j<7;j++){
   const y=j*3.24
   for(let z=-6;z<6;z+=4){
    box(8.24,y+1,z,.15,1.42,2.14,pane)
    box(8.34,y+.92,z,.26,.09,2.32,white)
    box(8.33,y+1,z,.08,1.4,.065,light)
   }
   if(!j)continue
   windowBay(-2.6,y+1.12,7.73,2.52,1.22)
   windowBay(.91,y+1.12,7.73,1.5,1.22)
   windowBay(5.6,y+.89,7.73,3.07,1.62)
   if([2,4,5].includes(j)){
    box(5.6,y+2.6,8.14,3.34,.105,1.07,j===2?'#9a6456':'#78a36e')
    for(let x of [4.12,7.08])box(x,y+2.34,8.16,.045,.37,.75,steel)
   }
   if(j===4||j===2||j===5)ac(3.31,y+.32,8.05)
   box(1.6,y+.07,7.69,13.25,.06,.08,'#bc9389')
  }
  box(1.6,0,6.96,13.14,3.37,.22,'#ad8175')
  windowBay(-2.6,.12,7.13,3.88,2.66,steel)
  windowBay(2.85,.63,7.12,5.56,2.15,'#a49882')
  for(let x of [-4.8,-.32,5.91,7.88])box(x,0,7.34,.42,3.42,.76,rose)
  const canopy=new T.CylinderGeometry(.72,.72,5.2,26,1,true,0,Math.PI/2)
  const hood=mesh(canopy,5.15,2.58,7.47,'#98b097')
  hood.rotation.z=Math.PI/2
  for(let i=0;i<5;i++)mesh(new T.TorusGeometry(.73,.026,6,22,Math.PI/2),2.6+i*1.28,2.58,7.47,steel).rotation.y=-Math.PI/2
  box(5.15,2.54,8.2,5.2,.09,.09,steel)
  box(3.82,0,8.1,6.31,.48,1.2,'#965f4c')
  for(let i=0;i<95;i++){
   const leaf=mesh(new T.IcosahedronGeometry(.23+(i*7%13)*.013,0),1+(i%19)*.317,.76+.18*Math.sin(i*.77)+(i%5)*.105,8.13+Math.sin(i*1.93)*.31,['#426344','#739051','#375c41','#618044'][i%4])
   leaf.rotation.x=i*.76
  }
  for(let x of [-4.16,-1.14])box(x,.09,7.3,.055,2.48,.07,light)
  for(let x of [-2.74,-2.53])box(x,.92,7.35,.045,.49,.08,light)
  for(let i=0;i<4;i++)box(-2.63,.02,7.72+i*.27,3.88,.04,.032,light)
  for(let y of [4.07,7.23])for(let x of [-11.91,-9.13])for(let j=-6;j<=6;j++){
   const len=1.41-.13*Math.abs(j)
   for(let sign of [-1,1])box(x+j*.164,y+.79-len/2,8.44,.014,len,.018,light,sign*.62)
  }
  // Independently identified facade: hand-redrawn signs above the two-leaf lattice door.
  box(-2.6,0,7.66,4.06,2.63,.23,'#ac7f71')
  entranceLeaf('donghai-entrance-left',-3.55,7.84)
  entranceLeaf('donghai-entrance-right',-1.65,7.84)
  box(-2.6,2.53,7.96,4.34,.24,.61,'#d4caba')
  streetSign('donghai-street-sign-horizontal',['神愛世人','台中市召會 東海會所'],-1.18,3.78,8.17,8.55,2.08,0,false)
  streetSign('donghai-street-sign-vertical',['台中市召會','東海會所'],-5.09,7.58,9.15,1.2,5.25,-Math.PI/3,true)
  // Shallow neighbouring elevation for context. Its grilles do not locate the hall.
  box(-9.12,0,1.15,8.22,15.82,13.6,'#af8270')
  for(let j=0;j<5;j++){
   const y=j*3.16
   for(let x of [-11.91,-9.13,-6.42]){
    windowBay(x,y+.94,8.04,2.31,1.71,j<2?x===-6.42&&j?steel:light:null)
    if(j===1||j===3)ac(x,y+.11,8.36)
   }
   box(-9.12,y+2.92,8.04,8.3,.12,.38,'#867261')
  }
  box(-2.5,.01,10.6,23,.05,4.8,'#898989')
  box(-2.5,.07,8.82,23,.06,.3,'#676e6a')
 }else{
  // Cutaway study of the room in the location photograph. No exterior route is implied.
  const wall='#ece2c9',leg='#657273',chair='#34404a'
  box(0,-.16,0,12.2,.16,9.3,'#c7bcad')
  for(let i=-9;i<=9;i++)for(let j=-7;j<=7;j++)box(i*.63,0,j*.61,.62,.01,.6,'#dad3c5')
  box(0,0,-4.6,12,3.28,.17,wall);box(-6,0,0,.17,3.28,9.3,wall)
  box(2.01,0,-4.47,3.18,2.6,.14,'#835d4f')
  for(let j=0;j<16;j++)box(.51+j*.2,0,-4.38,.016,2.6,.02,'#614741')
  box(2.02,2.53,-4.27,5.14,.16,.32,steel)
  box(2.02,2.49,-4.08,.58,.19,.045,'#54ce9b')
  for(let x of [-.33,4.31])fan(x,1.77,-4.36,.26)
  box(-5.88,1.06,-1.37,.09,1.78,3.43,'#fcf8e6')
  box(-5.8,2.86,-1.37,.16,.08,3.6,steel)
  box(-3.14,.04,-4.12,1.68,1.46,.57,'#5c6a76')
  for(let row=0;row<3;row++)for(let col=0;col<3;col++){
   const x=-3.83+col*3.36,z=-2.36+row*2.56
   box(x,.738,z,2.57,.072,.94,'#f9f6ef')
   for(let k of [-1,1]){
    for(let u of [-1,1])box(x+u*1.15,0,z+k*.35,.05,.74,.05,leg)
    for(let dx of [-.78,0,.78]){
     const xx=x+dx,zz=z+.73*k
     box(xx,.415,zz,.52,.064,.41,chair)
     box(xx,.59,zz+.21*k,.49,.3,.065,chair)
     for(let u of [-1,1])for(let f of [-1,1])box(xx+u*.205,0,zz+f*.175,.033,.42,.033,leg)
    }
   }
  }
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
   const x=4.55+i*.53,z=-2.7+j*.88
   box(x,.41,z,.46,.06,.4,chair);box(x,.5,z-.18,.45,.32,.065,chair)
   for(let dx of [-.17,.17])for(let dz of [-.15,.15])box(x+dx,.01,z+dz,.035,.41,.035,leg)
  }

 }
 for(const [color,ms] of inst){
  const mat=new T.MeshStandardMaterial({color,roughness:.8})
  const part=new T.InstancedMesh(cube,mat,ms.length)
  ms.forEach((m,i)=>part.setMatrixAt(i,m));part.castShadow=part.receiveShadow=true;s.add(part)
  if(color===pane)mats.push(mat)
 }
 return {s,mats}
}
