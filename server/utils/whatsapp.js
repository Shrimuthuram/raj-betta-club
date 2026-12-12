// server/utils/whatsapp.js
require('dotenv').config();

function generateWhatsAppLink(enquiryId, customerName, productName) {
  // Read the business WhatsApp number from .env
  const businessNumber = process.env.WHATSAPP_NUMBER; 
  
  // Create the pre-filled message
  const message = `Hello RAJ BETTA CLUB,\n\nI just submitted an enquiry on your website.\n\nEnquiry ID: ${enquiryId}\nName: ${customerName}\nProduct: ${productName}\n\nPlease share the actual photos and videos of this fish.`;

  // encodeURIComponent converts spaces and newlines into safe URL characters (e.g., %20)
  const encodedMessage = encodeURIComponent(message);

  // Return the final WhatsApp link
  return `https://wa.me/${businessNumber}?text=${encodedMessage}`;
}

module.exports = { generateWhatsAppLink };