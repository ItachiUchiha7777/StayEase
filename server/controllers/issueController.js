const Issue = require('../models/Issue');
const Booking = require('../models/Booking');

// @desc    Raise an issue
// @route   POST /api/issues
// @access  Private
const createIssue = async (req, res, next) => {
  try {
    const { pg_id, type, description } = req.body;

    if (!pg_id || !type || !description) {
      return res.status(400).json({ error: 'Please provide pg_id, type and description' });
    }

    const issue = await Issue.create({
      user: req.user._id,
      pg: pg_id,
      type,
      description,
    });

    res.status(201).json(issue);
  } catch (err) {
    next(err);
  }
};

// @desc    Get issues raised by logged-in user
// @route   GET /api/issues/my
// @access  Private
const getMyIssues = async (req, res, next) => {
  try {
    const issues = await Issue.find({ user: req.user._id })
      .populate('pg', 'title location')
      .sort({ createdAt: -1 });
    res.status(200).json(issues);
  } catch (err) {
    next(err);
  }
};

// @desc    Get all issues for a PG (owner)
// @route   GET /api/issues/pg/:pgId
// @access  Private (owner)
const getPGIssues = async (req, res, next) => {
  try {
    const issues = await Issue.find({ pg: req.params.pgId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json(issues);
  } catch (err) {
    next(err);
  }
};

// @desc    Update issue status (owner)
// @route   PATCH /api/issues/:id/status
// @access  Private
const updateIssueStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!issue) return res.status(404).json({ error: 'Issue not found' });
    res.status(200).json(issue);
  } catch (err) {
    next(err);
  }
};

module.exports = { createIssue, getMyIssues, getPGIssues, updateIssueStatus };
