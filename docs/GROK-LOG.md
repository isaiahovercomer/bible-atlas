## BTM-0102-03 部署正式站（Production）
- 狀態：完成
- 開始時間：2027-01-02T11:51:05Z
- 結束時間：2027-01-02T11:54:30Z
- 部署的提交：60f7e1b（main 在指定提交 781f9d4 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 781f9d4 相同）
- 部署環境與編號：Production，3091411a-8178-473b-9f89-3c92a40b9064，https://3091411a.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 f323a5ce-6b39-425c-a9e0-5f82cdb26ae1（https://f323a5ce.bible-timemap.pages.dev，來源 0595fab），不是最近一次紀錄的 936fe2f0；部署前線上首頁、scene.js、app.js、boot.js、/lamp/、/lamp/social.js、/lamp/game.js、/lamp/scene3d.min.js、/lamp/sw.js 與 0595fab 內容相同（只差 CRLF 換行），0595fab 已在 main 裏，沒有會被蓋掉而 repo 沒有的程式；未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`）
  - (2) /app.js 內含 2.17.0：通過（HTTP 200，實際看到 `const VERSION = '2.17.0'`）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/dem/6/38/25.webp、/fonts/fonts.css、/data/p/base.json、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明轉址是正常的）
  - (4) 首頁 200 且頁面版本是 v2.17.0：通過（HTTP 200，#ver 實際看到 v2.17.0；內容與本次部署的 site/index.html 相同，只差 CRLF 換行）
  - (5) /lamp/ 回 200 且頁尾是 v3.8.0（或更新）、不可有 /lampstand/collect 連結；指定檔案都回 200；各 API 與轉址：通過（/lamp/ HTTP 200，頁尾 `<small id=ver>v3.8.0`（部署前線上是 v3.7.14），頁面內 /lampstand/collect 出現 0 次，內容與本次部署的 site/lamp/index.html 相同，只差 CRLF 換行。/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/siege.js、/lamp/qr.js、/people/giant.glb、/people/moves.glb、/lamp/loot.js、/lamp/steady.js、/lamp/foe-big.webp、/lamp/foe-shadow.webp、/lampstand/hall-puli、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 皆 HTTP 200。部署前 /api/lamp/state HTTP 200 JSON，halls 為 `{"120.24197,22.98821":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"120.297394981746,22.628344005266":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"120.5876496,24.180412":{"v":2,"p":1,"n":2,"xp":63,"lamps":2},"120.7211101,24.1702562":{"v":1,"p":0,"n":1,"xp":30,"lamps":1},"121.451714980161,25.165837996251":{"v":0,"p":3,"n":3,"xp":69,"lamps":2},"121.473349929542,25.131608147701":{"v":2,"p":0,"n":1,"xp":40,"lamps":1},"121.484415969571,25.087385017":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.484877980074,25.076484016644":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.495282017391,25.062648009072":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.499894075794,25.021658448978":{"v":1,"p":0,"n":1,"xp":30,"lamps":1},"121.516228980159,25.007630998738":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.520103095807,25.051359974337":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.530561196399,25.026863778488":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.558796643074,25.032822850641":{"v":0,"p":1,"n":1,"xp":23,"lamps":1}}`；部署後 HTTP 200 JSON，halls 完全相同，會所編號未變，打卡數合計 v 6、p 13、n 17、xp 439、lamps 16，都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 55 個點，km 1.54。/api/lamp/siege HTTP 200 JSON，鍵含 now、off、foes、life。未登入 /api/lamp/siege/me、/api/lamp/admin/siege、/api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401 `{"error":"unauthorized"}`。/lampstand/ HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/；/lampstand/collect HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/?bag=1。未登入 POST /api/lamp/spin（同源、JSON）HTTP 401 `{"error":"unauthorized"}`。/lampstand/gallery HTTP 200。/lamp/admin HTTP 200；未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews、/api/lamp/admin/siege、/api/lamp/admin/pals、/api/lamp/admin/odd 皆 HTTP 401，POST /api/lamp/admin/drop HTTP 401，皆 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
  - (7) 帶 Origin: https://example.com 的 POST /api/lamp/spin 回 403；/data/p/base.json 的 Cache-Control 只有一組 max-age、沒有 no-cache：通過（HTTP 403，內容 `{"error":"bad_origin"}`；Cache-Control 實際為 `public, max-age=3600, stale-while-revalidate=86400`，只有一組 max-age，沒有 no-cache）
  - (8) 同一來源一分鐘內查 /api/lamp/route 超過 20 條不同路線時回 429：通過（依任務不實測 429，以免佔用公開服務；只確認一條路線查得到：HTTP 200，JSON 有 line）
  - (9) main 的 functions/ 裏搜尋不到站長的信箱，部署後 D1 的 users 資料不變：通過（functions/ 共 22 個檔案，搜尋 gmail.com、isaiah、overcomer@ 與信箱格式皆 0 次。D1 bible-timemap-db 的 users 以唯讀 SELECT 部署前後各取一次：筆數 15 → 15，revoked_at 有值 0 → 0，整表內容雜湊 8ebc7987ac927aaab6c93c948fe7149775afa58b45f2ba115d6c72a99f80399b 前後相同，資料不變）
  - (10) /lamp/ 的內容含 id=brand，/lamp/social.js 含 lampstand.tw.mine，/lampstand/hall-ui.js 回 200，/lampstand/hall-donghai 和 /lampstand/hall-meide 的內容都含 hall-ui.js，/lamp/?model=hall-donghai 回 200：通過（/lamp/ 含 id=brand；/lamp/social.js HTTP 200 且含 lampstand.tw.mine；/lampstand/hall-ui.js HTTP 200；/lampstand/hall-donghai 與 /lampstand/hall-meide 皆 HTTP 200 且內容含 hall-ui.js；/lamp/?model=hall-donghai HTTP 200）
  - (11) 未登入 POST /api/lamp/log 回 401、GET /api/lamp/admin/odd 回 401，/lamp/social.js 含 too_far：通過（未登入 POST /api/lamp/log HTTP 401 `{"error":"unauthorized"}`；未登入 GET /api/lamp/admin/odd HTTP 401 `{"error":"unauthorized"}`；/lamp/social.js 含 too_far）
  - (12) /lampstand/hall-film.js、/lampstand/mp4-muxer.js、/lampstand/og/preview-donghai.jpg（image/jpeg）都回 200，/lampstand/hall-donghai 的 og:image 是 og/preview-donghai.jpg，CSP 含 media-src：通過（/lampstand/hall-film.js HTTP 200 application/javascript；/lampstand/mp4-muxer.js HTTP 200 application/javascript；/lampstand/og/preview-donghai.jpg HTTP 200 image/jpeg。/lampstand/hall-donghai 的 og:image 實際為 `https://bible-timemap.pages.dev/lampstand/og/preview-donghai.jpg?v=31`，路徑是 og/preview-donghai.jpg。該頁 CSP 含 `media-src 'self' blob:`）
  - (13) /lamp/pack.json、/lamp/pack.js、/lamp/near.js、/lamp/dem.js 都回 200，/lamp/ 的內容含 id=here-me 和 dem.js，/relief.js 含 VideoFrame：通過（四個檔案皆 HTTP 200；/lamp/ 含 id=here-me 與 dem.js；/relief.js HTTP 200 且含 VideoFrame）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。沒有實測 /api/lamp/route 的 429，因為任務寫明不用真的測。以 git archive 取出 60f7e1b 完整樹到 /tmp/btm-0102-03/deploy，site/ 共 2197 個檔案，含 index.html，functions/ 共 22 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。使用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-0102-02 部署正式站（Production）
- 狀態：完成
- 開始時間：2027-01-02T09:25:15Z
- 結束時間：2027-01-02T09:30:37Z
- 部署的提交：5fba16a（main 在指定提交 2d663f0 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 2d663f0 相同）
- 部署環境與編號：Production，c28b202d-2370-433b-a5c7-e5bb9891827c，https://c28b202d.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 efe23c63-66e6-4746-a541-18cfdb723423（https://efe23c63.bible-timemap.pages.dev，來源 2dcabd6），不是最近一次紀錄的 936fe2f0；部署前線上首頁、scene.js、app.js、boot.js、/lamp/、/lamp/social.js、/lamp/game.js、/lamp/scene3d.min.js、/lamp/sw.js 與 2dcabd6 內容相同（只差 CRLF 換行），2dcabd6 已在 main 裏，沒有會被蓋掉而 repo 沒有的程式；未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`）
  - (2) /app.js 內含 2.16.0：通過（HTTP 200，實際看到 `const VERSION = '2.16.0'`）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/dem/6/38/25.webp、/fonts/fonts.css、/data/p/base.json、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明轉址是正常的）
  - (4) 首頁 200 且頁面版本是 v2.16.0：通過（HTTP 200，#ver 實際看到 v2.16.0；內容與本次部署的 site/index.html 相同）
  - (5) /lamp/ 回 200 且頁尾是 v3.7.0、不可有 /lampstand/collect 連結；指定檔案都回 200；各 API 與轉址：通過（/lamp/ HTTP 200，頁尾 `<small id=ver>v3.7.0`（部署前線上是 v3.6.65），頁面內 /lampstand/collect 出現 0 次，內容與本次部署的 site/lamp/index.html 相同。/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/siege.js、/lamp/qr.js、/people/giant.glb、/people/moves.glb、/lamp/loot.js、/lamp/steady.js、/lamp/foe-big.webp、/lamp/foe-shadow.webp、/lampstand/hall-puli、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 皆 HTTP 200。部署前 /api/lamp/state HTTP 200 JSON，halls 為 `{"120.24197,22.98821":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"120.297394981746,22.628344005266":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"120.5876496,24.180412":{"v":2,"p":1,"n":2,"xp":63,"lamps":2},"120.7211101,24.1702562":{"v":1,"p":0,"n":1,"xp":30,"lamps":1},"121.451714980161,25.165837996251":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.473349929542,25.131608147701":{"v":2,"p":0,"n":1,"xp":40,"lamps":1},"121.484415969571,25.087385017":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.484877980074,25.076484016644":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.495282017391,25.062648009072":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.516228980159,25.007630998738":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.520103095807,25.051359974337":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.530561196399,25.026863778488":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.558796643074,25.032822850641":{"v":0,"p":1,"n":1,"xp":23,"lamps":1}}`；部署後 HTTP 200 JSON，halls 完全相同，會所編號未變，打卡數 v、p、n、xp、lamps 都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 55 個點，km 1.54。/api/lamp/siege HTTP 200 JSON，鍵含 now、off、foes、life。未登入 /api/lamp/siege/me、/api/lamp/admin/siege、/api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401 `{"error":"unauthorized"}`。/lampstand/ HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/；/lampstand/collect HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/?bag=1。未登入 POST /api/lamp/spin（同源、JSON）HTTP 401 `{"error":"unauthorized"}`。/lampstand/gallery HTTP 200。/lamp/admin HTTP 200；未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews、/api/lamp/admin/siege、/api/lamp/admin/pals、/api/lamp/admin/odd 皆 HTTP 401，POST /api/lamp/admin/drop HTTP 401，皆 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
  - (7) 帶 Origin: https://example.com 的 POST /api/lamp/spin 回 403；/data/p/base.json 的 Cache-Control 只有一組 max-age、沒有 no-cache：通過（HTTP 403，內容 `{"error":"bad_origin"}`；Cache-Control 實際為 `public, max-age=3600, stale-while-revalidate=86400`，只有一組 max-age，沒有 no-cache）
  - (8) 同一來源一分鐘內查 /api/lamp/route 超過 20 條不同路線時回 429：通過（依任務不實測 429，以免佔用公開服務；只確認一條路線查得到：HTTP 200，JSON 有 line）
  - (9) main 的 functions/ 裏搜尋不到站長的信箱，部署後 D1 的 users 資料不變：通過（functions/ 共 22 個檔案，搜尋 gmail.com、isaiah、overcomer@ 與信箱格式皆 0 次。D1 bible-timemap-db 的 users 以唯讀 SELECT 部署前後各取一次：筆數 13 → 13，revoked_at 有值 0 → 0，整表內容雜湊 fff4313495388f68ba32af02c9e198f7dad6a5e7d2481b68d4520d276ce1088d 前後相同，資料不變）
  - (10) /lamp/ 的內容含 id=brand，/lamp/social.js 含 lampstand.tw.mine，/lampstand/hall-ui.js 回 200，/lampstand/hall-donghai 和 /lampstand/hall-meide 的內容都含 hall-ui.js，/lamp/?model=hall-donghai 回 200：通過（/lamp/ 含 id=brand；/lamp/social.js HTTP 200 且含 lampstand.tw.mine；/lampstand/hall-ui.js HTTP 200；/lampstand/hall-donghai 與 /lampstand/hall-meide 皆 HTTP 200 且內容含 hall-ui.js；/lamp/?model=hall-donghai HTTP 200）
  - (11) 未登入 POST /api/lamp/log 回 401、GET /api/lamp/admin/odd 回 401，/lamp/social.js 含 too_far：通過（未登入 POST /api/lamp/log HTTP 401 `{"error":"unauthorized"}`；未登入 GET /api/lamp/admin/odd HTTP 401 `{"error":"unauthorized"}`；/lamp/social.js 含 too_far）
  - (12) /lampstand/hall-film.js、/lampstand/mp4-muxer.js、/lampstand/og/preview-donghai.jpg（image/jpeg）都回 200，/lampstand/hall-donghai 的 og:image 是 og/preview-donghai.jpg，CSP 含 media-src：通過（/lampstand/hall-film.js HTTP 200 application/javascript；/lampstand/mp4-muxer.js HTTP 200 application/javascript；/lampstand/og/preview-donghai.jpg HTTP 200 image/jpeg。/lampstand/hall-donghai 的 og:image 實際為 `https://bible-timemap.pages.dev/lampstand/og/preview-donghai.jpg?v=31`，路徑是 og/preview-donghai.jpg。該頁 CSP 含 `media-src 'self' blob:`）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。沒有實測 /api/lamp/route 的 429，因為任務寫明不用真的測。以 git archive 取出 5fba16a 完整樹到 /tmp/btm-0102-02-deploy，site/ 共 2123 個檔案，含 index.html，functions/ 共 22 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true 成功，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-0102-01 部署正式站（Production）
- 狀態：完成
- 開始時間：2027-01-01T21:36:43Z
- 結束時間：2027-01-01T21:40:13Z
- 部署的提交：b8c4497（main 在指定提交 233059a 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 233059a 相同）
- 部署環境與編號：Production，78ec4ed0-f6d3-4eda-9ee1-d03db5682d14，https://78ec4ed0.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 ca5dea5a-4060-498f-a3bd-f12e4fd3ecfe（https://ca5dea5a.bible-timemap.pages.dev，來源 4803e97），不是最近一次紀錄的 936fe2f0；部署前線上首頁、scene.js、app.js、/lamp/、/lamp/social.js、/lamp/game.js、/lamp/scene3d.min.js、/lamp/sw.js、/boot.js 與 4803e97 內容相同（只差 CRLF 換行），4803e97 已在 main 裏，沒有會被蓋掉而 repo 沒有的程式；未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`）
  - (2) /app.js 內含 2.16.0：通過（HTTP 200，實際看到 `const VERSION = '2.16.0'`）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/dem/6/38/25.webp、/fonts/fonts.css、/data/p/base.json、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明轉址是正常的）
  - (4) 首頁 200 且頁面版本是 v2.16.0：通過（HTTP 200，#ver 實際看到 v2.16.0；內容與本次部署的 site/index.html 相同）
  - (5) /lamp/ 回 200 且頁尾是 v3.6.0、不可有 /lampstand/collect 連結；指定檔案都回 200；各 API 與轉址：通過（/lamp/ HTTP 200，頁尾 `<small id=ver>v3.6.0`（部署前線上是 v3.5.55），頁面內 /lampstand/collect 出現 0 次，內容與本次部署的 site/lamp/index.html 相同。/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/siege.js、/lamp/qr.js、/people/giant.glb、/people/moves.glb、/lamp/loot.js、/lamp/steady.js、/lamp/foe-big.webp、/lamp/foe-shadow.webp、/lampstand/hall-puli、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 皆 HTTP 200。部署前 /api/lamp/state HTTP 200 JSON，halls 為 `{"120.24197,22.98821":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"120.297394981746,22.628344005266":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"120.5876496,24.180412":{"v":2,"p":1,"n":2,"xp":63,"lamps":2},"120.7211101,24.1702562":{"v":1,"p":0,"n":1,"xp":30,"lamps":1},"121.451714980161,25.165837996251":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.473349929542,25.131608147701":{"v":1,"p":0,"n":1,"xp":30,"lamps":1},"121.484415969571,25.087385017":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.484877980074,25.076484016644":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.495282017391,25.062648009072":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.516228980159,25.007630998738":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.520103095807,25.051359974337":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.530561196399,25.026863778488":{"v":0,"p":1,"n":1,"xp":23,"lamps":1},"121.558796643074,25.032822850641":{"v":0,"p":1,"n":1,"xp":23,"lamps":1}}`；部署後 HTTP 200 JSON，halls 完全相同，會所編號未變，打卡數 v、p、n、xp、lamps 都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 55 個點，km 1.54。/api/lamp/siege HTTP 200 JSON，鍵含 now、off、foes。未登入 /api/lamp/siege/me、/api/lamp/admin/siege、/api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401 `{"error":"unauthorized"}`。/lampstand/ HTTP 302 轉到 /lamp/；/lampstand/collect HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/?bag=1。未登入 POST /api/lamp/spin（同源、JSON）HTTP 401 `{"error":"unauthorized"}`。/lampstand/gallery HTTP 200。/lamp/admin HTTP 200；未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews、/api/lamp/admin/siege、/api/lamp/admin/pals、/api/lamp/admin/odd 皆 HTTP 401，POST /api/lamp/admin/drop HTTP 401，皆 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
  - (7) 帶 Origin: https://example.com 的 POST /api/lamp/spin 回 403；/data/p/base.json 的 Cache-Control 只有一組 max-age、沒有 no-cache：通過（HTTP 403，內容 `{"error":"bad_origin"}`；Cache-Control 實際為 `public, max-age=3600, stale-while-revalidate=86400`，只有一組 max-age，沒有 no-cache）
  - (8) 同一來源一分鐘內查 /api/lamp/route 超過 20 條不同路線時回 429：通過（依任務不實測 429，以免佔用公開服務；只確認一條路線查得到：HTTP 200，JSON 有 line）
  - (9) main 的 functions/ 裏搜尋不到站長的信箱，部署後 D1 的 users 資料不變：通過（functions/ 共 22 個檔案，搜尋 gmail.com、isaiah、overcomer@ 與信箱格式皆 0 次。D1 bible-timemap-db 的 users 以唯讀 SELECT 部署前後各取一次：筆數 13 → 13，revoked_at 有值 0 → 0，整表內容雜湊 c0ff5cf14ba3db52d401daa9a9f14f8292d2750ecf5e687d77092152e1440af6 前後相同，資料不變）
  - (10) /lamp/ 的內容含 id=brand，/lamp/social.js 含 lampstand.tw.mine，/lampstand/hall-ui.js 回 200，/lampstand/hall-donghai 和 /lampstand/hall-meide 的內容都含 hall-ui.js，/lamp/?model=hall-donghai 回 200：通過（/lamp/ 含 id=brand；/lamp/social.js HTTP 200 且含 lampstand.tw.mine；/lampstand/hall-ui.js HTTP 200；/lampstand/hall-donghai 與 /lampstand/hall-meide 皆 HTTP 200 且內容含 hall-ui.js；/lamp/?model=hall-donghai HTTP 200）
  - (11) 未登入 POST /api/lamp/log 回 401、GET /api/lamp/admin/odd 回 401，/lamp/social.js 含 too_far：通過（未登入 POST /api/lamp/log HTTP 401 `{"error":"unauthorized"}`；未登入 GET /api/lamp/admin/odd HTTP 401 `{"error":"unauthorized"}`；/lamp/social.js 含 too_far）
  - (12) 只讀不改，用 oddOnes 算不合理的打卡：通過（以唯讀 SELECT 讀 lamp_log 裏 kind=visit 的列，id 用 user_id、併過的帳號用 merged_into，交給 functions/api/_lib/lamp-spot.js 的 oddOnes。visit 總筆數 4，不合理的筆數 0。沒有寫出任何人的編號、名字、會所或時間，沒有刪除或修改任何資料）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。沒有實測 /api/lamp/route 的 429，因為任務寫明不用真的測。以 git archive 取出 b8c4497 完整樹到 /tmp/btm-0102-01-deploy，site/ 共 1664 個檔案，含 index.html，functions/ 共 22 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true 成功，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-0101-05 部署正式站（Production）
- 狀態：完成
- 開始時間：2027-01-01T12:24:17Z
- 結束時間：2027-01-01T12:26:46Z
- 部署的提交：1541ca5（main 在指定提交 3691437 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 3691437 相同）
- 部署環境與編號：Production，936fe2f0-4920-4658-8401-747b9a061fdc，https://936fe2f0.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 7b5f4c74-4842-459c-8244-ab7965cb6468（https://7b5f4c74.bible-timemap.pages.dev，來源 cfcec2f），不是最近一次紀錄的 a6067ec2；部署前線上首頁、scene.js、app.js、/lamp/、lamp/halls.js、lamp/social.js 與 cfcec2f 內容相同（只差 CRLF 換行），cfcec2f 已在 main 裏，沒有會被蓋掉而 repo 沒有的程式；未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`）
  - (2) /app.js 內含 2.16.0：通過（HTTP 200，實際看到 `const VERSION = '2.16.0'`）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/dem/6/38/25.webp、/fonts/fonts.css、/data/p/base.json、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明是正常的）
  - (4) 首頁 200 且頁面版本是 v2.16.0：通過（HTTP 200，#ver 實際看到 v2.16.0；內容與本次部署的 site/index.html 相同）
  - (5) /lamp/ 回 200 且頁尾是 v3.5.2、不可有 /lampstand/collect 連結；指定檔案都回 200；各 API 與轉址：通過（/lamp/ HTTP 200，頁尾 `id=ver>v3.5.2`（部署前線上是 v3.5.1），頁面內 /lampstand/collect 出現 0 次，內容與本次部署的 site/lamp/index.html 相同。/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/siege.js、/lamp/qr.js、/people/giant.glb、/people/moves.glb、/lamp/loot.js、/lamp/steady.js、/lamp/foe-big.webp、/lamp/foe-shadow.webp、/lampstand/hall-puli、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 皆 HTTP 200。部署前 /api/lamp/state HTTP 200 JSON，halls 為 `{"120.5876496,24.180412":{"v":2,"p":1,"n":2,"xp":63,"lamps":2},"120.7211101,24.1702562":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}}`；部署後 HTTP 200 JSON，halls 完全相同，會所編號未變，打卡數 v、p、n、xp、lamps 都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 55 個點，km 1.54。/api/lamp/siege HTTP 200 JSON，鍵為 now、off、foes、life。未登入 /api/lamp/siege/me、/api/lamp/admin/siege、/api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401 `{"error":"unauthorized"}`。/lampstand/ HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/；/lampstand/collect HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/?bag=1。未登入 POST /api/lamp/spin（同源、JSON）HTTP 401 `{"error":"unauthorized"}`。/lampstand/gallery HTTP 200。/lamp/admin HTTP 200；未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews、/api/lamp/admin/siege、/api/lamp/admin/pals 皆 HTTP 401，POST /api/lamp/admin/drop HTTP 401，皆 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
  - (7) 帶 Origin: https://example.com 的 POST /api/lamp/spin 回 403；/data/p/base.json 的 Cache-Control 只有一組 max-age、沒有 no-cache：通過（HTTP 403，內容 `{"error":"bad_origin"}`；Cache-Control 實際為 `public, max-age=3600, stale-while-revalidate=86400`，只有一組 max-age，沒有 no-cache）
  - (8) 同一來源一分鐘內查 /api/lamp/route 超過 20 條不同路線時回 429：通過（依任務不實測 429，以免佔用公開服務；只確認一條路線查得到：HTTP 200，JSON 有 line）
  - (9) main 的 functions/ 裏搜尋不到站長的信箱，部署後 D1 的 users 資料不變：通過（functions/ 搜尋 gmail.com、isaiah、overcomer@ 皆無結果。部署前 users 11 筆，sha256 8d545f9e258810914f5a12d7c96b3d3ba1546f4dcc373efe9c6a033e4e943f09；部署後仍 11 筆，雜湊相同，資料不變）
  - (10) /lamp/ 的內容含 id=brand，/lamp/social.js 含 lampstand.tw.mine，/lampstand/hall-ui.js 回 200，/lampstand/hall-donghai 和 /lampstand/hall-meide 的內容都含 hall-ui.js，/lamp/?model=hall-donghai 回 200：通過（/lamp/ 含 id=brand；/lamp/social.js HTTP 200 且含 lampstand.tw.mine；/lampstand/hall-ui.js HTTP 200；/lampstand/hall-donghai 與 /lampstand/hall-meide 皆 HTTP 200 且內容含 hall-ui.js；/lamp/?model=hall-donghai HTTP 200）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。沒有實測 /api/lamp/route 的 429，因為任務寫明不用真的測。以 git archive 取出 1541ca5 完整樹到 /tmp/btm-0101-05-deploy，site/ 共 1457 個檔案，含 index.html，functions/ 共 21 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true 成功，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-0101-04 部署正式站（Production）
- 狀態：完成
- 開始時間：2027-01-01T12:04:23Z
- 結束時間：2027-01-01T12:08:22Z
- 部署的提交：6f24657（main 在指定提交 54cebcb 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 54cebcb 相同）
- 部署環境與編號：Production，a6067ec2-352c-4bfe-a5b9-5d1acc36fa92，https://a6067ec2.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 4710b5a7-fd86-457b-a982-49b0f35e64a2（https://4710b5a7.bible-timemap.pages.dev，來源 ae15765），不是最近一次紀錄的 ff666894；部署前線上 scene.js、app.js、首頁與 /lamp/ 與 ae15765 內容相同（只差 CRLF 換行），ae15765 已在 main 裏，沒有會被蓋掉而 repo 沒有的程式；未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`）
  - (2) /app.js 內含 2.16.0：通過（HTTP 200，實際看到 `const VERSION = '2.16.0'`）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/dem/6/38/25.webp、/fonts/fonts.css、/data/p/base.json、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明是正常的）
  - (4) 首頁 200 且頁面版本是 v2.16.0：通過（HTTP 200，#ver 實際看到 v2.16.0）
  - (5) /lamp/ 回 200 且頁尾是 v3.5.0、不可有 /lampstand/collect 連結；指定檔案都回 200；各 API 與轉址：通過（/lamp/ HTTP 200，頁尾 `id=ver>v3.5.0`（部署前線上是 v3.4.11），頁面內 /lampstand/collect 出現 0 次。/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/siege.js、/lamp/qr.js、/people/giant.glb、/people/moves.glb、/lamp/loot.js、/lamp/steady.js、/lamp/foe-big.webp、/lamp/foe-shadow.webp、/lampstand/hall-puli、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 皆 HTTP 200。部署前 /api/lamp/state HTTP 200 JSON，halls 為 `{"120.5876496,24.180412":{"v":2,"p":1,"n":2,"xp":63,"lamps":2},"120.7211101,24.1702562":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}}`；部署後 HTTP 200 JSON，halls 完全相同，會所編號未變，打卡數 v、p、n、xp、lamps 都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 55 個點，km 1.54。/api/lamp/siege HTTP 200 JSON，鍵為 now、off、foes、life。未登入 /api/lamp/siege/me、/api/lamp/admin/siege、/api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401 `{"error":"unauthorized"}`。/lampstand/ HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/；/lampstand/collect HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/?bag=1。未登入 POST /api/lamp/spin（同源、JSON）HTTP 401 `{"error":"unauthorized"}`。/lampstand/gallery HTTP 200。/lamp/admin HTTP 200；未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews、/api/lamp/admin/siege、/api/lamp/admin/pals 皆 HTTP 401，POST /api/lamp/admin/drop HTTP 401，皆 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET 與 PUT /api/scene/save 皆 HTTP 401 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
  - (7) 帶 Origin: https://example.com 的 POST /api/lamp/spin 回 403；/data/p/base.json 的 Cache-Control 只有一組 max-age、沒有 no-cache：通過（HTTP 403 `{"error":"bad_origin"}`；Cache-Control 實際是 `public, max-age=3600, stale-while-revalidate=86400`，只有一個 Cache-Control 標頭，沒有 no-cache）
  - (8) /api/lamp/route 一條路線查得到：通過（同 (5)，HTTP 200 且有 line；依任務指示沒有實測超過 20 條的 429）
  - (9) main 的 functions/ 裏搜尋不到站長的信箱，部署後 D1 的 users 資料不變：通過（functions/ 共 21 個檔案，以信箱格式搜尋到 0 次。D1 bible-timemap-db 的 users 以唯讀 SELECT 部署前後各取一次：筆數 11 → 11，revoked_at 有值 0 → 0，整表內容雜湊 8d545f9e25881091 → 8d545f9e25881091，完全相同）
  - (10) /lampstand/hall-ui.js 回 200，/lampstand/hall-donghai 和 /lampstand/hall-meide 的內容都含 hall-ui.js，/lamp/?model=hall-donghai 回 200：通過（/lampstand/hall-ui.js HTTP 200；/lampstand/hall-donghai HTTP 200 且含 hall-ui.js 1 次；/lampstand/hall-meide HTTP 200 且含 hall-ui.js 1 次；/lamp/?model=hall-donghai HTTP 200）
- 沒做的事與原因：沒有改環境變數與綁定，沒有套用 migrations，沒有寫入 D1。沒有回滾，因為首頁與登入檢查都通過。沒有實測 (8) 的 429，任務註明不用測以免佔用公開服務。以 git archive 取出 6f24657 完整樹到 /tmp/btm-0101-04-deploy，site/ 共 1455 個檔案，含 index.html，functions/ 共 21 個檔案在部署目錄根旁，未用 rsync；從該目錄根使用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true（另加 --commit-hash 標上 6f24657），輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-0101-03 部署正式站（Production）
- 狀態：完成
- 開始時間：2027-01-01T10:22:18Z
- 結束時間：2027-01-01T10:29:08Z
- 部署的提交：9780032（main 在指定提交 211a0f0 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 211a0f0 相同）
- 部署環境與編號：Production，ff666894-399e-4037-a8e3-75c91c50f2be，https://ff666894.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 fe4fc50c-ec5e-4378-a86e-c0ac0700f142（https://fe4fc50c.bible-timemap.pages.dev，來源 d236dd0），不是最近一次紀錄的 bbee3814；部署前比對過線上 scene.js、lamp/halls.js 與 d236dd0 內容相同（只差換行符號），d236dd0 已在 main 裏，沒有會被蓋掉而 repo 沒有的程式；未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`）
  - (2) /app.js 內含 2.16.0：通過（HTTP 200，實際看到 `const VERSION = '2.16.0'`；部署前線上是 2.15.1）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/dem/6/38/25.webp、/fonts/fonts.css、/data/p/base.json、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明是正常的）
  - (4) 首頁 200 且頁面版本是 v2.16.0：通過（HTTP 200，#ver 實際看到 v2.16.0；部署前線上是 v2.15.1）
  - (5) /lamp/ 回 200 且頁尾是 v3.4.0、不可有 /lampstand/collect 連結；指定檔案都回 200；各 API 與轉址：通過（/lamp/ HTTP 200，頁尾 `id=ver>v3.4.0`（部署前線上是 v3.3.37），頁面內 /lampstand/collect 出現 0 次。/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/siege.js、/lamp/qr.js、/people/giant.glb、/people/moves.glb、/lamp/loot.js、/lamp/steady.js、/lamp/foe-big.webp、/lamp/foe-shadow.webp、/lampstand/hall-puli、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 皆 HTTP 200。部署前 /api/lamp/state HTTP 200 JSON，halls 為 `{"120.5876496,24.180412":{"v":2,"p":1,"n":2,"xp":63,"lamps":2},"120.7211101,24.1702562":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}}`；部署後 HTTP 200 JSON，halls 完全相同，會所編號未變，打卡數 v、p、n、xp、lamps 都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 55 個點，km 1.54。/api/lamp/siege HTTP 200 JSON，鍵為 now、off、foes、life。未登入 /api/lamp/siege/me、/api/lamp/admin/siege、/api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401 `{"error":"unauthorized"}`。/lampstand/ HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/；/lampstand/collect HTTP 302 轉到 https://bible-timemap.pages.dev/lamp/?bag=1。未登入 POST /api/lamp/spin（同源、JSON）HTTP 401 `{"error":"unauthorized"}`。/lampstand/gallery HTTP 200。/lamp/admin HTTP 200；未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews 皆 HTTP 401，POST /api/lamp/admin/drop HTTP 401，皆 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET 與 PUT /api/scene/save 皆 HTTP 401 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
  - (7) 帶 Origin: https://example.com 的 POST /api/lamp/spin 回 403；/data/p/base.json 的 Cache-Control 只有一組 max-age、沒有 no-cache：通過（HTTP 403 `{"error":"bad_origin"}`；Cache-Control 實際是 `public, max-age=3600, stale-while-revalidate=86400`，只有一個 Cache-Control 標頭）
  - (8) /api/lamp/route 一條路線查得到：通過（同 (5)，HTTP 200 且有 line；依任務指示沒有實測超過 20 條的 429）
  - (9) main 的 functions/ 裏搜尋不到站長的信箱，部署後 D1 的 users 資料不變：通過（藉着 functions/api/_lib/owner.js 的指紋比對確認所搜尋的信箱就是站長的信箱；functions/ 共 21 個檔案，搜尋到 0 次，原文不記在此。D1 bible-timemap-db 的 users 以唯讀 SELECT 部署前後各取一次：筆數 11 → 11，revoked 0 → 0，整表內容雜湊 dbcf7765dfedc27a → dbcf7765dfedc27a，完全相同）
- 沒做的事與原因：沒有改環境變數與綁定，沒有套用 migrations，沒有寫入 D1（任務禁止）。沒有回滾，因為首頁與登入檢查都通過。沒有實測 (8) 的 429，任務註明不用測以免佔用公開服務。以 git archive 取出 9780032 完整樹到 /tmp/btm-0101-03/deploy，site/ 共 1438 個檔案，含 index.html，functions/ 共 21 個檔案在部署目錄根旁，未用 rsync；從該目錄根使用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true（另加 --commit-hash 標上 9780032），輸出有 Uploading Functions bundle。npx wrangler 因 /node_modules/.cache 權限問題不能用，所以改用上述 wrangler 並把快取指到 /tmp。
- 需要站長處理的事：部署前一小時內正式站約每 8～10 分鐘就有一次新部署（最近一次 fe4fc50c 來源 d236dd0，從 CRLF 換行的工作目錄部署），若有其他自動部署仍在從較舊的提交部署，可能會把這次的 v2.16.0／v3.4.0 蓋回去，請確認是否需要停掉。

## BTM-0101-02 部署正式站（Production）
- 狀態：完成
- 開始時間：2027-01-01T02:13:41Z
- 結束時間：2027-01-01T02:17:06Z
- 部署的提交：72e974e（main 在指定提交 f46a975 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 f46a975 相同）
- 部署環境與編號：Production，bbee3814-cce6-4161-95c5-e0a8658ec690，https://bbee3814.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 493d7743-9876-46f7-a130-2da03de7445b（https://493d7743.bible-timemap.pages.dev），與最近一次紀錄相同；未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`，109931 bytes，內容與 repo 的 site/scene.js 一致）
  - (2) /app.js 內含 2.15.1：通過（HTTP 200，實際看到 `const VERSION = '2.15.1'`，108183 bytes，內容與 repo 的 site/app.js 一致）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200，內容與 repo 一致；/books 內容與 site/books.html 一致，/arena 內容與 site/arena.html 一致。/arena.html 回 308 轉到 /arena，任務已註明轉址到 /arena 是正常的，轉址後 /arena 為 200）
  - (4) 首頁 200 且頁面版本是 v2.15.1：通過（HTTP 200，首頁 #ver 實際看到 v2.15.1，內容與 repo 的 site/index.html 一致）
  - (5) /lamp/ 回 200 且頁尾是 v3.3，頁面不可再有 /lampstand/collect 的連結；指定 lamp 與 lampstand 檔都回 200；/api/lamp/state 回 200 的 JSON，部署前後打卡數沒有變少；/api/lamp/route 回 200 且 JSON 有 line；/api/lamp/siege 回 200 的 JSON；未登入的指定 API 回 401；/lampstand/ 回 302 轉到 /lamp/，/lampstand/collect 回 302 轉到 /lamp/?bag=1；未登入 POST /api/lamp/spin 回 401；/lampstand/gallery 回 200；/lamp/admin 回 200，未登入管理資料 API 不回資料：通過（/lamp/ HTTP 200，頁尾 `<small id=ver>v3.3</small>`，238004 bytes，與 site/lamp/index.html 一致，頁面內 /lampstand/collect 出現 0 次。/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/siege.js、/lamp/qr.js、/people/giant.glb、/people/moves.glb、/lamp/loot.js、/lamp/steady.js、/lamp/foe-big.webp、/lamp/foe-shadow.webp、/lampstand/hall-puli、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 皆 HTTP 200，其中可比對的靜態檔內容與 repo 一致，/lampstand/hall-puli 內容與 site/lampstand/hall-puli.html 一致。部署前 /api/lamp/state HTTP 200，內容 `{"range":"all","day":"2027-01-01","halls":{"120.5876496,24.180412":{"v":2,"p":1,"n":2,"xp":63,"lamps":2},"120.7211101,24.1702562":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}},"stars":{}}`。部署後 /api/lamp/state HTTP 200，內容相同。會所編號前後相同，打卡數 v、p、n、xp、lamps 都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 是 55 個點，km 為 1.54。/api/lamp/siege HTTP 200，JSON 鍵為 now、off、foes、life。未登入 /api/lamp/siege/me、/api/lamp/admin/siege、/api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401，內容 `{"error":"unauthorized"}`。/lampstand/ HTTP 302，Location 轉到 https://bible-timemap.pages.dev/lamp/。/lampstand/collect HTTP 302，Location 轉到 https://bible-timemap.pages.dev/lamp/?bag=1。未登入 POST /api/lamp/spin（同源、JSON）HTTP 401，內容 `{"error":"unauthorized"}`。/lampstand/gallery HTTP 200。/lamp/admin HTTP 200，與 site/lamp/admin.html 一致。未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews 皆 HTTP 401，內容 `{"error":"unauthorized"}`；未登入 POST /api/lamp/admin/drop HTTP 401，內容 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。沒有套用 migrations，任務沒有要求。以 git archive 取出 72e974e 完整樹到 /tmp/btm-0101-02/deploy，site/ 共 1002 個檔案，含 index.html，functions/ 共 18 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。使用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無
## BTM-0101-01 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-31T23:46:30Z
- 結束時間：2026-12-31T23:49:10Z
- 部署的提交：57ad265（main 在指定提交 beeb613 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 beeb613 相同）
- 部署環境與編號：Production，493d7743-9876-46f7-a130-2da03de7445b，https://493d7743.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 7fa3fc81-2638-4ca7-adbd-1d9cc772d500（https://7fa3fc81.bible-timemap.pages.dev），與最近一次紀錄相同；未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`，內容與 repo 的 site/scene.js 一致）
  - (2) /app.js 內含 2.15.1：通過（HTTP 200，實際看到 `const VERSION = '2.15.1'`，內容與 repo 的 site/app.js 一致）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200，內容與 repo 一致；/books 內容與 site/books.html 一致，/arena 內容與 site/arena.html 一致。/arena.html 回 308 轉到 /arena，任務已註明轉址到 /arena 是正常的，轉址後 /arena 為 200）
  - (4) 首頁 200 且頁面版本是 v2.15.1：通過（HTTP 200，首頁 #ver 實際看到 v2.15.1，內容與 repo 的 site/index.html 一致）
  - (5) /lamp/ 回 200 且頁尾是 v3.1，頁面不可再有 /lampstand/collect 的連結；指定 lamp 與 lampstand 檔都回 200；/api/lamp/state 回 200 的 JSON，部署前後打卡數沒有變少；/api/lamp/route 回 200 且 JSON 有 line；/api/lamp/siege 回 200 的 JSON；未登入的指定 API 回 401；/lampstand/ 回 302 轉到 /lamp/，/lampstand/collect 回 302 轉到 /lamp/?bag=1；未登入 POST /api/lamp/spin 回 401；/lampstand/gallery 回 200；/lamp/admin 回 200，未登入管理資料 API 不回資料：通過（/lamp/ HTTP 200，頁尾 `<small id=ver>v3.1</small>`，237177 bytes，與 site/lamp/index.html 一致，頁面內 /lampstand/collect 出現 0 次。/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/siege.js、/lamp/qr.js、/people/giant.glb、/people/moves.glb、/lamp/loot.js、/lampstand/hall-puli、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 皆 HTTP 200，其中可比對的靜態檔內容與 repo 一致，/lampstand/hall-puli 內容與 site/lampstand/hall-puli.html 一致。部署前 /api/lamp/state HTTP 200，內容 `{"range":"all","day":"2027-01-01","halls":{"120.5876496,24.180412":{"v":1,"p":1,"n":2,"xp":53,"lamps":1},"120.7211101,24.1702562":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}},"stars":{}}`。部署後 /api/lamp/state HTTP 200，內容相同。會所編號前後相同，打卡數 v、p、n、xp、lamps 都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 是 55 個點，km 為 1.54。/api/lamp/siege HTTP 200，JSON 鍵為 now、off、foes、life。未登入 /api/lamp/siege/me、/api/lamp/admin/siege、/api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401，內容 `{"error":"unauthorized"}`。/lampstand/ HTTP 302，Location 轉到 /lamp/。/lampstand/collect HTTP 302，Location 轉到 /lamp/?bag=1。未登入 POST /api/lamp/spin（同源、JSON）HTTP 401，內容 `{"error":"unauthorized"}`。/lampstand/gallery HTTP 200。/lamp/admin HTTP 200，與 site/lamp/admin.html 一致。未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews 皆 HTTP 401，內容 `{"error":"unauthorized"}`；未登入 POST /api/lamp/admin/drop HTTP 401，內容 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。沒有套用 migrations，任務沒有要求。以 git archive 取出 57ad265 完整樹到 /tmp/btm-0101-01-deploy，site/ 共 997 個檔案，含 index.html，functions/ 共 18 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true 成功，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1231-08 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-31T17:05:56Z
- 結束時間：2026-12-31T17:09:30Z
- 部署的提交：618b20b（main 在指定提交 e291a74 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 e291a74 相同）
- 部署環境與編號：Production，7fa3fc81-2638-4ca7-adbd-1d9cc772d500，https://7fa3fc81.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 2a42c1a6-360e-4f9b-861c-88cc7e62d35b（https://2a42c1a6.bible-timemap.pages.dev，來源 8aba659），不是最近一次紀錄的 754b98d2-eebf-4607-98e7-469c277e9208；未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`，109931 bytes，內容與 repo 的 site/scene.js 一致）
  - (2) /app.js 內含 2.15.1：通過（HTTP 200，實際看到 `const VERSION = '2.15.1'`，108183 bytes，內容與 repo 的 site/app.js 一致）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200，內容與 repo 一致；/books 內容與 site/books.html 一致，/arena 內容與 site/arena.html 一致。/arena.html 回 308 轉到 /arena，任務已註明轉址到 /arena 是正常的，轉址後 /arena 為 200）
  - (4) 首頁 200 且頁面版本是 v2.15.1：通過（HTTP 200，首頁 #ver 實際看到 v2.15.1，內容與 repo 的 site/index.html 一致）
  - (5) /lamp/ 回 200 且頁尾是 v3.0，頁面內含 /lampstand/collect 的連結；指定 lamp 與 lampstand 檔都回 200；/api/lamp/state 回 200 的 JSON，部署前後打卡數沒有變少；/api/lamp/route 回 200 且 JSON 有 line；/api/lamp/siege 回 200 的 JSON；未登入的指定 API 回 401；/lampstand/ 回 302 轉到 /lamp/；/lampstand/gallery 回 200；/lamp/admin 回 200，未登入管理資料 API 回 401：通過（/lamp/ HTTP 200，頁尾 `<small id=ver>v3.0</small>`，231750 bytes，與 site/lamp/index.html 一致，頁面內有 2 處 /lampstand/collect。/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/siege.js、/lamp/qr.js、/people/giant.glb、/people/moves.glb、/lampstand/collect、/lampstand/loot.js、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 皆 HTTP 200，其中可比對的靜態檔內容與 repo 一致。部署前 /api/lamp/state HTTP 200，內容 `{"range":"all","day":"2027-01-01","halls":{"120.5876496,24.180412":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}},"stars":{}}`。部署後 /api/lamp/state HTTP 200，內容相同。會所編號前後相同，打卡數 v、p、n、xp、lamps 都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 是 55 個點，km 為 1.54。/api/lamp/siege HTTP 200，JSON 鍵為 now、off、foes、life。未登入 /api/lamp/siege/me、/api/lamp/admin/siege、/api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401，內容 `{"error":"unauthorized"}`。/lampstand/ HTTP 302，Location 轉到 /lamp/。/lampstand/gallery HTTP 200。/lamp/admin HTTP 200，與 site/lamp/admin.html 一致。未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews 皆 HTTP 401，內容 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。沒有套用 migrations，任務沒有要求。以 git archive 取出 618b20b 完整樹到 /tmp/btm-1231-08，site/ 共 996 個檔案，含 index.html，functions/ 共 17 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。使用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1231-07 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-31T08:39:15Z
- 結束時間：2026-12-31T08:41:07Z
- 部署的提交：d8f5587（main 在指定提交 54717d9 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 54717d9 相同）
- 部署環境與編號：Production，754b98d2-eebf-4607-98e7-469c277e9208，https://754b98d2.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 0e0253de-f6d2-4182-8a43-f18b91004983（https://0e0253de.bible-timemap.pages.dev），與最近一次紀錄相同，未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`，109931 bytes，內容與 repo 的 site/scene.js 一致）
  - (2) /app.js 內含 2.15.1：通過（HTTP 200，實際看到 `const VERSION = '2.15.1'`，108183 bytes，內容與 repo 的 site/app.js 一致）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明轉址到 /arena 是正常的，轉址後 /arena 為 200。上述檔案內容與 repo 一致；/books 內容與 site/books.html 一致，/arena 內容與 site/arena.html 一致）
  - (4) 首頁 200 且頁面版本是 v2.15.1：通過（HTTP 200，首頁 #ver 實際看到 v2.15.1，內容與 repo 的 site/index.html 一致。部署剛完成時正式別名曾短暫仍是 v2.15.0，約半分鐘後再查已是 v2.15.1；當時部署網址 https://754b98d2.bible-timemap.pages.dev/ 已是 v2.15.1）
  - (5) /lamp/ 回 200 且頁尾是 v2.5.1；/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/route.js、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 都回 200；/api/lamp/state 回 200 的 JSON（部署前後各查一次，打卡數不可變少）；/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 回 200 且 JSON 有 line；未登入 /api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 都回 401；/lampstand/ 回 302 轉到 /lamp/，/lampstand/gallery 仍回 200；/lamp/admin 回 200，未登入時管理介面的資料 API 不可回資料（401 或 403）：通過（/lamp/ HTTP 200，頁尾 `<small id=ver>v2.5.1</small>`，226087 bytes，與 site/lamp/index.html 一致；上述 lamp 檔皆 HTTP 200 且與 repo 一致；/lamp/admin HTTP 200，與 site/lamp/admin.html 一致。部署前 /api/lamp/state HTTP 200，內容 `{"range":"all","day":"2026-12-31","halls":{"120.5876496,24.180412":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}},"stars":{}}`。部署後 /api/lamp/state HTTP 200，內容 `{"range":"all","day":"2026-12-31","halls":{"120.5876496,24.180412":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}},"stars":{}}`。會所編號前後相同，打卡數 v、p、n、xp、lamps 都沒有變少。/api/lamp/route?how=foot&p=120.68156,24.13406;120.67535,24.12473 HTTP 200，JSON 鍵為 km 與 line，line 是 55 個點。未登入 /api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401，內容 `{"error":"unauthorized"}`。/lampstand/ HTTP 302，Location 轉到 /lamp/。/lampstand/gallery HTTP 200。未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews 皆 HTTP 401，內容 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。以 git archive 取出 d8f5587 完整樹到 /tmp/btm-1231-07-deploy，site/ 共 968 個檔案，含 index.html，functions/ 共 15 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true 成功，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1231-06 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-31T07:50:30Z
- 結束時間：2026-12-31T07:51:48Z
- 部署的提交：5612851（main 在指定提交 5bfb00c 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 5bfb00c 相同）
- 部署環境與編號：Production，0e0253de-f6d2-4182-8a43-f18b91004983，https://0e0253de.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 b765fc25-8bef-47a2-8791-b1df6cc3fb33（https://b765fc25.bible-timemap.pages.dev），與最近一次紀錄相同，未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`，109931 bytes，內容與 repo 的 site/scene.js 一致）
  - (2) /app.js 內含 2.15.0：通過（HTTP 200，實際看到 `const VERSION = '2.15.0'`，108183 bytes，內容與 repo 的 site/app.js 一致）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明轉址到 /arena 是正常的，轉址後 /arena 為 200。已比對的檔案內容與 repo 一致；/books 內容與 site/books.html 一致，/arena 內容與 site/arena.html 一致）
  - (4) 首頁 200 且頁面版本是 v2.15.0：通過（HTTP 200，首頁 #ver 實際看到 v2.15.0，內容與 repo 的 site/index.html 一致）
  - (5) /lamp/ 回 200 且頁尾是 v2.4；/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/cruise.js、/lamp/friends.js、/lamp/relief/6/53/27.webp、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 都回 200；/api/lamp/state 回 200 的 JSON（部署前後各查一次，打卡數不可變少）；未登入 /api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 都回 401；/lampstand/ 回 302 轉到 /lamp/，/lampstand/gallery 仍回 200；/lamp/admin 回 200，未登入時管理介面的資料 API 不可回資料（401 或 403）：通過（/lamp/ HTTP 200，頁尾 `<small id=ver>v2.4</small>`，222995 bytes，與 site/lamp/index.html 一致；上述 lamp 檔皆 HTTP 200 且與 repo 一致；/lamp/admin HTTP 200，與 site/lamp/admin.html 一致。部署前 /api/lamp/state HTTP 200，內容 `{"range":"all","day":"2026-12-31","halls":{"120.5876496,24.180412":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}},"stars":{}}`。部署後 /api/lamp/state HTTP 200，內容 `{"range":"all","day":"2026-12-31","halls":{"120.5876496,24.180412":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}},"stars":{}}`。會所編號前後相同，打卡數 v、p、n、xp、lamps 都沒有變少。未登入 /api/lamp/me、/api/lamp/friends、/api/lamp/here、/api/lamp/admin/pals 皆 HTTP 401，內容 `{"error":"unauthorized"}`。/lampstand/ HTTP 302，Location 轉到 /lamp/。/lampstand/gallery HTTP 200。未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews 皆 HTTP 401，內容 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。以 git archive 取出 5612851 完整樹到 /tmp/btm-1231-06-deploy，site/ 共 967 個檔案，含 index.html，functions/ 共 14 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler 因 /node_modules/.cache/wrangler 權限失敗，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler 執行 pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，成功，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無


## BTM-1231-05 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-31T06:38:00Z
- 結束時間：2026-12-31T06:39:40Z
- 部署的提交：a8a93ff（main 在指定提交 78d5ede 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 78d5ede 相同）
- 部署環境與編號：Production，b765fc25-8bef-47a2-8791-b1df6cc3fb33，https://b765fc25.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標是部署前查到的正式站 75c31dd2-c0fd-42ca-94f8-40633d01f2ac（https://75c31dd2.bible-timemap.pages.dev，來源 368ed92；比紀錄中的 88955eff-c72b-409e-a24e-88c7ffa1875e 新），未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`，109931 bytes，內容與 repo 的 site/scene.js 一致）
  - (2) /app.js 內含 2.15.0：通過（HTTP 200，實際看到 `const VERSION = '2.15.0'`，108183 bytes，內容與 repo 的 site/app.js 一致）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明這是正常的，轉址後 /arena 為 200。已比對的檔案內容與 repo 一致）
  - (4) 首頁 200 且頁面版本是 v2.15.0：通過（HTTP 200，首頁 #ver 實際看到 v2.15.0，內容與 repo 的 site/index.html 一致）
  - (5) /lamp/ 回 200 且頁尾是 v2.0；/lamp/social.js、/lamp/reviews.js、/lamp/catalog.js、/lamp/scene3d.min.js、/lamp/og.jpg、/lamp/earth/0/0/0.webp 都回 200；/api/lamp/state 回 200 的 JSON；未登入 /api/lamp/me 回 401；/lampstand/ 回 302 轉到 /lamp/，/lampstand/gallery 仍回 200；/lamp/admin 回 200，未登入時管理介面的資料 API 不可回資料：通過（/lamp/ HTTP 200，頁尾 `<small id=ver>v2.0</small>`，215294 bytes，與 site/lamp/index.html 一致；上述 lamp 檔皆 HTTP 200 且與 repo 一致；/lamp/admin HTTP 200，與 site/lamp/admin.html 一致。部署前 /api/lamp/state HTTP 200，halls 為 `{"120.587518886005,24.180253881114":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}}`。部署後 /api/lamp/state HTTP 200，內容 `{"range":"all","day":"2026-12-31","halls":{"120.5876496,24.180412":{"v":1,"p":0,"n":1,"xp":30,"lamps":1}},"stars":{}}`。會所編號由 120.587518886005,24.180253881114 改成 120.5876496,24.180412，任務註明這是正常的；打卡數 v、p、n、xp、lamps 都沒有變少。未登入 /api/lamp/me HTTP 401，內容 `{"error":"unauthorized"}`。/lampstand/ HTTP 302，Location 轉到 /lamp/。/lampstand/gallery HTTP 200。未登入 /api/lamp/admin/overview、/api/lamp/admin/people、/api/lamp/admin/records、/api/lamp/admin/reviews 皆 HTTP 401，內容 `{"error":"unauthorized"}`，沒有回資料）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；未登入 PUT /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。以 git archive 取出 a8a93ff 完整樹到 /tmp/btm-1231-05-deploy，site/ 共 660 個檔案，含 index.html，functions/ 共 13 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true 成功，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無


## BTM-1231-04 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-31T04:51:06Z
- 結束時間：2026-12-31T04:52:52Z
- 部署的提交：25a0c78（main 在指定提交 2516646 之上只多了本任務的開始紀錄；site/ 與 functions/ 與 2516646 相同）
- 部署環境與編號：Production，88955eff-c72b-409e-a24e-88c7ffa1875e，https://88955eff.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標仍是部署前的正式站 c3e14151-3ac6-4c1c-89ff-6708ca4d994a（主站 2.12.1），未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`，109931 bytes，內容與 repo 的 site/scene.js 一致）
  - (2) /app.js 內含 2.14.0：通過（HTTP 200，實際看到 `const VERSION = '2.14.0'`，107391 bytes，內容與 repo 的 site/app.js 一致）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/icons/cover-w.webp、/arena 都回 200：通過（皆 HTTP 200；/arena.html 回 308 轉到 /arena，任務已註明這是正常的，轉址後 /arena 為 200。已比對的檔案內容與 repo 一致）
  - (4) 首頁 200 且頁面版本是 v2.14.0：通過（HTTP 200，首頁 #ver 實際看到 v2.14.0，內容與 repo 的 site/index.html 一致）
  - (5) /lamp/、/lamp/social.js 回 200，/api/lamp/state 回 200 的 JSON，未登入 /api/lamp/me 回 401：通過（/lamp/ HTTP 200，207660 bytes，與 site/lamp/index.html 一致；/lamp/social.js HTTP 200，與 repo 一致；/api/lamp/state HTTP 200，內容 `{"range":"all","day":"2026-12-31","halls":{}}`；未登入 /api/lamp/me HTTP 401，內容 `{"error":"unauthorized"}`）
  - (6) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save HTTP 401，內容 `{"error":"unauthorized"}`；/api/auth/google/start HTTP 302 轉到 accounts.google.com；/api/auth/line/start HTTP 302 轉到 access.line.me；/api/auth/me 回 providers.google 與 providers.line 皆 true；/api/config 回 `{"db":true,"google":true,"line":true}`；auth-admin.js 仍含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。以 git archive 取出 25a0c78 完整樹到 /tmp/btm-1231-04-deploy，site/ 共 483 個檔案，含 index.html，functions/ 共 10 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler pages deploy 失敗，錯誤為 permission error，Affected path: /node_modules/.cache/wrangler。改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1231-03 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-31T04:41:30Z
- 結束時間：2026-12-31T04:42:01Z
- 部署的提交：56965bb（部署時 main 為 5c86bf5，只多了本任務的開始紀錄；site/ 與 functions/ 與 56965bb 相同）
- 部署環境與編號：Preview 分支 scene，1cbd725d-a5a1-48ca-a037-07396a68133b，https://1cbd725d.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 420d85ce-a280-4a86-a2a7-4eb7aec3b541。正式站未動，仍是 c3e14151-3ac6-4c1c-89ff-6708ca4d994a
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`，109931 bytes，內容與 repo 的 site/scene.js 一致；部署網址 https://1cbd725d.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.26.0 試作'`）
  - (2) app.js 內含 2.14.0：通過（https://scene.bible-timemap.pages.dev/app.js HTTP 200，實際看到 `const VERSION = '2.14.0'`，107391 bytes，內容與 repo 的 site/app.js 一致；部署網址 https://1cbd725d.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.14.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1178 bytes，內容與 repo 的 site/arena.html 一致
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52819 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站。部署後正式站仍是 c3e14151-3ac6-4c1c-89ff-6708ca4d994a，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.25.0 試作'`，app.js 仍是 `const VERSION = '2.12.1'`。以 git archive 取出 5c86bf5 完整樹到 /tmp/btm-1231-03-deploy，site/ 共 483 個檔案，含 index.html，functions/ 共 10 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true 成功，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1231-02 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-31T03:14:10Z
- 結束時間：2026-12-31T03:15:22Z
- 部署的提交：130bd6b（部署時 main 為 785e148，只多了本任務的開始紀錄；site/ 與 functions/ 與 130bd6b 相同）
- 部署環境與編號：Preview 分支 scene，420d85ce-a280-4a86-a2a7-4eb7aec3b541，https://420d85ce.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 a6b07f3b-614b-48c0-ace4-7c247fb2876a。正式站未動，仍是 c3e14151-3ac6-4c1c-89ff-6708ca4d994a
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.26.0：通過（HTTP 200，實際看到 `const VERSION = '0.26.0 試作'`，109931 bytes，內容與 repo 的 site/scene.js 一致；部署網址 https://420d85ce.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.26.0 試作'`）
  - (2) app.js 內含 2.13.0：通過（https://scene.bible-timemap.pages.dev/app.js HTTP 200，實際看到 `const VERSION = '2.13.0'`，106585 bytes，內容與 repo 的 site/app.js 一致；部署網址 https://420d85ce.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.13.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1178 bytes，內容與 repo 的 site/arena.html 一致
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52819 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站。部署後正式站仍是 c3e14151-3ac6-4c1c-89ff-6708ca4d994a，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.25.0 試作'`，app.js 仍是 `const VERSION = '2.12.1'`。以 git archive 取出 785e148 完整樹到 /tmp/btm-1231-02-deploy，site/ 共 468 個檔案，含 index.html，functions/ 共 7 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true 成功，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1231-01 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-31T02:26:14Z
- 結束時間：2026-12-31T02:27:21Z
- 部署的提交：6622a32（部署時 main；site/ 與 functions/ 與 e08d296 相同，6622a32 只多了本任務的開始紀錄）
- 部署環境與編號：Production 分支 main，c3e14151-3ac6-4c1c-89ff-6708ca4d994a，https://c3e14151.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標為任務指定的 3b64da34-0574-45db-bfc2-87ee58d6e734（主站 2.10.2）；部署前正式站最新一筆是 40122bc1-85cc-46c4-aef2-f63340284bc4，其 scene.js、app.js、boot.js、auth-admin.js 與 3b64da34 及當時正式別名內容相同，仍是 scene 0.23.0、主站 2.10.2。未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.25.0：通過（HTTP 200，實際看到 `const VERSION = '0.25.0 試作'`，106641 bytes，內容與 repo 的 site/scene.js 一致；部署網址 https://c3e14151.bible-timemap.pages.dev/scene.js 同樣 HTTP 200）
  - (2) /app.js 內含 2.12.1：通過（HTTP 200，實際看到 `const VERSION = '2.12.1'`，105837 bytes，內容與 repo 的 site/app.js 一致；部署網址同樣 HTTP 200）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/books、/data/books.json、/data/bk/1971.json、/art.css、/icons/cover-w.webp、/arena 都回 200：通過（/boot.js 200，24423 bytes；/offline.json 200，21701 bytes；/arena-more.js 200，30596 bytes；/rules/people.js 200，40087 bytes；/people/moses.glb 200，model/gltf-binary，615504 bytes；/books 200，1486 bytes，內容與 site/books.html 一致；/data/books.json 200，253155 bytes；/data/bk/1971.json 200，12479 bytes；/art.css 200，text/css，10763 bytes；/icons/cover-w.webp 200，image/webp，111518 bytes；/arena 200，1178 bytes，內容與 site/arena.html 一致。以上皆與 repo 的 site/ 一致。/arena.html 回 HTTP 308 轉到 /arena，任務註明這是正常的）
  - (4) 首頁 200 且頁面版本是 v2.12.1：通過（HTTP 200，9153 bytes，頁面版本實際看到 v2.12.1，內容與 repo 的 site/index.html 一致）
  - (5) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`；GET /api/config 回 HTTP 200，內容 `{"db":true,"google":true,"line":true}`；首頁載入 auth-admin.js，該檔含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
- 沒做的事與原因：未回滾，因為首頁與登入檢查都通過。未改環境變數與綁定。以 git archive 取出 6622a32 完整樹到 /tmp/btm-1231-01-deploy，site/ 共 462 個檔案，含 index.html，functions/ 共 7 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。指令寫的是 npx wrangler，實際改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1230-04 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-30T15:43:11Z
- 結束時間：2026-12-30T15:44:12Z
- 部署的提交：2e70217（部署時 main 為 19051fd，只多了本任務的開始紀錄；site/ 與 functions/ 與 2e70217 相同）
- 部署環境與編號：Preview 分支 scene，a6b07f3b-614b-48c0-ace4-7c247fb2876a，https://a6b07f3b.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 836fa4c7-f927-4fe8-9636-de45d558dc76。正式站未動，仍是 3b64da34-0574-45db-bfc2-87ee58d6e734
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.25.0：通過（HTTP 200，實際看到 `const VERSION = '0.25.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://a6b07f3b.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.25.0 試作'`）
  - (2) app.js 內含 2.12.1：通過（https://scene.bible-timemap.pages.dev/app.js HTTP 200，實際看到 `const VERSION = '2.12.1'`，內容與 repo 的 site/app.js 一致；部署網址 https://a6b07f3b.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.12.1'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，內容與 repo 的 site/arena.html 一致
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52819 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站。部署後正式站仍是 3b64da34-0574-45db-bfc2-87ee58d6e734，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.23.0 試作'`，app.js 仍是 `const VERSION = '2.10.2'`。以 git archive 取出 19051fd 完整樹到 /tmp/btm-1230-04，site/ 共 462 個檔案，含 index.html，functions/ 共 7 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true 成功，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200。若要 /arena.html 直接回 200，需要站長決定是否調整。


## BTM-1230-03 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-30T15:25:30Z
- 結束時間：2026-12-30T15:26:56Z
- 部署的提交：47b112a（部署時 main 為 bb48f99，只多了本任務的開始紀錄；site/ 與 functions/ 與 47b112a 相同）
- 部署環境與編號：Preview 分支 scene，836fa4c7-f927-4fe8-9636-de45d558dc76，https://836fa4c7.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 55983409-92d2-4f88-b002-dee3f669879f。正式站未動，仍是 3b64da34-0574-45db-bfc2-87ee58d6e734
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.25.0：通過（HTTP 200，實際看到 `const VERSION = '0.25.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://836fa4c7.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.25.0 試作'`）
  - (2) app.js 內含 2.12.0：通過（https://scene.bible-timemap.pages.dev/app.js HTTP 200，複查實際看到 `const VERSION = '2.12.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://836fa4c7.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.12.0'`。部署後第一次讀別名曾看到 `const VERSION = '2.11.0'`，稍後複查已是 2.12.0）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1178 bytes，內容與 repo 的 site/arena.html 一致
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52819 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站。部署後正式站仍是 3b64da34-0574-45db-bfc2-87ee58d6e734，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.23.0 試作'`，app.js 仍是 `const VERSION = '2.10.2'`。以 git archive 取出 bb48f99 完整樹到 /tmp/btm-1230-03，site/ 共 462 個檔案，含 index.html，functions/ 共 7 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler 失敗，錯誤為 permission error，Affected path: /node_modules/.cache/wrangler。改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1230-02 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-30T08:28:30Z
- 結束時間：2026-12-30T08:29:01Z
- 部署的提交：7de7918（部署時 main 為 2a88b78，只多了本任務的開始紀錄；site/ 與 functions/ 與 7de7918 相同）
- 部署環境與編號：Preview 分支 scene，55983409-92d2-4f88-b002-dee3f669879f，https://55983409.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 5d039b1b-6da0-4781-ac56-3662a564d7c6。正式站未動，仍是 3b80a578-6f2a-4d55-90c3-a2056b933e86
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.24.0：通過（HTTP 200，實際看到 `const VERSION = '0.24.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://55983409.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.24.0 試作'`）
  - (2) app.js 內含 2.11.0：通過（https://scene.bible-timemap.pages.dev/app.js HTTP 200，實際看到 `const VERSION = '2.11.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://55983409.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.11.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1178 bytes
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52819 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站。部署後正式站仍是 3b80a578-6f2a-4d55-90c3-a2056b933e86，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.23.0 試作'`，app.js 仍是 `const VERSION = '2.10.2'`。以 git archive 取出 2a88b78 完整樹到 /tmp/btm-1230-02，site/ 共 409 個檔案，含 index.html，functions/ 共 7 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler 失敗，錯誤為 permission error，Affected path: /node_modules/.cache/wrangler。改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1230-01 部署預覽站（不要動正式站）
- 狀態：失敗
- 開始時間：2026-12-30T08:17:18Z
- 結束時間：2026-12-30T08:20:00Z
- 部署的提交：未部署。任務指定 main 96c6455 或更新；當時 main 為 96c6455，其後 main 只多了本任務的開始紀錄 de1ab77。96c6455 的 site/scene.js 是 `const VERSION = '0.23.0 試作'`，site/app.js 是 `const VERSION = '2.10.2'`，repo 內沒有 0.24.0 或 2.11.0
- 部署環境與編號：未部署 Preview 分支 scene，也沒有動正式站。當時最新預覽仍是 5d039b1b-6da0-4781-ac56-3662a564d7c6（分支 scene，https://scene.bible-timemap.pages.dev）。當時最新正式部署是 3b80a578-6f2a-4d55-90c3-a2056b933e86（分支 main）
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.24.0：不通過＋實際看到 HTTP 200，`const VERSION = '0.23.0 試作'`
  - (2) app.js 內含 2.11.0：不通過＋實際看到 https://scene.bible-timemap.pages.dev/app.js HTTP 200，`const VERSION = '2.10.0'`
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後回 HTTP 200，1178 bytes
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json）
- 沒做的事與原因：沒有執行 `npx wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true`。原因是版本不符：任務要求部署後預覽站 scene.js 內含 0.24.0、app.js 內含 2.11.0，但指定的 main 96c6455 及其後的 main 都沒有這兩個版本，所有遠端分支也找不到 0.24.0 或 2.11.0。若照 96c6455 部署預覽站，預覽站不可能出現這兩個版本，而且會把目前預覽站的 app.js 從 2.10.0 換成 2.10.2。沒有動正式站。正式站 https://bible-timemap.pages.dev/scene.js 是 `const VERSION = '0.23.0 試作'`，app.js 是 `const VERSION = '2.10.2'`。
- 需要站長處理的事：請確認要部署的提交是否已推上 main。若 0.24.0／2.11.0 還沒推上，請推上後再下一次部署指令。若確定就是要部署 96c6455（場景 0.23.0、主站 2.10.2）到預覽分支 scene，請再明確指示，因為部署後上述版本檢查仍會不通過。

## BTM-1229-07 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-29T03:10:24Z
- 結束時間：2026-12-29T03:12:27Z
- 部署的提交：4f478d7（部署時 main 為 094905f，只多了本任務的開始紀錄；site/ 與 functions/ 與 4f478d7 相同）
- 部署環境與編號：Preview 分支 scene，5d039b1b-6da0-4781-ac56-3662a564d7c6，https://5d039b1b.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 5ce03bde-cde9-47a9-acd4-2f672411c0f1
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.23.0：通過（HTTP 200，實際看到 `const VERSION = '0.23.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://5d039b1b.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.23.0 試作'`）
  - (2) app.js 內含 2.10.0：通過（HTTP 200，重讀後實際看到 `const VERSION = '2.10.0'`，內容與 repo 的 site/app.js 一致。別名剛部署完的第一次讀取仍是 `const VERSION = '2.9.0'`，稍後重讀已是 2.10.0；部署網址 https://5d039b1b.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.10.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1178 bytes，內容與 repo 的 site/arena.html 一致
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52819 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式部署仍是 1a851bd4-7deb-46b7-be4d-9d76bc05a64a，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.22.0 試作'`，app.js 仍是 `const VERSION = '2.9.0'`。以 git archive 取出 094905f 完整樹，site/ 共 403 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx 未直接使用，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。未改 /arena.html 的轉址，因為任務沒有要求修改。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1229-06 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-29T00:57:30Z
- 結束時間：2026-12-29T00:59:26Z
- 部署的提交：bec19d6（部署時 main 為 a16741a，只多了本任務的開始紀錄；site/ 與 functions/ 與 bec19d6 相同）
- 部署環境與編號：Production 分支 main，1a851bd4-7deb-46b7-be4d-9d76bc05a64a，https://1a851bd4.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標為先前的正式部署 bbec3981-90f7-43da-bf77-1be73ef9cfbe（主站 2.6.1），未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.22.0：通過（HTTP 200，實際看到 `const VERSION = '0.22.0 試作'`，內容與 repo 的 site/scene.js 一致。別名剛部署完的第一次讀取仍是 `const VERSION = '0.20.1 試作'`，稍後重讀已是 0.22.0；部署網址 https://1a851bd4.bible-timemap.pages.dev/scene.js 同樣是 0.22.0）
  - (2) /app.js 內含 2.9.0：通過（HTTP 200，實際看到 `const VERSION = '2.9.0'`，內容與 repo 的 site/app.js 一致；部署網址同樣是 `const VERSION = '2.9.0'`）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/arena 都回 200：通過（/boot.js 200，11578 bytes；/offline.json 200，18560 bytes；/arena-more.js 200，30596 bytes；/rules/people.js 200，40087 bytes；/people/moses.glb 200，content-type model/gltf-binary，615504 bytes；/arena 200，1178 bytes，內容與 repo 的 site/arena.html 一致。以上皆與 repo 的 site/ 一致。/arena.html 回 HTTP 308 轉到 /arena，任務註明這是正常的）
  - (4) 首頁 200 且頁面版本是 v2.9.0：通過（HTTP 200，8777 bytes，頁面版本實際看到 v2.9.0，內容與 repo 的 site/index.html 一致）
  - (5) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`；GET /api/config 回 HTTP 200，內容 `{"db":true,"google":true,"line":true}`；首頁載入 auth-admin.js，該檔含「使用 Google 帳號登入」與「使用 LINE 帳號登入」）
- 沒做的事與原因：未回滾，因為首頁與登入檢查都通過。未改環境變數與綁定。以 git archive 取出 a16741a 完整樹到 /tmp/btm-1229-06-deploy，site/ 共 383 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx 未直接使用，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1229-05 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-29T00:38:51Z
- 結束時間：2026-12-29T00:40:39Z
- 部署的提交：bec19d6（部署時 main 為 ec7d97d，只多了本任務的開始紀錄；site/ 與 functions/ 與 bec19d6 相同）
- 部署環境與編號：Preview 分支 scene，5ce03bde-cde9-47a9-acd4-2f672411c0f1，https://5ce03bde.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 010b5992-6bf6-4aa7-8dcb-1730d2f92666
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.22.0：通過（HTTP 200，實際看到 `const VERSION = '0.22.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://5ce03bde.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.22.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.9.0：通過（HTTP 200，實際看到 `const VERSION = '2.9.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://5ce03bde.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.9.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1178 bytes，內容與 repo 的 site/arena.html 一致
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52817 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 bbec3981-90f7-43da-bf77-1be73ef9cfbe，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.20.1 試作'`，app.js 仍是 `const VERSION = '2.6.1'`。以 git archive 取出 ec7d97d 完整樹到 /tmp，site/ 共 383 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx 未直接使用，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1229-04 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-28T23:38:58Z
- 結束時間：2026-12-28T23:40:53Z
- 部署的提交：6db9a65（部署時 main 為 d1540c5，只多了本任務的開始紀錄；site/ 與 functions/ 與 6db9a65 相同）
- 部署環境與編號：Preview 分支 scene，010b5992-6bf6-4aa7-8dcb-1730d2f92666，https://010b5992.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 b82ea821-8e9a-408b-8345-c123231757a8
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.22.0：通過（HTTP 200，實際看到 `const VERSION = '0.22.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://010b5992.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.22.0 試作'` 且與 repo 一致）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.8.1：通過（別名剛部署完的第一次讀取仍是上一版預覽 `const VERSION = '2.8.0'`，稍後重讀為 HTTP 200，實際看到 `const VERSION = '2.8.1'`，內容與 repo 的 site/app.js 一致；部署網址 https://010b5992.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.8.1'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1178 bytes，內容與 repo 的 site/arena.html 一致，標題為「擂台與人物｜聖經之旅」。部署網址 https://010b5992.bible-timemap.pages.dev/arena.html 同樣是 308 轉到 /arena
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52817 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 bbec3981-90f7-43da-bf77-1be73ef9cfbe，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.20.1 試作'`，app.js 仍是 `const VERSION = '2.6.1'`。以 git archive 取出 d1540c5 完整樹到 /tmp，site/ 共 381 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。執行 npx wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1229-02 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-28T23:07:34Z
- 結束時間：2026-12-28T23:09:25Z
- 部署的提交：8b22b6e（部署時 main 為 04a7514，只多了本任務的開始紀錄；site/ 與 functions/ 與 8b22b6e 相同）
- 部署環境與編號：Preview 分支 scene，b82ea821-8e9a-408b-8345-c123231757a8，https://b82ea821.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 ccfc34d3-0e29-4e8f-b373-b8be2e499645
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.22.0：通過（HTTP 200，實際看到 `const VERSION = '0.22.0 試作'`，重讀後內容與 repo 的 site/scene.js 一致；部署網址 https://b82ea821.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.22.0 試作'` 且與 repo 一致。別名剛部署完的第一次讀取仍是上一版預覽內容，版本字串同為 0.22.0，稍後重讀已與 8b22b6e 的 site/scene.js 一致）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.8.0：通過（HTTP 200，實際看到 `const VERSION = '2.8.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://b82ea821.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.8.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1178 bytes，內容與 repo 的 site/arena.html 一致，標題為「擂台與人物｜聖經之旅」。部署網址 https://b82ea821.bible-timemap.pages.dev/arena.html 同樣是 308 轉到 /arena
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52817 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 bbec3981-90f7-43da-bf77-1be73ef9cfbe，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.20.1 試作'`，app.js 仍是 `const VERSION = '2.6.1'`。以 git archive 取出 04a7514 完整樹到 /tmp，site/ 共 381 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。


## BTM-1229-01 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-28T22:18:41Z
- 結束時間：2026-12-28T22:21:20Z
- 部署的提交：1ec7eff（部署時 main 為 18e32e5，只多了本任務的開始紀錄；site/ 與 functions/ 與 1ec7eff 相同）
- 部署環境與編號：Preview 分支 scene，ccfc34d3-0e29-4e8f-b373-b8be2e499645，https://ccfc34d3.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 188ff2df-2625-4c2e-836f-d3064b74ca4d
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.22.0：通過（HTTP 200，實際看到 `const VERSION = '0.22.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://ccfc34d3.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.22.0 試作'`。別名剛部署完的第一次讀取仍是舊的 `const VERSION = '0.21.0 試作'`，約半分鐘後重讀已是 0.22.0）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.8.0：通過（HTTP 200，實際看到 `const VERSION = '2.8.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://ccfc34d3.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.8.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1147 bytes，內容與 repo 的 site/arena.html 一致，標題為「擂台與人物｜聖經之旅」。部署網址 https://ccfc34d3.bible-timemap.pages.dev/arena.html 同樣是 308 轉到 /arena
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，52817 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 bbec3981-90f7-43da-bf77-1be73ef9cfbe，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.20.1 試作'`，app.js 仍是 `const VERSION = '2.6.1'`。以 git archive 取出 18e32e5 完整樹到 /tmp，site/ 共 379 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler 因 /node_modules/.cache/wrangler 權限錯誤失敗，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1228-18 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-28T10:30:04Z
- 結束時間：2026-12-28T10:31:27Z
- 部署的提交：6eb582d（部署時 main 為 29e20df，只多了本任務的開始紀錄；site/ 與 functions/ 與 6eb582d 相同）
- 部署環境與編號：Preview 分支 scene，188ff2df-2625-4c2e-836f-d3064b74ca4d，https://188ff2df.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 27f34eea-4a05-41de-82d4-d328c7555cd9
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.21.0：通過（HTTP 200，實際看到 `const VERSION = '0.21.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://188ff2df.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.21.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.7.0：通過（HTTP 200，實際看到 `const VERSION = '2.7.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://188ff2df.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.7.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1147 bytes，內容與 repo 的 site/arena.html 一致，標題為「擂台與人物｜聖經之旅」。部署網址 https://188ff2df.bible-timemap.pages.dev/arena.html 同樣是 308 轉到 /arena
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，51173 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 bbec3981-90f7-43da-bf77-1be73ef9cfbe，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.20.1 試作'`，app.js 仍是 `const VERSION = '2.6.1'`。以 git archive 取出 29e20df 完整樹到 /tmp，site/ 共 344 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx 未直接使用，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1228-17 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-28T09:27:41Z
- 結束時間：2026-12-28T09:29:18Z
- 部署的提交：2eb2e59（部署時 main 為 823c75f，只多了本任務的開始紀錄；site/ 與 functions/ 與 2eb2e59 相同）
- 部署環境與編號：Preview 分支 scene，27f34eea-4a05-41de-82d4-d328c7555cd9，https://27f34eea.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 d04bea12-3ef8-4a36-aa6d-cb917340e061
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.21.0：通過（HTTP 200，實際看到 `const VERSION = '0.21.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://27f34eea.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.21.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.7.0：通過（HTTP 200，實際看到 `const VERSION = '2.7.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://27f34eea.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.7.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1147 bytes，內容與 repo 的 site/arena.html 一致，標題為「擂台與人物｜聖經之旅」
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，content-type application/json，51173 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 bbec3981-90f7-43da-bf77-1be73ef9cfbe，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.20.1 試作'`，app.js 仍是 `const VERSION = '2.6.1'`。以 git archive 取出 823c75f 完整樹到 /tmp，site/ 共 344 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx 未直接使用，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。未登入 GET /api/scene/save 回 HTTP 401，內容 `{"error":"unauthorized"}`。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1228-16 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-28T06:19:50Z
- 結束時間：2026-12-28T06:21:20Z
- 部署的提交：1a1bad3（部署時 main 為 56743bc，只多了文件紀錄；site/ 與 functions/ 與 1a1bad3 相同）
- 部署環境與編號：Production，bbec3981-90f7-43da-bf77-1be73ef9cfbe，https://bbec3981.bible-timemap.pages.dev（正式站 https://bible-timemap.pages.dev）。回滾目標為部署前的正式站 bf89d676-f030-4614-ad8d-787802809b33（主站 2.5.0），未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.20.1：通過（HTTP 200，實際看到 `const VERSION = '0.20.1 試作'`，內容與 repo 的 site/scene.js 一致）
  - (2) /app.js 內含 2.6.1：通過（HTTP 200，實際看到 `const VERSION = '2.6.1'`，內容與 repo 的 site/app.js 一致）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/arena 都回 200：通過（六項皆 HTTP 200，位元組數分別為 11578、13253、30596、40087、671084、1147，且與 repo 對應檔案一致。/arena.html 回 HTTP 308，Location: /arena，任務已說明此轉址正常）
  - (4) 首頁 200 且頁面版本是 v2.6.1：通過（首頁 HTTP 200，實際看到 v2.6.1，內容與 repo 的 site/index.html 一致）
  - (5) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET 與 PUT /api/scene/save 皆 HTTP 401，內容 `{"error":"unauthorized"}`。/api/config 回 `{"db":true,"google":true,"line":true}`。/api/auth/me 回 authenticated false，providers google 與 line 皆 true。/api/auth/line/start 回 HTTP 302 轉到 access.line.me，/api/auth/google/start 回 HTTP 302 轉到 accounts.google.com。scene.js 仍有「LINE 登入」「Google 登入」，auth-admin.js 仍有「使用 Google 帳號登入」「使用 LINE 帳號登入」）
- 沒做的事與原因：沒有改環境變數與綁定，也沒有回滾。以 git archive 取出 56743bc 完整樹到 /tmp，site/ 共 301 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx 未直接使用，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1228-15 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-28T01:31:40Z
- 結束時間：2026-12-28T01:32:13Z
- 部署的提交：1a1bad3（部署時 main 為 73f39ad，只多了本任務的開始紀錄；site/ 與 functions/ 與 1a1bad3 相同）
- 部署環境與編號：Preview 分支 scene，d04bea12-3ef8-4a36-aa6d-cb917340e061，https://d04bea12.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 fb6239fe-4aa3-4bc4-90f5-6f6fab47755f
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.20.1：通過（實際看到 `const VERSION = '0.20.1 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://d04bea12.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.20.1 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.6.1：通過（實際看到 `const VERSION = '2.6.1'`，內容與 repo 的 site/app.js 一致；部署網址 https://d04bea12.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.6.1'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1147 bytes，內容與 repo 的 site/arena.html 一致。部署網址 https://d04bea12.bible-timemap.pages.dev/arena.html 同樣是 308 轉到 /arena
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，71399 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 bf89d676-f030-4614-ad8d-787802809b33，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.20.0 試作'`，app.js 仍是 `const VERSION = '2.5.0'`。以 git archive 取出 73f39ad 完整樹到 /tmp，site/ 共 301 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx 未直接使用，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1228-14 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-28T00:47:06Z
- 結束時間：2026-12-28T00:48:41Z
- 部署的提交：982b5fa（部署時 main 為 bdd193b，只多了本任務的開始紀錄；site/ 與 functions/ 與 982b5fa 相同）
- 部署環境與編號：Preview 分支 scene，fb6239fe-4aa3-4bc4-90f5-6f6fab47755f，https://fb6239fe.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 2c9db84b-269b-47d2-94bd-09fb3e4297ce
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.20.0：通過（實際看到 `const VERSION = '0.20.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://fb6239fe.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.20.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.6.0：通過（實際看到 `const VERSION = '2.6.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://fb6239fe.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.6.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1147 bytes，內容與 repo 的 site/arena.html 一致。部署網址 https://fb6239fe.bible-timemap.pages.dev/arena.html 同樣是 308 轉到 /arena
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，71399 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 bf89d676-f030-4614-ad8d-787802809b33，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.20.0 試作'`，app.js 仍是 `const VERSION = '2.5.0'`。以 git archive 取出 bdd193b 完整樹到 /tmp，site/ 共 301 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根部署。npx wrangler 因 /node_modules/.cache/wrangler 權限失敗，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1228-13 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-28T00:16:01Z
- 結束時間：2026-12-28T00:18:04Z
- 部署的提交：8dd5275（部署時 main；含 d29ee26，其後只有文件與品質閘門；site/ 與 functions/ 與 d29ee26 相同）
- 部署環境與編號：Production 分支 main，bf89d676-f030-4614-ad8d-787802809b33，https://bf89d676.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標為部署前的正式站 cde2e50f-a1cd-4aa9-82ef-439116b77a24（主站 2.4.0），未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.20.0：通過（實際看到 `const VERSION = '0.20.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://bf89d676.bible-timemap.pages.dev/scene.js 相同）
  - (2) /app.js 內含 2.5.0：通過（實際看到 `const VERSION = '2.5.0'`，內容與 repo 的 site/app.js 一致；部署網址相同。剛部署完一次未加快取參數的讀取仍是 `const VERSION = '2.4.0'`，隨後再讀未加快取參數與加快取參數的 /app.js 都是 2.5.0）
  - (3) /boot.js、/offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/arena 都回 200：通過（正式站皆 HTTP 200；/boot.js 11570 bytes、/offline.json 13253 bytes、/arena-more.js 30596 bytes、/rules/people.js 40087 bytes、/people/moses.glb 671084 bytes、/arena 1147 bytes，內容皆與 repo 的 site/ 對應檔一致。/arena.html 回 308 轉到 /arena，屬任務所說的正常轉址）
  - (4) 首頁 200 且頁面版本是 v2.5.0：通過（HTTP 200，`<div id="ver">` 內為 v2.5.0，首頁內容與 repo 的 site/index.html 一致）
  - (5) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET 與 PUT /api/scene/save 皆回 HTTP 401，`{"error":"unauthorized"}`；/api/auth/me 顯示 providers.google 與 providers.line 皆為 true；/api/auth/google/start 與 /api/auth/line/start 皆 302，分別轉到 accounts.google.com 與 access.line.me；auth-admin.js 仍有「使用 Google 帳號登入」「使用 LINE 帳號登入」，內容與 repo 一致）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。以 git archive 取出 8dd5275 完整樹到 /tmp，site/ 共 301 個檔案且含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根執行 npx wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## HUB-1228-01 部署正式站 isaiah-hub
- 狀態：完成
- 開始時間：2026-12-28T00:16:37Z
- 結束時間：2026-12-28T00:17:40Z
- 部署的提交：e3b6959（main，符合「e3b6959 或更新」）
- 部署環境與編號：Production 分支 main，afba03a6-c7f3-4829-81db-e62602a70caa，https://afba03a6.isaiah-hub.pages.dev（正式別名 https://isaiah-hub.pages.dev）。回滾目標為部署前的正式站 817b743e-053d-4b25-b26d-5efe34934fe6（來源 4fd3642），未回滾
- 檢查結果：
  - https://isaiah-hub.pages.dev/links.json 的 version 是 2026.12.28.1：通過（實際看到 site.version 為 2026.12.28.1）
  - https://isaiah-hub.pages.dev/links.json 含「聖經之旅」：通過（實際看到含「聖經之旅」）
  - https://isaiah-hub.pages.dev/ 回 200：通過（HTTP 200）
  - https://isaiah-hub.pages.dev/toolbox/ 回 200：通過（HTTP 200）
  - https://isaiah-hub.pages.dev/attendance-helper/ 回 200：通過（HTTP 200）
  - /toolbox/ 頁尾是 v2026.12.28.1：通過（實際看到頁尾「台中全時間服事百寶箱 v2026.12.28.1（2026/12/28）」）
- 沒做的事與原因：無。在 repo 根目錄執行 bash scripts/deploy-cloudflare.sh（專案 isaiah-hub，--branch main）。腳本以 tar 準備上傳目錄，未用 rsync；部署前核對暫存目錄非空，共 235 個檔案，含 index.html。沒有改環境變數與其他專案。檢查皆通過，所以沒有回滾。
- 需要站長處理的事：無

## BTM-1228-12 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-27T23:16:46Z
- 結束時間：2026-12-27T23:17:45Z
- 部署的提交：d29ee26（部署時 main 為 2705d52，只多了本任務的開始紀錄；site/ 與 functions/ 與 d29ee26 相同）
- 部署環境與編號：Preview 分支 scene，2c9db84b-269b-47d2-94bd-09fb3e4297ce，https://2c9db84b.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 0aa111e8-088c-4557-9c04-dc61547bd7c5
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.20.0：通過（實際看到 `const VERSION = '0.20.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://2c9db84b.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.20.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.5.0：通過（實際看到 `const VERSION = '2.5.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://2c9db84b.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.5.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1147 bytes，內容與 repo 的 site/arena.html 一致。部署網址 https://2c9db84b.bible-timemap.pages.dev/arena.html 同樣是 308 轉到 /arena
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，71399 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 cde2e50f-a1cd-4aa9-82ef-439116b77a24，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.19.0 試作'`，app.js 仍是 `const VERSION = '2.4.0'`。以 git archive 取出 2705d52 完整樹到 /tmp，site/ 共 301 個檔案，含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根執行 npx wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1228-11 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-27T22:52:02Z
- 結束時間：2026-12-27T22:53:04Z
- 部署的提交：b4543c3（部署時 main；含 fa5b6e2，其後只有文件紀錄；site/ 與 functions/ 與 fa5b6e2 相同）
- 部署環境與編號：Production 分支 main，cde2e50f-a1cd-4aa9-82ef-439116b77a24，https://cde2e50f.bible-timemap.pages.dev（正式別名 https://bible-timemap.pages.dev）。回滾目標為部署前的正式站 6a5489a3-811e-4d16-b37d-5c5f88c7e5b0（主站 2.1.0），未回滾
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.19.0：通過（實際看到 `const VERSION = '0.19.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://cde2e50f.bible-timemap.pages.dev/scene.js 相同）
  - (2) https://bible-timemap.pages.dev/app.js 內含 2.4.0：通過（實際看到 `const VERSION = '2.4.0'`，內容與 repo 的 site/app.js 一致；部署網址相同）
  - (3) /offline.json、/arena-more.js、/rules/people.js、/people/moses.glb、/arena 都回 200：通過（正式站皆 HTTP 200；/offline.json 13224 bytes、/arena-more.js 30596 bytes、/rules/people.js 40087 bytes、/people/moses.glb 671084 bytes、/arena 1040 bytes。/arena.html 回 308 轉到 /arena，跟隨後 /arena 為 200，內容與 repo 的 site/arena.html 一致，屬任務所說的正常轉址）
  - (4) 首頁 200 且頁面版本是 v2.4.0：通過（HTTP 200，`<div id="ver">` 內為 v2.4.0，首頁內容與 repo 的 site/index.html 一致）
  - (5) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET /api/scene/save 回 HTTP 401，`{"error":"unauthorized"}`；/api/auth/me 顯示 providers.google 與 providers.line 皆為 true；/api/auth/google/start 與 /api/auth/line/start 皆 302 分別轉到 accounts.google.com 與 access.line.me；auth-admin.js 仍有「使用 Google 帳號登入」「使用 LINE 帳號登入」，內容與 repo 一致）
- 沒做的事與原因：沒有改環境變數與綁定。沒有回滾，因為首頁與登入檢查都通過。以 git archive 取出 b4543c3 完整樹到 /tmp，site/ 共 300 個檔案且含 index.html，functions/ 共 6 個檔案在部署目錄根旁，未用 rsync；從該目錄根執行 npx wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1228-10 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-27T22:34:40Z
- 結束時間：2026-12-27T22:35:13Z
- 部署的提交：fa5b6e2（部署時 main 為 a5fb907，只多了本任務的開始紀錄；site/ 與 functions/ 與 fa5b6e2 相同）
- 部署環境與編號：Preview 分支 scene，0aa111e8-088c-4557-9c04-dc61547bd7c5，https://0aa111e8.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 0dd76f0d-ecc9-4db6-a6cc-d9a424c2de4e
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.19.0：通過（實際看到 `const VERSION = '0.19.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://0aa111e8.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.19.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.4.0：通過（實際看到 `const VERSION = '2.4.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://0aa111e8.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.4.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1040 bytes，內容與 repo 的 site/arena.html 一致，標題為「擂台與人物｜聖經史地時間軸」。部署網址 https://0aa111e8.bible-timemap.pages.dev/arena.html 同樣是 308 轉到 /arena
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，71399 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 6a5489a3-811e-4d16-b37d-5c5f88c7e5b0，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.16.0 試作'`，app.js 仍是 `const VERSION = '2.1.0'`。以 git archive 取出 a5fb907 完整樹到 /tmp，site/ 共 300 個檔案，含 index.html，functions/ 在部署目錄根旁，未用 rsync；從該目錄根執行 npx wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。

## BTM-1228-09 部署預覽站（不要動正式站）
- 狀態：部分完成
- 開始時間：2026-12-27T20:54:31Z
- 結束時間：2026-12-27T20:56:00Z
- 部署的提交：eb45821（部署時 main 為 0f0ae9e，只多了本任務的開始紀錄；site/ 與 functions/ 與 eb45821 相同）
- 部署環境與編號：Preview 分支 scene，0dd76f0d-ecc9-4db6-a6cc-d9a424c2de4e，https://0dd76f0d.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 f5ae3fbf-834a-45b4-9a83-4414da1851e1
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.18.0：通過（實際看到 `const VERSION = '0.18.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://0dd76f0d.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.18.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.3.0：通過（實際看到 `const VERSION = '2.3.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://0dd76f0d.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.3.0'`）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：不通過＋實際看到 HTTP 308，Location: /arena。跟隨轉址後 https://scene.bible-timemap.pages.dev/arena 回 HTTP 200，1040 bytes，內容與 repo 的 site/arena.html 一致，標題為「擂台與人物｜聖經史地時間軸」。部署網址 https://0dd76f0d.bible-timemap.pages.dev/arena.html 同樣是 308 轉到 /arena，跟隨後 200 且內容一致。先前的預覽部署 https://f5ae3fbf.bible-timemap.pages.dev/arena.html 現在也是 308 轉到 /arena
  - (4) https://scene.bible-timemap.pages.dev/people/scene.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，240064 bytes，內容與 repo 的 site/people/scene.glb 一致）
  - (5) https://scene.bible-timemap.pages.dev/scenes/gen19.json 回 200：通過（HTTP 200，71399 bytes，內容與 repo 的 site/scenes/gen19.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 6a5489a3-811e-4d16-b37d-5c5f88c7e5b0，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.16.0 試作'`，app.js 仍是 `const VERSION = '2.1.0'`。以 git archive 取出 0f0ae9e 完整樹，site/ 共 169 個檔案，含 index.html，未用 rsync；functions/ 在部署目錄根旁，從該目錄根執行 wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：預覽站 /arena.html 本身回 308 轉到 /arena，不是直接 200；轉址後的 /arena 是 200 且內容正確。若要 /arena.html 直接回 200，需要站長決定是否調整。
## BTM-1228-08 部署預覽站（不要動正式站）
- 狀態：完成
- 開始時間：2026-12-27T20:05:04Z
- 結束時間：2026-12-27T20:06:49Z
- 部署的提交：a8f5a1c（部署時 main 為 35edde7，只多了本任務的開始紀錄；site/ 與 functions/ 與 a8f5a1c 相同）
- 部署環境與編號：Preview 分支 scene，f5ae3fbf-834a-45b4-9a83-4414da1851e1，https://f5ae3fbf.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 c7ed5146-51de-422f-b43b-2ae58d471332
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.17.0：通過（實際看到 `const VERSION = '0.17.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://f5ae3fbf.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.17.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.2.0：通過（實際看到 `const VERSION = '2.2.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://f5ae3fbf.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.2.0'`。別名剛部署完第一次讀到舊的 2.1.0，約一分鐘後再查已是 2.2.0）
  - (3) https://scene.bible-timemap.pages.dev/arena.html 回 200：通過（HTTP 200，1040 bytes，內容與 repo 的 site/arena.html 一致，標題為「擂台與人物｜聖經史地時間軸」。別名剛部署完第一次回的是舊的首頁內容 7064 bytes，約一分鐘後再查已與 repo 一致）
  - (4) https://scene.bible-timemap.pages.dev/people/cain.glb 回 200：通過（HTTP 200，content-type model/gltf-binary，846772 bytes，內容與 repo 的 site/people/cain.glb 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 6a5489a3-811e-4d16-b37d-5c5f88c7e5b0，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.16.0 試作'`，app.js 仍是 `const VERSION = '2.1.0'`。以 git archive 取出 35edde7 完整樹，site/ 共 145 個檔案，含 index.html，未用 rsync；functions/ 在部署目錄根旁，從該目錄根執行 wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1228-07 部署正式站（Production）
- 狀態：完成
- 開始時間：2026-12-27T19:06:45Z
- 結束時間：2026-12-27T19:07:50Z
- 部署的提交：9d3fbd2（main，含 226ed6f；相對 226ed6f 只多了本任務的開始紀錄，site/ 與 functions/ 與 226ed6f 相同）
- 部署環境與編號：Production，6a5489a3-811e-4d16-b37d-5c5f88c7e5b0，https://6a5489a3.bible-timemap.pages.dev（正式站 https://bible-timemap.pages.dev）。回滾目標：9c64fb7b-3a2d-42f8-834c-1da7f3ab4fc3（部署前正式站即為此編號，未回滾）
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.16.0：通過（實際看到 `const VERSION = '0.16.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://6a5489a3.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.16.0 試作'`）
  - (2) https://bible-timemap.pages.dev/app.js 內含 2.1.0：通過（實際看到 `const VERSION = '2.1.0'`，內容與 repo 的 site/app.js 一致；部署網址同樣是 `const VERSION = '2.1.0'`）
  - (3) https://bible-timemap.pages.dev/scene-fight.js 回 200：通過（HTTP 200，25467 bytes，內容與 repo 的 site/scene-fight.js 一致）
  - (4) 首頁 200 且頁面版本是 v2.1.0：通過（HTTP 200，頁面 `<span>v2.1.0</span>`，內容與 repo 的 site/index.html 一致）
  - (5) 未登入時存檔介面回 401，LINE 與 Google 登入入口仍在：通過（未登入 GET https://bible-timemap.pages.dev/api/scene/save 為 HTTP 401，`{"error":"unauthorized"}`；/api/auth/config 為 HTTP 200，`{"googleEnabled":true,"lineEnabled":true,"providers":{"google":true,"line":true}}`；auth-admin.js 仍有「使用 Google 帳號登入」「使用 LINE 帳號登入」及對應登入連結；/api/auth/google/start 與 /api/auth/line/start 皆 HTTP 302，分別導向 accounts.google.com 與 access.line.me）
- 沒做的事與原因：無。以 git archive 取出 9d3fbd2 完整樹，site/ 共 98 個檔案，含 index.html，未用 rsync；functions/ 在部署目錄根旁，從該目錄根執行 wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。環境變數與綁定未改。npx wrangler 因 /node_modules/.cache/wrangler 權限失敗，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler。首頁與登入檢查通過，未回滾。
- 需要站長處理的事：無

## BTM-1228-06 部署預覽分支 scene（走進現場 v0.16.0，主站 v2.1.0）
- 狀態：完成
- 開始時間：2026-12-27T19:02:20Z
- 結束時間：2026-12-27T19:03:53Z
- 部署的提交：992cdc6（部署時 main 為 f44dcef，只多了本任務的開始紀錄；site/ 與 functions/ 與 992cdc6 相同）
- 部署環境與編號：Preview 分支 scene，c7ed5146-51de-422f-b43b-2ae58d471332，https://c7ed5146.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 66872cbc-c19b-4547-a657-d6c04d980cbe
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.16.0：通過（實際看到 `const VERSION = '0.16.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://c7ed5146.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.16.0 試作'`。別名剛部署完第一次讀到舊的 0.15.0，約一分鐘後再查已是 0.16.0）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.1.0：通過（實際看到 `const VERSION = '2.1.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://c7ed5146.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.1.0'`。別名剛部署完第一次讀到舊的 2.0.0，約一分鐘後再查已是 2.1.0）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 9c64fb7b-3a2d-42f8-834c-1da7f3ab4fc3，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.13.0 試作'`，https://bible-timemap.pages.dev/app.js 仍是 `const VERSION = '1.6.1'`。以 git archive 取出 f44dcef 完整樹，site/ 共 98 個檔案，含 index.html，未用 rsync；functions/ 在部署目錄根旁，從該目錄根執行 npx wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1228-05 部署預覽分支 scene（走進現場 v0.15.0，主站 v2.0.0）
- 狀態：完成
- 開始時間：2026-12-27T18:46:47Z
- 結束時間：2026-12-27T18:47:52Z
- 部署的提交：97794cc（部署時 main 為 630d665，只多了本任務的開始紀錄；site/ 與 functions/ 與 97794cc 相同）
- 部署環境與編號：Preview 分支 scene，66872cbc-c19b-4547-a657-d6c04d980cbe，https://66872cbc.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 967c7d4f-fbdc-4e09-a381-39db02d51703
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.15.0：通過（實際看到 `const VERSION = '0.15.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://66872cbc.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.15.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/app.js 內含 2.0.0：通過（實際看到 `const VERSION = '2.0.0'`，內容與 repo 的 site/app.js 一致；部署網址 https://66872cbc.bible-timemap.pages.dev/app.js 同樣是 `const VERSION = '2.0.0'`）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 9c64fb7b-3a2d-42f8-834c-1da7f3ab4fc3，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.13.0 試作'`，https://bible-timemap.pages.dev/app.js 仍是 `const VERSION = '1.6.1'`。以 git archive 取出 630d665 完整樹，site/ 共 97 個檔案，含 index.html，未用 rsync；functions/ 在部署目錄根旁，從該目錄根執行 wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。npx wrangler 因 /node_modules/.cache/wrangler 權限錯誤失敗，改用 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler。
- 需要站長處理的事：無

## BTM-1228-04 部署預覽分支 scene（走進現場 v0.14.0）
- 狀態：完成
- 開始時間：2026-12-27T18:09:00Z
- 結束時間：2026-12-27T18:09:42Z
- 部署的提交：8c26ad6（main 最新，包含 b989e0e；site/ 與 functions/ 與 b989e0e 相同，走進現場 v0.14.0）
- 部署環境與編號：Preview 分支 scene，967c7d4f-fbdc-4e09-a381-39db02d51703，https://967c7d4f.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 8b3f058b-c72e-43ad-a7aa-d790b8c8885d
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.14.0：通過（實際看到 `const VERSION = '0.14.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://967c7d4f.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.14.0 試作'`）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 9c64fb7b-3a2d-42f8-834c-1da7f3ab4fc3，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.13.0 試作'`，https://bible-timemap.pages.dev/app.js 仍是 `const VERSION = '1.6.1'`。以 git archive 取出 8c26ad6 完整樹，site/ 共 79 個檔案，含 index.html，未用 rsync；functions/ 在部署目錄根旁，從該目錄根執行 npx wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1228-03 部署正式站（走進現場 v0.13.0，主站 v1.6.1）
- 狀態：完成
- 開始時間：2026-12-27T17:44:23Z
- 結束時間：2026-12-27T17:45:18Z
- 部署的提交：8c08e94
- 部署環境與編號：Production，main，9c64fb7b-3a2d-42f8-834c-1da7f3ab4fc3，https://9c64fb7b.bible-timemap.pages.dev（正式站 https://bible-timemap.pages.dev）。回滾目標為先前的正式部署 5fc4ec98-6837-4920-8295-d8bf7f45b158
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 內含 0.13.0：通過（實際看到 `const VERSION = '0.13.0 試作'`，內容與 8c08e94 的 site/scene.js 一致；部署網址 https://9c64fb7b.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.13.0 試作'`）
  - (2) https://bible-timemap.pages.dev/app.js 內含 1.6.1：通過（實際看到 `const VERSION = '1.6.1'`，內容與 8c08e94 的 site/app.js 一致；部署前正式站是 `const VERSION = '1.5.0'`）
  - (3) 未登入 PUT /api/scene/save 回 401：通過（HTTP 401，`{"error":"unauthorized"}`）
  - (4) /api/auth/config 的登入方式照舊：通過（HTTP 200，`{"googleEnabled":true,"lineEnabled":true,"providers":{"google":true,"line":true}}`，與部署前相同）
- 沒做的事與原因：無。既有的 D1 綁定與密鑰沒有更動。以 git archive 取出 8c08e94 完整樹，site/ 共 76 個檔案，含 index.html，未用 rsync；functions/ 在部署目錄根旁，從該目錄根執行 npx wrangler pages deploy site --project-name=bible-timemap --branch=main --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1228-02 部署預覽分支 scene（走進現場 v0.13.0）
- 狀態：完成
- 開始時間：2026-12-27T17:31:50Z
- 結束時間：2026-12-27T17:32:41Z
- 部署的提交：32a03d5（main 最新，包含 aa91b2a；site/ 與 functions/ 與 aa91b2a 相同，走進現場 v0.13.0）
- 部署環境與編號：Preview 分支 scene，8b3f058b-c72e-43ad-a7aa-d790b8c8885d，https://8b3f058b.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 9c6c47fa-78cf-42c9-8c53-e9e87b5d6911
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 內含 0.13.0：通過（實際看到 `const VERSION = '0.13.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://8b3f058b.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.13.0 試作'`）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 5fc4ec98-6837-4920-8295-d8bf7f45b158，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.8.0 試作'`。以 git archive 取出完整樹，site/ 共 76 個檔案，含 index.html，未用 rsync；從該目錄根執行 wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。npx wrangler 因 /node_modules/.cache/wrangler 權限錯誤失敗，改用本機 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler 完成同一條部署指令。
- 需要站長處理的事：無

## BTM-1228-01 部署預覽分支 scene（走進現場 v0.12.0）
- 狀態：完成
- 開始時間：2026-12-27T16:26:13Z
- 結束時間：2026-12-27T16:27:08Z
- 部署的提交：2ced365（main 最新，包含 2dbcf90；site/ 與 functions/ 與 2dbcf90 相同，走進現場 v0.12.0）
- 部署環境與編號：Preview 分支 scene，9c6c47fa-78cf-42c9-8c53-e9e87b5d6911，https://9c6c47fa.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 c92cf7f3-b6af-4b46-9bf7-21ebbe9b7f22
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 裏的 VERSION 是 0.12.0：通過（實際看到 `const VERSION = '0.12.0 試作'`，內容與 repo 的 site/scene.js 一致；部署網址 https://9c6c47fa.bible-timemap.pages.dev/scene.js 同樣是 `const VERSION = '0.12.0 試作'`）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 5fc4ec98-6837-4920-8295-d8bf7f45b158，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.8.0 試作'`。以 git archive 取出完整樹，site/ 共 73 個檔案，含 index.html，未用 rsync；從該目錄根執行 wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。npx wrangler 因 /node_modules/.cache/wrangler 權限錯誤失敗，改用本機 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler 完成同一條部署指令。
- 需要站長處理的事：無

## BTM-1227-03 部署預覽分支 scene（走進現場 v0.11.0）
- 狀態：完成
- 開始時間：2026-12-27T08:50:20Z
- 結束時間：2026-12-27T08:51:08Z
- 部署的提交：d17792b（main 最新，包含 2195d30；site/ 與 functions/ 與 2195d30 相同，走進現場 v0.11.0）
- 部署環境與編號：Preview 分支 scene，c92cf7f3-b6af-4b46-9bf7-21ebbe9b7f22，https://c92cf7f3.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 4fba6de4-34af-4c75-81ee-cb7e50d44764
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 裏的 VERSION 是 0.11.0：通過（實際看到 `const VERSION = '0.11.0 試作'`，內容與 repo 的 site/scene.js 一致）
  - (2) https://scene.bible-timemap.pages.dev/scenes/gen15.json 回 200：通過（HTTP 200，content-type application/json，21225 bytes，與 repo 的 site/scenes/gen15.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 5fc4ec98-6837-4920-8295-d8bf7f45b158，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.8.0 試作'`。以 git archive 取出完整樹，site/ 共 73 個檔案，含 index.html，未用 rsync；從該目錄根執行部署，輸出有 Uploading Functions bundle。npx wrangler 因 /node_modules/.cache/wrangler 權限錯誤失敗，改用本機 /workspace/recovery-transcript/worker/node_modules/.bin/wrangler 完成同一條部署指令。
- 需要站長處理的事：無

## BTM-1227-02 部署預覽分支 scene（走進現場 v0.10.0）
- 狀態：完成
- 開始時間：2026-12-27T08:34:44Z
- 結束時間：2026-12-27T08:36:04Z
- 部署的提交：893724e（main 最新，包含 1191da9；site/ 與 functions/ 與 1191da9 相同，走進現場 v0.10.0）
- 部署環境與編號：Preview 分支 scene，4fba6de4-34af-4c75-81ee-cb7e50d44764，https://4fba6de4.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 3733d1b1-f2cb-4c50-8a86-b1be37a14f7f
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 裏的 VERSION 是 0.10.0：通過（實際看到 `const VERSION = '0.10.0 試作'`，內容與 repo 的 site/scene.js 一致。剛部署完第一次讀到舊的 `const VERSION = '0.9.0 試作'`，稍後再讀已是 0.10.0）
  - (2) https://scene.bible-timemap.pages.dev/scenes/gen11.json 回 200：通過（HTTP 200，content-type application/json，39151 bytes，與 repo 的 site/scenes/gen11.json 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 5fc4ec98-6837-4920-8295-d8bf7f45b158，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.8.0 試作'`。以 git archive 取出完整樹，site/ 共 70 個檔案，含 index.html，未用 rsync；從該目錄根執行 wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1227-01 部署預覽分支 scene（走進現場 v0.9.0）
- 狀態：完成
- 開始時間：2026-12-27T01:13:05Z
- 結束時間：2026-12-27T01:13:58Z
- 部署的提交：9f9d11d（main 最新；site/ 與 functions/ 與 e9290c2 相同，走進現場 v0.9.0）
- 部署環境與編號：Preview 分支 scene，3733d1b1-f2cb-4c50-8a86-b1be37a14f7f，https://3733d1b1.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 9a030918-6c61-48fe-977f-9dc4134e1633
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 裏的 VERSION 是 0.9.0：通過（實際看到 `const VERSION = '0.9.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/fonts/scene-kai.woff2 回 200：通過（HTTP 200，content-type font/woff2，531072 bytes，與 repo 的 site/fonts/scene-kai.woff2 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 5fc4ec98-6837-4920-8295-d8bf7f45b158，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.8.0 試作'`。以 git archive 取出完整樹，site/ 含 index.html，未用 rsync；從該目錄根執行 wrangler pages deploy site --project-name=bible-timemap --branch=scene --commit-dirty=true，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1226-03 正式站部署走進現場 v0.8.0
- 狀態：完成
- 開始時間：2026-12-27T00:00:13Z
- 結束時間：2026-12-27T00:03:25Z
- 部署的提交：43f351b（main 最新；site/ 與 functions/ 與 f138f40 相同，走進現場 v0.8.0）
- 部署環境與編號：Production，main，5fc4ec98-6837-4920-8295-d8bf7f45b158，https://5fc4ec98.bible-timemap.pages.dev（正式站 https://bible-timemap.pages.dev）。回滾目標為先前的正式部署 d4429c02-d59e-49c5-9f6a-b7ab9a29d4ab
- 檢查結果：
  - (1) https://bible-timemap.pages.dev/scene.js 的 VERSION 是 0.8.0 試作：通過（實際看到 `const VERSION = '0.8.0 試作'`，內容與 repo 的 site/scene.js 一致）
  - (2) https://bible-timemap.pages.dev/scene-art.js 回 200：通過（HTTP 200，36029 bytes，與 repo 的 site/scene-art.js 一致）
  - (3) 主畫面打開正常，「探索」裏「走進現場」有四個關卡：通過（主畫面標題「聖經史地時間軸」，地圖與工具列正常；「探索」對話框頂端「走進現場（3D 子關卡）」有四張卡片：起初、伊甸園、那人獨居不好、人的墮落）
  - (4) 未登入時 https://bible-timemap.pages.dev/api/scene/save 回 401：通過（HTTP 401，`{"error":"unauthorized"}`）
- 沒做的事與原因：無。環境變數、密鑰和 D1 綁定未改。以 git archive 取出完整樹，site/ 共 59 個檔案，含 index.html，未用 rsync；functions/ 放在部署目錄旁，從該目錄執行 wrangler pages deploy site --project-name bible-timemap --branch main，輸出有 Uploading Functions bundle。
- 需要站長處理的事：無

## BTM-1226-02 預覽分支 scene 部署走進現場 v0.8.0
- 狀態：完成
- 開始時間：2026-12-26T21:48:10Z
- 結束時間：2026-12-26T21:49:10Z
- 部署的提交：54f85bd（main 最新；site/ 與 functions/ 與 f138f40 相同，走進現場 v0.8.0）
- 部署環境與編號：Preview 分支 scene，9a030918-6c61-48fe-977f-9dc4134e1633，https://9a030918.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 b09d2f19-5672-43cd-ae87-397faf06abe6
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 的 VERSION 是 0.8.0 試作：通過（實際看到 `const VERSION = '0.8.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/scene-art.js 回 200：通過（HTTP 200，36029 bytes，與 repo 的 site/scene-art.js 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 d4429c02-d59e-49c5-9f6a-b7ab9a29d4ab，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.7.0 試作'`。環境變數與綁定未改。
- 需要站長處理的事：無

## BTM-1226-01 預覽分支 scene 部署走進現場 v0.7.1
- 狀態：完成
- 開始時間：2026-12-26T20:32:11Z
- 結束時間：2026-12-26T20:33:15Z
- 部署的提交：47756f0
- 部署環境與編號：Preview 分支 scene，b09d2f19-5672-43cd-ae87-397faf06abe6，https://b09d2f19.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 4a991800-8f45-41ff-af27-f73f2156bee9
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 的 VERSION 是 0.7.1 試作：通過（實際看到 `const VERSION = '0.7.1 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/scenes/gen1.json 裏有「地要長出青草，和結種子的菜蔬，並結果子的樹木」：通過
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 d4429c02-d59e-49c5-9f6a-b7ab9a29d4ab，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.7.0 試作'`。環境變數與綁定未改。
- 需要站長處理的事：無
