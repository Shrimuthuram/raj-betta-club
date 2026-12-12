// public/js/cart.js

// Get cart from localStorage or initialize empty array
function getCart() {
  const cart = localStorage.getItem('rajBettaCart');
  return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem('rajBettaCart', JSON.stringify(cart));
  updateCartCount();
}

// Add item to cart
function addToCart(name, type, price, image = '') {
  const cart = getCart();
  
  // Check if item already exists in cart
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, type, price, image, quantity: 1 });
  }
  
  saveCart(cart);
  
  // Show a quick alert (we can make this a fancy toast notification later)
  alert(`${name} added to cart!`);
}

// Update the cart icon count in the navbar (if you add one later)
function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElement = document.getElementById('cart-count');
  if (cartCountElement) {
    cartCountElement.textContent = totalItems;
  }
}

// Initialize count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);