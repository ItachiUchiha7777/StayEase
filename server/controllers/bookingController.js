const Booking = require('../models/Booking');
const PG = require('../models/PG');

// @desc    Create a booking request
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res, next) => {
  try {
    const { pg_id } = req.body;

    const pg = await PG.findById(pg_id);
    if (!pg) return res.status(404).json({ error: 'PG not found' });

    // Prevent duplicate active booking
    const existing = await Booking.findOne({
      user: req.user._id,
      pg: pg_id,
      status: { $in: ['pending', 'approved'] },
    });
    if (existing) {
      return res.status(400).json({ error: 'You already have a booking for this PG' });
    }

    const booking = await Booking.create({
      pg: pg_id,
      user: req.user._id,
    });

    await booking.populate('pg', 'title location rent');
    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};

// @desc    Get all bookings for logged-in user
// @route   GET /api/bookings/my
// @access  Private
const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('pg', 'title location rent images type')
      .sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    next(err);
  }
};

// @desc    Get the user's current active stay
// @route   GET /api/user/current-stay
// @access  Private
const getCurrentStay = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({
      user: req.user._id,
      isActive: true,
    }).populate('pg');

    if (!booking) return res.status(200).json(null);

    res.status(200).json(booking.pg);
  } catch (err) {
    next(err);
  }
};

// @desc    Get all bookings for a PG (owner view)
// @route   GET /api/bookings/pg/:pgId
// @access  Private (owner)
const getPGBookings = async (req, res, next) => {
  try {
    const pg = await PG.findById(req.params.pgId);
    if (!pg) return res.status(404).json({ error: 'PG not found' });

    if (pg.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    const bookings = await Booking.find({ pg: req.params.pgId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (err) {
    next(err);
  }
};

// @desc    Approve or reject a booking (owner)
// @route   PATCH /api/bookings/:id/status
// @access  Private (owner)
const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body; // 'approved' | 'rejected'

    const booking = await Booking.findById(req.params.id).populate('pg');
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    if (booking.pg.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    booking.status = status;
    if (status === 'approved') booking.isActive = true;
    await booking.save();

    res.status(200).json(booking);
  } catch (err) {
    next(err);
  }
};

// @desc    Cancel a booking (tenant)
// @route   PATCH /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    booking.status = 'cancelled';
    booking.isActive = false;
    await booking.save();

    res.status(200).json({ message: 'Booking cancelled' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getCurrentStay,
  getPGBookings,
  updateBookingStatus,
  cancelBooking,
};
