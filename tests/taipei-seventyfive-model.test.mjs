import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taipei 75 preserves the three arched bays and confirmed red white-outlined window lettering, with shared 12-floor host distinct from the second-floor hall',async()=>{
 const {s}=await build('taipei-seventyfive');assert.equal(s.userData.hallFloor,2);assert.equal(s.userData.hostLevels,12);assert.equal(s.userData.hostBasements,1);assert.equal(s.userData.unitBoundaryVerified,false);assert.equal(s.userData.roofScriptureVerified,false);
 const obj=n=>s.getObjectByName(n);
 assert.equal(obj('t75-shared-berkeley-building').userData.isHall,false);
 assert.equal(s.getObjectsByProperty('name','t75-cream-arched-bay').length,3);
 assert.equal(obj('t75-current-name-upper').userData.text,'台北市召會');assert.equal(obj('t75-current-name-lower').userData.text,'七十五會所');
 assert.equal(obj('t75-current-scripture-left').userData.text,'神愛世人');assert.equal(obj('t75-current-scripture-right').userData.text,'耶穌是主');
 assert.equal(obj('t75-public-hall-frontage').userData.isHall,true);assert.ok(obj('t75-circular-emblem')&&obj('t75-address-81')&&obj('t75-shared-entry')&&obj('t75-middle-shop-shutter'));
 assert.equal(obj('t75-unconfirmed-right-recess').userData.garageVerified,false);assert.equal(obj('t75-independent-neighbors').userData.isHall,false);
});
