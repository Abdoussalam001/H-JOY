CREATE TABLE IF NOT EXISTS content (
  name TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  phone TEXT,
  pole TEXT,
  type TEXT,
  message TEXT,
  created TEXT,
  status TEXT
);
