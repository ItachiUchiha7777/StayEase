const express = require('express');
const router = express.Router();
const {
  getAllPGs,
  getPGById,
  createPG,
  updatePG,
  deletePG,
  getMyListings,
} = require('../controllers/pgController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// GET  /api/pgs          - list all (public, supports ?search=&type=&amenities=)
// POST /api/pgs          - create new listing (private)
router
  .route('/')
  .get(getAllPGs)
  .post(protect, upload.array('images', 10), createPG);

// GET /api/pgs/my-listings  - owner's own listings (must be before /:id)
router.get('/my-listings', protect, getMyListings);

// GET /PUT /DELETE /api/pgs/:id
router
  .route('/:id')
  .get(getPGById)
  .put(protect, updatePG)
  .delete(protect, deletePG);

module.exports = router;
