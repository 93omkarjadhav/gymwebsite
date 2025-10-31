

// server/controllers/authController.js
// const db = require('../config/db');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// require('dotenv').config();

// // --- HELPER FUNCTION to get date as 'YYYY-MM-DD' ---
// const getISODate = (date) => {
//   return date.toISOString().split('T')[0];
// };

// // Helper function to create default settings for a new user
// const createDefaultSettings = async (userId) => {
//   try {
//     const defaultSecurity = 'INSERT INTO user_security_settings (user_id) VALUES (?)';
//     const defaultNotifications = 'INSERT INTO user_notification_settings (user_id) VALUES (?)';
//     const defaultStreaks = 'INSERT INTO user_streaks (user_id, weekly_status, last_login_date) VALUES (?, ?, NULL)'; // Start with NULL last_login_date
    
//     const defaultWeeklyStatus = JSON.stringify({
//       mon: "pending", tue: "pending", wed: "pending", thu: "pending",
//       fri: "pending", sat: "pending", sun: "pending"
//     });

//     await db.query(defaultSecurity, [userId]);
//     await db.query(defaultNotifications, [userId]);
//     await db.query(defaultStreaks, [userId, defaultWeeklyStatus]);
//   } catch (err) {
//     console.error("Error creating default settings:", err);
//   }
// };

// // @route   POST /api/auth/register
// // @desc    Register a new user
// exports.register = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     // Check if user already exists
//     let [user] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
//     if (user.length > 0) {
//       return res.status(400).json({ msg: 'User already exists' });
//     }

//     // Hash the password
//     const salt = await bcrypt.genSalt(10);
//     const password_hash = await bcrypt.hash(password, salt);

//     // Insert new user
//     const newUser = { email, password_hash };
//     const [result] = await db.query('INSERT INTO users SET ?', newUser);
//     const userId = result.insertId;

//     // Create default settings tables
//     await createDefaultSettings(userId);

//     // Create JWT Payload
//     const payload = { user: { id: userId } };
    
//     // Sign token
//     const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '30d' });

//     res.json({ token });
//   } catch (err) {
//     console.error(err.message);
//     res.status(500).send('Server error');
//   }
// };

// // @route   POST /api/auth/login
// // @desc    Authenticate user & get token
// exports.login = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     // Check if user exists
//     const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
//     const user = rows[0];

//     if (!user) {
//       return res.status(400).json({ msg: 'Invalid credentials' });
//     }

//     // Check password
//     const isMatch = await bcrypt.compare(password, user.password_hash);
//     if (!isMatch) {
//       return res.status(400).json({ msg: 'Invalid credentials' });
//     }

//     // --- NEW STREAK LOGIC ---
//     try {
//       const [streakRows] = await db.query('SELECT * FROM user_streaks WHERE user_id = ?', [user.id]);
//       if (streakRows.length > 0) {
//         const streakData = streakRows[0];
//         const today = getISODate(new Date());
        
//         // Get last login date, but only the 'YYYY-MM-DD' part
//         const lastLogin = streakData.last_login_date ? getISODate(new Date(streakData.last_login_date)) : null;

//         // Only update streak if they haven't logged in today
//         if (lastLogin !== today) {
//           const yesterday = getISODate(new Date(new Date().setDate(new Date().getDate() - 1)));
          
//           let newStreak = streakData.current_streak;
//           let newLongest = streakData.longest_streak;

//           if (lastLogin === yesterday) {
//             // Streak continues
//             newStreak++;
//           } else {
//             // Streak resets (or starts)
//             newStreak = 1;
//           }

//           // Check for new longest streak
//           if (newStreak > newLongest) {
//             newLongest = newStreak;
//           }

//           // Update the database
//           await db.query(
//             'UPDATE user_streaks SET current_streak = ?, longest_streak = ?, last_login_date = ? WHERE user_id = ?',
//             [newStreak, newLongest, today, user.id]
//           );
//         }
//       }
//     } catch (streakError) {
//       console.error("Error updating streak:", streakError.message);
//       // We don't stop the login, just log the error
//     }
//     // --- END STREAK LOGIC ---


//     // Create JWT Payload
//     const payload = { user: { id: user.id } };

//     // Sign token
//     const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

//     // Send back both the token and the user's ID
//     res.json({ token, userId: user.id });
//   } catch (err) {
//     console.error(err.message);
//     res.status(500).send('Server error');
//   }
// };    

// server/controllers/authController.js
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// ---  HELPER FUNCTION (FIX #1: Time Zone Bug) ---
// This new function correctly gets the local date (e.g., '2025-10-31')
// regardless of the server's or database's time zone.
const getLocalDateString = (dateInput) => {
  const date = new Date(dateInput);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // getMonth() is 0-indexed
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Helper function to create default settings for a new user
const createDefaultSettings = async (userId) => {
  try {
    const defaultSecurity = 'INSERT INTO user_security_settings (user_id) VALUES (?)';
    const defaultNotifications = 'INSERT INTO user_notification_settings (user_id) VALUES (?)';
    const defaultStreaks = 'INSERT INTO user_streaks (user_id, weekly_status, last_login_date) VALUES (?, ?, NULL)';
    
    const defaultWeeklyStatus = JSON.stringify({
      mon: "pending", tue: "pending", wed: "pending", thu: "pending",
      fri: "pending", sat: "pending", sun: "pending"
    });

    await db.query(defaultSecurity, [userId]);
    await db.query(defaultNotifications, [userId]);
    await db.query(defaultStreaks, [userId, defaultWeeklyStatus]);
  } catch (err) {
    console.error("Error creating default settings:", err);
  }
};

// @route   POST /api/auth/register
// @desc    Register a new user
exports.register = async (req, res) => {
  // (This function is unchanged)
  const { email, password } = req.body;

  try {
    let [user] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (user.length > 0) {
      return res.status(400).json({ msg: 'User already exists' });
    }
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    const newUser = { email, password_hash };
    const [result] = await db.query('INSERT INTO users SET ?', newUser);
    const userId = result.insertId;
    await createDefaultSettings(userId);
    const payload = { user: { id: userId } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '30d' });
    res.json({ token, userId: userId }); // Also send userId on register
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   POST /api/auth/login
// @desc    Authenticate user & get token (NOW WITH STREAK & WEEKLY STATUS LOGIC)
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    const user = rows[0];

    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // --- STREAK & WEEKLY STATUS LOGIC (ALL NEW) ---
    try {
      const [streakRows] = await db.query('SELECT * FROM user_streaks WHERE user_id = ?', [user.id]);
      if (streakRows.length > 0) {
        
        const streakData = streakRows[0];
        const today = new Date();
        const todayStr = getLocalDateString(today); // Use our new helper
        
        const lastLoginStr = streakData.last_login_date 
          ? getLocalDateString(streakData.last_login_date) // Use our new helper
          : null;

        // --- FIX #1: This check now works correctly! ---
        // Only update if they haven't logged in today.
        if (lastLoginStr !== todayStr) {
          
          const yesterday = new Date(today.setDate(today.getDate() - 1));
          const yesterdayStr = getLocalDateString(yesterday);
          
          let newStreak = streakData.current_streak;
          let newLongest = streakData.longest_streak;

          if (lastLoginStr === yesterdayStr) {
            newStreak++; // Streak continues
          } else {
            newStreak = 1; // Streak resets
          }

          if (newStreak > newLongest) {
            newLongest = newStreak;
          }

          // --- FIX #2: Update the weekly status JSON ---
          const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
          const todayDayName = dayNames[new Date().getDay()]; // e.g., 'fri'

          let weeklyStatus = streakData.weekly_status; // (This is already a JSON object)

          // If it's Monday, reset the whole week first
          if (todayDayName === 'mon') {
            weeklyStatus = {
              mon: "pending", tue: "pending", wed: "pending", thu: "pending",
              fri: "pending", sat: "pending", sun: "pending"
            };
          }
          
          // Mark today as 'done'
          weeklyStatus[todayDayName] = 'done';
          // --- End Fix #2 ---

          // Update the database
          await db.query(
            'UPDATE user_streaks SET current_streak = ?, longest_streak = ?, last_login_date = ?, weekly_status = ? WHERE user_id = ?',
            [newStreak, newLongest, todayStr, JSON.stringify(weeklyStatus), user.id]
          );
        }
      }
    } catch (streakError) {
      console.error("Error updating streak:", streakError.message);
    }
    // --- END STREAK LOGIC ---

    // Create JWT Payload
    const payload = { user: { id: user.id } };

    // Sign token
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({ token, userId: user.id }); // Send back token and userId
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};  