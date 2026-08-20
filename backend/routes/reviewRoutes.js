const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { optionalAuth } = require('../middleware/authMiddleware');

router.get('/', reviewController.getApprovedReviews);
router.post('/', optionalAuth, reviewController.submitReview);

module.exports = router;
