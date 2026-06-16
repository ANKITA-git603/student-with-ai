const User = require('../models/userModel');
const Class = require('../models/classModel');

exports.getOverview = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      departmentName: "Computer Science & Engineering",
      teachersCount: 14,
      studentsCount: 412,
      classroomsAssigned: 8,
      budgetAllocated: "₹850,000",
      passingRate: "95.4%",
      gpaTrends: [
        { term: 'Term 1', gpa: 7.2 },
        { term: 'Term 2', gpa: 7.5 },
        { term: 'Term 3', gpa: 7.9 },
        { term: 'Term 4', gpa: 8.2 },
        { term: 'Term 5', gpa: 8.5 }
      ]
    }
  });
};

exports.getTeachers = async (req, res) => {
  try {
    let teachers = [];
    try {
      teachers = await User.find({ role: 'teacher' }).select('name email subjectExpertise verificationStatus contactInfo assignedClasses');
      if (teachers.length === 0) {
        teachers = [
          { name: "Dr. Sarah Chen", subjectExpertise: "Artificial Intelligence", verificationStatus: "Verified", contactInfo: "sarah.chen@university.edu", assignedClasses: ["Class 10 Physics", "Class 12 CSE"] },
          { name: "Prof. Lakhmir Singh", subjectExpertise: "Natural Sciences", verificationStatus: "Verified", contactInfo: "l.singh@university.edu", assignedClasses: ["Class 9 Sciences"] },
          { name: "Mrs. Ankita Gupta", subjectExpertise: "Computer Science", verificationStatus: "Pending", contactInfo: "ankita@university.edu", assignedClasses: ["Class 11 Python", "Class 12 WebDev"] }
        ];
      }
    } catch (err) {
      teachers = [
        { name: "Dr. Sarah Chen", subjectExpertise: "Artificial Intelligence", verificationStatus: "Verified", contactInfo: "sarah.chen@university.edu", assignedClasses: ["Class 10 Physics", "Class 12 CSE"] },
        { name: "Prof. Lakhmir Singh", subjectExpertise: "Natural Sciences", verificationStatus: "Verified", contactInfo: "l.singh@university.edu", assignedClasses: ["Class 9 Sciences"] },
        { name: "Mrs. Ankita Gupta", subjectExpertise: "Computer Science", verificationStatus: "Pending", contactInfo: "ankita@university.edu", assignedClasses: ["Class 11 Python", "Class 12 WebDev"] }
      ];
    }
    res.status(200).json({ success: true, data: teachers });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error retrieving faculty board.' });
  }
};

exports.getStudentAnalytics = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      averageAttendance: "92.6%",
      topScore: "98.5%",
      atRiskStudentsCount: 3,
      atRiskStudents: [
        { name: "Vikram Malhotra", class: "Class 11 Python", issue: "Attendance < 75% and low assignment scores", priority: "High" },
        { name: "Priya Nair", class: "Class 12 WebDev", issue: "Failed midterm exam", priority: "Medium" },
        { name: "Rahul Sen", class: "Class 10 Physics", issue: "Missed 3 consecutive quizzes", priority: "Low" }
      ]
    }
  });
};

exports.getResources = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      allocatedBudget: "₹8.5 Lakhs",
      spentBudget: "₹5.2 Lakhs",
      textbooksOrdered: 180,
      classroomAllocations: [
        { room: "Lab 201 (AI Lab)", status: "Occupied by Class 12 CSE", schedules: "Mon-Wed-Fri" },
        { room: "Lab 202 (Web Lab)", status: "Available", schedules: "Tue-Thu" },
        { room: "Room 105 (Lecture)", status: "Occupied by Class 10 Physics", schedules: "Daily" }
      ]
    }
  });
};
