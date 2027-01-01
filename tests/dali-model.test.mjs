import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import fs from 'node:fs';
test('Dali number 26 uses the cream facade, current projecting sign and real shutters, not adjacent dark number 24',async()=>{
 const {s}=await build('dali');for(const [n,t] of [['da-title','台中市召會'],['da-hall-name','大里會所']])assert.equal(s.getObjectByName(n)?.userData.text,t,n);
 for(const n of ['da-wide-grey-shutter','da-narrow-grey-shutter','da-green-awning','da-second-floor-floral-grille','da-roof-eave','da-recessed-top-windows'])assert.ok(s.getObjectByName(n),n);
 let levels=0;s.traverse(n=>{if(n.name==='da-visible-level')levels++});assert.equal(levels,3);assert.equal(s.getObjectByName('da-context'),undefined);assert.equal(s.getObjectByName('da-24-neighbor'),undefined);
 const {halls,MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {halls,MODEL}')();const id='120.688164,24.097941';assert.equal(halls.find(h=>h.id===id).model,'dali');assert.equal(MODEL[id].angle,170);assert.equal(atlas.dali.n,3);
});