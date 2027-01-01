import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import * as H from '../functions/api/_lib/halls.js';import fs from 'node:fs';
test('Jifeng actual frontage, immutable hall id and corrected GPS',async()=>{
 const {s}=await build('jifeng');
 for(const [name,word] of [['jf-main-name','台中市召會 吉峰會所'],['jf-english','THE CHURCH IN TAICHUNG'],['jf-freestanding-title','台中市召會'],['jf-freestanding-hall','吉峰會所']])assert.equal(s.getObjectByName(name)?.userData.text,word,name);
 for(const name of ['jf-blue-shutter','jf-mesh-entrance','jf-reddish-lattice','jf-green-curved-canopy','jf-green-flat-canopy','jf-rooftop-extension'])assert.ok(s.getObjectByName(name),name);
 assert.equal(s.getObjectByName('jf-context'),undefined);
 const id='120.7133762,24.0764935';assert.equal(H.hallId(id),id);assert.ok(!Object.hasOwn(H.OLD_HALL,id));assert.deepEqual(H.hallSpot(id),[120.7148498,24.0730654]);
 const {halls,activeHalls,MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {halls,activeHalls,MODEL}')();
 for(const group of [halls,activeHalls]){const h=group.find(h=>h.id===id);assert.equal(h.x,120.7148498);assert.equal(h.y,24.0730654);}
 const unchanged=halls.find(h=>h.id!==id&&!Object.hasOwn(H.OLD_HALL,h.id));assert.deepEqual(H.hallSpot(unchanged.id),unchanged.id.split(',').map(Number));assert.equal(H.hallSpot(''),null);assert.equal(MODEL[id].angle,61);
});