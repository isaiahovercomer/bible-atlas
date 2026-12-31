-- 看見金燈臺：轉動金燈臺領圖卡（程式會自己建立，這份留作記錄）
CREATE TABLE IF NOT EXISTS lamp_spins (owner TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, hall TEXT NOT NULL, day TEXT NOT NULL, item TEXT NOT NULL, PRIMARY KEY(owner,hall,day));
