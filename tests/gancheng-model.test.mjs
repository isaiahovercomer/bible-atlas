import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Gancheng uses 6-story Park Building, verified fourth-floor two signboards and a recessed shopping arcade',async()=>{
 const {s}=await build('gancheng');s.updateMatrixWorld(true);const F=[];s.traverse(o=>{if(o.name==='gc-floor')F.push(o)});assert.equal(F.length,6);
 const signs=s.getObjectByName('gc-fourth-floor-signage');assert.ok(signs?.isGroup);assert.equal(signs.userData.level,4);
 assert.equal(s.getObjectByName('gc-main-name')?.userData.text,'台中市召會');assert.equal(s.getObjectByName('gc-main-english')?.userData.text,'THE CHURCH IN TAICHUNG');assert.ok(s.getObjectByName('gc-left-faded-board')?.isMesh);assert.equal(s.getObjectByName('gc-left-visible-text')?.userData.text,'神愛世人');assert.equal(s.getObjectByName('gc-left-floor-line')?.userData.text,'台中市召會 干城會所4F');
 assert.ok(s.getObjectByName('gc-arcade')?.isGroup);assert.ok(s.getObjectByName('gc-window-cage')?.isGroup);assert.equal(s.getObjectByName('gc-context'),undefined);
});