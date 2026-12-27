# 聖經之旅 The Bible Journey

恢復本聖經實境探索（原名「聖經史地時間軸」）

拖動時間軸，看聖經所記載的歷史在地圖上展開：列國疆域、十二支派、地名、事件與人物行程路線。使徒時代以後接上「召會歷史」與「主今日的恢復」：啟示錄二、三章七個召會所豫表的七個時期，以及主恢復的進展，每則事件附職事書報出處。
An interactive timeline atlas of the lands and history of the Bible (Chinese / English).

**線上 Live：https://bible-timemap.pages.dev/**

- 網站 Site：`site/`（純前端靜態網頁，Leaflet 1.9.4，無框架、無建置步驟）
- 資料建置 Data pipeline：`scripts/`
- 功能設計參考開源專案[江山時序](https://github.com/DeanChensj/jiangshan-map)；本站程式另行撰寫。

## 年代與譯名

- 各卷的著時與所記時期依**聖經恢復本**各卷介言；事件年代採同一套傳統年代（創造約主前 4004 年、出埃及約主前 1491 年），
  被擄歸回以後與使徒行傳的事件按恢復本介言校正。所有年代都是約數。
- 中文人名、地名不是另行翻譯，而是用 Strong 編號從恢復本經文對映取出；出現次數很少的名稱可能有誤（資料中標 `q`）。
- 疆域是示意性的近似範圍，不是測繪成果，取自 Cliopatria；以色列、猶大兩國的起訖依傳統年代，洪水（主前 2348 年）以前不顯示列國。十二支派（`src: "towns"`）由約書亞記的城邑清單推算；新約分封（`src: "sketch"`）是手繪略圖。

## 資料來源與授權 Sources & licences

| 內容 | 來源 | 授權 |
|---|---|---|
| 地名座標、地區範圍 | [OpenBible.info Bible Geocoding Data](https://github.com/openbibleinfo/Bible-Geocoding-Data) | CC BY 4.0 |
| 歷代名稱（`site/data/names.json`） | [Pleiades](https://pleiades.stoa.org/)，核對用，人工選定 | CC BY 3.0 |
| 遺址照片（`photos/`、`site/data/photos.json`） | Wikimedia Commons 等，由 OpenBible.info 選輯；已裁切、縮小 | 逐張標示（`site/data/photos.json` 的 `i`：作者、授權、出處、英文說明、中文說明）；縮圖沿用各原圖的授權 |
| 人物、事件、經節年代 | [Theographic Bible Metadata](https://github.com/robertrouse/theographic-bible-metadata) | CC BY-SA 4.0 |
| 平行與引用經文 | [UBS Parallel Passages](https://github.com/ubsicap/ubs-open-license) | CC BY-SA 4.0 |
| 地形（線上讀取） | [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) | 開放資料，須註明來源 |
| 3D 地球程式（`site/vendor/maplibre-gl.js`） | [MapLibre GL JS](https://github.com/maplibre/maplibre-gl-js) 5.24 | BSD-3 |
| 3D 地球的拉丁字形（`site/vendor/glyphs`） | Noto Sans，取自 [maplibre/demotiles](https://github.com/maplibre/demotiles) | OFL |
| 羅馬行省（`site/data/polities.json` 的 `k`='prov'） | [DARE](https://dh.gu.se/dare/)／[klokantech/roman-empire](https://github.com/klokantech/roman-empire)（放在 `sources/dare/provinces.geojson`），經調整 | CC BY |
| 羅馬大道（`site/data/roads.json`） | [AWMC geodata](https://github.com/AWMC/geodata) | ODbL 1.0 |
| 召會歷史（主後 100 年以後）的事件與分期 | 倪柝聲、李常受職事書報（出處與網址列在 `scripts/church_history.py` 的 `CH_SRC`；事件標題為本專案自行撰寫的短句） | © Living Stream Ministry／臺灣福音書房 |
| 行程路線 | [UBS Bible Routes](https://github.com/ubsicap/ubs-open-license) © United Bible Societies 2023（Dr. Leen Ritmeyer） | CC BY-SA 4.0 |
| 專有名詞與 Strong 編號 | [STEPBible TIPNR](https://github.com/STEPBible/STEPBible-Data)（Tyndale House, Cambridge） | CC BY 4.0 |
| 列國疆域 | [Cliopatria](https://github.com/Seshat-Global-History-Databank/cliopatria)（Seshat Global History Databank） | CC BY 4.0 |
| 海岸線、河流、現代國界 | [Natural Earth](https://www.naturalearthdata.com/) | 公有領域 |
| 譯名、各卷年代 | 聖經恢復本 © Living Stream Ministry／台灣福音書房 | — |

本 repo 的程式碼採 GPL-3.0（見 `LICENSE`）。`site/data/` 內整理後的資料依上表各來源的條款使用與再分發：
引用時請標示上列來源；由 CC BY-SA 資料衍生的部分（人物、事件、路線）須以相同條款分享。
本 repo **不含**恢復本經文；建置譯名時所需的經文對映資料不在此 repo。

## 重新建置資料

```bash
# 1. 取得原始資料（放在 sources/，已列入 .gitignore）
git clone --depth 1 https://github.com/openbibleinfo/Bible-Geocoding-Data sources/openbible-geocoding
git clone --depth 1 https://github.com/robertrouse/theographic-bible-metadata sources/theographic
git clone --depth 1 https://github.com/STEPBible/STEPBible-Data sources/stepbible-data
git clone --depth 1 https://github.com/Seshat-Global-History-Databank/cliopatria sources/cliopatria   # 解壓 cliopatria.geojson.zip
git clone --depth 1 https://github.com/ubsicap/ubs-open-license sources/ubs-open-license
# Natural Earth：ne_10m_land、ne_10m_lakes、ne_10m_rivers_lake_centerlines、ne_50m_admin_0_countries、ne_50m_land 的 geojson 放 sources/natural-earth/

# 2. 譯名（需要逐詞對到 Strong 編號的恢復本資料，放 user-repos/interlinear-bible/data/；
#    沒有這份資料時可跳過，直接用 repo 內的 cache/names.json）
python3 scripts/build_names.py

# 3. 列國疆域（沒有 Cliopatria 原檔時可跳過，直接用 repo 內的 cache/clio_polities.json）
pip install shapely
python3 scripts/build_clio.py sources/cliopatria/cliopatria.geojson

# 4. 產生 site/data/*.json
python3 scripts/build_data.py
```

手寫內容（事件中文標題、恢復本各卷年代、年代校正、路線中文名、時期）都在 `scripts/texts_zh.py`。
開發筆記見 `docs/NOTES.md`，改版紀錄見 `CHANGELOG.md`。

## 部署

Cloudflare Pages 專案 `bible-timemap` 連這個 repo：不需建置指令，輸出目錄 `site`，推到 main 即部署。
