import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Dadu 490 signed one storefront, silver grille, rosettes, separate building and neighboring units',async()=>{
const {s}=await build('dadu');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['ddu-front-verse','神愛世人'],['ddu-north-name','台中市召會'],['ddu-north-hall','大肚會所'],['ddu-address','490']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['ddu-sign-rosette','ddu-silver-grille','ddu-inner-glass','ddu-projecting-sign','ddu-entry-granite-piers','ddu-north-walkway'])assert.ok(f(n),n);
assert.equal(f('ddu-host-context'),undefined);const {dadu}=await import('../site/lampstand/dadu-audit.js');const C=dadu(true).s;assert.equal(C.getObjectByName('ddu-host-context').userData.isHall,false);
const id='120.5484243,24.1542148';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.548397,24.154275]);assert.equal(atlas.dadu.n,1);assert.equal(atlas.dadu.foot,null);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-dadu.webp?v=2');assert.ok(MODEL[id].note.includes('488、486'));assert.ok(MODEL[id].note.includes('2026年1月'));
});
