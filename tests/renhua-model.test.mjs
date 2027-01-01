import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';import {atlas} from '../site/lampstand/atlas18.js';import fs from 'node:fs';
test('Renhua number 39 authentic blue-white tile facade, two sign faces, silver door and three levels with rooftop shelter',async()=>{
 const {s}=await build('renhua');for(const [n,t] of [['rh-east-title','台中市召會'],['rh-west-title','台中市召會'],['rh-east-hall','仁化會所'],['rh-west-hall','仁化會所']])assert.equal(s.getObjectByName(n)?.userData.text,t,n);
 for(const n of ['rh-silver-shutter','rh-personnel-door','rh-blue-band','rh-white-cage','rh-roof-shelter','rh-39-doorplate'])assert.ok(s.getObjectByName(n),n);
 let levels=0;s.traverse(n=>{if(n.name==='rh-visible-level')levels++});assert.equal(levels,3);assert.equal(s.getObjectByName('rh-context'),undefined);assert.equal(s.getObjectByName('rh-41-uncertain'),undefined);
 assert.notEqual(s.getObjectByName('rh-east-title').userData.color,s.getObjectByName('rh-west-title').userData.color);
 const {halls,MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {halls,MODEL}')();const id='120.7159777,24.0958851';assert.equal(halls.find(h=>h.id===id).model,'renhua');assert.equal(MODEL[id].angle,200);assert.equal(atlas.renhua.n,3);
});