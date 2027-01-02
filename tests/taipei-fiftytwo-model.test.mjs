import {test} from 'node:test';
import assert from 'node:assert/strict';
import {taipeiFiftytwo} from '../site/lampstand/taipei-fiftytwo.js';
import {Box3,Vector3} from '../site/vendor/three/three.module.min.js';
test('Taipei 52 exact 11 2F-1 shared seven-floor glass host; verified scripture sides, separate bank, entry and only parking wayfinding',()=>{
 const {s}=taipeiFiftytwo();for(const name of ['t52-shared-host','t52-front-scripture','t52-front-name','t52-north-scripture','t52-south-scripture','t52-bank-ground','t52-shared-door','t52-parking-wayfinding','t52-upper-stepped-roof'])assert.ok(s.getObjectByName(name),name);
 for(const [n,t] of [['front-scripture','神愛世人'],['front-name','台北市召會第五十二聚會所'],['north-scripture','神愛世人'],['south-scripture','耶穌是主']])assert.equal(s.getObjectByName('t52-'+n).userData.text,t);
 assert.equal(s.userData.hallFloor,2);assert.equal(s.userData.hallUnit,'2樓之1');assert.equal(s.userData.registeredFloors,7);assert.equal(s.userData.basementFloors,2);assert.equal(s.userData.interiorVerified,false);assert.equal(s.userData.parkingDrivewayVerified,false);assert.equal(s.userData.noVerifiedRoofSign,true);
 let b=new Box3().setFromObject(s);assert.ok(b.getSize(new Vector3()).y>=23&&b.getSize(new Vector3()).y<=27);
});
