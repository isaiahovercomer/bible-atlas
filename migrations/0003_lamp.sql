-- 看見金燈臺：打卡（visit）與禱告（pray）記錄。每人、每會所、每天一筆；不存位置。程式第一次用到時也會自己建立。
CREATE TABLE IF NOT EXISTS lamp_log (
  user_id TEXT NOT NULL,
  hall TEXT NOT NULL,
  day TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('visit', 'pray')),
  at TEXT NOT NULL,
  PRIMARY KEY (user_id, hall, day)
);
CREATE INDEX IF NOT EXISTS idx_lamp_hall ON lamp_log (hall, day);
CREATE INDEX IF NOT EXISTS idx_lamp_day ON lamp_log (day);
