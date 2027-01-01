import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Furong: 2024 double-faced red lettering on cream projecting sign, observed shared facade and shutter, no invented roof sign or entry',async()=>{
const {s}=await build('furong');const f=n=>s.getObjectByName(n);
assert.equal(s.userData.sharedHost,true);assert.equal(s.userData.entryVerified,false);assert.equal(s.userData.upperFloorsVerified,false);
for(const [n,t] of [['fr-east-name','台中市召會'],['fr-west-name','台中市召會'],['fr-east-hall','富榮小區'],['fr-west-hall','富榮小區']])assert.equal(f(n)?.userData.text,t,n);
for(const n of ['fr-projecting-sign','fr-left-boundary-column','fr-shutter','fr-dark-bottom-strip','fr-red-grille','fr-level-2','fr-level-3','fr-level-4','fr-upper-curved-balcony','fr-roof-window-band','fr-right-tan-panel','fr-neighbor-context'])assert.ok(n==='fr-neighbor-context'?!f(n):f(n),n);
assert.equal(f('fr-roof-sign'),undefined);assert.equal(f('fr-entry-label'),undefined);
const id='120.6897417,24.1454669';assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.689634,24.145474]);assert.equal(atlas.furong.title,'富榮小區');
const {MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {MODEL}')();assert.equal(MODEL[id].img,'preview-furong.webp?v=2');assert.ok(MODEL[id].note.includes('2024年11月'));assert.ok(MODEL[id].note.includes('入口'));
});
