// server/index.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();
require('./config/db'); // This initializes the db connection check

// --- Import Routes ---
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const streakRoutes = require('./routes/streakRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');

// --- Initialize App ---   
const app = express();
const PORT = process.env.PORT || 5000;

// --- Middlewares ---
app.use(express.json()); // Body parser for JSON
app.use(express.urlencoded({ extended: true }));
app.use(helmet()); // Basic security headers
app.use(morgan('dev')); // Logger

// CORS: Allow your React app to make requests
const corsOptions = {
  origin: 'http://localhost:5173', // Your frontend URL
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// --- API Routes ---
// Note: Your frontend expects the base URL to be /api
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes); // Handles /api/profile/:userId
app.use('/api', settingsRoutes);   // Handles /api/security, /api/notifications, etc.
app.use('/api/streak', streakRoutes);
app.use('/api', feedbackRoutes);  // Handles /api/feedback, /api/help

// --- Base Route ---
app.get('/', (req, res) => {
  res.send('Fitfare API is running...');
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});