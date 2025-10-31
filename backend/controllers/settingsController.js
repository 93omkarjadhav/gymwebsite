// server/controllers/settingsController.js
const db = require('../config/db');
const bcrypt = require('bcryptjs');

// --- Security Settings ---

// @route   GET /api/security/:userId
// @desc    Get security settings
exports.getSecuritySettings = async (req, res) => {
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }
  try {
    const [rows] = await db.query('SELECT * FROM user_security_settings WHERE user_id = ?', [req.user.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @route   PUT /api/security/:userId
// @desc    Update security settings
exports.updateSecuritySettings = async (req, res) => {
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }
  // All toggles from Securitypage.jsx
  const { enablePin, biometricLogin, rememberLogin, useFaceId, accountRecovery } = req.body;
  const settings = { enable_pin: enablePin, biometric_login: biometricLogin, remember_login: rememberLogin, use_face_id: useFaceId, account_recovery: accountRecovery };

  try {
    await db.query('UPDATE user_security_settings SET ? WHERE user_id = ?', [settings, req.user.id]);
    res.json({ msg: 'Security settings updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// --- Password & Passcode ---

// @route   PUT /api/change-password/:userId
// @desc    Change user's password
exports.changePassword = async (req, res) => {
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }
  
  // Note: Your ChangePassword.jsx only sends 'password'.
  // A real-world app needs 'oldPassword' and 'newPassword'.
  // For now, this will just set a new password as per your frontend code.
  const { password } = req.body;

  try {
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    await db.query('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash, req.user.id]);
    res.json({ success: true, msg: 'Password changed successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @route   POST /api/passcode/:userId
// @desc    Set user's 4-digit passcode
exports.setPasscode = async (req, res) => {
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }
  
  const { passcode } = req.body; // Expecting a 4-digit string
  if (!passcode || passcode.length !== 4) {
    return res.status(400).json({ msg: 'Passcode must be 4 digits' });
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const passcode_hash = await bcrypt.hash(passcode, salt);

    await db.query('UPDATE users SET passcode_hash = ? WHERE id = ?', [passcode_hash, req.user.id]);
    res.json({ msg: 'Passcode set successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// --- Notification Settings ---

// @route   GET /api/notifications/:userId
// @desc    Get notification settings
exports.getNotifications = async (req, res) => {
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }
  try {
    const [rows] = await db.query('SELECT * FROM user_notification_settings WHERE user_id = ?', [req.user.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @route   PUT /api/notifications/:userId
// @desc    Update notification settings
exports.updateNotifications = async (req, res) => {
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }
  // All toggles from NotificationSettingPage.jsx
  const { activityReminder, pushNotification, nutritionReminder, aiRecommendations, weeklyInsight } = req.body;
  const settings = {
    activity_reminder: activityReminder,
    push_notification: pushNotification,
    nutrition_reminder: nutritionReminder,
    ai_recommendations: aiRecommendations,
    weekly_insight: weeklyInsight
  };

  try {
    await db.query('UPDATE user_notification_settings SET ? WHERE user_id = ?', [settings, req.user.id]);
    res.json({ msg: 'Notification settings updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};