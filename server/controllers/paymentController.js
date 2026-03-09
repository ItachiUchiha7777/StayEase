const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const PG = require('../models/PG');

// @desc    Make a rent payment
// @route   POST /api/payments
// @access  Private
const makePayment = async (req, res, next) => {
  try {
    const { pg_id, amount, month } = req.body;

    if (!pg_id || !amount || !month) {
      return res.status(400).json({ error: 'Please provide pg_id, amount and month' });
    }

    const pg = await PG.findById(pg_id);
    if (!pg) return res.status(404).json({ error: 'PG not found' });

    // Check for duplicate payment for same month
    const duplicate = await Payment.findOne({
      user: req.user._id,
      pg: pg_id,
      month,
    });
    if (duplicate) {
      return res.status(400).json({ error: `Rent for ${month} already paid` });
    }

    // Find associated active booking (optional link)
    const booking = await Booking.findOne({
      user: req.user._id,
      pg: pg_id,
      isActive: true,
    });

    const payment = await Payment.create({
      user: req.user._id,
      pg: pg_id,
      booking: booking?._id || null,
      amount: Number(amount),
      month,
      status: 'paid',
    });

    res.status(201).json({
      id: payment._id,
      pg_id: payment.pg,
      amount: payment.amount,
      month: payment.month,
      status: payment.status,
      created_at: payment.createdAt,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all payments for logged-in user
// @route   GET /api/user/payments
// @access  Private
const getMyPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find({ user: req.user._id })
      .populate('pg', 'title location')
      .sort({ createdAt: -1 });

    // Shape to match frontend expectations
    const shaped = payments.map(p => ({
      id: p._id,
      pg_id: p.pg?._id,
      amount: p.amount,
      month: p.month,
      status: p.status,
      created_at: p.createdAt,
    }));

    res.status(200).json(shaped);
  } catch (err) {
    next(err);
  }
};

// @desc    Get a single payment / invoice
// @route   GET /api/payments/:id
// @access  Private
const getPaymentById = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('pg', 'title location')
      .populate('user', 'name email');

    if (!payment) return res.status(404).json({ error: 'Payment not found' });

    if (payment.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    res.status(200).json(payment);
  } catch (err) {
    next(err);
  }
};

module.exports = { makePayment, getMyPayments, getPaymentById };
