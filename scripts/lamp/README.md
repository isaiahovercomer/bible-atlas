# 看見金燈臺：立體街景的原始碼

改了 city.js、lampstand.js 或會所模型，執行 `scripts/lamp/build.sh` 重新打包 `site/lamp/scene3d.min.js`。

會所名錄、臺中分區和 3D 模型的來源是 `site/lampstand/`；那邊有改動時執行 `node scripts/lamp/halls.mjs`（座標改了，舊編號會自動對到新編號）。

開場地球的圖磚：`npm i three-globe` 之後執行 `python3 scripts/lamp/earth.py node_modules/three-globe/example/img`（NASA 影像）。

- `relief.py`：臺灣的地形底圖 `site/lamp/relief/{z}/{x}/{y}.webp`（z5–z10）。海岸線或配色改了才要重跑。
- `foes.js`：巨人、墮落的天使、火、煙和對戰的畫面；人體用 `site/people/giant.glb`，動作用 `moves.glb`，石頭和裂痕是 shader 畫的。
