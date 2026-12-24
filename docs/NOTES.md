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

## 進度（2026-12-24 第一版 v0.1.0）
使用者決定：年代＝恢復本為準、缺的用傳統年代補；範圍＝亞當到使徒時代，之後延伸召會歷史；四段都要細；名稱「聖經史地時間軸」。
預覽 artifact：https://claude.ai/artifact/29zbgbmy3c325ikeLuY8uz （slug 095a95b7-c61d-421a-a938-7cc6062b14b5，私人）。尚未放上 GitHub、尚未上線。

建置流程（都在 /home/claude/bible-atlas）：
1. `python3 -I scripts/build_names.py` → cache/names.json（TIPNR Strong 編號 × 使用者 interlinear-bible 的 rcv-zh/rcv-en 詞語對映，取恢復本譯名）
2. `python3 -I scripts/build_data.py` → site/data/{core,places,polities,base}.json
3. `python3 -I scripts/build_site.py` → preview/index.html（單檔）；artifact/ 目錄是發布到 claude.ai 的版本（Leaflet 走 cdnjs）
4. `python3 -I scripts/shoot.py http://localhost:8765` → 截圖檢查、產生 icons 與 og-image（先在 site/ 開 http.server 8765）
手寫內容在 scripts/texts_zh.py：事件中文標題、恢復本 66 卷著時／所記時期（bibleread.online 介言）、年代校正、路線中文名、時期。
網站：site/（index.html、app.js、style.css、sw.js、manifest、vendor/leaflet、icons）。純前端、Leaflet 1.9.4、無框架。

已知待辦：
- 疆域：十二支派、南北國、亞述、巴比倫、瑪代是手繪略圖，要精修；historical-basemaps 的近東部分很粗
- 譯名：201 個地名沒有中文、另有標 q 的待校對；罕見地名可能擷取錯
- 年代：行傳事件用「恢復本書信著時」為錨點平移（T45–49 +5、T50 以後 +6），屬推算；創世記介言網站作 1653（應為 1635）待對紙本
- 召會歷史（e15）只有骨架，內容要從職事書報整理（lsmchinese.org 等使用者認可的站）
- 尚未做：小遊戲、地形暈渲、古今地名沿革頁、人物年譜／家譜、書卷著地標示、PWA 實測
- 上線：建 repo（建議 isaiahovercomer/bible-atlas，公開，資料授權含 GPL-3.0／CC BY-SA／ODbL 需標示來源並同條款開放）、GitHub Pages、加進網頁總覽與百寶箱
