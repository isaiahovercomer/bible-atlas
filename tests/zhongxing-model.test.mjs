import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Zhongxing real building: 12-floor Liangxing tower, corner shop, sign and separate second-floor access',async()=>{
 const {s}=await build('zhongxing');s.updateMatrixWorld(true);
 const floors=[];s.traverse(o=>{if(o.name==='zx-floor')floors.push(o)});assert.equal(floors.length,12);
 assert.equal(s.getObjectByName('zx-building-name')?.userData.text,'良星大廈');assert.equal(s.getObjectByName('zx-hall-name')?.userData.text,'台中市召會');
 assert.ok(s.getObjectByName('zx-shop-wrap')?.isGroup);assert.ok(s.getObjectByName('zx-triangular-balcony')?.isMesh);
 assert.ok(s.getObjectByName('zx-side-access')?.isGroup);assert.equal(s.getObjectByName('zx-side-floor-marker')?.userData.text,'2F');
 assert.ok(s.getObjectByName('zx-side-parking-recess')?.isGroup);assert.ok(s.getObjectByName('zx-hall-floor')?.isGroup);
 assert.equal(s.getObjectByName('zx-context'),undefined);
});