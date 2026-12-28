# 人物模型（第二代）

42 個人物，`site/people/*.glb`，每個 0.34–0.9 MB；頭像 `site/people/*.webp`。

- 素材：MakeHuman 社羣的 CC0 衣物、皮膚、頭髮、鬍子（static.makehumancommunity.org 的 suits02、bodyparts05、skins01、skins02），人體用 ara3d（MIT）＋ara3d-data（MakeHuman，CC0）。
- `scripts/people/mhclo.py`：把 .mhclo／.obj 轉成 ara3d 的 pack。
- `scripts/people/dress.js`：長袍、皮膚合圖、鬍子、用布料模擬蓋下來的頭巾、冠、長髮往外推。
- `scripts/people/bake.py`（`bake.html`）：照 `looks.json` 烘成 glb。`thumbs.py`：拍頭像。
- 衣服的顏色和花紋不烘在模型裏：`site/rules/paint.js` 在畫面上染色（共用 `cloth.webp`、`cloth_n.webp`），所以同一個模型可以換衣服。
- 頭巾穿模時：先縮頭骨和頭髮，再加大肩膀的間隙；不要只加厚布。
- 臉的特寫：鏡頭對準臉骨（scene-act.js 的 `near`）。
