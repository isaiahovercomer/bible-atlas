import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Fuxing preserves 13 aboveground floors, recessed iron gate and distinct front/rear roof signs',async()=>{
 const {s}=await build('fx');s.updateMatrixWorld(true);const F=[],C=[];s.traverse(o=>{if(o.name==='fx-floor')F.push(o);if(o.name==='fx-rear-canopy-bay')C.push(o)});
 assert.equal(F.length,13);assert.equal(C.length,5);
 assert.equal(s.getObjectByName('fx-front-roof-text')?.userData.text,'耶穌是主');
 assert.equal(s.getObjectByName('fx-rear-roof-text')?.userData.text,'神愛世人');
 assert.ok(s.getObjectByName('fx-front-roof-text').position.z>s.getObjectByName('fx-rear-roof-text').position.z);
 assert.equal(s.getObjectByName('fx-gate-name')?.userData.text,'台中市召會');
 assert.ok(s.getObjectByName('fx-gate-leaf-left'));assert.ok(s.getObjectByName('fx-gate-leaf-right'));
 assert.ok(s.getObjectByName('fx-address')?.userData.text==='479');assert.ok(s.getObjectByName('fx-projecting-sign'));
 assert.ok(s.getObjectByName('fx-gate-arch').position.z>s.getObjectByName('fx-main-body').position.z+12);
 assert.equal(s.getObjectByName('fx-context'),undefined);
});