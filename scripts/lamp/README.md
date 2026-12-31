# 看見金燈臺：立體街景的原始碼

`site/lamp/scene3d.min.js` 由這裏打包：在暫存資料夾 `npm i three@0.180.0 earcut pbf @mapbox/vector-tile esbuild`，把三個 .js 放進去，執行
`npx esbuild index.js --bundle --minify --format=iife --global-name=LAMP3D --outfile=<repo>/site/lamp/scene3d.min.js`。

會所名單在 `site/lamp/halls.js`；改了名單要跑 `node scripts/lamp/halls.mjs`，重新產生伺服器認得的編號 `functions/api/_lib/halls.js`。

開場地球的圖磚：`npm i three-globe` 之後執行 `python3 scripts/lamp/earth.py node_modules/three-globe/example/img`（NASA 影像）。
