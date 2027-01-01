import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Fengjia: identified left entrance, two-sided projecting sign, four enclosed levels and recessed roof terrace',async()=>{
const {s}=await build('fengjia');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['fj-verse','神愛世人'],['fj-front-name','台中市召會 逢甲會所'],['fj-north-name','台中市召會'],['fj-south-name','台中市召會'],['fj-north-hall','逢甲會所'],['fj-south-hall','逢甲會所'],['fj-address','9']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['fj-left-glass-entry','fj-left-dark-door','fj-central-curtain-window','fj-right-glass-door','fj-porch-rail','fj-host-level-2','fj-host-level-3','fj-host-level-4','fj-roof-terrace','fj-roof-eave'])assert.ok(f(n),n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.upperFloorsVerified,false);assert.equal(f('fj-roof-sign'),undefined);assert.equal(f('fj-neighbor-context'),undefined);
const id='120.6457457,24.1783535';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.645834,24.178328]);assert.equal(atlas.fengjia.n,4);assert.equal(atlas.fengjia.angle,-90);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-fengjia.webp?v=26');assert.ok(MODEL[id].note.includes('2024年12月'));assert.ok(MODEL[id].note.includes('共享'));
});
