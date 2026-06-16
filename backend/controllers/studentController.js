const User = require('../models/userModel');

exports.getAnalytics = (req, res) => {
  res.status(200).json({
    focusTime: "4h 20m",
    productivityScore: 92,
    studyStreak: 14,
    weakTopics: ["Dynamic Programming", "System Design Patterns"],
    strongTopics: ["React", "Express.js"],
    weeklyProgress: [
      { day: 'Mon', hours: 2 },
      { day: 'Tue', hours: 3.5 },
      { day: 'Wed', hours: 1.5 },
      { day: 'Thu', hours: 4 },
      { day: 'Fri', hours: 2.5 },
      { day: 'Sat', hours: 5 },
      { day: 'Sun', hours: 4.2 }
    ]
  });
};

exports.getSchedule = (req, res) => {
  res.status(200).json([
    { id: 1, title: 'AI Study: Advanced React Patterns', time: '10:00 AM - 11:30 AM', type: 'study' },
    { id: 2, title: 'Mock Interview Prep', time: '1:00 PM - 2:00 PM', type: 'practice' },
    { id: 3, title: 'Read: System Design Chapter 4', time: '4:00 PM - 5:00 PM', type: 'reading' }
  ]);
};

exports.optimizeSchedule = (req, res) => {
  res.status(200).json({
    success: true,
    message: "EduVerse AI optimized schedule successfully!",
    analytics: {
      focusTime: "5h 15m",
      productivityScore: 98,
      studyStreak: 15,
      weakTopics: ["System Design Patterns"],
      strongTopics: ["React", "Express.js", "Dynamic Programming"],
      weeklyProgress: [
        { day: 'Mon', hours: 2 },
        { day: 'Tue', hours: 3.5 },
        { day: 'Wed', hours: 1.5 },
        { day: 'Thu', hours: 4 },
        { day: 'Fri', hours: 2.5 },
        { day: 'Sat', hours: 5.5 },
        { day: 'Sun', hours: 5.2 }
      ]
    },
    schedule: [
      { id: 1, title: 'AI Study: System Design Patterns & Micro-services', time: '09:00 AM - 10:30 AM', type: 'study' },
      { id: 2, title: 'Dynamic Programming Practice session', time: '11:00 AM - 12:30 PM', type: 'practice' },
      { id: 3, title: 'AI Mock Interview Evaluation', time: '2:00 PM - 3:00 PM', type: 'practice' },
      { id: 4, title: 'Read: System Design Patterns Chapter 5', time: '4:30 PM - 6:00 PM', type: 'reading' }
    ]
  });
};

exports.updateInstitution = async (req, res) => {
  const { institutionType, institutionName, phoneNumber, district, rollNumber, course } = req.body;
  const userId = req.user.id || req.user._id;

  try {
    if (process.env.DB_MOCK_ACTIVE === 'true') {
      const user = global.mockUserSessionStore.find(u => u.id === userId || u.email === req.user.email);
      if (user) {
        user.institutionType = institutionType || user.institutionType;
        user.institutionName = institutionName || user.institutionName;
        user.phoneNumber = phoneNumber || user.phoneNumber;
        user.district = district || user.district;
        user.rollNumber = rollNumber || user.rollNumber;
        user.course = course || user.course;

        return res.status(200).json({
          success: true,
          message: "Student details updated (Simulated Mode)!",
          user
        });
      }
    }

    const dbUser = await User.findById(userId);
    if (!dbUser) {
      return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    dbUser.institutionType = institutionType !== undefined ? institutionType : dbUser.institutionType;
    dbUser.institutionName = institutionName !== undefined ? institutionName : dbUser.institutionName;
    dbUser.phoneNumber = phoneNumber !== undefined ? phoneNumber : dbUser.phoneNumber;
    dbUser.district = district !== undefined ? district : dbUser.district;
    dbUser.rollNumber = rollNumber !== undefined ? rollNumber : dbUser.rollNumber;
    dbUser.course = course !== undefined ? course : dbUser.course;

    await dbUser.save();

    res.status(200).json({
      success: true,
      message: "Student details updated successfully!",
      user: {
        id: dbUser._id,
        name: dbUser.name,
        email: dbUser.email,
        role: dbUser.role,
        phoneNumber: dbUser.phoneNumber,
        district: dbUser.district,
        rollNumber: dbUser.rollNumber,
        course: dbUser.course,
        institutionType: dbUser.institutionType,
        institutionName: dbUser.institutionName,
        xp: dbUser.xp,
        streak: dbUser.streak
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error updating student details.' });
  }
};
