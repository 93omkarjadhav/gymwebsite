// server/routes/settingsRoutes.js
const express = require('express');
const router = express.Router();
const {
  getSecuritySettings,
  updateSecuritySettings,
  changePassword,
  setPasscode,
  getNotifications,
  updateNotifications
} = require('../controllers/settingsController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes here are protected
router.use(authMiddleware);

// --- Security, Password, Passcode ---

// GET /api/security/:userId
router.get('/security/:userId', getSecuritySettings);

// PUT /api/security/:userId
router.put('/security/:userId', updateSecuritySettings);

// PUT /api/change-password/:userId
router.put('/change-password/:userId', changePassword);

// POST /api/passcode/:userId
router.post('/passcode/:userId', setPasscode);

// --- Notifications ---

// GET /api/notifications/:userId
router.get('/notifications/:userId', getNotifications);

// PUT /api/notifications/:userId
router.put('/notifications/:userId', updateNotifications);

module.exports = router;