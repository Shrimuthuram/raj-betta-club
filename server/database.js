// server/database.js
const Database = require('better-sqlite3');
const path = require('path');
require('dotenv').config(); // Loads variables from .env

// 1. Connect to the database (creates the file if it doesn't exist)
const dbPath = path.join(__dirname, '..', process.env.DATABASE_FILE || 'raj-betta-club.db');
const db = new Database(dbPath);

// 2. Create the tables
// We use "IF NOT EXISTS" so the server doesn't crash if it restarts
db.exec(`
  -- Table 1: Fish Catalogue
  CREATE TABLE IF NOT EXISTS fish (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    breed TEXT NOT NULL,
    gender TEXT NOT NULL CHECK(gender IN ('Male', 'Female')),
    price REAL NOT NULL,
    size TEXT,
    colour TEXT,
    availability INTEGER DEFAULT 1,
    description TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Table 2: Food Products
  CREATE TABLE IF NOT EXISTS food (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    brand TEXT,
    price REAL NOT NULL,
    weight TEXT,
    description TEXT,
    stock_availability INTEGER DEFAULT 1,
    image_url TEXT
  );

  -- Table 3: Medicine & Care Products
  CREATE TABLE IF NOT EXISTS medicine (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    usage_info TEXT,
    stock_availability INTEGER DEFAULT 1,
    image_url TEXT
  );

  -- Table 4: Customer Enquiries
  CREATE TABLE IF NOT EXISTS enquiries (
    id TEXT PRIMARY KEY, -- Custom ID like RBC-2026-0001
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    country TEXT DEFAULT 'India',
    product_name TEXT NOT NULL,
    fish_gender TEXT,
    breed TEXT,
    fish_colour TEXT,
    fish_quantity INTEGER DEFAULT 0,
    food_name TEXT,
    food_quantity INTEGER DEFAULT 0,
    medicine_name TEXT,
    medicine_quantity INTEGER DEFAULT 0,
    payment_method TEXT,
    order_type TEXT DEFAULT 'enquiry',
    quantity INTEGER DEFAULT 1,
    message TEXT,
    status TEXT DEFAULT 'New Enquiry',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Table 5: Admin Users
  CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
  );
`);

const enquiryColumns = new Set(
  db.prepare('PRAGMA table_info(enquiries)').all().map(column => column.name)
);
const enquiryColumnMigrations = [
  ['fish_colour', 'TEXT'],
  ['fish_quantity', 'INTEGER DEFAULT 0'],
  ['food_name', 'TEXT'],
  ['food_quantity', 'INTEGER DEFAULT 0'],
  ['medicine_name', 'TEXT'],
  ['medicine_quantity', 'INTEGER DEFAULT 0'],
  ['payment_method', 'TEXT'],
  ['order_type', "TEXT DEFAULT 'enquiry'"]
];

for (const [column, definition] of enquiryColumnMigrations) {
  if (!enquiryColumns.has(column)) {
    db.exec(`ALTER TABLE enquiries ADD COLUMN ${column} ${definition}`);
  }
}

console.log('✅ Database initialized successfully at:', dbPath);

// Export the database connection so our Express routes can use it
module.exports = db;