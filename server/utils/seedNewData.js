// server/utils/seedNewData.js
const db = require('../database');

// 1. Clear existing data (so we don't get duplicates)
db.exec(`
  DELETE FROM fish;
  DELETE FROM food;
  DELETE FROM medicine;
`);

// 2. INSERT NEW FISH (Based on your list)
const fishData = [
  { name: "Royal Blue Halfmoon", breed: "Halfmoon", gender: "Male", colour: "Blue", price: 1200, size: "4.5 cm", description: "180° caudal fin spread.", image_url: "https://images.unsplash.com/photo-1589144298767-831333414c9a?q=80&w=600&auto=format&fit=crop" },
  { name: "Red Dragon Plakat", breed: "Plakat", gender: "Male", colour: "Red", price: 850, size: "3.5 cm", description: "Classic fighting fish style with vibrant red color.", image_url: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=600&auto=format&fit=crop" },
  { name: "Koi Galaxy Betta", breed: "Koi", gender: "Male", colour: "Koi/Multi", price: 2500, size: "4 cm", description: "Stunning galaxy pattern with blue and red spots.", image_url: "https://images.unsplash.com/photo-1590422749897-47036da0b0ff?q=80&w=600&auto=format&fit=crop" },
  { name: "Elephant Ear Female", breed: "Dumbo", gender: "Female", colour: "White", price: 600, size: "3 cm", description: "Large pectoral fins, very peaceful.", image_url: "https://images.unsplash.com/photo-1584811644165-33078c644c0b?q=80&w=600&auto=format&fit=crop" },
  { name: "Crowntail Betta", breed: "Crowntail", gender: "Male", colour: "Turquoise", price: 950, size: "4 cm", description: "Spiky fin rays resembling a crown.", image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop" }
];

const insertFish = db.prepare(`
  INSERT INTO fish (name, breed, gender, colour, price, size, description, image_url)
  VALUES (@name, @breed, @gender, @colour, @price, @size, @description, @image_url)
`);
fishData.forEach(f => insertFish.run(f));

// 3. INSERT NEW FOOD (Based on your list)
const foodData = [
  { name: "Floating Micro-Pellets", brand: "Hikari", weight: "20g", price: 450, description: "Best daily staple. Designed for surface feeding and exact portion control.", image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop" },
  { name: "Slow-Sinking Granules", brand: "Tetra", weight: "15g", price: 380, description: "Ideal for shy bettas who prefer eating mid-water rather than at the surface.", image_url: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?q=80&w=600&auto=format&fit=crop" },
  { name: "Larva Sticks", brand: "Optimum", weight: "10g", price: 250, description: "Worm-shaped floating sticks that trigger a feeding response in picky eaters.", image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop" },
  { name: "Freeze-Dried Bloodworms", brand: "Atison", weight: "10g", price: 300, description: "High protein treat. Always soak in tank water for 2-3 minutes before feeding.", image_url: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?q=80&w=600&auto=format&fit=crop" }
];

const insertFood = db.prepare(`
  INSERT INTO food (name, brand, weight, price, description, image_url)
  VALUES (@name, @brand, @weight, @price, @description, @image_url)
`);
foodData.forEach(f => insertFood.run(f));

// 4. INSERT NEW MEDICINE (Based on your list)
const medData = [
  { name: "API Bettafix", price: 550, description: "Tea Tree Oil Extract. Treats mild bacterial infections and minor torn fins.", usage_info: "Promotes fin regrowth. Strictly follow low betta-specific dosage on the bottle. Do not overdose.", image_url: "https://images.unsplash.com/photo-1615439859541-5e6a10c407c1?q=80&w=600&auto=format&fit=crop" },
  { name: "Bactonil-FW", price: 180, description: "Treats moderate to severe bacterial infections, fin rot, and body ulcers.", usage_info: "Targets external and internal pathogens. Dose as per bottle instructions for 5-7 days.", image_url: "https://images.unsplash.com/photo-1584811644165-33078c644c0b?q=80&w=600&auto=format&fit=crop" },
  { name: "Methylene Blue", price: 120, description: "Treats fungal infections, external parasites, and ammonia poisoning.", usage_info: "Use in a separate quarantine/hospital container. It will stain silicone blue. Treat for 3-5 days.", image_url: "https://images.unsplash.com/photo-1615439859541-5e6a10c407c1?q=80&w=600&auto=format&fit=crop" },
  { name: "Paracidol-FW (Anti-Ich)", price: 250, description: "Treats White Spot Disease (Ich), Velvet, and external parasites.", usage_info: "Best paired with raising tank temp to 28-30°C. Use for 3 days, do a water change, then repeat if needed.", image_url: "https://images.unsplash.com/photo-1584811644165-33078c644c0b?q=80&w=600&auto=format&fit=crop" },
  { name: "Seachem Kanaplex", price: 950, description: "Treats severe internal bacterial infections, dropsy (pinecone scales), and popeye.", usage_info: "Broad-spectrum antibiotic. Can be absorbed through skin or mixed into food. Use for 3 doses, one every 48 hours.", image_url: "https://images.unsplash.com/photo-1615439859541-5e6a10c407c1?q=80&w=600&auto=format&fit=crop" }
];

const insertMed = db.prepare(`
  INSERT INTO medicine (name, price, description, usage_info, image_url)
  VALUES (@name, @price, @description, @usage_info, @image_url)
`);
medData.forEach(m => insertMed.run(m));

console.log('✅ Detailed Fish, Food, and Medicine data has been added successfully!');