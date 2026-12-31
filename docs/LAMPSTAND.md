> 2026-12-31：地圖和打卡已合併到 `/lamp/`（見 LAMP.md）。這裏只保留模型頁和名錄、模型的原始檔。

# 看見金燈臺模型維護

正式站使用 bible-timemap 這個 Pages 專案。由版本庫根目錄執行 npx wrangler pages dev site，在 /lamp/ 的探訪護照開啟 /lampstand/gallery。新功能先用獨立分支部署預覽，合併前確認主站版本與正式站一致。部署必須包含完整 site 和 functions，請勿用舊網站的單一目錄覆蓋全站。

- /lamp/ 的禱告與點燈邏輯沿用 LAMP.md。/lampstand/ 為獨立探索版本，有自己的打卡紀錄，模型預覽不觸發打卡。
- site/lampstand/controls20.js 共用平移、縮放、置中。city20.js 負責復興與臺北三，nantou20.js 負責中部相調中心，viewer20.js 搭配 models18.js 和 atlas18.js 負責其他模型。地圖使用 overlay18.js。
- 修改建築請核對門牌、入口朝向、Google 地點照片及空拍，分清所在樓層與整棟。資料不足保留草稿字樣，並同步更新模型頁、gallery.html 與縮圖。切勿把查無街景當作該地沒有街景。
- 發布前檢查手機直橫向、雙指縮放和平移、置中、分享文字、舊網址轉向、GPS 與兩個地圖的登入流程。請勿提交 .wrangler、登入憑證、個人定位或第三方照片原檔。
