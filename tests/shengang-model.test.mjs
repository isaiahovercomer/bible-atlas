import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Shengang 218 signed middle storefront, faded east and west signage, historic red original and separate neighbor bays',async()=>{
const {s}=await build('shengang');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['skg-current-east-name','台中市召會'],['skg-current-west-name','台中市召會'],['skg-current-west-hall','神岡會所'],['skg-current-front-verse','神愛世人'],['skg-historic-west-name','台中市召會'],['skg-historic-front-verse','神愛世人'],['skg-address','218']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['skg-blue-shutter','skg-porch','skg-red-tile-band','skg-checkered-parapet','skg-arched-window-lintel','skg-sign-lattice'])assert.ok(f(n),n);
assert.equal(f('skg-historic-sign').visible,false);assert.equal(f('skg-neighbor-context'),undefined);
const id='120.6845384,24.2511372';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.684519,24.251164]);assert.equal(atlas.shengang.n,3);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-shengang.webp?v=2');assert.ok(MODEL[id].note.includes('2025年10月'));assert.ok(MODEL[id].note.includes('216、220'));
});