// 地圖合併到 /lamp/ 了；會所的模型頁（/lampstand/hall-*、gallery 等）照舊
export const onRequest = ({ request }) => Response.redirect(new URL('/lamp/' + new URL(request.url).search, request.url), 302);
