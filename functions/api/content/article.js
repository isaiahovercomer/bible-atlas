import { resolveActiveUser } from '../_lib/auth.js';

const headers = { 'Cache-Control': 'private, no-store', 'Content-Type': 'application/json; charset=utf-8', 'X-Content-Type-Options': 'nosniff' };
const reply = (body, status) => new Response(JSON.stringify(body), { status, headers });
export async function onRequestGet({ request, env }) {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^\d+-\d+(?:_\d+)?-\d+$/.test(id)) return reply({ error: '文章編號不正確' }, 400);
  const auth = await resolveActiveUser(request, env);
  if (auth.status !== 'active') return reply({ login: false }, 401);
  const collection = Number(id.split('-')[0]) < 60000 ? 'nee' : 'lee';
  const object = await env.CONTENT.get(`content/${collection}/${id}.json`);
  if (!object) return reply({ error: '這一篇還沒有放入' }, 404);
  return new Response(await object.text(), { status: 200, headers });
}
