const mongoose = require('mongoose');

const pgSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
    },
    rent: {
      type: Number,
      required: [true, 'Rent is required'],
      min: [0, 'Rent cannot be negative'],
    },
    advance: {
      type: Number,
      required: [true, 'Advance is required'],
      min: [0, 'Advance cannot be negative'],
    },
    security: {
      type: Number,
      required: [true, 'Security deposit is required'],
      min: [0, 'Security cannot be negative'],
    },
    type: {
      type: String,
      enum: ['Boys', 'Girls', 'Unisex'],
      required: [true, 'PG type is required'],
    },
    amenities: {
      type: [String],
      enum: ['WiFi', 'Food', 'AC', 'Security'],
      default: [],
    },
    images: {
      type: [String],
      default: [],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PG', pgSchema);
