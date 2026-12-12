// server/utils/seedAdmin.js
const bcrypt = require('bcrypt');
const db = require('../database');

async function createAdmin() {
  const username = 'admin';
  const plainTextPassword = 'RajBetta@2026'; // Change this to your preferred password!

  try {
    // 1. Check if admin already exists
    const existingAdmin = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(username);
    if (existingAdmin) {
      console.log('⚠️ Admin user already exists. Skipping creation.');
      return;
    }

    // 2. Hash the password (10 salt rounds)
    const passwordHash = await bcrypt.hash(plainTextPassword, 10);

    // 3. Save to database
    db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)').run(username, passwordHash);
    
    console.log(`✅ Admin created successfully!`);
    console.log(`Username: ${username}`);
    console.log(`Password: ${plainTextPassword}`);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
  }
}

createAdmin();