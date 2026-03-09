const PG = require('../models/PG');

// @desc    Get all PGs (with optional search/filter)
// @route   GET /api/pgs
// @access  Public
const getAllPGs = async (req, res, next) => {
  try {
    const { search, type, amenities, minRent, maxRent } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    if (type && ['Boys', 'Girls', 'Unisex'].includes(type)) {
      filter.type = type;
    }

    if (amenities) {
      const list = amenities.split(',');
      filter.amenities = { $all: list };
    }

    if (minRent || maxRent) {
      filter.rent = {};
      if (minRent) filter.rent.$gte = Number(minRent);
      if (maxRent) filter.rent.$lte = Number(maxRent);
    }

    const pgs = await PG.find(filter)
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(pgs);
  } catch (err) {
    next(err);
  }
};

// @desc    Get single PG by ID
// @route   GET /api/pgs/:id
// @access  Public
const getPGById = async (req, res, next) => {
  try {
    const pg = await PG.findById(req.params.id).populate('owner', 'name email');
    if (!pg) {
      return res.status(404).json({ error: 'PG not found' });
    }
    res.status(200).json(pg);
  } catch (err) {
    next(err);
  }
};

// @desc    Create a new PG listing
// @route   POST /api/pgs
// @access  Private
const createPG = async (req, res, next) => {
  try {
    const { title, description, location, rent, advance, security, type, amenities } = req.body;

    // ✅ Parse amenities if it's a JSON string (sent via FormData)
    const parsedAmenities = typeof amenities === 'string' 
      ? JSON.parse(amenities) 
      : amenities || [];

    const images = req.files ? req.files.map(f => `/uploads/${f.filename}`) : req.body.images || [];

    const pg = await PG.create({
      title,
      description,
      location,
      rent: Number(rent),
      advance: Number(advance),
      security: Number(security),
      type,
      amenities: parsedAmenities, // ✅ use parsed version
      images,
      owner: req.user._id,
    });

    res.status(201).json(pg);
  } catch (err) {
    next(err);
  }
};
// @desc    Update a PG listing
// @route   PUT /api/pgs/:id
// @access  Private (owner only)
const updatePG = async (req, res, next) => {
  try {
    const pg = await PG.findById(req.params.id);
    if (!pg) return res.status(404).json({ error: 'PG not found' });

    if (pg.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to update this PG' });
    }

    const updated = await PG.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete a PG listing
// @route   DELETE /api/pgs/:id
// @access  Private (owner only)
const deletePG = async (req, res, next) => {
  try {
    const pg = await PG.findById(req.params.id);
    if (!pg) return res.status(404).json({ error: 'PG not found' });

    if (pg.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to delete this PG' });
    }

    await pg.deleteOne();
    res.status(200).json({ message: 'PG removed successfully' });
  } catch (err) {
    next(err);
  }
};

// @desc    Get PGs listed by the logged-in owner
// @route   GET /api/pgs/my-listings
// @access  Private
const getMyListings = async (req, res, next) => {
  try {
    const pgs = await PG.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(pgs);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllPGs, getPGById, createPG, updatePG, deletePG, getMyListings };
