# 書報頁 books.html

- `#/w/nee`、`#/w/lee`、`#/w/lee/1971`（打開那一年）、`#/r/<id>`（內容頁）。架構照「青草地上」：分類、收合的目錄、搜尋、內容頁、底下工具列（目錄、上一種、字小、字大、下一種）。
- 資料：`scripts/library/catalog.json`（目錄上的事實）→ `scripts/build_books.py` → `site/data/books.json`、`site/data/bk/<年分>.json`（篇題）、`site/data/lives.json`。
- **不收信息的全文**：版權屬水流職事站，官方頁上寫明請勿下載轉載。內容頁的按鈕連到 ministrybooks.org；有單行本直連的用直連，其餘開到那一年。
- 少數常讀的書有一句提要（`NOTE`），是自己寫的，不抄原文。
- 行程：有年月日、只有一處的信息才放進李弟兄的行程；同一處兩次相隔三週內算同一趟；中間不到五天的空白不寫「回到」。講時不詳的標「約」。
