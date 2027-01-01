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

## 文集搜尋

搜尋頁的書名篇題由瀏覽器讀公開索引，無須登入；內文及語意 API 先用 `resolveActiveUser` 驗證登入，回應一律 `private, no-store`。空格、「且」、AND、+ 表示交集；「或」、OR、| 表示聯集；前綴「-」或「不含」排除；英文雙引號或「中文引號」表示完整片語，亦支援括號。最多 200 字、20 個詞，至少要有一個正向詞。搜尋結果最多 50 筆，摘要僅登入後提供，跳脫後只加入 mark；閱讀頁定位結果段落，並以文字節點標記整篇文章的正向搜尋詞；經文出處的顏色與搜尋標記可以同時顯示。內文結果依重建索引時的文集與篇章目錄順序、段落順序排列，不依相關度排序；同一文章出現在多個書目時，依該文章首次出現的位置排列。最多顯示前 50 筆，超過時提示還有結果。排序更新後須重建並重新匯入本機搜尋索引。

D1 每段存正規化文字及字元倒排索引（Unicode 字元轉成 ASCII 十六進位 token），以 FTS5 過濾候選，再用參數化 `instr` 精確比對整個詞句和布林條件。這比二字元索引更支援單字；相對地常用字候選較多，需在實際資料上量測 D1 查詢成本。含純排除分支的聯集為確保正確性會退回掃描，可能較慢。FTS5 只儲存索引所需 token，沒有使用不確定支援的 trigram tokenizer。索引及段落內容不得放進 repo。

本機先套用 `migrations/0003_reader_search.sql`，再執行 `python3 scripts/build_reader_search.py`，產出的 SQL 僅位於 `/tmp/cod33-reader-tmp/reader-search.sql`。例如使用 `wrangler d1 execute DB --local --persist-to /tmp/cod33-reader-tmp/persist --file /tmp/cod33-reader-tmp/reader-search.sql` 匯入；腳本每次重建，不是增量匯入。若沙箱無法開啟 socket，請在自己的本機環境執行。建立 SQL 期間來源持續更新，應在資料穩定後重跑；匯入前先備份本機資料庫。

`python3 scripts/build_reader_vectors.py` 只在記憶體依段落合併約 400 字切塊並統計，不呼叫服務。單段超過目標時不拆段；另有明確指定 `--upload --index 索引名稱` 的遠端匯入模式，從環境變數取得帳號及權杖；本次並未執行。語意 API 在 AI、Vectorize 或 CONTENT 綁定缺少時回 503；已預留 bge-m3、1024 維與段落範圍的查詢流程。上線前須另行取得 Isaiah 同意、建立 Vectorize 索引及 Workers AI 綁定、驗證匯入程序、模型及中繼資料（重新切塊時須清理舊向量），才能開放。`wrangler.toml` 尚未加入這兩項綁定；若加入不存在的資源，部署可能失敗。D1 正式匯入亦須另行核准。

### 用量估算

2027-01-01 本機統計 2,166 篇、12,785,487 字、39,756 塊，平均每篇 5,903 字、18.35 塊；以 9,474 篇等比例估算約 5,592 萬字、173,891 個向量、1.781 億儲存維度，float32 原始向量約 679 MiB（不含索引與中繼資料）。實際切塊、token 數和查詢量須以完整資料實測。單次查詢向量輸入為 1,024 維，儲存寫入也計入查詢維度，假設每月 10,000 次查詢且當月初次寫入全部向量，約 1.883 億查詢維度。

依 [Cloudflare Vectorize 定價](https://developers.cloudflare.com/vectorize/platform/pricing/)：免費方案 500 萬儲存維度、每月 3,000 萬查詢維度，故全量超出免費額度；付費方案每月含 1,000 萬儲存維度及 5,000 萬查詢維度，超額分別每 1 億維度 0.05 美元、每 100 萬查詢維度 0.01 美元。以上假設初次匯入當月約 0.084 美元儲存及 1.38 美元查詢超額；另有 Workers Paid 最低每月 5 美元，及 D1、R2 等費用。後續若每月只查 10,000 次、無重建，查詢維度約 1,024 萬，低於付費包含額。

[Workers AI 定價](https://developers.cloudflare.com/workers-ai/platform/pricing/)列 bge-m3 約每百萬輸入 token 0.012 美元、1,075 neurons，每日免費 10,000 neurons。若粗估一中文字為一 token，全量約 5,592 萬 token、60,114 neurons，集中一天超過免費額度，超額約 0.55 美元；若分散多日，可能落入每日免費額度。中文 token 並非固定一字一個，重試、片段分隔、查詢與其他共用 AI 用量均會改變費用；上線前應以實際 tokenizer 和帳單重估。
