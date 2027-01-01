import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Taiping’s four visible levels, open tower cap, park-side sign and verified back shutter/personnel door are distinct',async()=>{
 const {s}=await build('taiping');const levels=[];s.traverse(o=>{if(o.name==='tpn-floor')levels.push(o)});
 assert.equal(levels.length,4);
 assert.equal(s.getObjectByName('tpn-tower-title')?.userData.text,'台中市召會');
 assert.equal(s.getObjectByName('tpn-front-roof-text')?.userData.text,'神愛世人');
 assert.ok(s.getObjectByName('tpn-open-tower-cap'));assert.ok(s.getObjectByName('tpn-front-entry'));
 assert.ok(s.getObjectByName('tpn-rear-garage'));assert.ok(s.getObjectByName('tpn-rear-personnel-door'));
 assert.equal(s.getObjectByName('tpn-rear-address')?.userData.text,'55');assert.equal(s.getObjectByName('tpn-rear-projecting-name')?.userData.text,'台中市召會');assert.equal(s.getObjectByName('tpn-rear-projecting-hall')?.userData.text,'太平會所');
 assert.equal(s.getObjectByName('tpn-context'),undefined);
});