const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getCurrentStay,
  getPGBookings,
  updateBookingStatus,
  cancelBooking,
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/bookings              - create booking request
// GET  /api/bookings/my           - tenant's bookings
router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);

// GET  /api/bookings/pg/:pgId     - all bookings for a PG (owner)
router.get('/pg/:pgId', protect, getPGBookings);

// PATCH /api/bookings/:id/status  - approve / reject (owner)
router.patch('/:id/status', protect, updateBookingStatus);

// PATCH /api/bookings/:id/cancel  - cancel (tenant)
router.patch('/:id/cancel', protect, cancelBooking);

module.exports = router;
