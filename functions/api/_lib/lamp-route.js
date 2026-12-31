// 飛行路線：照真的道路走。用 OpenStreetMap 的公開規劃服務（FOSSGIS），由這裏代問，對方看不到使用者是誰；同一條路線快取一天。
export const HOW = { foot: ['https://routing.openstreetmap.de/routed-foot/route/v1/driving/'], car: ['https://routing.openstreetmap.de/routed-car/route/v1/driving/', 'https://router.project-osrm.org/route/v1/driving/'] };
export function readPoints(s) {
  const P = String(s || '').split(';').map(q => q.split(',').map(Number)); if (P.length < 2 || P.length > 8 || P.some(p => p.length !== 2 || !p.every(Number.isFinite) || p[0] < 118 || p[0] > 122.5 || p[1] < 21.5 || p[1] > 26.6)) return null;
  return P.map(p => p.map(v => Math.round(v * 1e5) / 1e5));
}
export async function route(points, how, get = fetch) {
  const tail = points.map(p => p.join()).join(';') + '?overview=full&geometries=geojson&steps=false&continue_straight=true';
  for (const base of HOW[how]) try {
    const r = await get(base + tail, { headers: { 'User-Agent': 'golden-lampstand (bible-timemap.pages.dev)', Accept: 'application/json' }, signal: AbortSignal.timeout(12000), cf: { cacheTtl: 86400, cacheEverything: true } }); if (!r.ok && r.status !== 400) continue;
    const d = await r.json(), t = d.routes && d.routes[0]; if (!t) return { error: 'no_route' }; return { km: Math.round(t.distance / 10) / 100, line: t.geometry.coordinates.map(p => [p[0], p[1]]) };
  } catch { /* 換下一個 */ }
  return { error: 'busy' };
}
