// server/routes/feedbackRoutes.js
const express = require('express');
const router = express.Router();
const { submitFeedback, getHelpArticles } = require('../controllers/feedbackController');
const authMiddleware = require('../middleware/authMiddleware');

// POST /api/feedback
router.post('/feedback', authMiddleware, submitFeedback);

// GET /api/help
router.get('/help', authMiddleware, getHelpArticles);

module.exports = router;