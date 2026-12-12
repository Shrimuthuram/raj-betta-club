// public/js/admin/auth.js

const loginForm = document.getElementById('login-form');
const loginBtn = document.getElementById('login-btn');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  loginBtn.textContent = 'Authenticating...';
  loginBtn.disabled = true;

  try {
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (response.ok) {
      // 1. Save the VIP Wristband (JWT) in the browser's Local Storage
      localStorage.setItem('adminToken', data.token);
      
      // 2. Redirect to the dashboard
      window.location.href = 'dashboard.html';
    } else {
      alert(data.error || 'Invalid credentials');
      loginBtn.textContent = 'Login';
      loginBtn.disabled = false;
    }
  } catch (error) {
    alert('Network error. Please try again.');
    loginBtn.textContent = 'Login';
    loginBtn.disabled = false;
  }
});