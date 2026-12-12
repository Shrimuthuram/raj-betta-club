// public/js/medicine.js
const medGrid = document.getElementById('medicine-grid');

// Hardcoded data for 5 medicines with full details
const medicines = [
  {
    name: "API Bettafix",
    purpose: "Mild bacterial infections and minor torn fins.",
    disease: "Early-stage fin rot, surface wounds.",
    how_to_use: "Dose strictly according to the low betta-specific instructions on the bottle. Do not overdose as it contains tea tree oil.",
    duration: "Use for 7 days or until improvement is seen."
  },
  {
    name: "Bactonil-FW",
    purpose: "Moderate to severe bacterial infections.",
    disease: "Fin and tail rot, body ulcers, red streaks.",
    how_to_use: "Targets external and internal pathogens. Dose as per the bottle instructions. It is safe for your filter bacteria when dosed properly.",
    duration: "Use for 5 to 7 days."
  },
  {
    name: "Methylene Blue",
    purpose: "Fungal infections and external parasites.",
    disease: "Cotton-like fungal growths, ammonia poisoning, fish egg fungus.",
    how_to_use: "Best used in a separate quarantine/hospital container. It will stain silicone and decorations blue, so avoid using it in your main display tank.",
    duration: "Treat for 3 to 5 days."
  },
  {
    name: "Paracidol-FW (Anti-Ich)",
    purpose: "Eliminates external protozoan parasites.",
    disease: "White spot disease (Ich) and Velvet (gold/rust dust).",
    how_to_use: "Works best when paired with raising the tank temperature to 28–30°C to speed up the parasite's life cycle.",
    duration: "Use for 3 days, do a water change, then repeat if needed."
  },
  {
    name: "Seachem Kanaplex",
    purpose: "Severe internal bacterial infections.",
    disease: "Dropsy (pinecone scales), popeye, and stubborn columnaris.",
    how_to_use: "Broad-spectrum antibiotic absorbed through skin/gills or mixed into food. Gentle on filter beds.",
    duration: "Use for 3 doses, one dose every 48 hours."
  }
];

function loadMedicine() {
  medGrid.innerHTML = '';
  
  medicines.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    
    // Notice there is no <img> tag here
    card.innerHTML = `
      <div class="card-body" style="padding: 2rem;">
        <h3 class="card-title" style="color: var(--primary); font-size: 1.4rem; margin-bottom: 0.5rem;">${item.name}</h3>
        
        <div style="margin-bottom: 1rem;">
          <p style="font-size: 0.9rem; color: #fff; margin-bottom: 0.2rem;"><strong>🎯 Purpose:</strong></p>
          <p class="card-meta">${item.purpose}</p>
        </div>

        <div style="margin-bottom: 1rem;">
          <p style="font-size: 0.9rem; color: #fff; margin-bottom: 0.2rem;"><strong>🦠 Cures:</strong></p>
          <p class="card-meta" style="color: var(--accent);">${item.disease}</p>
        </div>

        <div style="background: #1a2235; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.85rem; border-left: 3px solid #4A90E2;">
          <p style="margin-bottom: 0.5rem;"><strong style="color:#fff;">💊 How to use:</strong> <span style="color: var(--text-muted);">${item.how_to_use}</span></p>
          <p><strong style="color:#fff;">⏳ Duration:</strong> <span style="color: var(--text-muted);">${item.duration}</span></p>
        </div>
        
        <a href="enquiry.html?product=${encodeURIComponent(item.name)}" class="btn btn-primary" style="width: 100%; text-align: center; margin-top: auto;">Enquire to Buy</a>
      </div>
    `;
    medGrid.appendChild(card);
  });
}

loadMedicine();