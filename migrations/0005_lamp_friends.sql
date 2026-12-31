-- 看見金燈臺：現場互給星星、好友、分享位置。程式第一次用到時也會自己建立。位置只留最新一筆，到期刪掉。
CREATE TABLE IF NOT EXISTS lamp_card (user_id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, visits INTEGER NOT NULL DEFAULT 0, until TEXT NOT NULL DEFAULT '', x REAL, y REAL, at TEXT NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS lamp_here (user_id TEXT PRIMARY KEY, hall TEXT NOT NULL, until TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_lamp_here ON lamp_here (hall, until);
CREATE TABLE IF NOT EXISTS lamp_star (giver TEXT NOT NULL, taker TEXT NOT NULL, day TEXT NOT NULL, hall TEXT NOT NULL, PRIMARY KEY (giver, taker, day));
CREATE INDEX IF NOT EXISTS idx_lamp_star ON lamp_star (taker);
CREATE TABLE IF NOT EXISTS lamp_friend (a TEXT NOT NULL, b TEXT NOT NULL, state TEXT NOT NULL CHECK (state IN ('ask','ok','no')), hide INTEGER NOT NULL DEFAULT 0, day TEXT NOT NULL, PRIMARY KEY (a, b));
CREATE INDEX IF NOT EXISTS idx_lamp_friend ON lamp_friend (b, state);
