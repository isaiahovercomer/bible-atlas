import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Xinji has the documented 22 stories and separately modeled entrance, address pier and side doorway',async()=>{
 const {s}=await build('xj');
 const tower=s.getObjectByName('xj-tower');assert.ok(tower?.isGroup,'missing distinct tower');assert.equal(tower.userData.storeys,22);
 assert.equal(tower.children.filter(x=>x.name==='xj-floor').length,22);
 const main=s.getObjectByName('xj-revolving-door'),sign=s.getObjectByName('xj-blue-sign'),side=s.getObjectByName('xj-side-entrance');
 assert.ok(main?.isGroup&&sign?.isMesh&&side?.isGroup,'independent main and side entries missing');
 assert.equal(sign.userData.text,'信基大樓');assert.ok(main.children.length>=8);assert.ok(s.getObjectByName('xj-address-pier')?.isMesh);assert.equal(s.getObjectByName('xj-address-text').userData.text,'466 462 460');
 assert.ok(s.getObjectByName('xj-atrium-xbrace')?.isGroup);assert.equal(s.getObjectByName('xj-context-neighbor'),undefined);
});