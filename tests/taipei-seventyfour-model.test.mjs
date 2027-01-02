import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taipei 74 preserves B1 meeting location separately from 14-floor shared host and neighboring businesses, with verified entrance and no invented sign wording',async()=>{
 const {s}=await build('taipei-seventyfour');assert.equal(s.userData.hallFloor,-1);assert.equal(s.userData.hostLevels,14);assert.equal(s.userData.hostBasements,2);assert.equal(s.userData.roofScriptureVerified,false);assert.equal(s.userData.unitBoundaryVerified,false);
 const obj=n=>s.getObjectByName(n);
 assert.equal(obj('t74-shared-capital-building').userData.isHall,false);assert.equal(obj('t74-unrelated-south-storefronts').userData.isHall,false);
 assert.equal(obj('t74-owner-verified-entry').userData.isHall,true);assert.equal(obj('t74-owner-verified-entry').userData.ownerPhotoDate,'2020-09');
 assert.equal(obj('t74-current-led').userData.textVerified,false);assert.ok(obj('t74-black-portal')&&obj('t74-dark-canopy')&&obj('t74-vertical-slat-door')&&obj('t74-pink-stone-panel'));
 assert.equal(s.getObjectsByProperty('name','t74-west-window-row').length,13);assert.equal(s.getObjectsByProperty('name','t74-south-curved-eave').length,13);
 assert.ok(!obj('t74-b1-interior-invented'));
});
