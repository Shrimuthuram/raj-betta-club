// server/utils/seedFish.js
const db = require('../database');

const dummyFish = [
  {
    name: "Royal Blue Halfmoon",
    breed: "Halfmoon",
    gender: "Male",
    price: 1200,
    size: "4.5 cm",
    colour: "Royal Blue",
    description: "Stunning halfmoon tail with vibrant royal blue coloring.",
    image_url: "https://images.unsplash.com/photo-1589144298767-831333414c9a?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Red Dragon Plakat",
    breed: "Plakat",
    gender: "Male",
    price: 850,
    size: "3.5 cm",
    colour: "Red",
    description: "Aggressive looking but healthy red dragon plakat.",
    image_url: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Elephant Ear Female",
    breed: "Elephant Ear",
    gender: "Female",
    price: 600,
    size: "3 cm",
    colour: "White/Pink",
    description: "Beautiful large pectoral fins, very peaceful.",
    image_url: "https://images.unsplash.com/photo-1590422749897-47036da0b0ff?q=80&w=600&auto=format&fit=crop"
  }
];

const insert = db.prepare(`
  INSERT INTO fish (name, breed, gender, price, size, colour, description, image_url)
  VALUES (@name, @breed, @gender, @price, @size, @colour, @description, @image_url)
`);

dummyFish.forEach(fish => {
  insert.run(fish);
});

console.log('✅ Dummy fish added to database!');