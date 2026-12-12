// public/js/checkout.js
const cartContainer = document.getElementById('cart-items-container');
const form = document.getElementById('checkout-form');
const submitBtn = document.getElementById('submit-btn');
const successScreen = document.getElementById('success-screen');

// 1. LOAD CART ON PAGE LOAD
function loadCart() {
  const cart = getCart();
  
  if (cart.length === 0) {
    cartContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Your cart is empty. Please go back and add items.</p>';
    form.style.display = 'none';
    return;
  }

  cartContainer.innerHTML = '<h3 style="margin-bottom: 1rem; color: var(--primary);">Your Items</h3>';
  
  cart.forEach((item, index) => {
    const div = document.createElement('div');
    div.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: #1a2235; border-radius: 8px; margin-bottom: 0.5rem;";
    div.innerHTML = `
      <div>
        <strong style="color: #fff;">${item.name}</strong>
        <span style="color: var(--text-muted); font-size: 0.85rem;"> (${item.type})</span>
      </div>
      <div style="display: flex; align-items: center; gap: 1rem;">
        <span style="color: var(--primary); font-weight: bold;">Qty: ${item.quantity}</span>
        <button onclick="removeFromCart(${index})" style="background: none; border: none; color: #e74c3c; cursor: pointer;">❌</button>
      </div>
    `;
    cartContainer.appendChild(div);
  });
}

// 2. REMOVE ITEM FROM CART
window.removeFromCart = (index) => {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  loadCart(); // Reload UI
};

// 3. SUBMIT THE ENTIRE CART
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  submitBtn.textContent = 'Processing...';
  submitBtn.disabled = true;

  const cart = getCart();
  
  // Combine all cart items into a single string for the database
  // Example: "2x Halfmoon, 1x Hikari Food"
  const productString = cart.map(item => `${item.quantity}x ${item.name} (${item.type})`).join(' | ');

  const formData = {
    customer_name: document.getElementById('customer_name').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value,
    address: document.getElementById('address').value,
    city: document.getElementById('city').value,
    state: document.getElementById('state').value,
    country: document.getElementById('country').value,
    product_name: productString, // Sending the whole cart here
    quantity: cart.reduce((sum, item) => sum + item.quantity, 0), // Total quantity
    message: document.getElementById('message').value,
    website: "" // Honeypot
  };

  try {
    const response = await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (response.ok) {
      // Clear the cart after successful submission
      localStorage.removeItem('rajBettaCart');
      
      // Show success screen
      form.style.display = 'none';
      cartContainer.style.display = 'none';
      successScreen.style.display = 'block';
      
      document.getElementById('display-enquiry-id').textContent = data.enquiryId;
      document.getElementById('whatsapp-link').href = data.whatsappUrl;
    } else {
      alert(data.error || 'Failed to submit.');
      submitBtn.textContent = 'Submit Enquiry';
      submitBtn.disabled = false;
    }
  } catch (error) {
    console.error(error);
    alert('Network error. Please try again.');
    submitBtn.disabled = false;
  }
});

loadCart();