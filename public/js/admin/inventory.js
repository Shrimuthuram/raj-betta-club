// public/js/admin/inventory.js

const token = localStorage.getItem('adminToken');
if (!token) window.location.href = 'login.html';

const form = document.getElementById('fish-form');
const inventoryBody = document.getElementById('inventory-body');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

let isEditing = false;

// 1. FETCH AND RENDER INVENTORY
async function loadInventory() {
  try {
    const response = await fetch('/api/fish');
    const fishList = await response.json();
    
    inventoryBody.innerHTML = '';
    if (fishList.length === 0) {
      inventoryBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No fish in inventory.</td></tr>';
      return;
    }

    fishList.forEach(fish => {
      const img = fish.image_url ? `<img src="${fish.image_url}" width="50" height="50" style="object-fit: cover; border-radius: 4px;">` : 'No Image';
      
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${img}</td>
        <td>${fish.name} <br><small style="color: var(--text-muted);">${fish.breed}</small></td>
        <td>${fish.gender}</td>
        <td>₹${fish.price}</td>
        <td>${fish.availability ? '<span style="color: #2ecc71;">Available</span>' : '<span style="color: #e74c3c;">Sold Out</span>'}</td>
        <td>
          <button class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size: 0.8rem;" onclick="editFish(${fish.id})">Edit</button>
          <button class="btn btn-outline" style="padding: 0.3rem 0.6rem; font-size: 0.8rem; color: #e74c3c; border-color: #e74c3c;" onclick="deleteFish(${fish.id})">Delete</button>
        </td>
      `;
      inventoryBody.appendChild(tr);
    });
  } catch (error) {
    console.error('Failed to load inventory', error);
  }
}

// 2. HANDLE FORM SUBMISSION (ADD OR EDIT)
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;

  const fishId = document.getElementById('fish-id').value;
  
  const fishData = {
    name: document.getElementById('name').value,
    breed: document.getElementById('breed').value,
    gender: document.getElementById('gender').value,
    price: document.getElementById('price').value,
    size: document.getElementById('size').value,
    colour: document.getElementById('colour').value,
    description: document.getElementById('description').value,
    image_url: document.getElementById('image_url').value,
    availability: 1 // Default to available when adding/editing here
  };

  const url = isEditing ? `/api/fish/${fishId}` : '/api/fish';
  const method = isEditing ? 'PUT' : 'POST';

  try {
    const response = await fetch(url, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(fishData)
    });

    if (response.ok) {
      resetForm();
      loadInventory();
    } else {
      alert('Failed to save fish.');
    }
  } catch (error) {
    console.error(error);
  } finally {
    submitBtn.disabled = false;
  }
});

// 3. EDIT FISH (Populate the form)
window.editFish = async (id) => {
  try {
    // Since we didn't create a GET /api/fish/:id route, we fetch all and find the one we want
    const response = await fetch('/api/fish');
    const fishList = await response.json();
    const fish = fishList.find(f => f.id === id);

    if (fish) {
      document.getElementById('fish-id').value = fish.id;
      document.getElementById('name').value = fish.name;
      document.getElementById('breed').value = fish.breed;
      document.getElementById('gender').value = fish.gender;
      document.getElementById('price').value = fish.price;
      document.getElementById('size').value = fish.size || '';
      document.getElementById('colour').value = fish.colour || '';
      document.getElementById('description').value = fish.description || '';
      document.getElementById('image_url').value = fish.image_url || '';

      isEditing = true;
      formTitle.textContent = 'Edit Fish Details';
      submitBtn.textContent = 'Update Fish';
      cancelBtn.style.display = 'inline-block';
      
      // Scroll to top so they can see the form
      window.scrollTo(0, 0);
    }
  } catch (error) {
    console.error(error);
  }
};

// 4. DELETE FISH
window.deleteFish = async (id) => {
  if (!confirm('Are you sure you want to delete this fish? This cannot be undone.')) return;

  try {
    const response = await fetch(`/api/fish/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.ok) {
      loadInventory();
    } else {
      alert('Failed to delete fish.');
    }
  } catch (error) {
    console.error(error);
  }
};

// 5. RESET FORM (Clear inputs and switch back to "Add" mode)
function resetForm() {
  form.reset();
  document.getElementById('fish-id').value = '';
  isEditing = false;
  formTitle.textContent = 'Add New Fish';
  submitBtn.textContent = 'Add Fish';
  cancelBtn.style.display = 'none';
}

cancelBtn.addEventListener('click', resetForm);

// Logout
document.getElementById('logout-btn').addEventListener('click', (e) => {
  e.preventDefault();
  localStorage.removeItem('adminToken');
  window.location.href = 'login.html';
});

// Initialize
loadInventory();