const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    pg: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PG',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'cancelled'],
      default: 'pending',
    },
    moveInDate: {
      type: Date,
      default: null,
    },
    moveOutDate: {
      type: Date,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: false, // becomes true when owner approves
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
