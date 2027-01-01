import test from 'node:test';
import assert from 'node:assert/strict';
import { parseQuery, matchesQuery } from '../site/search-query.js';
import { onRequestGet } from '../functions/api/search.js';

test('搜尋語法支援交集、聯集、排除、片語和括號', () => {
  const q = parseQuery('生命 供應 或 (喜樂 -宗教)');
  assert.equal(matchesQuery(q, '生命的供應'), true);
  assert.equal(matchesQuery(q, '喜樂宗教'), false);
  assert.equal(matchesQuery(parseQuery('「生命供應」 不含 宗教'), '生命供應'), true);
  assert.equal(matchesQuery(parseQuery('"生命供應"'), '生命的供應'), false);
  assert.throws(() => parseQuery('-宗教'));
});
test('內文及語意搜尋先驗證登入', async () => {
  for (const scope of ['text', 'semantic']) for (const cookie of ['', 'btm_session=forged']) {
    const r = await onRequestGet({request:new Request(`https://example.test/api/search?scope=${scope}&q=生命`,{headers:{cookie}}), env:{}});
    assert.equal(r.status,401); assert.match(r.headers.get('Cache-Control'),/private, no-store/);
  }
});

import { DatabaseSync } from 'node:sqlite';
import { createSessionCookie } from '../functions/api/_lib/auth.js';
const user={id:'reader',status:'active',session_version:1};
function mockEnv(){const db=new DatabaseSync(':memory:');db.exec(`CREATE TABLE users(id TEXT); CREATE TABLE reader_search_paragraphs(id INTEGER PRIMARY KEY,article_id TEXT,book_id TEXT,book_title TEXT,article_title TEXT,paragraph_no INTEGER,text TEXT,normalized TEXT); CREATE VIRTUAL TABLE reader_search_fts USING fts5(tokens); INSERT INTO reader_search_paragraphs VALUES(1,'1-2-3','n1','虛構書','虛構篇',0,'生命 <script> 供應','生命 <script> 供應'); INSERT INTO reader_search_fts VALUES('u751f u547d u4f9b u61c9 u73 u63 u72 u69 u70 u74');`);return {SESSION_SECRET:'fake-reader-test-secret-0123456789',DB:{prepare(sql){return {bind(...values){return {async first(){return user;},async all(){if(sql.includes('user_identities'))return {results:[]};return {results:db.prepare(sql).all(...values)};}}}}}},CONTENT:{async get(){return {async text(){return JSON.stringify({paragraphs:[{text:'生命 <script> 供應'}]});}}}}};}
async function logged(env,scope,q='生命'){const cookie=(await createSessionCookie(user,new Request('https://example.test'),env)).split(';')[0];return onRequestGet({request:new Request('https://example.test/api/search?'+new URLSearchParams({scope,q}),{headers:{cookie}}),env});}
test('登入後搜尋段落並跳脫摘要',async()=>{const env=mockEnv(),r=await logged(env,'text');assert.equal(r.status,200);const data=await r.json();assert.equal(data.count,1);assert.match(data.results[0].snippet,/<mark>生命<\/mark>/);assert.match(data.results[0].snippet,/&lt;script&gt;/);});
test('語意搜尋缺少綁定時回傳 503；模擬綁定可搜尋',async()=>{const env=mockEnv();assert.equal((await logged(env,'semantic')).status,503);env.AI={async run(){return {data:[[0.1]]};}};env.VECTORS={async query(){return {matches:[{metadata:{article_id:'1-2-3',book_id:'n1',book_title:'虛構書',article_title:'虛構篇',start:0,end:0}}]};}};const r=await logged(env,'semantic');assert.equal(r.status,200);assert.match((await r.json()).results[0].snippet,/&lt;script&gt;/);});

test('段落標示搜尋詞與重疊的經文出處，保留原文', async () => {
  const { renderParagraph } = await import('../site/reader-highlight.js');
  class Element { constructor(tag){this.tagName=tag;this.children=[];this.className='';this.textContent='';} append(n){this.children.push(n);} }
  const document = {createElement: tag=>new Element(tag), createTextNode: text=>({textContent:text})};
  const node=new Element('p'); renderParagraph(document,node,'生命（約三16）與生命', ['約三16'], ['生命','約三']);
  const flatten=n=>n.children?.length?n.children.map(flatten).join(''):n.textContent;
  assert.equal(flatten(node),'生命（約三16）與生命');
  const spans=node.children.filter(n=>n.className==='vr');
  assert.equal(spans.map(flatten).join(''),'約三16');
  assert.equal(spans[0].children.find(n=>n.tagName==='mark').textContent,'約三');
  assert.equal(node.children.filter(n=>n.tagName==='mark').length,2);
});
