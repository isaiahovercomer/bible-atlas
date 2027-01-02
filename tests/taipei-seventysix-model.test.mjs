import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taipei 76 models its verified first-floor plaque and common gate, separates the 2020 sheltered lightbox and adjacent tarp structure from the current public frontage',async()=>{
 const {s}=await build('taipei-seventysix');assert.equal(s.userData.hallFloor,1);assert.equal(s.userData.hostLevels,4);assert.equal(s.userData.unitBoundaryVerified,false);assert.equal(s.userData.roofScriptureVerified,false);
 const obj=n=>s.getObjectByName(n);assert.equal(obj('t76-shared-host').userData.isHall,false);assert.equal(obj('t76-gate').userData.isHall,null);
 assert.equal(obj('t76-current-plaque-name').userData.text,'台北市召會');assert.equal(obj('t76-current-plaque-hall').userData.text,'第七十六會所');assert.equal(obj('t76-current-plaque-floor').userData.text,'1-1號一樓');
 assert.ok(obj('t76-blue-ground-grille')&&obj('t76-current-gate-metal')&&obj('t76-current-intercom'));
 assert.equal(obj('t76-historical-detail').visible,false);assert.equal(obj('t76-historical-lightbox-upper').userData.text,'台北市召會');assert.equal(obj('t76-historical-lightbox-lower').userData.text,'第七十六會所');
 assert.equal(obj('t76-adjacent-low-shed').userData.isHall,false);assert.equal(obj('t76-adjacent-low-shed').userData.garageVerified,false);
});
