const express = require('express');
const router = express.Router();
const destinationController = require('../controllers/destinationController');
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');

router.get('/', destinationController.getDestinations);
router.post('/', authenticateToken, requireAdmin, destinationController.createDestination);

module.exports = router;
