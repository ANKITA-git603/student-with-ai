const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { logAction } = require('../utils/auditLogger');

// In-Memory User session store (shared with authMiddleware)
global.mockUserSessionStore = global.mockUserSessionStore || [];

/**
 * Sign JWT Token for database auth
 */
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'eduverse_super_secret_key', {
    expiresIn: '30d'
  });
};

/**
 * Encode a dynamic base64 stateless mock token for fallback auth
 */
const signMockToken = (userPayload) => {
  const payloadStr = JSON.stringify(userPayload);
  return 'mock_token_base64_' + Buffer.from(payloadStr).toString('base64');
};

// ==========================================
// 1. SIGNUP ENDPOINT
// ==========================================
exports.signup = async (req, res) => {
  const { email, password, name, role, phoneNumber, district, rollNumber, course, institutionType, institutionName } = req.body;
  
  if (!email || !password || !name) {
    return res.status(400).json({ message: 'All registration fields (name, email, password) are required.' });
  }

  // 1. Fallback Mode Signup
  if (process.env.DB_MOCK_ACTIVE === 'true') {
    // Check if mock user already exists
    const userExists = global.mockUserSessionStore.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (userExists) {
      return res.status(400).json({ message: 'A user with that email already exists in mock storage.' });
    }

    const newUser = {
      id: `u_${Date.now()}`,
      name,
      email: email.toLowerCase(),
      role: role || 'student',
      phoneNumber: phoneNumber || '',
      district: district || '',
      rollNumber: rollNumber || '',
      course: course || '',
      institutionType: institutionType || 'none',
      institutionName: institutionName || '',
      xp: 100,
      streak: 1
    };

    const token = signMockToken(newUser);
    newUser.token = token;
    global.mockUserSessionStore.push(newUser);
    await logAction(newUser, 'LOGIN', `User signed up as role: ${newUser.role} (Simulated DB Mode)`);

    return res.status(201).json({
      message: 'Signup successful (Simulated DB Mode)',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        phoneNumber: newUser.phoneNumber,
        district: newUser.district,
        rollNumber: newUser.rollNumber,
        course: newUser.course,
        institutionType: newUser.institutionType,
        institutionName: newUser.institutionName,
        xp: newUser.xp,
        streak: newUser.streak
      }
    });
  }

  // 2. Real Mongoose Database Mode Signup
  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'A user with that email already exists.' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'student',
      phoneNumber: phoneNumber || '',
      district: district || '',
      rollNumber: rollNumber || '',
      course: course || '',
      institutionType: institutionType || 'none',
      institutionName: institutionName || ''
    });

    const token = signToken(user._id);
    await logAction(user, 'LOGIN', `User signed up as role: ${user.role} (Mongoose DB Mode)`);

    res.status(201).json({
      message: 'Signup successful!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phoneNumber: user.phoneNumber,
        district: user.district,
        rollNumber: user.rollNumber,
        course: user.course,
        institutionType: user.institutionType,
        institutionName: user.institutionName,
        xp: user.xp,
        streak: user.streak
      }
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: 'Server error during user registration.' });
  }
};

// ==========================================
// 2. LOGIN ENDPOINT
// ==========================================
exports.login = async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  // 1. Fallback Mode Login
  if (process.env.DB_MOCK_ACTIVE === 'true') {
    const user = global.mockUserSessionStore.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    // Allow any pass in developer mock mode, or match a simple registration
    if (!user && email.toLowerCase() !== 'student@eduverse.ai') {
      return res.status(401).json({ message: 'Invalid credentials. User not found in simulated DB.' });
    }

    const matchedUser = user || {
      id: "u_default",
      name: "Developer Student",
      email: email.toLowerCase(),
      role: email.includes('teacher') ? 'teacher' : email.includes('admin') ? 'admin' : 'student',
      phoneNumber: '9876543210',
      district: 'Bhopal',
      rollNumber: '0101CS201020',
      course: 'B.Tech CS',
      institutionType: 'college',
      institutionName: 'MANIT Bhopal',
      xp: 120,
      streak: 2
    };

    const token = signMockToken(matchedUser);
    await logAction(matchedUser, 'LOGIN', `User logged in (Simulated DB Mode)`);
    
    return res.status(200).json({
      message: 'Login successful (Simulated DB Mode)',
      token,
      user: matchedUser
    });
  }

  // 2. Real Mongoose Database Mode Login
  try {
    // Explicitly query for the password
    const user = await User.findOne({ email }).select('+password');
    
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signToken(user._id);
    await logAction(user, 'LOGIN', `User logged in (Mongoose DB Mode)`);

    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phoneNumber: user.phoneNumber,
        district: user.district,
        rollNumber: user.rollNumber,
        course: user.course,
        institutionType: user.institutionType,
        institutionName: user.institutionName,
        xp: user.xp,
        streak: user.streak
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: 'Server error during user authentication.' });
  }
};

// ==========================================
// 3. PROFILE / ME ENDPOINT
// ==========================================
exports.getMe = async (req, res) => {
  // Protect middleware attaches req.user
  res.status(200).json({
    success: true,
    user: req.user
  });
};
