# 速度：怎麼作的、改東西時要記得什麼

- **地形圖磚** `site/dem/`：`scripts/speed/dem.py` 產生（可中斷再續）。`relief.js` 先用自己的，沒有才去 S3。
- **字型** `site/fonts/s/` 和 `fonts.css`：`scripts/build_fonts.py` 之後跑 `scripts/speed/fonts.py`。原字型在 `scripts/fonts/`。第一片是開場和首頁看得到的字。
- **資料** `site/data/p/`：改了 `data/base.json`、`world.json`、`polities.json` 一定要再跑 `scripts/speed/pack.py`，不然網頁看到的還是舊的。
- **快取** `_headers`：同一個檔案被兩條規則套到時，值會接在一起。要換掉先寫 `! Cache-Control`。
- **發版**：除了 `app.js`、`index.html`、`sw.js`，`index.html` 裏預先載入的 `globe.js?v=` 也要改。改 `/lamp/` 的任何檔案，頁尾版本一定要變，存下來的版本才會換。
- **Service worker**：先給存好的，背後比 `index.html`；不同就整批換好，通知頁面出現「更新」按鈕。
- **圖磚引擎** `lamp/gl.js` 有改過一處（`clearFadeHold` 先看圖磚在不在）；換新版引擎時要再改一次或確認已修。
- **量測**：`node tests/speed_serve.mjs` 照 `_headers` 和壓縮開本機站，再用慢速 4G 量。
