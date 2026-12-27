## BTM-1226-03 正式站部署走進現場 v0.8.0
- 狀態：開始
- 開始時間：2026-12-27T00:00:13Z
- 結束時間：進行中
- 部署的提交：尚未部署
- 部署環境與編號：尚未部署
- 檢查結果：尚未檢查
- 沒做的事與原因：無
- 需要站長處理的事：無

## BTM-1226-02 預覽分支 scene 部署走進現場 v0.8.0
- 狀態：完成
- 開始時間：2026-12-26T21:48:10Z
- 結束時間：2026-12-26T21:49:10Z
- 部署的提交：54f85bd（main 最新；site/ 與 functions/ 與 f138f40 相同，走進現場 v0.8.0）
- 部署環境與編號：Preview 分支 scene，9a030918-6c61-48fe-977f-9dc4134e1633，https://9a030918.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 b09d2f19-5672-43cd-ae87-397faf06abe6
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 的 VERSION 是 0.8.0 試作：通過（實際看到 `const VERSION = '0.8.0 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/scene-art.js 回 200：通過（HTTP 200，36029 bytes，與 repo 的 site/scene-art.js 一致）
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 d4429c02-d59e-49c5-9f6a-b7ab9a29d4ab，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.7.0 試作'`。環境變數與綁定未改。
- 需要站長處理的事：無

## BTM-1226-01 預覽分支 scene 部署走進現場 v0.7.1
- 狀態：完成
- 開始時間：2026-12-26T20:32:11Z
- 結束時間：2026-12-26T20:33:15Z
- 部署的提交：47756f0
- 部署環境與編號：Preview 分支 scene，b09d2f19-5672-43cd-ae87-397faf06abe6，https://b09d2f19.bible-timemap.pages.dev（別名 https://scene.bible-timemap.pages.dev）。預覽回滾目標為先前的預覽部署 4a991800-8f45-41ff-af27-f73f2156bee9
- 檢查結果：
  - (1) https://scene.bible-timemap.pages.dev/scene.js 的 VERSION 是 0.7.1 試作：通過（實際看到 `const VERSION = '0.7.1 試作'`）
  - (2) https://scene.bible-timemap.pages.dev/scenes/gen1.json 裏有「地要長出青草，和結種子的菜蔬，並結果子的樹木」：通過
- 沒做的事與原因：沒有動正式站（Production）。部署後正式站仍是 d4429c02-d59e-49c5-9f6a-b7ab9a29d4ab，https://bible-timemap.pages.dev/scene.js 仍是 `const VERSION = '0.7.0 試作'`。環境變數與綁定未改。
- 需要站長處理的事：無
