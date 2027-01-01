import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Yonghe front reflects its actual name, four separate vertical signs and an open covered porch',async()=>{
 const {s}=await build('yonghe');s.updateMatrixWorld(true);
 const word=s.getObjectByName('yh-main-sign');assert.ok(word?.isMesh,'actual horizontal lettering missing');assert.equal(word.userData.text,'新北市召會第廿一聚會所');
 const vertical=s.getObjectByName('yh-vertical-sign');assert.ok(vertical?.isGroup);assert.deepEqual(vertical.children.filter(x=>x.name==='yh-vertical-letter').map(x=>x.userData.text),['神','愛','世','人']);
 const porch=s.getObjectByName('yh-covered-porch');assert.ok(porch?.isGroup&&porch.children.some(x=>x.name==='yh-red-centre-column'));
 const ray=new T.Raycaster(new T.Vector3(-1.5,1.5,14),new T.Vector3(0,0,-1),0,20);const f=ray.intersectObject(s,true).find(x=>x.point.z<10.5);assert.ok(f && f.point.z<5.5,'front must be truly recessed, not opaque wall');
 assert.ok(s.getObjectByName('yh-ramp')?.isMesh&&s.getObjectByName('yh-left-planter')?.isMesh);
 assert.ok(s.getObjectByName('yh-parking-notice-group')?.isGroup);
 assert.equal(s.getObjectByName('yh-neighbor-context'),undefined);
});