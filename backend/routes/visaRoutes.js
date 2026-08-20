const express = require('express');
const router = express.Router();
const visaController = require('../controllers/visaController');
const { optionalAuth, authenticateToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/', optionalAuth, upload.single('document'), visaController.submitVisaApplication);
router.get('/my-visas', authenticateToken, visaController.getMyVisaApplications);

module.exports = router;
