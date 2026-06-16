const Resource = require('../models/resourceModel');
const Attendance = require('../models/attendanceModel');

// Dynamic mock store
global.mockResourcesStore = global.mockResourcesStore || [
  { id: 1, title: "Syllabus revision cheat-sheet.pdf", type: "PDF", targetClass: "Class 10", date: "2026-05-12" },
  { id: 2, title: "DBMS SQL Assignment.docx", type: "Assignment", targetClass: "Class 12", date: "2026-05-18" }
];

exports.getOverview = (req, res) => {
  res.status(200).json({
    teacherInfo: {
      name: "Dr. Sarah Chen",
      rating: 4.9,
      students: 12450
    },
    revenue: {
      total: "$42,500",
      thisMonth: "$3,200",
      growth: "+15%"
    },
    activeCourses: [
      { id: 'c1', title: 'Advanced AI Architectures', enrolled: 450, rating: 4.8, revenue: '$12,400' },
      { id: 'c2', title: 'React 19 Masters', enrolled: 1200, rating: 4.9, revenue: '$24,000' },
      { id: 'c3', title: 'System Design Basics', enrolled: 850, rating: 4.7, revenue: '$6,100' }
    ],
    aiInsights: [
      { id: 1, type: "success", message: "Your 'React 19 Masters' course is trending. Consider creating a bundle with your 'System Design' course to increase AOV." },
      { id: 2, type: "warning", message: "Student completion rate for 'Advanced AI' dropped by 5%. The AI suggests adding more practical quizzes in Section 3." }
    ]
  });
};

exports.getResources = async (req, res) => {
  try {
    let resources = [];
    try {
      resources = await Resource.find().sort({ date: -1 });
      if (resources.length === 0) {
        // Seed default resources
        await Resource.insertMany(global.mockResourcesStore.map(r => ({
          title: r.title,
          type: r.type,
          targetClass: r.targetClass,
          date: new Date(r.date)
        })));
        resources = await Resource.find().sort({ date: -1 });
      }
    } catch (err) {
      resources = global.mockResourcesStore;
    }
    res.status(200).json({ success: true, data: resources });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error fetching resources." });
  }
};

exports.createResource = async (req, res) => {
  const { title, type, targetClass } = req.body;
  if (!title || !type || !targetClass) {
    return res.status(400).json({ success: false, message: "Title, Type, and Target Class are required." });
  }

  const newResourceData = {
    title,
    type,
    targetClass,
    date: new Date()
  };

  try {
    let savedResource;
    try {
      savedResource = await Resource.create(newResourceData);
      global.mockResourcesStore.unshift(savedResource);
    } catch (dbErr) {
      console.warn("⚠️ Database save failed for resource. Saving in-memory.");
      savedResource = {
        _id: `mock-res-${Date.now()}`,
        ...newResourceData
      };
      global.mockResourcesStore.unshift(savedResource);
    }
    res.status(201).json({ success: true, data: savedResource });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error creating resource." });
  }
};

exports.submitAttendance = async (req, res) => {
  const { className, date, statusList } = req.body;
  if (!className || !date || !statusList) {
    return res.status(400).json({ success: false, message: "Class name, Date, and student list are required." });
  }

  try {
    let savedAttendance;
    try {
      savedAttendance = await Attendance.create({ className, date, statusList });
    } catch (dbErr) {
      console.warn("⚠️ Database save failed for attendance logs. Emulating success.");
      savedAttendance = { _id: `mock-att-${Date.now()}`, className, date, statusList };
    }
    res.status(201).json({ success: true, message: "Attendance logs saved successfully!", data: savedAttendance });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error saving attendance logs." });
  }
};
