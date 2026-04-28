const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();

// Strict rate limit for contact form
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: { error: 'Too many contact submissions. Please try again in an hour.' },
});

// In-memory store (use a DB or email service in production)
const submissions = [];

// POST /api/contact
router.post('/', contactLimiter, (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }
  if (message.length < 10) {
    return res.status(400).json({ error: 'Message must be at least 10 characters.' });
  }
  if (message.length > 2000) {
    return res.status(400).json({ error: 'Message must be under 2000 characters.' });
  }

  const entry = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: subject.trim(),
    message: message.trim(),
    ip: req.ip,
    ts: new Date().toISOString(),
  };

  submissions.push(entry);
  console.log(`📧 Contact from ${entry.email}: "${entry.subject}"`);

  // In production: send via nodemailer, SendGrid, Resend, etc.

  res.status(201).json({
    message: 'Thank you! We\'ll get back to you within 24 hours.',
    id: entry.id,
  });
});

// GET /api/contact — admin view (protect with auth middleware in production!)
router.get('/', (req, res) => {
  res.json({ submissions: submissions.slice(-20), total: submissions.length });
});

module.exports = router;
