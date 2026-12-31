-- lamp_meta：從 lamp_visits（舊的 /lampstand/ 打卡）抄到第幾筆
CREATE TABLE IF NOT EXISTS lamp_meta (k TEXT PRIMARY KEY, v INTEGER NOT NULL);
-- 看見金燈臺：上榜的名字、會所評論、照片（壓縮後以 base64 存）、檢舉。程式第一次用到時也會自己建立。
CREATE TABLE IF NOT EXISTS lamp_people (user_id TEXT PRIMARY KEY, nick TEXT NOT NULL DEFAULT '', show INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS lamp_review (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, hall TEXT NOT NULL, stars INTEGER NOT NULL, text TEXT NOT NULL DEFAULT '', tags TEXT NOT NULL DEFAULT '', photos TEXT NOT NULL DEFAULT '', hidden INTEGER NOT NULL DEFAULT 0, day TEXT NOT NULL, at TEXT NOT NULL, UNIQUE (user_id, hall));
CREATE INDEX IF NOT EXISTS idx_lamp_review_hall ON lamp_review (hall, at DESC);
CREATE TABLE IF NOT EXISTS lamp_photo (id TEXT PRIMARY KEY, review TEXT NOT NULL, type TEXT NOT NULL, data TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_lamp_photo_review ON lamp_photo (review);
CREATE TABLE IF NOT EXISTS lamp_report (review TEXT NOT NULL, user_id TEXT NOT NULL, at TEXT NOT NULL, PRIMARY KEY (review, user_id));
