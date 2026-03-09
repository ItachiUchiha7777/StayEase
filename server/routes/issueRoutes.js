const express = require('express');
const router = express.Router();
const { createIssue, getMyIssues, getPGIssues, updateIssueStatus } = require('../controllers/issueController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/issues           - raise issue
// GET  /api/issues/my        - tenant's issues
router.post('/', protect, createIssue);
router.get('/my', protect, getMyIssues);

// GET  /api/issues/pg/:pgId  - all issues for a PG (owner)
router.get('/pg/:pgId', protect, getPGIssues);

// PATCH /api/issues/:id/status
router.patch('/:id/status', protect, updateIssueStatus);

module.exports = router;
