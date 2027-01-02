import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taipei 85 preserves distinct two-sided scripture and entrance signs, courtyard and verified gate without an invented garage or roof scripture',async()=>{
 const {s}=await build('taipei-eightyfive');const o=n=>s.getObjectByName(n);
 assert.equal(s.userData.entranceVerified,true);assert.equal(s.userData.roofScriptureVerified,false);assert.equal(s.userData.garageVerified,false);assert.equal(s.userData.floorExtentVerified,false);
 assert.equal(o('t85-scripture-front').userData.text,'耶穌是主');assert.equal(o('t85-scripture-reverse').userData.text,'神愛世人');assert.equal(o('t85-name-front').userData.text,'台北市召會');assert.equal(o('t85-name-reverse').userData.text,'台北市召會');
 assert.ok(o('t85-wide-wrought-gate')&&o('t85-doorplate-10')&&o('t85-left-garden-wall')&&o('t85-right-narrow-passage')&&o('t85-open-courtyard'));
 assert.equal(o('t85-neighbor-context').userData.isHall,false);
});
