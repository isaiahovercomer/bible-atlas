# 工作日誌 CHANGELOG

## v0.3.0 — 2026-12-24
- 列國疆域改用 Cliopatria（Seshat，CC BY 4.0）：scripts/build_clio.py 取出聖經地區的 355 幅疆域快照（38 個政權），合併幾乎相同的相鄰快照；
  政權對照表與中文名在 scripts/texts_zh.py 的 CLIO。以色列、猶大依傳統年代對時（聯合王國 1055–975、北國 975–721、南國 975–586），洪水以前不顯示。
  不再使用 historical-basemaps（GPL-3.0）與 AWMC（ODbL），手繪的南北國、亞述、巴比倫、瑪代略圖也一併移除；十二支派仍是手繪。
- 大範圍的政權先畫、小的後畫，小國可以直接點到。
- 譯名：恢復本舊約的 Strong 對映取不到時，先用和合本（interlinear-bible 的 data/cuv）取名，再在恢復本同節經文找最相近的字串；
  複合地名（和合本用「‧」分隔）取完整名稱，並剔除與其他地名相撞的結果。地名有中文 1106/1254（原 1053），人物 2952/2967（原 2888）。
- shoot.py 不再覆寫圖示與預覽縮圖（改由 make_brand.py 產生）。

## v0.2.3 — 2026-12-24
- 網址改為 https://bible-timemap.pages.dev/ （Cloudflare Pages 專案不能改名，另建 `bible-timemap` 專案、刪除 `bible-timeline-atlas`；`bible-timeline.pages.dev` 已被他人使用）
- og:url／og:image／canonical／twitter:image 與預覽縮圖上的網址同步更新；網頁總覽與百寶箱的連結同步更新

## v0.2.2 — 2026-12-24
- 重新設計圖示（地中海岸、約但河與兩個海、行程虛線、時間軸）：favicon.svg、icon-192／512、maskable、apple-touch-icon
- 連結預覽縮圖 og-image.png（1200×630）：標題、說明、十二支派地圖、時期色帶；補 twitter:image、og:site_name
- 產生方式：`python3 scripts/make_brand.py http://localhost:8765`（先在 site/ 開本機伺服器）

## v0.2.1 — 2026-12-24
- 修正：離線快取原本是「快取優先」，改版後要多開一次才看得到新版；改為網路優先（vendor、icons 仍快取優先），離線時才用快取。新版接手時已開着的頁面會自動重新載入一次。

## v0.2.0 — 2026-12-24
- 新增「人物」頁籤：每個時期的人物清單（依出現的事件數排序）、個人生平事件與相關路線；事件卡片上的人名可點
- 「關於」加入「新功能」段落
- 連結預覽：og:image／og:url／canonical 改為絕對網址（當時為 https://bible-timeline-atlas.pages.dev/ ，v0.2.3 起改為 bible-timemap）
- 上線：GitHub repo isaiahovercomer/bible-atlas；Cloudflare Pages 專案 bible-timeline-atlas（v0.2.3 起改為 bible-timemap；連 Git，輸出目錄 site，推送即部署）
- 已加進網頁總覽與百寶箱（isaiahovercomer.github.io、isaiah-hub.pages.dev，v2026.12.24.1）

## v0.1.0 — 2026-12-24
第一版上線。
- 時間軸（15 個時期，可縮放到單一時期）＋地圖（Leaflet，無底圖磚，向量自繪）
- 地名 1,254、人物 2,907、事件 514、行程路線 178、疆域與支派範圍 51、地區 55
- 人名地名：以 Strong 編號從恢復本經文對映取出（scripts/build_names.py）
- 年代：恢復本 66 卷介言的著時／所記時期（bibleread.online）；事件用同一套傳統年代，
  被擄歸回以後與使徒行傳按介言年代校正（scripts/texts_zh.py 的 EVENT_YEAR 與 build_data.py 的位移規則）
- 中英文介面、搜尋、圖層開關、事件／路線／書卷列表、PWA（manifest、service worker）、圖示與連結預覽圖
- 已知不足：疆域為示意（支派、南北國、亞述、巴比倫、瑪代為手繪略圖）；201 個地名尚無中文；
  召會歷史時期只有骨架
