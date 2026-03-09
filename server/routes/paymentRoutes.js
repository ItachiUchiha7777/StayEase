const express = require('express');
const router = express.Router();
const { makePayment, getMyPayments, getPaymentById } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/payments          - pay rent
// GET  /api/payments/:id      - get single payment / invoice
router.post('/', protect, makePayment);
router.get('/:id', protect, getPaymentById);

module.exports = router;
