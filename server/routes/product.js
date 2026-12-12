// server/routes/products.js
const express = require('express');
const db = require('../database');
const router = express.Router();

// ─── FOOD ROUTES ───
router.get('/food', (req, res) => {
  try {
    const food = db.prepare('SELECT * FROM food ORDER BY id DESC').all();
    res.json(food);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch food products.' });
  }
});

// ─── MEDICINE ROUTES ───
router.get('/medicine', (req, res) => {
  try {
    const medicine = db.prepare('SELECT * FROM medicine ORDER BY id DESC').all();
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medicine products.' });
  }
});

module.exports = router;