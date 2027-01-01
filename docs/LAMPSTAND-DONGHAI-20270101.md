# 東海會所街景核實・第一批實作計畫（2027-01-01）

基於 main 47913c9；保持會所 ID、座標、全臺名錄及登入／D1 不變。
1. 先測試外觀獨立標識（橫招、直招、雙扇格門），B1 模型不應包含門口招牌。
2. 依 2025 年 12 月 Google 街景（8 新興路47巷，同一 panorama，朝向約 232°）修正入口：粉紅磁磚與白色水平線、紅白招牌、雙扇格門、淺色雨檐。尺寸僅視覺估算；不推斷地下室動線、屋頂或背面。
3. 保留既有 B1 示意、會所資料 ID 及圖鑑獎勵；新增來源區、精確街景與 Google 地圖連結，更新模型的預覽圖以供現有會所專屬圖卡。
4. 將模型版本更新至 29，重建原 site/lamp/scene3d.min.js 及生成 halls.js；測試所有既有 Node 測試與瀏覽器 390px、桌面場景。若未通過不得合併部署。
5. 重新查最新 main，確認不覆蓋並行變更；合併後在既有 bible-timemap Pages 正式專案完整部署 site + functions、不改 D1 / migrations；確認部署 SHA／公共入口與新招牌。
## 實景核對紀錄（2027-01-01）
- [台中市召會官方聚會資訊](https://www.churchintaichung.org/meeting_place.html)：西一照顧區、十大區，東海會所新興路47巷8號地下室。與[臺灣眾召會通訊錄](https://www.churchintaipei.org/directory/taiwan)相符。原遊戲用22會所互動地圖分組 9，不改分類、不改原有座標 ID。
- [Google 街景，2025年12月，招牌所在街角](https://www.google.com/maps/@?api=1&map_action=pano&pano=8Agg3fC3MvIsPVT6DVFH7w&heading=232&pitch=8)：同一全景轉向約176–276°後，可見粉紅色小磁磚與白色水平帶、白底紅框「神愛世人／台中市召會 東海會所」橫招，以及白底紅字、底部紅底白字的直招；入口正下方有淺色雨檐、雙扇金屬格柵門。以自繪3D幾何與字型重建；不轉載 Google 街景照片、車牌或行人。側面的圓形圖樣未能精確核實，未描摹。
- 原B1室內與屋頂保留示意，不假定地下室從哪裏進入；樓層數、背面、精確尺度、外牆完整窗數仍待更多同址圖像核查。
- 圖卡預覽由 1200×900 的實際 WebGL canvas 渲染，現有圖鑑仍使用 MODEL 的 preview-donghai.webp。此圖卡是模型圖，不是實拍。
- 本機回歸：node --test tests/donghai-model.test.mjs；以 Chrome Playwright 在390、1200px檢視入口、實景佐證面板、B1切換；檢查來源與地點連結、無橫向溢出、無 pageerror。測試指令：設定 NODE_PATH 至 playwright-core 所在 node_modules、PLAYWRIGHT_CHROME 至瀏覽器執行檔、DONGHAI_ARTIFACT_DIR 至既有輸出資料夾；node tests/verify-donghai.cjs。需要重新產生專屬圖卡時再設定 DONGHAI_RENDER_PREVIEW=1。