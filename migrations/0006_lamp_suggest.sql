-- 看見金燈臺：願意出現在好友推薦裏的人，和自己選的常去會所。程式第一次用到時也會自己建立。
CREATE TABLE IF NOT EXISTS lamp_suggest (user_id TEXT PRIMARY KEY, hall TEXT NOT NULL DEFAULT '', at TEXT NOT NULL);
