// server/routes/profileRoutes.js
const express = require('express');
const router = express.Router();
const { getUserProfile, updateUserProfile, deleteAccount } = require('../controllers/profileController');
const authMiddleware = require('../middleware/authMiddleware');

// GET /api/profile/:userId
router.get('/:userId', authMiddleware, getUserProfile);

// PUT /api/profile/:userId
router.put('/:userId', authMiddleware, updateUserProfile);

// DELETE /api/account/:userId  (from api.js)
router.delete('/account/:userId', authMiddleware, deleteAccount);

module.exports = router;