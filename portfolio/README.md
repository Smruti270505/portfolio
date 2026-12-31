# Smruti Ranjan Bal - portfolio

    frontend/   index.html, style.css, script.js
    backend/    server.js (serves the frontend and handles the contact form)

## Before you deploy
Edit the details at the top of `frontend/script.js`. Replace the sample achievements,
skills, bio and `you@example.com`, and delete the "Sample content" line in `index.html`.

## Run on your computer (Node 22.9 or newer)
    cd backend
    npm install
    copy .env.example to .env and fill it in
    npm start
Open http://localhost:3000

## Deploy on Render
1. Create a free account at resend.com with the email where you want messages, then create an API key.
2. Upload this folder to a GitHub repository. Never upload `.env`.
3. On render.com choose New > Web Service and pick the repository.
4. Build command: `cd backend && npm install`
   Start command: `cd backend && npm start`
5. Add environment variables `RESEND_API_KEY` and `CONTACT_EMAIL`.
6. Deploy, open your .onrender.com address and send yourself a test message.
