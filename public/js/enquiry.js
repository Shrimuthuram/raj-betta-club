// public/js/enquiry.js

const form = document.getElementById('enquiry-form');
const formScreen = document.getElementById('form-screen');
const successScreen = document.getElementById('success-screen');
const submitBtn = document.getElementById('submit-btn');

// 1. READ URL PARAMETERS AND AUTO-FILL
// Example URL: enquiry.html?product=Royal%20Blue%20Halfmoon&gender=Male&breed=Halfmoon
const urlParams = new URLSearchParams(window.location.search);
const productParam = urlParams.get('product');
const genderParam = urlParams.get('gender');
const breedParam = urlParams.get('breed');

if (productParam) {
  document.getElementById('product_name').value = productParam;
  document.getElementById('fish_gender').value = genderParam || '';
  document.getElementById('breed').value = breedParam || '';
} else {
  // If someone visits enquiry.html directly without selecting a fish
  document.getElementById('product_name').value = "Custom / General Enquiry";
  document.getElementById('product_name').removeAttribute('readonly');
}

// 2. HANDLE FORM SUBMISSION
form.addEventListener('submit', async (e) => {
  e.preventDefault(); // Stop page reload
  
  // Change button to loading state
  submitBtn.textContent = 'Submitting...';
  submitBtn.disabled = true;

  // Gather all data
  const formData = {
    customer_name: document.getElementById('customer_name').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value,
    address: document.getElementById('address').value,
    city: document.getElementById('city').value,
    state: document.getElementById('state').value,
    country: document.getElementById('country').value,
    product_name: document.getElementById('product_name').value,
    fish_gender: document.getElementById('fish_gender').value,
    breed: document.getElementById('breed').value,
    quantity: document.getElementById('quantity').value,
    message: document.getElementById('message').value,
    website: document.getElementById('website').value // Honeypot
  };

  try {
    // Send to backend
    const response = await fetchAPI('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    // 3. SHOW SUCCESS SCREEN
    formScreen.style.display = 'none';
    successScreen.style.display = 'block';
    
    // Set the Enquiry ID
    document.getElementById('display-enquiry-id').textContent = response.enquiryId;
    
    // Set the WhatsApp Link
    document.getElementById('whatsapp-link').href = response.whatsappUrl;

    // Scroll to top to see the success message
    window.scrollTo(0, 0);

  } catch (error) {
    alert('Failed to submit enquiry: ' + error.message);
    submitBtn.textContent = 'Submit Enquiry';
    submitBtn.disabled = false;
  }
});