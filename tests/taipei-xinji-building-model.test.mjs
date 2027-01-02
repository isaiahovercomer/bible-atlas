import {test} from 'node:test';import assert from 'node:assert/strict';import {taipeiXinjiBuilding} from '../site/lampstand/taipei-xinji-building.js';import {Box3,Vector3} from '../site/vendor/three/three.module.min.js';
test('Xinji building verified 22F/B5, distinct church units and other occupants, north revolving door, east bookstore/plaza, shared separate parking and no invented roof sign',()=>{
 const {s}=taipeiXinjiBuilding(true);for(const n of ['xj22-tower','xj22-north-revolving-door','xj22-north-building-name','xj22-north-dbs-bank','xj22-north-glass-circle-x','xj22-east-bookroom-name','xj22-east-bookroom-pole-name','xj22-east-bookroom-circle-x','xj22-east-portal-columns','xj22-west-blue-church-name','xj22-roof-no-scripture','xj22-shared-garage','xj22-garage-exit','xj22-garage-entrance'])assert.ok(s.getObjectByName(n),n);
 const u=s.userData;assert.equal(u.registeredFloors,22);assert.equal(u.basementFloors,5);assert.deepEqual(u.hallFloors,[3,8]);assert.equal(u.exhibitionFloor,4);assert.equal(u.mainMeetingBasement,-2);assert.equal(u.parkingDrivewayVerified,true);assert.equal(u.interiorVerified,false);assert.equal(u.noVerifiedRoofSign,true);assert.equal(s.getObjectByName('xj22-shared-garage').userData.isHall,false);
 assert.equal(s.getObjectByName('xj22-north-building-name').userData.text,'信基大樓');assert.equal(s.getObjectByName('xj22-east-bookroom-name').userData.text,'臺灣福音書房');
 const size=new Box3().setFromObject(s.getObjectByName('xj22-tower')).getSize(new Vector3());assert.ok(size.y>=98&&size.y<=101);
});
import fs from 'node:fs';import {atlas} from '../site/lampstand/atlas18.js';
test('Xinji upgrade remains one map POI and one gallery card, uses exact north evidence and corrected map compass',()=>{
 let gallery=fs.readFileSync(new URL('../site/lampstand/gallery.html',import.meta.url),'utf8');assert.equal((gallery.match(/<article id="xj"/g)||[]).length,1);assert.ok(!gallery.includes('<article id="taipei-xinji-building"'));
 let html=fs.readFileSync(new URL('../site/lampstand/hall-taipei-xinji-building.html',import.meta.url),'utf8');assert.ok(/href="[^"]*pano=7HCBwWRQeyhrSy_hWEF4dA[^"]*"[^>]*>街景/.test(html));assert.ok(!html.includes('台北市召會第五十三.七十三聚會所'));
 assert.equal(atlas['taipei-xinji-building'].heightMeters,99.1);assert.equal(atlas['taipei-xinji-building'].angle,180);assert.equal(atlas['taipei-fiftyone'].angle,180);assert.equal(atlas['taipei-fiftythree'].angle,0);
});

test('Xinji map rendition batches static geometry by material without changing tower height',()=>{const {s}=taipeiXinjiBuilding(false);let n=0;s.traverse(o=>{if(o.isMesh)n++});assert.ok(n<120,'map draw calls '+n);let box=new Box3().setFromObject(s);assert.ok(box.max.y>=98&&box.max.y<=101);});
