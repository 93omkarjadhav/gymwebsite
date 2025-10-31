// server/controllers/profileController.js
const db = require('../config/db');

// @route   GET /api/profile/:userId
// @desc    Get user profile
exports.getUserProfile = async (req, res) => {
  // We use req.user.id from the token to ensure a user can only get their own profile
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }

  try {
    const [rows] = await db.query(
      'SELECT id, email, full_name, country, gender, dob, phone, address, profile_image_url, member_since FROM users WHERE id = ?',
      [req.user.id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'User profile not found' });
    }
    
    res.json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   PUT /api/profile/:userId
// @desc    Update user profile
exports.updateUserProfile = async (req, res) => {
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }

  // Destructure all fields from the ProfileSettings.jsx form
  const { fullName, country, gender, dob, phone, email, address } = req.body;
  
  // TODO: Add profileImage handling (file upload)

  const updatedProfile = {
    full_name: fullName,
    country,
    gender,
    dob,
    phone,
    email,
    address,
  };

  try {
    await db.query('UPDATE users SET ? WHERE id = ?', [updatedProfile, req.user.id]);
    res.json({ msg: 'Profile updated successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   DELETE /api/account/:userId
// @desc    Delete user account
exports.deleteAccount = async (req, res) => {
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }

  try {
    // This will cascade and delete settings/streaks thanks to "ON DELETE CASCADE"
    await db.query('DELETE FROM users WHERE id = ?', [req.user.id]);
    res.json({ msg: 'Account deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};