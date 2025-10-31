// server/routes/streakRoutes.js
const express = require('express');
const router = express.Router();
const { getStreakData } = require('../controllers/streakController');
const authMiddleware = require('../middleware/authMiddleware');

// GET /api/streak/:userId
router.get('/:userId', authMiddleware, getStreakData);

module.exports = router;