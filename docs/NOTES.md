# 聖經史地時間軸 — 資料盤點（2026-12-24）

參考網站：江山時序 https://map.xhja.cn/ ，原始碼 https://github.com/DeanChensj/jiangshan-map （GPL-3.0，純前端靜態網頁，無框架，自寫繪圖引擎；
疆域以 historical-basemaps 為起點再手工重繪；地形暈渲用 SRTM/GMTED）。已 clone 在 /home/claude/ref/jiangshan-map。
引擎與中國資料綁得很緊（china_geo_data.js、朝代快照），不適合直接 fork；借功能設計、自己寫。

## 已下載（/home/claude/bible-atlas/sources/）
| 目錄 | 內容 | 授權 |
|---|---|---|
| openbible-geocoding | 聖經地名 1,342 個（8,742 處經節出處）、現代位置 1,596、範圍圖形 588（地區 isobands 77、粗界 141、多邊形 232、河流路徑 121）；可信度分數；655 個有 Wikidata QID | CC BY 4.0 |
| theographic | 人物 3,068、地點 1,296（1,246 有座標）、事件 501（-4003 … +57，Ussher 系年代：創造 -4003、出埃及 -1490）、家譜關係；人物生卒年只有約 70 人 | CC BY-SA 4.0 |
| ubs-open-license/ubs-bible-routes | 聖經路線 179 條 GeoJSON（亞伯蘭 → 保羅往羅馬） | CC BY-SA 4.0 |
| historical-basemaps | 世界政權輪廓快照：bc4000/3000/2000/1500/1000/700/500/400/323/300/200/100/1、AD100… 很粗，bc1500–bc700 近東幾乎一樣（沒有亞述帝國、巴比倫帝國、南北國） | GPL-3.0 |
| awmc-geodata | 波斯版圖、亞歷山大帝國、哈斯摩尼、希律、羅馬（前60／117／200＋行省）、羅馬道路、古海岸線、內陸水 | ODbL |
| stepbible-data | TIPNR 專有名詞：人物 3,130、地點 997，附 Strong 編號與全部出處 | CC BY 4.0 |
| natural-earth | 河流、湖泊、海岸線、陸地、地理區 | 公有領域 |

## 使用者自己的資料（/home/claude/bible-atlas/user-repos/interlinear-bible，公開 repo）
data/rcv-zh、rcv-en：恢復本中／英文 66 卷，逐章 JSON，中文詞已對到 Strong 編號（tok[].s）。
→ 用 TIPNR 的 Strong 編號可自動取出恢復本的人名、地名譯名。經節連結可開使用者的原文聖經網站
https://isaiahovercomer.github.io/interlinear-bible/ 。沒有各卷介言（著時／所記時期）。

## 缺口（要自己整理或手繪）
- 十二支派分地、聯合王國、南北國、亞述帝國、新巴比倫帝國、埃及新王國、赫人等疆域快照
- 行傳之後的事件（主後57年以後：保羅書信、主後70年聖殿被毀、啟示錄）
- 兩約之間四百年的事件
- 多數人物的生卒年
- 地形暈渲底圖（AWS Terrain Tiles 沙箱連不到，之後另想辦法）
- 路線與事件的中文名稱、說明

## 現況（2026-12-25，main 為 v1.0.1）
- 線上：https://bible-timemap.pages.dev/ （Cloudflare Pages 專案 `bible-timemap`（2026-12-24 由 `bible-timeline-atlas` 改名重建，舊專案已刪），連 GitHub `isaiahovercomer/bible-atlas`，輸出目錄 `site`，推到 main 就自動部署）
  - 自動部署的前提：GitHub 上「Cloudflare Workers and Pages」應用程式的 Repository access 要包含 `bible-atlas`（github.com/settings/installations → Configure；要帳號本人輸入密碼確認）。沒加之前，Cloudflare 專案頁會顯示「This project is disconnected from your Git account」，推送不會觸發部署；加好之後要再推一次（可用空提交）才會部署。
  - 授權還沒完成時的手動部署法（2026-12-24 的 v0.3.0 這樣上線）：專案頁上已經沒有「Create deployment」按鈕，改成直接上傳——把 `site/` 裏的檔案打包成 zip（檔案放在 zip 的最上層，不要多包一層資料夾），用 Claude in Chrome 開 `https://dash.cloudflare.com/6c7f1d85ae4ab8153c47617a0bacb938/pages/view/bible-timemap/deployments/new`，環境選 Production，用 file_upload 把 zip 放進「file」那個上傳欄，再按「Save and deploy」。剛部署完的前幾秒，個別檔案可能還抓到舊版，等一下再驗。
  - 2026-12-25 的狀態：線上與 main 都是 v1.3.0（2026-12-26 部署並核對）；GitHub 授權仍未完成，推送後要用上面的手動部署法。另有 Codex 工作階段在這個 repo 推過提交（語言自動選擇、tests/test_lang.py），動手前先 git pull。
  - 網頁總覽（repo isaiahovercomer.github.io）可能同時有別的對話在推送：推之前先 fetch／rebase，再打包上傳 isaiah-hub，免得把別人的更新蓋掉。
- 已加進網頁總覽與百寶箱（repo `isaiahovercomer.github.io` 的 links.json 等；isaiah-hub.pages.dev 是直接上傳的專案，要在 Cloudflare 後台「Create deployment」上傳 zip）
- 使用者的決定：年代＝恢復本為準、缺的用傳統年代補；範圍＝亞當到使徒時代，之後延伸到召會歷史；列祖與出埃及、士師與王國、被擄與歸回、主耶穌與使徒行程四段都要做細；名稱「聖經史地時間軸」
- 改版規矩：每次改版更新版本號（site/app.js 的 VERSION、site/index.html 頁尾、site/sw.js 快取名）、寫 CHANGELOG.md；「關於」裏的「新功能」只放新增功能

## 建置流程
1. `python3 scripts/build_names.py` → cache/names.json（TIPNR 的 Strong 編號 × 使用者 interlinear-bible repo 的 rcv-zh／rcv-en 逐詞對映，取恢復本譯名；需要 user-repos/interlinear-bible/data）
2. `python3 scripts/build_data.py` → site/data/{core,places,polities,base}.json（需要 sources/ 下各原始資料，見 README）
3. `python3 scripts/shoot.py http://localhost:8765` → 截圖檢查、產生 icons 與 og-image（先在 site/ 開 http.server 8765）
4. `python3 tests/test_lang.py` → 語言測試（系統語言自動選擇、記住手動切換、?l= 優先、390px 不破版；自帶 http server，不必先開）
語言規則：網址 `?l=en|zh` ＞ localStorage `ba.lang`（只有按「中 / EN」才寫入）＞ 系統首選語言 navigator.languages[0]（zh 開頭用繁中，其他一律英文）。
手寫內容都在 scripts/texts_zh.py：事件中文標題、恢復本 66 卷著時／所記時期、年代校正、路線中文名、時期。
網站在 site/：純前端、Leaflet 1.9.4（vendor/）、無框架、無建置步驟。

照片：`python3 -I scripts/photos.py <thumbnails.zip>`（zip 從 https://a.openbible.info/geo/thumbnails.zip 下載，184 MB，不放進 repo；要在 build_data.py 之後跑）。網頁從 cdn.jsdelivr.net/gh/isaiahovercomer/bible-atlas@main/photos/ 取圖，所以照片要先推到 main 才看得到；換照片時用新檔名，免得 CDN 給舊圖。

名稱沿革：`python3 -I scripts/names_hist.py <names.csv> <places.csv>`（Pleiades 的 data/gis/，從 raw.githubusercontent.com/isawnyu/pleiades.datasets/main/data/gis/ 下載，不放進 repo；在 build_data.py 之後跑）。加地點改該檔的 H 表。

## 待辦（依建議順序）
1. **譯名補齊**：v1.0.1 已全部對過恢復本經文（`scripts/place_fix.py`）；剩約 30 個經文以外的罕見地名沒有中文、約 30 個通行譯名待校對。
2. **疆域**：v0.3.0 起列國用 Cliopatria（scripts/build_clio.py → cache/clio_polities.json；對照表 texts_zh.py 的 CLIO）。還可以做：十二支派仍是手繪略圖（build_data.py 的 TRIBES）；猶太地在新約時期的分封（加利利、撒瑪利亞、猶太、比利亞、低加波利）；羅馬行省。
3. **年代核對**：行傳事件用恢復本書信著時當錨點平移（原資料 45–49 年 +5、50 年以後 +6），屬推算；創世記介言網站作 1653（按出埃及記介言推算應為 1635，目前用 1635），要對紙本恢復本。
4. **召會歷史（e15 召會歷史 100–1920、e16 主今日的恢復 1920–）**：v1.3.0 有 371 則事件、30 位人物（CH_PEOPLE）（scripts/church_history.py）。只用使用者指定的網站（lsmchinese.org、bibleread.online、bibletool.online、ministrybooks.org、logos-rhema.com；ministrydigest.twgbr.org 也在認可清單內），每則都要有出處網址；標題自己寫短句，不抄原文。好用的讀法：bibleread.online 有英文書報全文（網址 …/book-<書名>-Witness-Lee-read-online/<章>/），用 WebFetch 請它只列「年代｜地點｜人物｜事件」；lsmchinese.org 的 books/*.html 也可以。logos-rhema.com 用 WebFetch 與 Chrome 都打不開（2026-12-25），只能靠搜尋摘錄。還缺：李常受被主接去（1997）、全本恢復本出版年份、《歷史與啟示》其餘各篇；沒有疆域圖層，也沒有世界的河流與國界。
5. **v1.0 架構**：app.js（狀態、時間軸、平面地圖、面板、經文章節）→ 需要時才載入 globe.js（3D）、play.js（導覽、遊戲、歷代歸屬、分享）；兩者都用 `window.BA` 的介面。改疆域或地名後，3D 與遊戲會自動跟著變。導覽內容改 scripts/tours.py。
6. 尚未做：名稱沿革可再加地點。

## LINE 登入 LIFF（走進現場預覽，2026-12-25）

- LIFF 名稱：聖經史地時間軸 走進現場
- LIFF ID：`2012412693-J4myCazi`
- 頻道：Provider「CITC」的 LINE Login channel「活動報名」（Channel ID `2012412693`）
- Endpoint URL：https://scene.bible-timemap.pages.dev/ （2026-12-26 由 https://scene.bible-timemap.pages.dev/scene.html 改為網站根目錄，結尾有斜線）
- Size：Full；scope：openid、profile
- Cloudflare Pages 專案 `bible-timemap` 的 Preview 環境變數 `LINE_LIFF_ID` 已設為上述 LIFF ID（一般文字變數）。Preview 的 D1 綁定 `DB`（資料庫 bible-timemap）保留。
- 預覽部署：main `b85d761` 的 `site/` 部署到分支 `scene`，部署 `ba55d8b6`（https://ba55d8b6.bible-timemap.pages.dev ，別名 https://scene.bible-timemap.pages.dev ）。
- 檢查：https://scene.bible-timemap.pages.dev/api/config 回傳 `"line":"2012412693-J4myCazi"`，且 `"db":true`。
- 正式站（Production）未改環境變數，也未重新部署。
- 備註：`/scene.html` 會 308 轉到 `/scene`，LIFF Endpoint 仍依指示設為 `scene.html`。

### 2026-12-26 修正 LINE 400（invalid url）

- 原因：按「LINE 登入」時，LIFF 以目前網址作為 redirectUri。打開 /scene.html 會被 Cloudflare Pages 308 轉到 /scene，而 /scene 不在原本的 Endpoint https://scene.bible-timemap.pages.dev/scene.html 底下，LINE 回 400 Bad Request（invalid url）。
- LIFF「聖經史地時間軸 走進現場」（LIFF ID 2012412693-J4myCazi，頻道「活動報名」）的 Endpoint URL 已改成 https://scene.bible-timemap.pages.dev/ 。重新載入後讀回一致；Size 仍為 Full，scope 仍為 openid、profile，其餘設定未改。
- 預覽重新部署：main cd9ab9e 的 site/（git archive，52 個檔案，含 index.html，未用 rsync）部署到 Pages 專案 bible-timemap 的 preview 分支 scene。新部署 3e65c970（https://3e65c970.bible-timemap.pages.dev ，別名 https://scene.bible-timemap.pages.dev ）。回滾目標為先前的預覽部署 ba55d8b6。
- Preview 環境變數 LINE_LIFF_ID 與 D1 綁定 DB 保留。部署後 https://scene.bible-timemap.pages.dev/api/config 回傳 "line":"2012412693-J4myCazi"，且 "db":true。
- 檢查：打開 https://scene.bible-timemap.pages.dev/scene.html 會轉到 /scene。進場卡片的登入按鈕（此瀏覽器介面為英文，顯示「Sign in with LINE」）按下去後進入 LINE 登入畫面（access.line.me，標題 LINE Login），不是 400 錯誤頁。送給 LINE 的 redirect_uri 為 https://scene.bible-timemap.pages.dev/?liff.state=%2Fscene 。未完成登入。
- 正式站（Production）部署在此次預覽部署後仍為 4fcb2f49（main cd9ab9e），未手動部署正式站，也未改 Production 環境變數。正式站 /api/config 仍為 "line":""、"db":false。

### 2026-12-26 走進現場 v0.5.0 預覽部署

- 只部署預覽，未動正式站（Production）。來源：main `c216b76`（走進現場 v0.5.0：新關卡「伊甸園」）。以 `git archive` 取出 `site/`（56 個檔案，含 `index.html`，未用 rsync），並把 repo 根目錄的 `functions/` 一併放在部署目錄旁，從該目錄執行 `wrangler pages deploy site --project-name bible-timemap --branch scene`。
- 新預覽部署 `4e30ac96`（完整編號 `4e30ac96-913f-43e5-993b-bcdc1ce1fbfa`，https://4e30ac96.bible-timemap.pages.dev ，別名 https://scene.bible-timemap.pages.dev ）。此預覽分支的回滾目標為先前的預覽部署 `3e65c970`。
- 環境變數與綁定未改。部署後預覽 `/api/config` 回傳 `{"db":true,"google":false,"line":false}`。此版 `functions/api/config.js` 只回傳布林值（`db` 表示 D1 綁定 `DB` 存在，`line` 看的是 `LINE_CHANNEL_ID`，不是 `LINE_LIFF_ID`），所以不能再用它讀出 LIFF ID。
- 檢查（瀏覽器，介面為英文）：
  - https://scene.bible-timemap.pages.dev/ 頁尾為 `v1.5.0`。
  - 「Explore」（探索）面板最上面是「Walk into the scene (3D)」（走進現場），有兩個關卡：The Garden in Eden（伊甸園，Gen. 2:7–17），以及 It is not good for the man to be alone（那人獨居不好，Gen. 2:18–25）。
  - https://scene.bible-timemap.pages.dev/scene.html?s=gen2a 會轉到 `/scene?s=gen2a`，右下角為 `v0.5.0 試作`。
- 部署後正式站仍為 `f38d14d7`（main `fba5f0f`），未重新部署正式站，也未改 Production 環境變數。正式站頁尾仍為 `v1.4.0`。

### 2026-12-26 正式站部署走進現場 v0.5.0（main c7ca647）

- 站長已同意，將「聖經史地時間軸」部署到正式站。來源：main 最新提交 `c7ca647`（`docs: 記錄走進現場 v0.5.0 預覽部署 4e30ac96`，在 `c216b76` 之後）。以 `git archive` 取出完整樹，`site/` 共 56 個檔案，含 `index.html`，未用 rsync；`functions/` 放在部署目錄旁，從該目錄執行 `wrangler pages deploy site --project-name bible-timemap --branch main`。
- 部署前測試：`node --test tests/auth-admin.test.mjs tests/owner-lock-gem28.test.mjs tests/scene-save.test.mjs`，8 項通過、0 項失敗。
- 新正式部署 `d902b83c`（完整編號 `d902b83c-3854-48ab-9987-0e5104660c93`，https://d902b83c.bible-timemap.pages.dev ，正式別名 https://bible-timemap.pages.dev ）。回滾目標為先前的正式部署 `f38d14d7`（完整編號 `f38d14d7-1c64-420f-9053-9266bd3a157e`，來源 main `fba5f0f`）。
- 環境變數、密鑰和 D1 綁定未改。部署輸出有上傳 Functions bundle。部署後正式站 `/api/config` 回傳 `{"db":true,"google":true,"line":true}`。
- 部署後檢查：
  - https://bible-timemap.pages.dev/ 頁尾為 `v1.5.0`。瀏覽器開啟後沒有一直自己重新載入；網址只在載入後改過一次，寫入檢視與語言參數，之後兩次各觀察約 15 秒都保持穩定。
  - 「探索」面板最上面是「走進現場（3D 子關卡）」，有兩個關卡：伊甸園（創2:7–17），以及那人獨居不好（創2:18–25）。
  - https://bible-timemap.pages.dev/scene.html?s=gen2a 會轉到 `/scene?s=gen2a`，右下角為 `v0.5.0 試作`。進場卡片上有「Sign in with LINE」和「Sign in with Google」兩個連結（瀏覽器介面為英文）。
  - 未登入時 https://bible-timemap.pages.dev/api/scene/save 的 GET 與 PUT 都回 401，內容為 `{"error":"unauthorized"}`。

### 2026-12-26 正式站與預覽部署走進現場 v0.7.0（main a5bb306）

- 站長已同意部署正式站。先前幾次部署要求沒有生效，部署前線上 `scene.js` 仍是 `0.5.0 試作`，這次是重送。來源：`isaiahovercomer/bible-atlas` 的 `main` 最新提交 `a5bb306`（`走進現場 v0.7.0：新關卡「起初」（創1:1–2:3）`）。以 `git archive` 取出完整樹，`site/` 共 58 個檔案，含 `index.html`，未用 rsync；`functions/` 放在部署目錄旁，從該目錄執行 `wrangler pages deploy site`。
- 部署前測試：`node --test tests/auth-admin.test.mjs tests/owner-lock-gem28.test.mjs tests/scene-save.test.mjs`，8 項通過、0 項失敗。
- 正式環境（Production，`--branch main`）新部署 `d4429c02`（完整編號 `d4429c02-d59e-49c5-9f6a-b7ab9a29d4ab`，https://d4429c02.bible-timemap.pages.dev ，正式別名 https://bible-timemap.pages.dev ）。回滾目標為先前的正式部署 `d902b83c`（完整編號 `d902b83c-3854-48ab-9987-0e5104660c93`，來源 main `c7ca647`）。
- 預覽分支 `scene` 新部署 `4a991800`（完整編號 `4a991800-8f45-41ff-af27-f73f2156bee9`，https://4a991800.bible-timemap.pages.dev ，別名 https://scene.bible-timemap.pages.dev ）。回滾目標為先前的預覽部署 `4e30ac96`（完整編號 `4e30ac96-913f-43e5-993b-bcdc1ce1fbfa`，來源 `c216b76`）。
- 環境變數、密鑰和 D1 綁定未改。兩次部署輸出都有上傳 Functions bundle。部署後正式站 `/api/config` 回傳 `{"db":true,"google":true,"line":true}`。
- 部署後檢查：
  - https://bible-timemap.pages.dev/scene.js 裏的 `VERSION` 是 `0.7.0 試作`。預覽 https://scene.bible-timemap.pages.dev/scene.js 同樣是 `0.7.0 試作`。
  - 主畫面「探索」最上面的「走進現場（3D 子關卡）」有四個關卡，依序為起初（創1:1–2:3）、伊甸園（創2:7–17）、那人獨居不好（創2:18–25）、人的墮落（創3:1–24）。
  - https://bible-timemap.pages.dev/scene.html?s=gen1 會轉到 `/scene?s=gen1`。瀏覽器語言為英文時，進場卡片標題顯示英文 `In the Beginning`，版本為 `v0.7.0 試作`。加上 `&l=zh` 後，進場卡片標題是「起初」，版本為 `v0.7.0 試作`。
  - 未登入時 https://bible-timemap.pages.dev/api/scene/save 的 GET 與 PUT 都回 401，內容為 `{"error":"unauthorized"}`。預覽站未登入 GET 同樣回 401。
