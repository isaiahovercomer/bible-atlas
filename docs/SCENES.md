# 走進現場：3D 子關卡的大原則（2026-12-26 初稿，待使用者確認）

時間軸走到某年、某地時，事件卡片出現「走進現場」，進入一個可操控的 3D 場景。本檔是所有場景共用的原則；每一關另有自己的劇本表。

## 一、內容原則

1. **主線就是經文。** 每一幕對應恢復本的一節或幾節；走到正確主線時，畫面旁浮現那幾節經文，一字不改。經文不放進本 repo，執行時從使用者的「原文聖經」網頁資料取用（中文 rcv-zh、英文 rcv-en）。
2. **三種標示，隨時看得見：**「經文」（逐字）、「依經文還原」（尺寸、地點、次序有經文根據）、「想像補充」（植物、光線、動物的動作等聖經沒寫的）。
3. **支線不改寫聖經。** 選了聖經以外的路，進入一段短的支線結局，標「聖經不是這樣記載」，說明為甚麼，然後回到選擇點。說明只根據恢復本註解和生命讀經，附出處連結；不引用清單以外的來源。
4. **結局是一個經文段落的結束。** 結局畫面列出整段經文、相關的生命讀經連結、回地圖的按鈕。
5. **人物的呈現（待確認）：** 神不具形像，只用光和經文表示祂的說話；玩家不扮演神，也不扮演主耶穌，需要時改用「旁觀者」的視角。墮落以前亞當、夏娃赤身（創二 25），用第一人稱（只見雙手）、遠景、逆光處理。
6. **遊戲性服事經文：** 動作和選擇都要出自經文裏真有的動作（起名、尋找、觀看、行走），不為了好玩另加情節。

## 二、每一關的固定結構

- 入口卡：年代、地點、經文範圍、預計時間、檔案大小。
- 幕（beat）：經文｜場景狀態｜玩家能做的事｜選項與支線｜推進條件。
- 視角：第一人稱／頭頂第三人稱隨時切換；手機虛擬搖桿，電腦鍵盤滑鼠。
- 「只看故事」模式：不操作也能一幕一幕看完。
- 進度自動記住；結局可分享連結。中英雙語。
- 製作順序：先寫劇本表給使用者審 → 通過後才生成模型 → 手機實測 → 上線。

## 三、技術路線（2026-12 查過的現況）

| 部分 | 做法 | 說明 |
| --- | --- | --- |
| 環境（園子、山、城） | World Labs Marble 生成 → 匯出高斯潑濺（SPZ，手機用 50 萬點版）＋碰撞網格 GLB | 目前寫實度最高、又能匯出放進自己網頁的路線；匯出要付費方案 |
| 人物、動物、器物 | Meshy／Tripo／Hunyuan3D 由圖生成 GLB，附骨架與動作 | Hunyuan3D 有每日免費額度；Meshy 免費版要標示出處 |
| 參考圖 | 先用圖像模型畫定稿圖，再由圖生 3D | 這一步可以用 Google 的圖像模型 |
| 手機上即時顯示 | Three.js＋Spark（潑濺渲染，WebGL2）＋Rapier（碰撞） | 都是開源；在手機瀏覽器裏算，不需要雲端渲染 |
| 引擎 | `site/scene.js`（共用）＋每關一份 `scenes/<id>.json` 劇本 | 按「走進現場」才載入 |

- **Google Genie 3 不適用**：它輸出的是即時串流的影像世界，不能匯出，也不能放進自己的網頁。
- **不需要 Google Colab**：畫面是手機即時算的；Colab 只有自己架開源生成模型時才用得上，而那些模型需要的顯示卡比免費 Colab 給的大，改用現成服務比較實際。
- **不必另裝 skill**。第一關做完後，把流程寫成本專案自己的 skill，之後各關沿用。
- 效能分三級自動切換；太舊的手機改用「逐幕圖片＋經文」版。每關的檔案估計數十 MB，第一次進入要下載，之後快取。

## 四、需要使用者做的

- 註冊並登入生成服務（我不能代為建立帳號或付款）；登入後我可以用 Chrome 操作。
- 審每一關的劇本表。
- 用自己的手機試第一個技術樣品，確認跑得動。

## 五、第一關（依使用者指定）

創世記二章 18–25 節，亞當的視角：
1. 二 18：那人獨居不好。
2. 二 19–20 上：神把走獸飛鳥帶到那人面前——玩家給牠們起名（「那人怎樣叫各樣的活物，那就是牠的名」）。
3. 二 20 下：逐一看，誰能作配偶？每一種都試過，沒有找到 → 經文浮現。
4. 二 21：沉睡；取了他的一條肋骨（視角待確認）。選別的部位 → 支線說明後回來。
5. 二 22：建造成一個女人，領她到那人跟前。
6. 二 23–25：那人說的話；結局。
另：創世記一章的創造場景沒有人，用旁觀者視角。

## 六、第一關試作（2026-12-26，免費路線）

- 檔案：`site/scene.html`、`site/scene.js`（共用引擎）、`site/scenes/gen2.json`（劇本）、`site/scenes/a/*.glb`（模型）、`site/vendor/three/`。測試 `tests/test_scene.py`。
- 網址參數：`scene.html?s=gen2&l=zh|en&q=low|mid|high&auto=1&b=<從第幾幕開始>`。還沒有從地圖連過去。
- 免費素材：動物與樹木用 Quaternius、Kenney 的 CC0 低多邊形模型（取自 github.com/mintdotgg/free-low-poly-models），沒有骨架動畫，走動只有上下起伏；地形、草、河、天空是程式畫的。**寫實度有限**，這一版是用來確認流程、操作、經文顯示和手機效能。
- 待確認事項先照建議做：取肋骨一幕用「從上方旁觀」；第一人稱不見身體；頭頂視角和沉睡時用素色人形；女人以遠處光中的身影表示；神不具形像，只有光。
- 支線文字目前只說「經文沒有說…」，不同部位還沒有各自的說明——要有根據（恢復本註解或生命讀經）才寫，等使用者提供方向。
- 手機上的教訓：點開小卡的那一下會同時按到卡片上的按鈕，所以卡片的按鈕延遲 0.38 秒才生效；直式手機水平視角只有約 40 度，要排給人看的東西得收在 ±25 度內。

## 七、第二版（v0.2）定下來的共用作法

以後每一關都照這幾條，劇本（`site/scenes/<id>.json`）寫資料，引擎（`site/scene.js`）不用改。

1. **模型放在 repo 根目錄的 `scene-assets/`**，由 jsDelivr 供應（`…/bible-atlas@<提交編號>/scene-assets/<檔名>.glb`；換模型後要把 scene.js 裏 ASSET 的提交編號一起換，jsDelivr 才不會給舊檔），不放進 `site/`，部署的壓縮檔才不會超過大小上限。動物用 Quaternius 的動畫動物（Walk／Gallop／Idle／Idle_2／Eating），人用 Quaternius 通用動畫人偶（Idle／Walk…），都是 CC0。劇本裏動物寫 `h`（身高，公尺），引擎自己量尺寸縮放。
2. **選錯＝演一小段「想像支線」**：活物走近 → 字幕 → 牠自己的反應（劇本 `animals[].end`）→ 天色暗下來 → 標明「想像支線・聖經不是這樣記載」的卡片 → 「重新選擇」或「看提示」。支線只寫看得見的反應，不替聖經編原因；解釋只引恢復本註解或生命讀經。
3. **走到不同地方有不同結果**：劇本 `spots` 寫地點、半徑、相應經節；`warn` 的地點（善惡知識樹）走近先提示往回走，再近就出現經文的警告和選擇；走太遠也提示往回走。
4. **經文框**：出現四秒左右自己收成右上角一顆小膠囊，點一下再打開。
5. **收集**：劇本 `items` 寫物品、所在經節；撿到就放進背包。物品只用經文裏有的東西（本關：金子、珍珠、紅瑪瑙，創二 11–12）。
6. **拼圖、經驗、等級**：劇本 `piece {i, of}` 是這一關在該卷書拼圖裏的第幾片。過關、一次選對、沒看提示、撿到物品、發現地點都有經驗；等級＝⌊√(經驗÷50)⌋＋1。
7. **記錄格式**（現在存在裝置的 `localStorage['ba.scene.v1']`，以後登入同步就傳這一包）：
   `{ xp, items:{gold:1}, seen:{'gen2.river':1}, done:{gen2:{n, wrong, hints, t}}, pieces:{Gen:[1]} }`
8. **測試**：`tests/test_scene.py` 把 jsDelivr 的模型網址導回本機 `scene-assets/`；`scene.html?b=3`、`?b=4` 可以直接跳到第幾幕看畫面。

## 八、帳號、同步與後台（v0.3）

- 後端是 `site/_worker.js`（Cloudflare Pages 進階模式，單一檔案）：`/api/config`、`/api/login`、`/api/me`、`/api/save`、`/api/logout`、`/api/admin/users`、`/api/admin/claim`。資料在 D1（綁定名稱 `DB`），資料表第一次用到時自己建立。
- 設定（Pages 專案的變數）：`LINE_LIFF_ID`（LINE 登入用的 LIFF ID，前半段就是頻道 ID）、`GOOGLE_CLIENT_ID`（之後加 Google 登入時設）。沒有設定時，頁面上不會出現登入按鈕，其他功能照常。
- 登入不強制：進場卡片、背包、結局卡片上都有登入列。登入後本機記錄和帳號記錄合併（只增不減），之後每次有收穫就同步。
- 只存登入代號、暱稱、頭像網址和遊戲記錄；`DELETE /api/me` 會刪掉帳號和記錄。
- 後台 `admin.html`：第一個登入後按「成為管理員」的人是管理員，之後不能再認領。
- 拼圖片數照 `docs/GENESIS-LEVELS.md` 的關卡總表（草案 40 關）。記錄裏每個過關的關卡帶 `b`（書卷）和 `i`（片號）。
- 測試：`node tests/test_worker.mjs`（後端）、`tests/test_scene.py` 的 `test_account`（前端，用假的後端）。

## 九、v0.4 的更動（取代第八節的後端說明）

- 後端已改成全站共用的登入系統（`functions/api/`，cookie 工作階段，LINE 與 Google OAuth）。走進現場只多一支 `functions/api/scene/save.js`（GET 讀、PUT 合併儲存到 `users.scene_save`）。`site/_worker.js` 已不存在；有 `functions/` 之後不能再用後台拖拉上傳，要用 wrangler 部署。
- 登入列是連結：`api/auth/line/start?next=<目前網址>`、`api/auth/google/start?next=…`；登出 `POST api/auth/logout`。先前為 LIFF 建的應用程式（2012412693-J4myCazi）已用不到。
- 指路：劇本的每一幕在引擎裏設 `GOAL = {x, z, r}`；離目標超過 r 就出現立體箭頭和「帶我去」。新關卡照樣設定即可。
- 關卡清單 `site/scenes/index.json`：`ev` 是主畫面事件的 id，事件卡和「探索」都從這裏列出入口。新增關卡要加一筆。

## 十、通用的幕（v0.5）：新關卡只寫劇本

劇本有 `flow` 就照它一幕一幕走（沒有的是第一關 gen2 的專用流程）。每一幕 `{ "t": 種類, ... }`：

| t | 作甚麼 | 欄位 |
|---|---|---|
| wake | 黑幕中先出經文，再睜開眼睛 | v、cap |
| goto | 立體箭頭指到某處，走到了出經文 | spot（spots 的 k）或 x、z；r；v；ask；light（那裏立一道光）；河用 spot:"river" 加 z |
| choose | 經文裏有答案的選擇；選錯出「聖經不是這樣記載」再重選 | ask、opts[{zh,en,ok,no,warn:節數,item}]、no、hint、v |
| tend | 動手作的工：依序走到幾個點 | at[[x,z]…]、ask、v、xp、done |
| hear | 神說話：光立在面前，經文一節一節出現 | v |
| end | 結局卡（整段經文、收穫、拼圖） | v（可空） |

- `start: [x, z]` 是起點；`spots` 裏加 `tree: 1` 會在那裏長一棵結果子的樹。
- `scene.html?s=<id>&b=<第幾幕>` 可以直接從某一幕開始；`&auto=1` 是只看故事。
- 範例：`site/scenes/gen2a.json`（創2:7–17）。新關卡記得在 `site/scenes/index.json` 加一筆。

## 十一、v0.6 補充

- `read` 幕：`{t:"read", v:[…], look:[x,z], light:1, item:{k,zh,en}}`，經文一節一節出現，停留時間照字數算；`hear` 就是 `light:1` 的 read。
- `actors`：`[{k, kind:"person"|"serpent"|"sword", x, z, ry, s, color}]`，預設看不見。任何一幕都可以加 `show:[k…]`、`hide:[k…]`、`move:{k:[x,z,ry]}`、`dusk:1|0`，在那一幕開始前生效。
- `also:[章…]`：同一卷別章的經文，在劇本裏寫成字串 `"2:16"`。
- 記載的是人的失敗時（如創3），不把「犯罪」作成使用者要選的正確答案；那一段用 read 旁觀，選擇只放在「神原來怎麼說」「神作了甚麼」這類經文裏有答案的地方。
- 範例：`site/scenes/gen3.json`。

## 十二、v0.7 補充：世界的層與旁觀的關卡

- 劇本最上層的 `world` 是開場的樣子，每一幕也可以帶 `world` 改變它：
  `{ lum(亮度 0–1), fog(霧), deep(水面高度；不寫就不動), lift(旁觀者離地高度), trees, grass, river, eden(生命樹與善惡知識樹), sun, moon, stars, fish, animals: "all" | [模型檔名…] | 0 }`。亮度、霧、水位、高度會慢慢變過去。
- `stand: [x, z, yaw, pitch]`（不要和 tend 幕的 `at` 混用）：在那一幕開始時把人放到某處、面向某方（yaw 0 向北，-1.57 向東；pitch 正的是抬頭）。
- 跨章的段落：`ref: {zh, en}` 是整段的出處，`more: ["2:1", …]` 是本章以外要列在結局卡的經節，配合 `also`。
- 不在伊甸園的關卡記得 `eden: 0`，並把 `spots` 留空。
- 範例：`site/scenes/gen1.json`（全程旁觀，只用 read 和 choose）。

## 十三、經文一律用恢復本原句（v0.7.1）

- 劇本裏凡是經文的話，用恢復本原句，寫成 `「原句」（創2:16）`；英文寫成 `“words” (Gen. 2:16)`。不要改寫、不要縮寫；「著」「喫」「祂」照原文。
- 選項若是經文裏的話，加 `q: ["2:16"]` 標出處（只給測試用，畫面上不顯示，免得洩漏答案）。
- 自己寫的話（操作提示、想像的情節）不要加引號，也不要寫得像經文。
- 改完跑 `python3 tests/test_scene_text.py`，會逐字比對。

## 十四、畫面（v0.8）：site/scene-art.js

全部即時由程式產生，一次繪製、沒有後製，手機優先。作法與程式位置：

| 作法 | 在哪裏 |
|---|---|
| 程序化建模、葉叢、果子 | `treeGeo`／`tree`／`forest`（種類在 `KIND`：broad、olive、slim、know） |
| 實例化草木、風 | `meadow`／`patch`：草跟着人走，位置取模，貼地用 GLSL 的 `gnd()` |
| PBR 材質、表面瑕疵 | `soilMap`／`soilN`／`barkMap`／`barkN`（可接續的雜訊） |
| 全域光照 | `bakeSky`：把天空和地面算成環境光（PMREM），開場算一次 |
| 環境光遮蔽 | 樹、草、遠山烘在頂點色；樹下的地面；`contact` 是腳下的陰影 |
| 葉片透光（次表面散射） | `LIT`：逆光時葉子和草透出光 |
| 黃金時刻、空氣透視 | 日頭仰角 21°；`airTint` 改寫 three 的霧：向日頭偏暖、背日頭偏藍 |
| 波浪譜、菲涅耳反射 | `water(river)`：七道波，長波跑得快；河與深淵共用 |
| 體積光、粒子 | `shafts`、`air`（微塵）、`flame`（火焰的劍） |
| 山脊地形、水力侵蝕 | `buildHills`：脊狀雜訊加兩萬六千滴水的侵蝕 |

- **地面公式有兩份**：scene.js 的 `ground()` 和 scene-art.js 的 GLSL `gnd()`，改一份一定要改另一份，不然草會浮起來。
- `world` 多了：`sun`（日頭 0–1，會漸變）、`clouds`、`hills`（遠山升起）；`grass`、`trees` 由 0 變 1 時會長出來。`keep: [[x,z]…]` 是不要長樹的地方。
- 沒有採用：螢幕空間反射、光線步進的雲和水氣（手機太重）、鏡頭光暈（搶經文的焦點）。
- 人和動物仍是 CC0 模型，這些作法改善不了，要換模型。

## 十五、演出（v0.9）：site/scene-act.js

**流程**：先寫分鏡（docs/STORYBOARD.md）→ 文字、題目、選項改 `scripts/scene_base/*.json` → 動作改 `scripts/scene_acts.py` → 執行 `python3 -I scripts/scene_acts.py` 產生 `site/scenes/*.json`（不要直接改產生的檔）。

**放在哪裏**：`read`／`hear` 的 `pre`（經文之前）、`acts:{節:[…]}`（跟着那一節）；`choose` 的 `pre`、`opts[].play`（那個選項的結果）、`undo`（選錯之後還原）、`post`；`keep:1` 表示下一幕接着演，鏡頭不收回。`any:1` 的選擇沒有對錯。新的幕：`touch`（點河水或活物）、`play`（只演出）。

**動作**：一串依次演，`par` 同時演，`nb` 不等它。
- 鏡頭 `cam:{from,to,at,s,orbit}`，`cam:0` 收回；`shake`、`fade`、`w`（等）、`cap`（旁白，不加引號）。
- 人物 `put`、`show`、`hide`、`go`／`run`、`turn`、`do`（動作名）、`lie`、`wear`（veil／apron／coat）、`hold`。
- 活物 `bto`、`beasts`（flee／back／gather／calm／run／hide）、`birds`、`leap`（魚）、`serpent`。
- 景物 `world`、`dusk`、`glow`、`fx`（dust／splash／leaves／petals／light／gather／mist）、`streams`、`thorns`、`pillar`、`snd`。

**規則**：神只用光表示；旁白是想像，不可加引號；經文的話一律恢復本原句並註明出處。鏡頭和主角之間的樹葉會自動略去。

**測試**：網址加 `&spd=4` 演得快四倍，`&b=幕` 從某一幕開始，`&auto=1` 只看故事。

## 十六、文字框與字型（v0.9）
- 樣式都在 `site/scene.html`：`--dark` 深色金邊（畫面上說的話、按鈕、演出時的經文），`--parch` 紙卷（要讀的卡片、經文、背包），角飾是 `--fg`／`--fs` 的 border-image。
- 字型由 `scripts/build_fonts.py` 產生，只含創世記全卷和劇本用到的字；加新的書卷要改 `BOOKS` 再跑一次。授權 OFL，檔案在 `site/fonts/`。

## 十七、結局、走過的路與場景物件（v0.10）

**劇本在哪裏**：第 1–4 關文字在 `scripts/scene_base/`、演出在 `scripts/scene_acts.py`；第 5 關以後文字和演出都在 `scripts/scene_new.py`。都由 `python3 -I scripts/scene_acts.py` 產生，並把每關的結局數和路數寫進 `site/scenes/index.json`。新的關卡用 `level(...)` 開頭、`save(id, d)` 結尾。

**結局**：`d['finale'] = {ask, pre, undo, opts:[end(選項中文, 英文, (結局名), (結局的話), 演出, sayIf={旗標: 話})]}`。每關三個，都是想像的收場，不可和經文相反；卡片上標明是想像。
**旗標與回響**：選項加 `flag:'名'`，後面用 `{if:'名', then:[…], else:[…]}` 或結局的 `sayIf`；`echo` 是結局卡片上「這一趟」列出的話。走過的選項自動記在 `S.seen['關.r.幕.選項']`，結局記在 `S.seen['關.end.n']`，登入後一同同步。

**物件**（`actors` 的 kind，用 `{prop:名, …}` 改變；`vis:1` 一開始就看得見）：
- `altar`：`course`（疊到第幾層）、`fire`、`smoke:'up'|'low'|0`、`lay:'lamb'|'sheaf'|'basket'|0`
- `field`：`grow` 0–1、`dry` 0–1；`tent`：`crouch`；`rain`：`on`；`rainbow`：`on`；`kiln`：`on`
- `ark`：`frame`、`plank`、`pitch`、`door`（0–1）、`roof`、`ramp`、`size:[長,寬,高]`（肘）、`tilt`、`float`、`y:'base'|'sea'`
- `tower`：`k` 0–1；`bird`：`put`、`fly:[點…]`、`round`、`leaf`
- 手裏拿的（`hold`）：lamb、sheaf、basket、baby、staff、hoe、plank、pot、brick、stone、leaf

**新的幕**：`work`（從 `at` 各處搬 `it` 到 `drop`，每次演 `each[n]`）、`touch` 的 `what:'board'`（領活物上方舟）和 `what:'thing'`（點 `k` 裏的人或物，演 `each`）。
**新的動作**：`board`、`leave`、`bput`、`bhide`、`talk`、`bow`（垂頭）、`wear … it:'robe'`。

**測試**：`python3 -m unittest tests.test_scene_plays` 把每一關走到結局、看第二個結局，並把所有選項和結局的演出演一遍。

**v0.11 補充**：`touch` 的 `what:'look'`（轉身看四方，n:4）和 `what:'sky'`（點星空，越點越多）；`slide:{物件, to, s}` 讓物件平移；物件 `city`、`rows`。

## 十八、這一刻與隱藏的結局（v0.12）
設計原則：**docs/LEVEL-DESIGN.md**（作新的一關先讀）。內容寫在 `scripts/scene_moments.py`，由 `save()` 加進每一關。
- `read`／`hear` 的 `moments:{節:{ask, opts:[{zh, en, play, flag}], idle:{play}, ms}}`；gen2 放在 `beats.say.moments`。記在 `S.seen['關.r.m節.選項']`，不選記 `x`。
- `finale.hidden:[{title, riddle, say, play, need:[旗標]}]`：需要的旗標都有、又還沒看過，經文讀完就自己演，不先出卡片。引擎另外給 `still`（這一刻全沒有選）和 `erred`（答錯三次以上）。
- 鏡頭 `cam:{near:[誰, 距離, 角度, 高], cut:1}` 跟着人物的方向取景。物件 `hollow`（地上人形的凹處）、`basket` 的 `full`。

## 十九、畫面：說出技術的名字，一次加一樣（v0.13）
六支 Three.js 教學短片（2026-12-23～30）說的是同一件事：「更真實」沒有用，要指名技術，而且一次開一樣、看過再加下一樣。對照本專案：

| 技術 | 本專案 | 在哪裏 |
|---|---|---|
| 雜訊地形、侵蝕、實例化、葉子透光、柔和陰影、環境光（天空烘成）、林間光束、粒子 | v0.8 起就有 | `scene-art.js` |
| 程式紋理（fbm 顏色）、法線起伏、粗糙度 | v0.13 新增 `ART.grain(材質, 種類, 地面高, 大小)`：石、土、木、布、袍、毛、陶 | `scene-art.js` |
| 遮蔽（腳下和貼地處較暗）、朝上的面積塵土（坡度遮罩） | v0.13，同在 `grain` | `scene-art.js` |
| 低處的霧、調色（暗部偏冷、亮部偏暖） | v0.13 | `scene-art.js` 的 fog、tonemapping 片段 |
| 平面倒影 | v0.13，只有水泉，而且走近才算；低階手機不開 | `K.spring` |
| 磨圓的石頭（十一個平面切球再磨邊）、帳棚夜裏透燈光 | v0.13 | `rockGeo`、`K.tent` |
| **光線追蹤的遠城**：不作模型，每個像素射一條光線，一格一格找牆和屋頂；有日影、夜裏有燈 | v0.24，`town({w,d,h,cell,seed})`；王宮、城門後面和 `city` 自動有；低階手機不畫 | `scene-far.js` |
| 螢幕空間遮蔽（SSAO，半尺寸，46 公尺內） | v0.24 | `scene-post.js` 的 `ao` |
| 逐光（God rays，四分之一尺寸，日頭在鏡頭前方才算） | v0.24 | `scene-post.js` 的 `sky`、`ray` |
| 皮膚透光；衣袍背光透光（SSS） | v0.18；v0.24 | `rules/paint.js` 的 `alive` |
| 亮部收肩：加完光再壓，不可直接截掉，不然天空一片白、有硬邊 | v0.24 | `scene-post.js` 的 `end` |
| 預先烘好的光照探針（短片一用了十三萬個） | 不用：檔案太大；天空烘成的環境光已經夠 | — |
| 體積煙霧（raymarching）、全畫面光暈、動態模糊 | 不用：手機太重 | — |

新的東西用 `mat(顏色)` 就自動有質地；種類寫在 `makeProps` 的 `MADE`。驗收用同一鏡頭拍前後對照，不要只看新的。
新東西：`palace`（`open`、`flick`）、`palm`、`pyramid`、`camel`（`kneel`，用 `slide` 就會走）、`pits`、`spring`、`crowd`（遠看的隊伍）、`item`（`it`＝手上的小東西）。
v0.14 再加：`lights`（三道光；`n` 選哪幾道）、`pebbles`（`n`＝留幾塊）、`ring`（一圈石頭）；`item` 多了 basin、spread、meat、flour。

## 二十、從首頁進去、走完接着走（v0.15、主站 v2.0）
- 首頁地圖的立體圖釘：座標寫在 `scripts/scene_acts.py` 的 `AT`（緯度、經度；第三個 1＝經文沒說明地點，只約略標示，彈出的卡片會說明）。新的一關一定要加。離得太近的會併成一支。
- 縮圖 `site/scenes/thumb/<關卡>.webp`，640×400。新的一關要拍一張（關掉介面、`q=mid`），探索頁、圖釘卡片都用它。
- 結束的卡片下面固定有「下一關」（照 index.json 的次序；最後一關則找第一個還沒走過的）和「回首頁」。
- 配色和主站一致：霧灰、炭灰、赭紅。不再用羊皮紙色。

## 二十一、草木（v0.26）

- **遠樹**：`portrait()` 給每一種樹拍一張照，`cardMat()` 把它貼在永遠朝鏡頭的平面上，`lod(x, z)` 在人走動兩公尺多以後重排遠近。換手的距離 26／40／52 公尺（低、中、高檔），交界十公尺用網點淡換。
- **草**：底下一層圖卡，上面是真草葉；顏色用同一條公式 `TONE`。在場的人和走過的路用 `U.feet` 壓倒。
- **不長草的地方**：物件在 `scene-props.js` 的 `MOW` 表寫半徑，擺出來時自己登記。
- **對照畫面**：網址 `auto=1&b=拍號` 直接停在某一拍；跳拍不會補跑前面的佈置（例如河水），所以只適合看鏡頭，不能當作整關的測試。
- 已知的小地方：跪下的動作，袍子底下看得見鞋而看不見小腿。
