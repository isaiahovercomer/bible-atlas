import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taipei 78 preserves the 2025 creek-side brick host and right bridge with separate dated 2022 scripture, without inventing B1 access',async()=>{
 const {s}=await build('taipei-seventyeight');const o=n=>s.getObjectByName(n);
 assert.equal(s.userData.hallFloor,-1);assert.equal(s.userData.exactB1EntranceVerified,false);assert.equal(s.userData.roofScriptureVerified,false);assert.equal(s.userData.historicSignDate,'2022-11');
 assert.equal(o('t78-shared-brick-host').userData.isHall,false);assert.ok(o('t78-right-bridge')&&o('t78-right-door')&&o('t78-drainage-channel')&&o('t78-green-canopy')&&o('t78-twin-tower-right'));
 assert.equal(o('t78-historic').visible,false);assert.equal(o('t78-historic-scripture').userData.text,'神愛世人');assert.equal(o('t78-neighbor').userData.isHall,false);
});
