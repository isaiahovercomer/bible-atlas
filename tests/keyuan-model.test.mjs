import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Keyuan basement entrance, dated shutters, separate parking and contextual residential tower',async()=>{
const {s}=await build('keyuan');const f=n=>s.getObjectByName(n);
assert.equal(f('ky-name')?.userData.text,'台中市召會科園會所');
assert.equal(f('ky-english')?.userData.text,'The Church in Taichung City Ke Yuan Meeting Hall');
for(const n of ['ky-current-shutter','ky-gold-door','ky-open-ramp','ky-green-wall','ky-entry-sign','ky-traffic-light-red','ky-traffic-light-green'])assert.ok(f(n),n);
assert.equal(f('ky-open-ramp').visible,false);assert.equal(f('ky-parking-context'),undefined);assert.equal(f('ky-host-context'),undefined);
const {keyuan}=await import('../site/lampstand/keyuan-audit.js');const c=keyuan(true).s;
assert.equal(c.getObjectByName('ky-parking-name').userData.text,'瑞聯天地 B區停車場');
assert.equal(c.getObjectByName('ky-parking-context').userData.isHall,false);assert.equal(c.getObjectByName('ky-host-context').userData.isHall,false);
const id='120.6071649,24.1888145';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.607265,24.188785]);assert.equal(atlas.keyuan.n,1);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-keyuan.webp?v=2');assert.ok(MODEL[id].note.includes('B1之1'));assert.ok(MODEL[id].note.includes('900巷'));
});
