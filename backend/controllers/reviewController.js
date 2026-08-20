const { dbQuery } = require('../config/db');

async function getApprovedReviews(req, res, next) {
  try {
    const reviews = await dbQuery.all('SELECT * FROM reviews WHERE approved = 1 ORDER BY created_at DESC');
    res.json({ success: true, count: reviews.length, reviews });
  } catch (err) {
    next(err);
  }
}

async function submitReview(req, res, next) {
  try {
    const { customer_name, city, package_name, rating, review_text } = req.body;
    const userId = req.user ? req.user.id : null;

    if (!customer_name || !rating || !review_text) {
      return res.status(400).json({ success: false, message: 'Name, rating, and review text are required.' });
    }

    const result = await dbQuery.run(
      'INSERT INTO reviews (user_id, customer_name, city, package_name, rating, review_text, approved) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, customer_name, city || 'Pakistan', package_name || 'General Tour', rating, review_text, 0]
    );

    res.status(201).json({
      success: true,
      message: 'Review submitted! It will appear publicly after admin verification.',
      reviewId: result.id
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getApprovedReviews, submitReview };
