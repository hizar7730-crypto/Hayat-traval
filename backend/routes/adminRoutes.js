const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');

// Protect all admin endpoints
router.use(authenticateToken, requireAdmin);

router.get('/metrics', adminController.getAdminMetrics);
router.get('/bookings', adminController.getAllBookings);
router.patch('/bookings/:reference/status', adminController.updateBookingStatus);
router.get('/visas', adminController.getAllVisas);
router.patch('/visas/:id/status', adminController.updateVisaStatus);
router.get('/messages', adminController.getContactMessages);

module.exports = router;
