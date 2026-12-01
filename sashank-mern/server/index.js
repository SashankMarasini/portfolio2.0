require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');
const Project = require('./models/Project');
const Message = require('./models/Message');

const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
  origin: [
    'https://zesty-sprite-0af689.netlify.app/',
    'https://www.sashank-marasini.me/',
    'https://sashank-marasini.me/',
    'http://localhost:5173'
  ],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json({ limit: '10kb' }));

const mailer = process.env.SMTP_USER && process.env.SMTP_PASS
  ? nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } })
  : null;

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.get('/api/projects', async (req, res) => {
  try { res.json(await Project.find().sort('order').lean()); }
  catch { res.status(500).json({ error: 'Could not load projects' }); }
});

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5, message: { error: 'Too many messages, try again later.' } });
const clean = (v, n) => String(v || '').trim().slice(0, n);

app.post('/api/contact', limiter, async (req, res) => {
  const { website } = req.body || {};
  if (website) return res.json({ ok: true });            // honeypot: bots fill this
  const name = clean(req.body.name, 100), email = clean(req.body.email, 150);
  const organization = clean(req.body.organization, 150), message = clean(req.body.message, 3000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ error: 'Please enter a valid name, email and message.' });
  try {
    const doc = await Message.create({ name, email, organization, message });
    if (mailer) {
      try {
        await mailer.sendMail({
          from: `"Portfolio" <${process.env.SMTP_USER}>`, to: process.env.MAIL_TO || process.env.SMTP_USER,
          replyTo: email, subject: `Portfolio message from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || '-'}\n\n${message}`
        });
        doc.emailed = true; await doc.save();
      } catch (e) { console.error('Mail failed:', e.message); }
    }
    res.json({ ok: true });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Server error. Please email me directly.' }); }
});

const dist = path.join(__dirname, '../client/dist');
app.use(express.static(dist));
app.get(/^\/(?!api).*/, (req, res, next) => res.sendFile(path.join(dist, 'index.html'), err => err && next()));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sashank_portfolio')
  .then(() => {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, '0.0.0.0', () => {
      console.log('API running on port ' + PORT);
    });
  })
  .catch(e => {
    console.error('MongoDB connection failed:', e.message);
    process.exit(1);
  });
