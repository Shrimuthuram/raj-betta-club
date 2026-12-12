// server/utils/seedProducts.js
const db = require('../database');

const dummyFood = [
  {
    name: "Atison's Betta Pro",
    brand: "Ocean Nutrition",
    price: 450,
    weight: "20g",
    description: "Premium pellet food for daily feeding. Enhances colour and health.",
    image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Freeze Dried Bloodworms",
    brand: "Optimum",
    price: 250,
    weight: "10g",
    description: "High protein treat for Betta fish. Great for fin growth.",
    image_url: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?q=80&w=600&auto=format&fit=crop"
  }
];

const dummyMedicine = [
  {
    name: "Seachem Prime Water Conditioner",
    price: 850,
    description: "Complete water conditioner. Removes chlorine and detoxifies ammonia.",
    usage_info: "Use 1 capful (5ml) for every 200L of water during water changes.",
    image_url: "https://images.unsplash.com/photo-1615439859541-5e6a10c407c1?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "API Melafix",
    price: 600,
    description: "Natural antibacterial remedy for fin rot and open wounds.",
    usage_info: "Add 5ml per 40L of aquarium water for 7 days.",
    image_url: "https://images.unsplash.com/photo-1584811644165-33078c644c0b?q=80&w=600&auto=format&fit=crop"
  }
];

// Insert Food
const insertFood = db.prepare(`
  INSERT INTO food (name, brand, price, weight, description, image_url)
  VALUES (@name, @brand, @price, @weight, @description, @image_url)
`);
dummyFood.forEach(item => insertFood.run(item));

// Insert Medicine
const insertMed = db.prepare(`
  INSERT INTO medicine (name, price, description, usage_info, image_url)
  VALUES (@name, @price, @description, @usage_info, @image_url)
`);
dummyMedicine.forEach(item => insertMed.run(item));

console.log('✅ Dummy food and medicine added to database!');