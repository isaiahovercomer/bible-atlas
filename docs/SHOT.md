# 一鍵截圖

`site/shot.js`，四個頁面共用；畫版面用 `site/vendor/modern-screenshot.js`（4.7.0，MIT），第一次按才載入。

- 加到新的頁面：先載入 `shot.js`，放一個 `SHOT.button()`（或 class 是 `shotb` 的按鈕），再 `SHOT.set({ title, bare, repaint, before, after })`。
  - `title`：圖片下面那一條的字。`bare`：選「只要畫面」時要藏起來的選擇器。`repaint`：平常不重畫的 3D 畫布（地球）用來叫它畫一幀。`before`／`after`：截圖時把演出停住、放開（`TIME.hold`）。
- 3D 畫布平常讀不到內容，所以在網頁畫完的同一幀先抄成 2D 畫布，暫時頂替，截完再換回來。不用打開 preserveDrawingBuffer，平常不會變慢。
- 按鈕不可以蓋住能點的東西：走進現場的按鈕排在右上角那一列，不放在畫面中間（會擋住點人物、活物）。
- 圖片在自己的裝置上做，不上傳。
