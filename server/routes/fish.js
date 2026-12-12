// server/routes/fish.js
const express = require('express');
const db = require('../database');
const { authenticateToken } = require('../middleware/auth'); // Import the bouncer

const router = express.Router();

// 1. GET /api/fish - Public route to view catalogue
router.get('/', (req, res) => {
  try {
    const fish = db.prepare('SELECT * FROM fish ORDER BY created_at DESC').all();
    res.json(fish);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch fish catalogue.' });
  }
});

// 2. POST /api/fish - Admin only: Add a new fish
router.post('/', authenticateToken, (req, res) => {
  const { name, breed, gender, price, size, colour, description, image_url } = req.body;

  if (!name || !breed || !gender || !price) {
    return res.status(400).json({ error: 'Name, breed, gender, and price are required.' });
  }

  try {
    const result = db.prepare(`
      INSERT INTO fish (name, breed, gender, price, size, colour, description, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(name, breed, gender, price, size || null, colour || null, description || null, image_url || null);

    res.status(201).json({ success: true, message: 'Fish added successfully', id: result.lastInsertRowid });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to add fish.' });
  }
});

// 3. PUT /api/fish/:id - Admin only: Update a fish
router.put('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { name, breed, gender, price, size, colour, description, image_url, availability } = req.body;

  try {
    const result = db.prepare(`
      UPDATE fish 
      SET name = ?, breed = ?, gender = ?, price = ?, size = ?, colour = ?, description = ?, image_url = ?, availability = ?
      WHERE id = ?
    `).run(name, breed, gender, price, size, colour, description, image_url, availability, id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Fish not found.' });
    }

    res.json({ success: true, message: 'Fish updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update fish.' });
  }
});

// 4. DELETE /api/fish/:id - Admin only: Delete a fish
router.delete('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  try {
    const result = db.prepare('DELETE FROM fish WHERE id = ?').run(id);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Fish not found.' });
    }
    res.json({ success: true, message: 'Fish deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete fish.' });
  }
});

module.exports = router;