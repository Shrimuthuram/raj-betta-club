// server/utils/seedFoodData.js
const db = require('../database');

// Clear existing food data
db.exec('DELETE FROM food;');

// The 4 types of food from High to Low Quality
const foodData = [
  {
    name: "Floating Micro-Pellets",
    brand: "Hikari Betta Bio-Gold",
    price: 450,
    weight: "20g",
    description: "High Quality (Premium). The best daily staple. Contains color-enhancing ingredients and allows exact portion control without clouding the water.",
    feeding_info: "Feed 2-3 pellets, twice a day (morning and evening).",
    quantity_info: "Only what the fish can eat within 2 minutes.",
    image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Larva Sticks",
    brand: "Atison's Betta Pro",
    price: 380,
    weight: "15g",
    description: "High-Mid Quality. Worm-shaped floating sticks designed to mimic natural insect prey and trigger a feeding response in picky eaters.",
    feeding_info: "Feed 3-4 sticks, twice a day.",
    quantity_info: "Remove any uneaten food after 5 minutes to avoid ammonia spikes.",
    image_url: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Slow-Sinking Granules",
    brand: "Tetra Betta Plus",
    price: 250,
    weight: "10g",
    description: "Mid Quality. Ideal for shy bettas who prefer eating mid-water rather than gulping air at the surface.",
    feeding_info: "Feed a small pinch, 1-2 times a day.",
    quantity_info: "Do not overfeed. Their stomach is roughly the size of their eye.",
    image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Freeze-Dried Bloodworms",
    brand: "Optimum",
    price: 150,
    weight: "10g",
    description: "Basic Quality (Treat). High protein treat. Always soak in tank water for 2-3 minutes before feeding to prevent bloating.",
    feeding_info: "Use only 2-3 times a week, not as a daily staple.",
    quantity_info: "A tiny pinch (3-4 worms) per feeding.",
    image_url: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?q=80&w=600&auto=format&fit=crop"
  }
];

const insertFood = db.prepare(`
  INSERT INTO food (name, brand, price, weight, description, feeding_info, quantity_info, image_url)
  VALUES (@name, @brand, @price, @weight, @description, @feeding_info, @quantity_info, @image_url)
`);

foodData.forEach(f => insertFood.run(f));

console.log('✅ 4 High-to-Low Quality Food items added to database!');