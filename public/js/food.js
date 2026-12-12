// public/js/food.js
const foodGrid = document.getElementById('food-grid');

const foodItems = [
  {
    brand: "Hikari Betta Bio-Gold",
    name: "Floating Micro-Pellets",
    weight: "20g",
    price: 450,
    quality: "High Quality",
    qualityColor: "#2ecc71",
    description: "The best daily staple. Contains color-enhancing ingredients and allows exact portion control without clouding the water.",
    feeding_info: "Feed 2-3 pellets, twice a day (morning and evening).",
    quantity_info: "Only what the fish can eat within 2 minutes.",
    image_url: "assets/images/hikari.jpg" 
  },
  {
    brand: "Atison's Betta Pro",
    name: "Larva Sticks",
    weight: "15g",
    price: 380,
    quality: "High-Mid Quality",
    qualityColor: "#3498db",
    description: "Worm-shaped floating sticks designed to mimic natural insect prey and trigger a feeding response in picky eaters.",
    feeding_info: "Feed 3-4 sticks, twice a day.",
    quantity_info: "Remove any uneaten food after 5 minutes.",
    image_url: "assets/images/atison.jpg" 
  },
  {
    brand: "Tetra Betta Plus",
    name: "Slow-Sinking Granules",
    weight: "10g",
    price: 250,
    quality: "Mid Quality",
    qualityColor: "#f39c12",
    description: "Ideal for shy bettas who prefer eating mid-water rather than gulping air at the surface.",
    feeding_info: "Feed a small pinch, 1-2 times a day.",
    quantity_info: "Do not overfeed. Their stomach is the size of their eye.",
    image_url: "assets/images/tetra.jpg"
  },
  {
    brand: "Optimum",
    name: "Freeze-Dried Bloodworms",
    weight: "10g",
    price: 150,
    quality: "Basic Quality",
    qualityColor: "#e74c3c",
    description: "High protein treat. Always soak in tank water for 2-3 minutes before feeding to prevent bloating.",
    feeding_info: "Use only 2-3 times a week, not daily.",
    quantity_info: "A tiny pinch (3-4 worms) per feeding.",
    image_url: "assets/images/optimum.jpg" 
  }
];

function loadFood() {
  foodGrid.innerHTML = '';
  
  foodItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    
    card.innerHTML = `
      <img src="${item.image_url}" alt="${item.name}" class="card-img" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
      <div class="card-body">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 0.5rem;">
          <h3 class="card-title" style="margin-bottom: 0;">${item.brand}</h3>
          <span class="quality-badge" style="background: ${item.qualityColor}20; color: ${item.qualityColor}; border: 1px solid ${item.qualityColor};">
            ${item.quality}
          </span>
        </div>
        <p class="card-meta" style="color: var(--primary); margin-bottom: 0.5rem; font-weight: 600;">${item.name} • ${item.weight}</p>
        
        <p class="card-meta" style="margin-bottom: 1rem; font-size: 0.85rem;">
          ${item.description}
        </p>

        <div style="background: #1a2235; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.85rem; border-left: 3px solid #4A90E2;">
          <p style="margin-bottom: 0.5rem;"><strong style="color:#fff;">🕒 When:</strong> <span style="color: var(--text-muted);">${item.feeding_info}</span></p>
          <p><strong style="color:#fff;">⚖️ How much:</strong> <span style="color: var(--text-muted);">${item.quantity_info}</span></p>
        </div>
        
        <p class="card-price">₹${item.price}</p>
        <a href="enquiry.html?product=${encodeURIComponent(item.brand)}" class="btn btn-primary card-btn">Enquire to Buy</a>
      </div>
    `;
    foodGrid.appendChild(card);
  });
}

loadFood();