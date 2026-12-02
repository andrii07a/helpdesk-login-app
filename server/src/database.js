const fs = require("fs");
const path = require("path");
const initSqlJs = require("sql.js");

const dbFile = path.join(__dirname, "..", "helpdesk.sqlite");
let db;

async function initDatabase() {
  const SQL = await initSqlJs();
  db = fs.existsSync(dbFile)
    ? new SQL.Database(fs.readFileSync(dbFile))
    : new SQL.Database();

  db.run(`
    DROP TABLE IF EXISTS answer_ratings;
    DROP TABLE IF EXISTS answers;
    DROP TABLE IF EXISTS questions;
    DROP TABLE IF EXISTS categories;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'client',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
  save();
}

function save() {
  if (db) fs.writeFileSync(dbFile, Buffer.from(db.export()));
}

function get(sql, params = []) {
  const statement = db.prepare(sql);
  statement.bind(params);
  const result = statement.step() ? statement.getAsObject() : null;
  statement.free();
  return result;
}

function run(sql, params = []) {
  db.run(sql, params);
  save();
}

module.exports = { initDatabase, get, run };
