// server/controllers/streakController.js
const db = require('../config/db');

// @route   GET /api/streak/:userId
// @desc    Get user's current streak and weekly status
exports.getStreakData = async (req, res) => {
  if (req.user.id !== parseInt(req.params.userId, 10)) {
    return res.status(403).json({ msg: 'User not authorized' });
  }

  try {
    const [rows] = await db.query('SELECT * FROM user_streaks WHERE user_id = ?', [req.user.id]);
    if (rows.length === 0) {
      return res.status(404).json({ msg: 'Streak data not found' });
    }
    
    const streakData = rows[0];
    
    // Parse the JSON weekly status
    //streakData.weekly_status = JSON.parse(streakData.weekly_status);
    
    res.json(streakData);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};