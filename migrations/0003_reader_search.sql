-- 僅建立結構；全文及搜尋索引只可放在受控資料庫。
CREATE TABLE IF NOT EXISTS reader_search_paragraphs (
 id INTEGER PRIMARY KEY, article_id TEXT NOT NULL, book_id TEXT NOT NULL,
 book_title TEXT NOT NULL, article_title TEXT NOT NULL, paragraph_no INTEGER NOT NULL,
 text TEXT NOT NULL, normalized TEXT NOT NULL, UNIQUE(article_id, book_id, paragraph_no)
);
CREATE VIRTUAL TABLE IF NOT EXISTS reader_search_fts USING fts5(tokens);
