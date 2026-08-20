const express = require('express');
const router = express.Router();
const packageController = require('../controllers/packageController');
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');

router.get('/', packageController.getPackages);
router.get('/:id', packageController.getPackageById);

// Admin protected package routes
router.post('/', authenticateToken, requireAdmin, packageController.createPackage);
router.put('/:id', authenticateToken, requireAdmin, packageController.updatePackage);
router.delete('/:id', authenticateToken, requireAdmin, packageController.deletePackage);

module.exports = router;
