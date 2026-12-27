# 離線包

- 「探索」裏按「下載」，把全站（約 39 MB：關卡、人物、擂台、字型、創世記一到十九章恢復本）存進 `ba-offline`。清單 `site/offline.json`，發版前跑 `python3 -I scripts/offline_manifest.py <interlinear-bible>`。
- 更新版本時 `ba-<版本>` 會換掉，`ba-offline` 留着；存過的人打開網站六秒後，在背後只補有變的檔案。
- 主機把 `arena.html` 轉到 `/arena`，轉址的回應不能拿來開頁面，`sw.js` 的 `plain()` 重新包一次，`names()` 兩種寫法都找。2.3.0 以前沒有處理，離線從連結進關卡會回到首頁。
- 不在包裏：地形底圖、地點照片、登入、後台。
- **同步**：離線的進度存手機。`online` 一響就 GET 帳號的記錄、逐項取較高的、再 PUT 回去（`arena.js` 的 `sync`、`scene.js`）；後端 `mergeSceneSave` 同一規則。隊伍穿戴以較新的為準。兩支手機各自離線玩，取較高的，不相加。
- 測試：`tests/test_offline.py` 下載後關掉主機、清掉平常的快取，再開關卡、擂台、首頁。
