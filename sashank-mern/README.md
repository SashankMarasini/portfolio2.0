# Sashank Marasini – MERN Portfolio

React (Vite) front end · Express + Node API · MongoDB (Mongoose).
Projects are loaded from MongoDB; the contact form saves messages to MongoDB and emails you via Nodemailer.

## Setup
1. Install Node 18+ and MongoDB (local) or create a free MongoDB Atlas cluster.
2. `npm run install:all`
3. Edit `server/.env` (copy of `.env.example`): set `MONGO_URI`, and for email set `SMTP_PASS` to a Gmail App Password.
4. `npm run seed`  (loads the 6 projects into MongoDB)
5. `npm run dev`   (API on :5000, site on http://localhost:5173)

## Production
`npm run build` then `npm start`, which serves the site and API together on one port.
Deploy to Render/Railway (set the same env vars, and use Atlas for `MONGO_URI`).

## Customise
- Photo: put `sashank.jpg` in `client/public/assets/`
- Project GitHub links: edit `server/seed.js`, then `npm run seed`
- Skills, bio, links: `client/src/App.js`

## API
- `GET /api/projects`
- `POST /api/contact` `{name,email,organization,message}` (rate limited, validated, honeypot)
