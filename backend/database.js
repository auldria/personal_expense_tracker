import sqlite3 from 'sqlite3';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

// Use SQLite's verbose mode for better error messages
const sqlite = sqlite3.verbose();

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = join(__dirname, 'expenses.db');

// Connect to SQLite database
export const db = new sqlite.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    
    // Create expenses table if it doesn't exist
    db.run(`
      CREATE TABLE IF NOT EXISTS expenses (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        amount REAL NOT NULL,
        category TEXT NOT NULL,
        date TEXT NOT NULL,
        notes TEXT
      )
    `, (err) => {
      if (err) {
        console.error('Error creating table', err.message);
      } else {
        console.log('Expenses table ready.');
      }
    });
  }
});
