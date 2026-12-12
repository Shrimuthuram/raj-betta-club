# RAJ BETTA CLUB

A specialised Betta fish business website — selling male and female Betta fish, food, and care products across India.

## Our Process

1. Browse available Betta fish.
2. Submit an enquiry with your contact details.
3. We contact you on WhatsApp.
4. We share actual photos and videos of the fish.
5. You confirm — then we finalise the order.

## Custom Orders

The Custom Order page collects requested fish type, gender, colour and quantity, optional food and medicine items, customer contact and delivery details, and preferred payment method. Submissions are saved in SQLite and sent to the Google Sheets Apps Script configured by `GOOGLE_SCRIPT_URL`. The backend follows Apps Script redirects and gives the sync request up to 10 seconds. The deployed script must accept POST requests and write the submitted fields to the sheet. If a sheet sync fails, the customer still receives an enquiry ID and the page warns that the order was saved locally but not synced.

## Tech Stack

- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js + Express
- **Database:** SQLite (better-sqlite3)
- **Integrations:** Google Sheets (Apps Script), WhatsApp click-to-chat
- **Auth:** JWT + bcrypt

## Local Development

\`\`\`bash
npm install
npm run dev
\`\`\`

Server runs at http://localhost:3000

## Status
//npm.cmd run dev   this is  line to run this project


In development. India-only enquiries for the MVP.npm list --depth=0