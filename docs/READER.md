# 文集閱讀頁

公開目錄由 `scripts/build_reader_index.py` 讀取本機目錄產生，分別產生 `site/data/reader-nee.json` 與 `site/data/reader-lee.json` 合併索引，只含書名、篇題、編號及是否有文章網址，不含段落。`has_content` 表示來源有文章網址，並不保證全文已匯入；尚未匯入時顯示「這一篇還沒有放入」。閱讀頁用既有登入和 `btm_session`，文章 API 每次先驗證帳號，再從私有 R2 讀取，回應 `private, no-store`；既有 service worker 排除 `/api/`。

倪文集第三輯第三、四冊與第二冊合併至 `n302*`。第三輯第十六冊在現有書目及軌跡沒有對應，使用獨立 ID `nee-3-16`。多書合冊按來源段落順序對應書目；權柄與順服上下編合併，坐行站的附錄歸入後一書。各段與站上書目的細部對應仍需人工核對。李文集的目錄頁條目列出標題並標為無內文。

文字經 OpenCC `s2tw` 與書房用字轉換；專有名詞及原題仍需人工抽樣核對，尤其人名、地名和篇名。原題《什麼是新約》與〈基督徒的信仰是什麼〉保留原字。

## 本機驗證

安裝 Python OpenCC，執行 `python3 scripts/build_reader_index.py`。在 `/tmp/wrangler-run-cod33` 建立空的 `package.json`，用 Wrangler 的 `d1 migrations apply DB --local --persist-to /tmp/cod33-reader-tmp/persist` 套用本機 migration，再執行 `python3 scripts/upload_reader_content.py --limit 30`；腳本只支援本機 R2，重跑依持久化路徑、物件鍵及轉換後內容雜湊略過已上傳文章；變更轉換規則時會重新上傳。紀錄檔須與對應的本機 R2 持久化資料一起保留，若刪除或重建 R2，須刪除該紀錄後重跑。索引以原書 ID 作為鍵，包括 `n302*`。閱讀頁以安全文字節點標示段落中的經文出處，提供四種主題與篇章導覽。暫存和持久化目錄限定在 `/tmp/cod33-reader-tmp`。以相同持久化路徑啟動 Pages dev，並透過臨時隨機 `SESSION_SECRET` 建立本機測試 session。勿將全文、暫存資料或密鑰放進 repo。

## 上線前及回滾

1. 先確認全文使用授權。`bible-timemap-reader-content` 私有 bucket **尚未建立，須取得 Isaiah 同意後建立**。
2. 建立 bucket 並確認 Pages 的 `CONTENT` 綁定可用，再由經授權的上傳程序匯入全文；目前腳本只支援本機，正式上傳程序尚待完成並另行核准。
3. 確認登入、存取控制及文章後再部署 Pages。現在的 `wrangler.toml` 已宣告綁定；若 bucket 尚不存在即部署，部署會失敗。
4. 回滾時先將 Pages 還原至前一版本，確認流量不再使用此綁定，再依保留政策處理 bucket；不要刪除唯一內容備份。

尚待人工審核書目分段、OpenCC 專名與原題、逐篇匯入狀態，以及正式環境權限與上傳程序。

資安自檢：檢查文章編號、登入驗證、私人快取標頭、經文標記的文字節點及上傳路徑限制；未發現高把握問題。未執行需要網路的相依套件稽核及 Wrangler 整合測試。
