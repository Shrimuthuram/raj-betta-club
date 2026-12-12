// server/services/googleSheets.js
require('dotenv').config();

const SYNC_TIMEOUT_MS = 10000;

async function sendToGoogleSheets(enquiryData) {
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    console.warn('GOOGLE_SCRIPT_URL is not set in .env. Skipping Google Sheets sync.');
    return false;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SYNC_TIMEOUT_MS);

  try {
    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(enquiryData),
      redirect: 'follow',
      signal: controller.signal
    });

    const initialHost = new URL(scriptUrl).hostname;
    const responseHost = new URL(response.url).hostname;
    const isExpectedHost =
      responseHost === initialHost || responseHost.endsWith('.googleusercontent.com');

    if (response.ok && isExpectedHost) {
      console.log(`✅ Enquiry ${enquiryData.enquiryId} synced to Google Sheets.`);
      return true;
    }

    if (!response.ok) {
      console.error(`❌ Google Sheets sync failed. Status: ${response.status}`);
    } else {
      console.error(`❌ Google Sheets sync returned an unexpected host: ${responseHost}`);
    }
    return false;
  } catch (error) {
    console.error('❌ Network error syncing to Google Sheets:', error.message);
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

module.exports = { sendToGoogleSheets };