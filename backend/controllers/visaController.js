const { dbQuery } = require('../config/db');
const { generateVisaRef } = require('../utils/refGenerator');

async function submitVisaApplication(req, res, next) {
  try {
    const { name, phone, email, country, visa_type, travel_date, message } = req.body;

    if (!name || !phone || !email || !country || !travel_date) {
      return res.status(400).json({ success: false, message: 'Applicant name, phone, email, country, and travel date are required.' });
    }

    const visaId = generateVisaRef();
    const userId = req.user ? req.user.id : null;
    const documentPath = req.file ? `/uploads/${req.file.filename}` : null;

    await dbQuery.run(
      `INSERT INTO visa_applications 
      (id, user_id, applicant_name, phone, email, country, visa_type, travel_date, document_path, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        visaId,
        userId,
        name,
        phone,
        email,
        country,
        visa_type || 'Tourist',
        travel_date,
        documentPath,
        message || '',
        'Pending'
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Visa application submitted successfully!',
      visaId,
      documentPath
    });
  } catch (err) {
    next(err);
  }
}

async function getMyVisaApplications(req, res, next) {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }

    const visas = await dbQuery.all(
      'SELECT * FROM visa_applications WHERE user_id = ? OR email = ? ORDER BY created_at DESC',
      [req.user.id, req.user.email]
    );

    res.json({ success: true, visas });
  } catch (err) {
    next(err);
  }
}

module.exports = { submitVisaApplication, getMyVisaApplications };
