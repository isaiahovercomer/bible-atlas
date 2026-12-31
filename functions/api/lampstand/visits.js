import {resolveActiveUser,signToken,verifyToken,jsonResponse as reply} from '../_lib/auth.js';
import {hallId} from '../_lib/halls.js';
import {ensure,mark,personLog} from '../_lib/lamp.js';
// 和 /lamp/ 共用同一份打卡記錄（lamp_log）。留着這個介面，是給還開着舊版 /lampstand/ 地圖的人用。
export async function onRequest({request:r,env}){
 const {method}=r;
 if(!['GET','POST'].includes(method))return reply({error:'method'},405);
 if(method==='POST'&&(r.headers.get('Origin')!==new URL(r.url).origin||r.headers.get('Content-Type')!=='application/json'))return reply({error:'origin'},403);
 const auth=await resolveActiveUser(r,env);
 if(auth.status!=='active')return reply({error:'login'},401);
 const owner=auth.user.id,db=env.DB;
 await ensure(db);
 if(method==='POST'){
  const body=await r.text();if(body.length>2048)return reply({error:'size'},413);
  let input;try{input=JSON.parse(body)}catch{return reply({error:'json'},400)}
  if(input?.account!==owner)return reply({error:'account_changed'},409);
  const {ticket}=input,hall=hallId(String(input.hall)),now=Date.now();
  if(!hall)return reply({error:'hall'},400);
  if(input.action==='begin')return reply({ticket:await signToken({kind:'lamp',owner,hall,at:now,exp:Math.floor(now/1000)+70},env)});
  const proof=await verifyToken(ticket,env);
  if(input.action!=='finish'||proof?.kind!=='lamp'||proof.owner!==owner||proof.hall!==hall||!(now-proof.at>=10000&&now-proof.at<=70000))return reply({error:'dwell'},422);
  await mark(db,owner,hall,'visit')
 }
 const visits={},log=await personLog(db,owner);for(const [hall,h] of Object.entries(log.halls))if(h.first)visits[hall]=h.first;
 return reply({account:owner,visits})
}
