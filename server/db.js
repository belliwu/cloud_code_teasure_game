const { DatabaseSync } = require("node:sqlite");
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "database.sqlite");

const db = new DatabaseSync(DB_PATH);

// 啟用 WAL 模式（提升效能）
db.exec("PRAGMA journal_mode = WAL");

// 建立 users 表
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    username   TEXT    NOT NULL UNIQUE,
    password   TEXT    NOT NULL,
    created_at TEXT    DEFAULT (datetime('now'))
  )
`);

// 建立 scores 表
db.exec(`
  CREATE TABLE IF NOT EXISTS scores (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL REFERENCES users(id),
    score      INTEGER NOT NULL,
    result     TEXT    NOT NULL,
    played_at  TEXT    DEFAULT (datetime('now'))
  )
`);

module.exports = db;
