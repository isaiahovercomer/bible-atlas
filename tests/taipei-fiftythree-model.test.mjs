import {test} from 'node:test';import assert from 'node:assert/strict';import {taipeiFiftythree} from '../site/lampstand/taipei-fiftythree.js';import {Box3,Vector3} from '../site/vendor/three/three.module.min.js';
test('Taipei 53 and 73 same 1 address / shared entry; 2023 raised red sign, teal door, stone canopy, public frontage only; 13F host independent',()=>{
 const {s}=taipeiFiftythree();for(const n of ['t53-73-shared-hall-frontage','t53-shared-host-13f','t53-raised-hall-name','t53-teal-four-door','t53-flanking-window-left','t53-flanking-window-right','t53-black-1-plaque','t53-stone-projecting-canopy','t53-residential-upper-box','t53-roof-no-scripture','t53-garden-plaza-context'])assert.ok(s.getObjectByName(n),n);
 assert.equal(s.getObjectByName('t53-raised-hall-name').userData.text,'台北市召會第53・73會所');
 assert.deepEqual(s.userData.halls,[53,73]);assert.equal(s.userData.registeredFloors,13);assert.equal(s.userData.basementFloors,2);assert.equal(s.userData.interiorVerified,false);assert.equal(s.userData.unitVerified,false);assert.equal(s.userData.noVerifiedRoofSign,true);
 assert.equal(s.getObjectByName('t53-shared-host-13f').userData.isHall,false);let b=new Box3().setFromObject(s);assert.ok(b.getSize(new Vector3()).y>=37&&b.getSize(new Vector3()).y<=43);
});
