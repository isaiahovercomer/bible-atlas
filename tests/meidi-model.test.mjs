import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Meidi: same legacy ID, correct Junrong 3rd Street address, public gate only without inventing private residence or hall interior',async()=>{
const id='120.71282557245,24.181055400605';
assert.equal(H.hallId(id),id);assert.deepEqual(H.hallSpot(id),[120.716545,24.180740]);assert.equal(H.hallActionAllowed(id),true);
const {halls,MODEL,tcGroups}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {halls,MODEL,tcGroups}')();const record=halls.find(h=>h.id===id);assert.equal(record.model,'meidi');assert.ok(record.addr[0].includes('軍榮三街193號'));assert.equal(MODEL[id].img,'preview-meidi.webp?v=1');assert.equal(atlas.meidi.title,'美地社區');assert.ok(MODEL[id].note.includes('局部'));
const {s}=await build('meidi');assert.equal(s.userData.partialPublicExterior,true);assert.equal(s.userData.fullBuildingVerified,false);assert.equal(s.userData.entranceRouteVerified,false);const f=n=>s.getObjectByName(n);
for(const n of ['md-public-boundary','md-wrought-iron-gate','md-scroll-grille','md-upper-railing','md-tan-tile-wall','md-stone-surround','md-glass-canopy-fragment'])assert.ok(f(n),n);
for(const n of ['md-private-house','md-whole-community','md-fake-hall-sign','md-porch-reference'])assert.equal(f(n),undefined,n);
});
