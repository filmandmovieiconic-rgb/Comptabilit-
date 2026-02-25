CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT
);

INSERT OR IGNORE INTO users (username, password, role)
VALUES ('president', 'president123', 'Partenaire Principal');