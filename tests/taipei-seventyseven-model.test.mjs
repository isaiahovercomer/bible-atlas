import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taipei 77 models the verified 3-number common entrance and riverside rounded tower while keeping B1 exact access, signage and legal height unresolved',async()=>{
 const {s}=await build('taipei-seventyseven');assert.equal(s.userData.hallFloor,-1);assert.equal(s.userData.hostLevelsVerified,false);assert.equal(s.userData.hallSignVerified,false);assert.equal(s.userData.exactB1EntranceVerified,false);assert.equal(s.userData.roofScriptureVerified,false);
 const obj=n=>s.getObjectByName(n);assert.equal(obj('t77-shared-sunny-building').userData.isHall,false);
 assert.ok(obj('t77-shared-address-3')&&obj('t77-front-gray-granite')&&obj('t77-common-glass-door')&&obj('t77-front-ridged-canopy')&&obj('t77-globe-light'));
 assert.ok(obj('t77-riverside-rounded-tower')&&obj('t77-garden-sidewalk')&&obj('t77-separate-neighbor-1'));
 assert.equal(obj('t77-separate-neighbor-1').userData.isHall,false);assert.equal(obj('t77-unknown-hall-sign').userData.verified,false);assert.ok(!obj('t77-invented-hall-sign'));
});
