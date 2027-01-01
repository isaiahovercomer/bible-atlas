import fs from 'node:fs';import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../site/vendor/three/three.module.min.js';import {build} from '../site/lampstand/models18.js';
test('Taipei Hall One: shared site has five facade levels, bookshop, actual projecting sign and recessed porch',async()=>{
 const {s}=await build('taipei-one');s.updateMatrixWorld(true);
 const rows=s.children.filter(x=>x.name==='t1-window-row');assert.equal(rows.length,4);
 assert.ok(s.getObjectByName('t1-projecting-sign')?.isGroup);
 assert.equal(s.getObjectByName('t1-hall-sign-text').userData.text,'台北市召會');
 assert.equal(s.getObjectByName('t1-hall-number').userData.text,'第一聚會所');
 assert.equal(s.getObjectByName('t1-bookshop-letter').userData.text,'臺灣福音書房');
 assert.equal(s.getObjectByName('t1-number-72').userData.text,'72');
 assert.ok(s.getObjectByName('t1-bookshop-canopy')?.isGroup);
 assert.ok(s.getObjectByName('t1-porch')?.isGroup);
 const ray=new T.Raycaster(new T.Vector3(0,1.8,20),new T.Vector3(0,0,-1),0,30);const hit=ray.intersectObject(s,true).find(x=>x.point.z<14);assert.ok(hit&&hit.point.z<9,'bookstore entrance is recessed');
 assert.equal(s.getObjectByName('t1-adjacent-context'),undefined);
});
test('Taipei One is one existing co-located map record with its own model and preview',()=>{
 const {halls,MODEL}=new Function(fs.readFileSync(new URL('../site/lamp/halls.js',import.meta.url),'utf8')+';return {halls,MODEL}')();
 const same=halls.filter(h=>h.names.some(n=>n==='台北市召會一會所'||n==='台北市召會一○一會所'||n==='臺灣福音書房一門市'));
 assert.equal(same.length,1);assert.equal(same[0].id,'121.527938917991,25.037547771371');assert.equal(same[0].names.length,3);
 assert.equal(MODEL[same[0].id].id,'taipei-one');assert.equal(MODEL[same[0].id].page,'hall-taipei-one');assert.equal(MODEL[same[0].id].img,'preview-taipei-one.webp?v=1');assert.equal(MODEL[same[0].id].angle,90);
});