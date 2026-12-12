const express = require('express');
const path = require('path');
require('dotenv').config();

const db = require('./database'); 
const adminAuthRoutes = require('./routes/adminAuth'); // NEW
const enquiriesRoutes = require('./routes/enquiries');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api/admin', adminAuthRoutes); // NEW
app.use('/api/enquiries', enquiriesRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'success', message: 'RAJ BETTA CLUB Backend is running perfectly!' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});