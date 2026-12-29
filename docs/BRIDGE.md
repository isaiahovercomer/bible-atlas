# 和「主恢復全球開展代禱地圖」互相接通

姊妹網站 https://propaoverseas.pages.dev/ 。程式：`site/bridge.js`；國家對照：`site/data/country.json`（`python3 -I scripts/build_country.py <對方的國碼對照 json>`）。

## 我們送出去的

- `?from=timemap&theme=day|night`，有國家時加 `&country=<ISO3>`。
- 入口：選單「主恢復全球開展地圖」；時間軸最後一站「神聖歷史的延續」（主後 2026 年，保羅在羅馬被囚那一則也指向它）；事件卡片、地名、圖釘上的「查看此地今日主恢復的開展與代禱」。

## 我們收的

- `theme=day|night`：頁首的小段程式在畫面出來以前就套上，並記住（`localStorage['ba.theme']`）。
- `from=propaoverseas`：最上面出現「← 返回全球開展代禱地圖」。
- `country=<ISO3>`：飛到那個國家，時間換到那裏的代表事件（`KEY`），並列出那裏所有的事件；用過就從網址拿掉，免得重新整理又跳回去。沒有記載的國家只出一行提示。

## 地方屬於哪一國

照底圖的現代國界判斷，海邊的取最近的。例外照聖經的地區：敘利亞的安提阿今天在土耳其境內，算 `SYR`；巴勒斯坦地區（`PSE`）併在 `ISR`、梵蒂岡併在 `ITA`，因為對方的聖經歷史清單用這幾個。經文沒有說明確切位置的場景（圖釘打問號的）不附國家按鈕。

## 夜間主題

`:root[data-theme=night]`，只在大地圖頁。顏色在 `style.css` 最後一段；3D 地球在 `globe.js` 的 `theme()`；平面地圖用濾鏡調暗。
