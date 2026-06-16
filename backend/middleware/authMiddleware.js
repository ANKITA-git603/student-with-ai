const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// In-Memory User session store (shared with authController for Mock Fallback Mode)
global.mockUserSessionStore = global.mockUserSessionStore || [];

exports.protect = async (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  
  if (!token) {
    return res.status(401).json({ message: 'Not authorized to access this resource. No token provided.' });
  }

  // 1. Fallback Mode Verification
  if (process.env.DB_MOCK_ACTIVE === 'true') {
    try {
      // Decode mock user data from mock token if it's base64, otherwise parse custom mock string
      let parsedUser = null;
      if (token.startsWith('mock_token_base64_')) {
        const payloadStr = Buffer.from(token.replace('mock_token_base64_', ''), 'base64').toString('ascii');
        parsedUser = JSON.parse(payloadStr);
      } else {
        // Fallback default mock user
        parsedUser = global.mockUserSessionStore.find(u => u.token === token) || {
          id: "u_fallback",
          name: "Developer Student",
          email: "student@eduverse.ai",
          role: "student",
          xp: 120,
          streak: 2
        };
      }
      
      req.user = parsedUser;
      return next();
    } catch (err) {
      return res.status(401).json({ message: 'Token verification failed. Invalid mock token.' });
    }
  }

  // 2. Real Database Mongoose Mode Verification
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'eduverse_super_secret_key');
    
    // Fetch user details without password
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(401).json({ message: 'The user belonging to this token no longer exists.' });
    }
    
    req.user = user;
    next();
  } catch (error) {
    console.error("JWT auth verification error:", error.message);
    res.status(401).json({ message: 'Not authorized. Token verification failed.' });
  }
};
