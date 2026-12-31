import {resolveActiveUser,signToken,verifyToken,jsonResponse as reply} from '../_lib/auth.js';
import {halls} from '../_lib/locations.js';
const allowed=new Set(halls);
let initialized;
async function prepare(db){
 await db.prepare('CREATE TABLE IF NOT EXISTS lamp_visits (owner TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, hall TEXT NOT NULL, day TEXT NOT NULL, PRIMARY KEY(owner,hall))').run();
}
export async function onRequest({request:r,env}){
 const {method}=r;
 if(!['GET','POST'].includes(method))return reply({error:'method'},405);
 if(method==='POST'&&(r.headers.get('Origin')!==new URL(r.url).origin||r.headers.get('Content-Type')!=='application/json'))return reply({error:'origin'},403);
 const auth=await resolveActiveUser(r,env);
 if(auth.status!=='active')return reply({error:'login'},401);
 const owner=auth.user.id,db=env.DB;
 if(!initialized)initialized=prepare(db).catch(e=>{initialized=null;throw e});
 await initialized;
 if(method==='POST'){
  const body=await r.text();if(body.length>2048)return reply({error:'size'},413);
  let input;try{input=JSON.parse(body)}catch{return reply({error:'json'},400)}
  if(input?.account!==owner)return reply({error:'account_changed'},409);
  const {hall,ticket}=input,now=Date.now();
  if(!allowed.has(hall))return reply({error:'hall'},400);
  if(input.action==='begin')return reply({ticket:await signToken({kind:'lamp',owner,hall,at:now,exp:Math.floor(now/1000)+70},env)});
  const proof=await verifyToken(ticket,env);
  if(input.action!=='finish'||proof?.kind!=='lamp'||proof.owner!==owner||proof.hall!==hall||!(now-proof.at>=10000&&now-proof.at<=70000))return reply({error:'dwell'},422);
  const day=new Date(now+28800000).toISOString().slice(0,10);
  await db.prepare('INSERT OR IGNORE INTO lamp_visits(owner,hall,day) VALUES(?,?,?)').bind(owner,hall,day).run()
 }
 const rows=await db.prepare(`WITH RECURSIVE family(id) AS (SELECT ? UNION SELECT u.id FROM users u JOIN family f ON u.merged_into=f.id)
 SELECT hall,day FROM lamp_visits WHERE owner IN (SELECT id FROM family) ORDER BY day,rowid`).bind(owner).all();
 const visits={};for(const {hall,day} of rows.results)if(allowed.has(hall)&&!visits[hall])visits[hall]=day;
 return reply({account:owner,visits})
}
