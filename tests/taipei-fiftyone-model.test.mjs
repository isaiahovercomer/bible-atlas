import {test} from 'node:test';
import assert from 'node:assert/strict';
import {taipeiFiftyone} from '../site/lampstand/taipei-fiftyone.js';
import {Box3,Vector3} from '../site/vendor/three/three.module.min.js';
test('Taipei 51 shared 8/10 public frontage, separate current east faded scripture and historic bright sign, independent company and stairs',()=>{
 const {s}=taipeiFiftyone(),names=[];s.traverse(o=>names.push(o.name));
 for(const name of ['t51-shared-host','t51-east-faded-scripture','t51-west-scripture','t51-historical-east-bright-scripture','t51-shared-stair-entry','t51-independent-ground-company','t51-diamond-second-floor','t51-roof-no-scripture'])assert.ok(names.includes(name),name);
 assert.equal(s.getObjectByName('t51-west-scripture').userData.text,'耶穌是主');
 assert.equal(s.getObjectByName('t51-east-faded-scripture').userData.text,'神愛世人');
 assert.equal(s.getObjectByName('t51-historical-east-bright-scripture').userData.text,'神愛世人');
 assert.equal(s.getObjectByName('t51-historical').visible,false);
 assert.equal(s.userData.hallFloor,2);assert.equal(s.userData.unitVerified,false);assert.equal(s.userData.registeredFloors,null);assert.equal(s.userData.noVerifiedRoofSign,true);
 const box=new Box3().setFromObject(s),size=box.getSize(new Vector3());assert.ok(size.y>=20&&size.y<=23);
});
