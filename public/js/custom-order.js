// public/js/custom-order.js
const form = document.getElementById('custom-order-form');
const submitBtn = document.getElementById('submit-btn');
const formScreen = document.getElementById('form-screen');
const successScreen = document.getElementById('success-screen');
const defaultButtonText = submitBtn.textContent;
const fishQuantityInput = document.getElementById('fish_qty');
const fishGenderInput = document.getElementById('fish_gender');
const foodQuantityInput = document.getElementById('food_qty');
const foodNameInput = document.getElementById('food_name');
const medicineQuantityInput = document.getElementById('medicine_qty');
const medicineNameInput = document.getElementById('medicine_name');

fishQuantityInput.addEventListener('input', () => {
  fishGenderInput.required = Number(fishQuantityInput.value) > 0;
});
foodQuantityInput.addEventListener('input', () => {
  foodNameInput.required = Number(foodQuantityInput.value) > 0;
});
medicineQuantityInput.addEventListener('input', () => {
  medicineNameInput.required = Number(medicineQuantityInput.value) > 0;
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;

  submitBtn.textContent = 'Processing...';
  submitBtn.disabled = true;

  const fishQty = Number(fishQuantityInput.value);
  const foodQty = Number(foodQuantityInput.value);
  const medicineQty = Number(medicineQuantityInput.value);
  const fishGender = fishGenderInput.value;

  if (fishQty > 0 && fishGender === 'None') {
    alert('Please select a fish gender when ordering fish.');
    submitBtn.textContent = defaultButtonText;
    submitBtn.disabled = false;
    return;
  }

  let productParts = [];

  if (fishQty > 0) {
    const breed = document.getElementById('fish_breed').value || 'Any Breed';
    const colour = document.getElementById('fish_colour').value || 'Any Colour';
    productParts.push(`${fishQty}x Fish: ${fishGender} ${breed} (${colour})`);
  }

  if (foodQty > 0) {
    const foodName = document.getElementById('food_name').value.trim() || 'Betta Food';
    productParts.push(`${foodQty}x ${foodName}`);
  }

  if (medicineQty > 0) {
    const medName = document.getElementById('medicine_name').value.trim() || 'Medicine';
    productParts.push(`${medicineQty}x ${medName}`);
  }

  if (productParts.length === 0) {
    alert('Please enter the quantity for at least one item (Fish, Food, or Medicine).');
    submitBtn.textContent = defaultButtonText;
    submitBtn.disabled = false;
    return;
  }

  const finalProductString = productParts.join(' | ');
  const paymentMethod = document.getElementById('payment_method').value;

  const formData = {
    order_type: 'custom',
    customer_name: document.getElementById('customer_name').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim(),
    address: document.getElementById('address').value.trim(),
    city: document.getElementById('city').value.trim(),
    state: document.getElementById('state').value.trim(),
    country: 'India',
    product_name: finalProductString,
    fish_gender: document.getElementById('fish_gender').value,
    breed: document.getElementById('fish_breed').value.trim(),
    fish_colour: document.getElementById('fish_colour').value.trim(),
    fish_qty: fishQty,
    food_name: document.getElementById('food_name').value.trim(),
    food_quantity: foodQty,
    medicine_name: document.getElementById('medicine_name').value.trim(),
    medicine_quantity: medicineQty,
    payment_method: paymentMethod,
    quantity: fishQty + foodQty + medicineQty,
    message: document.getElementById('message').value.trim(),
    website: document.getElementById('website').value
  };

  try {
    const response = await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (response.ok) {
      formScreen.style.display = 'none';
      successScreen.style.display = 'block';
      document.getElementById('display-enquiry-id').textContent = data.enquiryId;
      document.getElementById('whatsapp-link').href = data.whatsappUrl;
      document.getElementById('sheet-sync-notice').style.display =
        data.googleSheetsSynced ? 'none' : 'block';
      window.scrollTo(0, 0);
    } else {
      alert(data.error || 'Failed to submit.');
      submitBtn.textContent = defaultButtonText;
      submitBtn.disabled = false;
    }
  } catch (error) {
    console.error(error);
    alert('Network error. Please try again.');
    submitBtn.textContent = defaultButtonText;
    submitBtn.disabled = false;
  }
});