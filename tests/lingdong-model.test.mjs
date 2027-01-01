import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Lingdong: signed single storefront, shared four-level row, decorative green vents and roof eaves',async()=>{
const {s}=await build('lingdong');const f=n=>s.getObjectByName(n);
for(const [n,t] of [['ld-hall-name','台中市召會 嶺東會所'],['ld-address','28']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['ld-glass-entry','ld-narrow-shutter','ld-porch','ld-level-2','ld-level-3','ld-level-4','ld-clay-roof','ld-curved-parapet','ld-green-vent-left','ld-green-vent-right'])assert.ok(f(n),n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.upperFloorsVerified,false);assert.equal(f('ld-roof-sign'),undefined);assert.equal(f('ld-neighbor-context'),undefined);
const id='120.610319,24.132071';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.609439,24.132325]);assert.equal(atlas.lingdong.n,4);assert.equal(atlas.lingdong.angle,-45);
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-lingdong.webp?v=2');assert.ok(MODEL[id].note.includes('2024年10月'));assert.ok(MODEL[id].note.includes('共享'));
});
