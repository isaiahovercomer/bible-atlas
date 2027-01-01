import * as T from '../vendor/three/three.module.min.js';
import {build} from './models18.js?v=35';
const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
const camera=new T.Camera(),scene=new T.Scene(),sun=new T.DirectionalLight(0xffe8c8,2.5);
sun.position.set(-55,90,65);scene.add(sun,new T.HemisphereLight(0xe4f2ff,0xdfc3ab,1.85));
const cache=new Map();
export function renderModel(id,matrix,loc,scale,angle,w,h,refresh){
 if(!cache.has(id)){
  cache.set(id,null);build(id).then(({s})=>{cache.set(id,s);refresh()}).catch(console.error)
 }
 const model=cache.get(id);if(!model)return;
 const el=renderer.domElement;
 if(el.width!==w||el.height!==h)renderer.setSize(w,h,false);
 const tr=new T.Matrix4().makeTranslation(loc.x,loc.y,loc.z).scale(new T.Vector3(scale,-scale,scale)).multiply(new T.Matrix4().makeRotationX(Math.PI/2)).multiply(new T.Matrix4().makeRotationY(angle*Math.PI/180));
 camera.projectionMatrix.fromArray(matrix).multiply(tr);
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
 scene.add(model);renderer.render(scene,camera);scene.remove(model);return el
}
