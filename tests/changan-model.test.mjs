import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Changan 2: two ground shutters, signed storefront, both faces of projecting sign, five visible shared-host levels',async()=>{
const {s}=await build('changan');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['ca-front-name','台中市召會'],['ca-front-hall','長安會所'],['ca-verse','神愛世人'],['ca-ne-name','台中市召會'],['ca-sw-name','台中市召會'],['ca-ne-hall','長安會所'],['ca-sw-hall','長安會所'],['ca-address','2']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['ca-narrow-shutter','ca-wide-shutter','ca-adjacent-access','ca-host-level-2','ca-host-level-3','ca-host-level-4','ca-host-level-5','ca-metal-roof','ca-archedbay'])assert.ok(f(n),n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.upperFloorsVerified,false);assert.equal(f('ca-adjacent-access').userData.isHall,false);assert.equal(f('ca-roof-sign'),undefined);assert.equal(f('ca-neighbor-context'),undefined);
const id='120.666982,24.1747079';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.667179,24.174642]);assert.equal(atlas.changan.n,5);assert.equal(atlas.changan.angle,58);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-changan.webp?v=2');assert.ok(MODEL[id].note.includes('2025年10月'));assert.ok(MODEL[id].note.includes('共享'));
});
