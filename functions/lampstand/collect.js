// 集卡併進 /lamp/ 了：舊的連結打開新的「收集圖鑑」
export const onRequest = ({ request }) => Response.redirect(new URL('/lamp/?bag=1', request.url), 302);
