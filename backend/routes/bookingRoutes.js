const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { optionalAuth, authenticateToken } = require('../middleware/authMiddleware');

router.post('/', optionalAuth, bookingController.createBooking);
router.get('/my-bookings', authenticateToken, bookingController.getMyBookings);
router.get('/:reference', bookingController.getBookingDetails);

module.exports = router;
