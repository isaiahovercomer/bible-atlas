import test from 'node:test';import assert from 'node:assert/strict';import {build} from '../site/lampstand/models18.js';
test('Wufeng five visible levels, rounded corner and original red-white/gold location-specific signs',async()=>{
 const {s}=await build('wufeng');let n=0;s.traverse(o=>{if(o.name==='wf-floor')n++});assert.equal(n,5);
 for(const [id,word] of [['wf-main-sign','台中市召會'],['wf-front-left-gold','耶穌是主'],['wf-front-right-gold','神愛世人'],['wf-side-gold-verse','神愛世人'],['wf-side-gold-name','台中市召會霧峰會所'],['wf-projecting-title','台中市召會']])assert.equal(s.getObjectByName(id)?.userData.text,word,id);
 assert.ok(s.getObjectByName('wf-main-sign').userData.curved);assert.equal(s.getObjectByName('wf-main-sign').userData.hall,'霧峰會所');assert.ok(s.getObjectByName('wf-corner-rolling-grille'));assert.ok(s.getObjectByName('wf-top-recessed-balcony'));assert.ok(s.getObjectByName('wf-roof-rail'));assert.equal(s.getObjectByName('wf-context'),undefined);
});