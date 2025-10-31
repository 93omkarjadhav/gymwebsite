// server/controllers/feedbackController.js
const db = require('../config/db');

// @route   POST /api/feedback
// @desc    Submit user feedback
exports.submitFeedback = async (req, res) => {
  const { rating, feedback } = req.body; // from Feedback.jsx
  const userId = req.user.id; // Get user ID from token

  if (!rating || !feedback) {
    return res.status(400).json({ msg: 'Please provide a rating and feedback text.' });
  }

  try {
    const feedbackData = {
      user_id: userId,
      rating: parseInt(rating, 10),
      feedback_text: feedback
    };
    await db.query('INSERT INTO user_feedback SET ?', feedbackData);
    res.json({ msg: 'Feedback submitted successfully. Thank you!' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   GET /api/help
// @desc    Get all help articles
exports.getHelpArticles = async (req, res) => {
  try {
    // This is a placeholder. You should add articles to your 'help_articles' table.
    const [articles] = await db.query('SELECT * FROM help_articles');
    if (articles.length === 0) {
      return res.json([{ id: 1, title: 'No help articles found', content: 'Please check back later.' }]);
    }
    res.json(articles);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');   
  }
};