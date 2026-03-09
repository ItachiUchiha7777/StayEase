const express = require('express');
const router = express.Router();
const { getCurrentStay } = require('../controllers/bookingController');
const { getMyPayments } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// These mirror the exact URLs the frontend calls:
// GET /api/user/current-stay
// GET /api/user/payments
router.get('/current-stay', protect, getCurrentStay);
router.get('/payments', protect, getMyPayments);

module.exports = router;
