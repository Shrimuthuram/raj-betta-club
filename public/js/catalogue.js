// public/js/catalogue.js

// 1. DATA: 12 Breeds
const breeds = [
  { id: 'veiltail', name: 'Veiltail', color: '#4A90E2' },
  { id: 'halfmoon', name: 'Halfmoon', color: '#4A90E2' },
  { id: 'ohm', name: 'Over Halfmoon (OHM)', color: '#E24A4A' },
  { id: 'crowntail', name: 'Crowntail', color: '#E24A4A' },
  { id: 'plakat', name: 'Plakat', color: '#2ecc71' },
  { id: 'dumbo', name: 'Dumbo (Elephant Ear)', color: '#e84393' },
  { id: 'doubletail', name: 'Double Tail', color: '#9b59b6' },
  { id: 'deltatail', name: 'Delta Tail', color: '#3498db' },
  { id: 'rosetail', name: 'Rosetail', color: '#e67e22' },
  { id: 'combtail', name: 'Combtail', color: '#f1c40f' },
  { id: 'halfsun', name: 'Half Sun', color: '#1abc9c' },
  { id: 'superdelta', name: 'Super Delta', color: '#34495e' }
];

// 2. DATA: 12 Colours & Patterns
const colours = [
  { id: 'koi', name: 'Koi / Nemo', color: '#f39c12' },
  { id: 'marble', name: 'Marble', color: '#95a5a6' },
  { id: 'dragonscale', name: 'Dragon Scale', color: '#d35400' },
  { id: 'mustardgas', name: 'Mustard Gas', color: '#f1c40f' },
  { id: 'butterfly', name: 'Butterfly', color: '#9b59b6' },
  { id: 'samurai', name: 'Samurai', color: '#2c3e50' },
  { id: 'avatar', name: 'Avatar / Black Star', color: '#34495e' },
  { id: 'copper', name: 'Copper', color: '#bdc3c7' },
  { id: 'hellboy', name: 'Hellboy', color: '#c0392b' },
  { id: 'solidred', name: 'Solid Red', color: '#e74c3c' },
  { id: 'solidblue', name: 'Solid Blue', color: '#2980b9' },
  { id: 'melanoblack', name: 'Melano Black', color: '#000000' }
];

// State to track what is selected
let selectedItems = {
  breeds: new Set(),
  colours: new Set()
};

// DOM Elements
const breedContainer = document.getElementById('breed-chips');
const colourContainer = document.getElementById('colour-chips');
const summaryList = document.getElementById('summary-list');
const totalSelectedText = document.getElementById('total-selected');

// 3. FUNCTION TO RENDER CHIPS
function renderChips(data, container, categoryKey) {
  container.innerHTML = '';
  data.forEach(item => {
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.dataset.id = item.id;
    chip.dataset.name = item.name;
    chip.dataset.category = categoryKey;
    
    // Add dot and text
    chip.innerHTML = `
      <span class="chip-dot" style="background-color: ${item.color}; border: 1px solid #555;"></span>
      ${item.name}
    `;

    // Add click event
    chip.addEventListener('click', () => toggleChip(chip, categoryKey));
    container.appendChild(chip);
  });
}

// 4. TOGGLE LOGIC
function toggleChip(chipElement, categoryKey) {
  const id = chipElement.dataset.id;
  
  if (selectedItems[categoryKey].has(id)) {
    // If already selected, remove it
    selectedItems[categoryKey].delete(id);
    chipElement.classList.remove('active');
  } else {
    // If not selected, add it
    selectedItems[categoryKey].add(id);
    chipElement.classList.add('active');
  }
  
  updateUI();
}

// 5. UPDATE THE COUNTS AND SUMMARY LIST
function updateUI() {
  // Update counts next to categories
  document.getElementById('count-breeds').textContent = `${selectedItems.breeds.size} selected`;
  document.getElementById('count-colours').textContent = `${selectedItems.colours.size} selected`;

  // Clear summary
  summaryList.innerHTML = '';
  
  let total = 0;

  // Helper to add selected chips to summary
  const addToSummary = (categoryKey) => {
    const activeChips = document.querySelectorAll(`.chip.active[data-category="${categoryKey}"]`);
    activeChips.forEach(chip => {
      const span = document.createElement('span');
      span.className = 'summary-chip';
      span.textContent = chip.dataset.name;
      summaryList.appendChild(span);
      total++;
    });
  };

  addToSummary('breeds');
  addToSummary('colours');

  totalSelectedText.textContent = total;

  if (total === 0) {
    summaryList.innerHTML = '<span style="color: var(--text-muted); font-size: 0.9rem;">No items selected yet.</span>';
  }
  
  // Update top preview text based on what is selected
  const previewTitle = document.getElementById('preview-title');
  const previewDesc = document.getElementById('preview-desc');
  
  if (total > 0) {
    const selectedBreedNames = Array.from(document.querySelectorAll('.chip.active[data-category="breeds"]')).map(c => c.dataset.name);
    const selectedColourNames = Array.from(document.querySelectorAll('.chip.active[data-category="colours"]')).map(c => c.dataset.name);
    
    previewTitle.textContent = selectedBreedNames.length > 0 ? selectedBreedNames.join(', ') : 'Custom Betta';
    previewDesc.textContent = selectedColourNames.length > 0 ? `Colour: ${selectedColourNames.join(', ')}` : 'Select colour';
  } else {
    previewTitle.textContent = 'Custom Betta';
    previewDesc.textContent = 'Select variety and colour';
  }
}

// 6. RESET BUTTON
document.getElementById('reset-btn').addEventListener('click', () => {
  selectedItems = { breeds: new Set(), colours: new Set() };
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  updateUI();
});

// 7. INITIALIZE
renderChips(breeds, breedContainer, 'breeds');
renderChips(colours, colourContainer, 'colours');
// At the bottom of catalogue.js
const addConfigBtn = document.getElementById('add-config-to-cart-btn');

// Show the button if items are selected
const originalUpdateUI = updateUI; // Save old function
updateUI = function() {
  originalUpdateUI();
  const total = document.getElementById('total-selected').textContent;
  if (parseInt(total) > 0) {
    addConfigBtn.style.display = 'block';
  } else {
    addConfigBtn.style.display = 'none';
  }
}

// When clicked, add the selected combination to cart
addConfigBtn.addEventListener('click', () => {
  const activeChips = document.querySelectorAll('.chip.active');
  if (activeChips.length === 0) return;
  
  // Create a combined name (e.g., "Halfmoon (Dragon Scale)")
  const breed = Array.from(document.querySelectorAll('.chip.active[data-category="breeds"]')).map(c => c.dataset.name).join(', ') || 'Custom';
  const colour = Array.from(document.querySelectorAll('.chip.active[data-category="colours"]')).map(c => c.dataset.name).join(', ') || 'Any';
  
  const combinedName = `Betta Fish: ${breed} (${colour})`;
  
  addToCart(combinedName, 'Fish', 0); // Price 0 because we quote custom builds on WhatsApp
  document.getElementById('reset-btn').click(); // Clear selection
});