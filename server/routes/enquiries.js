// server/routes/enquiries.js
const express = require('express');
const db = require('../database');
const { generateEnquiryId } = require('../utils/enquiryId');
const { generateWhatsAppLink } = require('../utils/whatsapp');
const { sendToGoogleSheets } = require('../services/googleSheets');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/enquiries
router.post('/', async (req, res) => {
  const {
    customer_name, phone, email, address, city, state, country,
    product_name, fish_gender, breed, fish_colour, quantity, message,
    food_name, food_quantity, medicine_name, medicine_quantity,
    payment_method, order_type,
    website // This is our honeypot field for spam protection
  } = req.body;

  // 1. SPAM PROTECTION (Honeypot)
  // If a bot fills out the hidden "website" field, we silently reject it.
  if (website) {
    return res.status(400).json({ error: 'Spam detected.' });
  }

  // 2. VALIDATION
  if (!customer_name || !phone || !email || !address || !city || !state || !product_name) {
    return res.status(400).json({ error: 'Please fill in all required fields.' });
  }

  const isCustomOrder = order_type === 'custom';
  const fishQty = isCustomOrder ? Number(req.body.fish_qty) : 0;
  const foodQty = isCustomOrder ? Number(food_quantity) : 0;
  const medicineQty = isCustomOrder ? Number(medicine_quantity) : 0;
  const qty = quantity === undefined && !isCustomOrder ? 1 : Number(quantity);
  const quantities = isCustomOrder
    ? [fishQty, foodQty, medicineQty, qty]
    : [qty];
  if (quantities.some(value => !Number.isInteger(value) || value < 0)) {
    return res.status(400).json({ error: 'Quantities must be whole numbers greater than or equal to zero.' });
  }

  if (qty < 1 || (isCustomOrder && qty !== fishQty + foodQty + medicineQty)) {
    return res.status(400).json({ error: 'Please enter a quantity for at least one item.' });
  }
  if (isCustomOrder && fishQty > 0 && !['Male', 'Female', 'Pair'].includes(fish_gender)) {
    return res.status(400).json({ error: 'Please select a fish gender.' });
  }
  if (isCustomOrder && foodQty > 0 && !String(food_name || '').trim()) {
    return res.status(400).json({ error: 'Please enter the food name.' });
  }
  if (isCustomOrder && medicineQty > 0 && !String(medicine_name || '').trim()) {
    return res.status(400).json({ error: 'Please enter the medicine name.' });
  }
  if (
    isCustomOrder &&
    ![
      'UPI / GPay / PhonePe (On Confirmation)',
      'Bank Transfer',
      'Cash on Delivery'
    ].includes(payment_method)
  ) {
    return res.status(400).json({ error: 'Please select a valid payment method.' });
  }

  try {
    // 3. GENERATE ID
    const enquiryId = generateEnquiryId();
    const countryValue = country || 'India';

    // 4. SAVE TO DATABASE
    const insertQuery = db.prepare(`
      INSERT INTO enquiries (
        id, customer_name, phone, email, address, city, state, country,
        product_name, fish_gender, breed, fish_colour, fish_quantity,
        food_name, food_quantity,
        medicine_name, medicine_quantity, payment_method, order_type,
        quantity, message, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertQuery.run(
      enquiryId, customer_name, phone, email, address, city, state, countryValue,
      product_name, fish_gender && fish_gender !== 'None' ? fish_gender : null,
      breed || null, fish_colour || null, fishQty,
      food_name || null, foodQty, medicine_name || null, medicineQty,
      payment_method || null, isCustomOrder ? 'custom' : 'enquiry',
      qty, message || null, 'New Enquiry'
    );

    const googleSheetsSynced = await sendToGoogleSheets({
      enquiryId,
      customer_name,
      phone,
      email,
      address,
      city,
      state,
      country: countryValue,
      product_name,
      fish_gender: fish_gender || '',
      breed: breed || '',
      fish_colour: fish_colour || '',
      fish_quantity: fishQty,
      quantity: qty,
      food_name: food_name || '',
      food_quantity: foodQty,
      medicine_name: medicine_name || '',
      medicine_quantity: medicineQty,
      payment_method: payment_method || '',
      order_type: isCustomOrder ? 'custom' : 'enquiry',
      message: message || '',
      status: 'New Enquiry'
    });

    // 5. GENERATE WHATSAPP LINK
    const whatsappUrl = generateWhatsAppLink(enquiryId, customer_name, product_name);

    // 6. SEND RESPONSE BACK TO FRONTEND
    res.status(201).json({
      success: true,
      message: 'Enquiry saved successfully.',
      enquiryId: enquiryId,
      whatsappUrl: whatsappUrl,
      googleSheetsSynced
    });

  } catch (error) {
    console.error('Enquiry Error:', error);
    res.status(500).json({ error: 'Failed to process enquiry. Please try again.' });
  }
});

// GET /api/enquiries (Admin only)
router.get('/', authenticateToken, (req, res) => {
  const enquiries = db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC').all();
  res.json(enquiries);
});

module.exports = router;