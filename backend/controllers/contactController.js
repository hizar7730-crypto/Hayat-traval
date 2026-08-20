const { dbQuery } = require('../config/db');

async function submitContactMessage(req, res, next) {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }

    const result = await dbQuery.run(
      'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || '', subject || 'General Inquiry', message]
    );

    res.status(201).json({
      success: true,
      message: 'Message sent successfully! Our team will contact you shortly.',
      messageId: result.id
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { submitContactMessage };
