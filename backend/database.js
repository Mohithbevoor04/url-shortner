const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./urlshortener.db', (err) => {
  if (err) {
    console.error("Error opening database: " + err.message);
  } else {
    console.log("Connected to SQLite database");
    db.run(`CREATE TABLE IF NOT EXISTS urls (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            longUrl TEXT NOT NULL,
            shortCode TEXT NOT NULL,
            date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`);
  }
});

module.exports = db;
