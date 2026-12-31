export async function onRequest({request,env}) {
 const asset=await env.ASSETS.fetch(request);
 const headers=new Headers(asset.headers);
 headers.set("Permissions-Policy","camera=(), microphone=(), geolocation=(self)");
 headers.set("Content-Security-Policy","default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; worker-src 'self' blob:; img-src 'self' blob: data: https://a.basemaps.cartocdn.com https://s3.amazonaws.com https://tiles.openfreemap.org; connect-src 'self' data: blob: https://a.basemaps.cartocdn.com https://s3.amazonaws.com https://tiles.openfreemap.org; object-src 'none'; base-uri 'self'; frame-ancestors 'none'");
 return new Response(asset.body,{status:asset.status,headers});
}
