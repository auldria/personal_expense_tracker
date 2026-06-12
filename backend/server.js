import express from 'express';
import cors from 'cors';
import { db } from './database.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ----------------------------------------------------
// REST API ENDPOINTS
// ----------------------------------------------------

// 1. GET all expenses
app.get('/api/expenses', (req, res) => {
  const sql = 'SELECT * FROM expenses ORDER BY date DESC';
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ expenses: rows });
  });
});

// 2. POST a new expense
app.post('/api/expenses', (req, res) => {
  const { id, title, amount, category, date, notes } = req.body;
  const sql = `INSERT INTO expenses (id, title, amount, category, date, notes) VALUES (?, ?, ?, ?, ?, ?)`;
  
  db.run(sql, [id, title, amount, category, date, notes], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // Return the inserted object
    res.status(201).json({ expense: { id, title, amount, category, date, notes } });
  });
});

// 3. PUT (update) an existing expense
app.put('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const { title, amount, category, date, notes } = req.body;
  const sql = `
    UPDATE expenses 
    SET title = ?, amount = ?, category = ?, date = ?, notes = ? 
    WHERE id = ?
  `;
  
  db.run(sql, [title, amount, category, date, notes, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    res.json({ expense: { id, title, amount, category, date, notes } });
  });
});

// 4. DELETE an expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const sql = `DELETE FROM expenses WHERE id = ?`;
  
  db.run(sql, [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    res.json({ message: 'Expense deleted successfully', id });
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
