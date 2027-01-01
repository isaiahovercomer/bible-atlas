import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Lequn authentic Guihe building: 7 legal floors, sign high on Lequn Street, two street wings and actual arcade',async()=>{
 const {s}=await build('lequn');s.updateMatrixWorld(true);const floors=[];s.traverse(o=>{if(o.name==='lq-floor')floors.push(o)});assert.equal(floors.length,7);
 assert.equal(s.getObjectByName('lq-building-name')?.userData.text,'貴和大廈');assert.equal(s.getObjectByName('lq-hall-name')?.userData.text,'台中市召會');assert.ok(s.getObjectByName('lq-hall-sign')?.isGroup);
 assert.ok(s.getObjectByName('lq-seven-floor')?.isGroup);assert.ok(s.getObjectByName('lq-lequn-wing')?.isGroup&&s.getObjectByName('lq-guihe-wing')?.isGroup);
 assert.ok(s.getObjectByName('lq-second-floor-mesh')?.isGroup);assert.ok(s.getObjectByName('lq-recessed-arcade')?.isGroup);assert.equal(s.getObjectByName('lq-context'),undefined);
});