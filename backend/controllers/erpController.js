exports.getOverview = (req, res) => {
  res.status(200).json({
    revenue: "$124,500",
    revenueGrowth: "+12.5%",
    activeStudents: 1420,
    studentGrowth: "+5%",
    averageAttendance: "92%",
    attendanceTrend: "stable",
    pendingFees: "$14,200",
    aiInsights: [
      { id: 1, type: "warning", message: "Batch 'Advanced AI Cohort' shows a 15% drop in attendance this week. Consider sending automated check-ins." },
      { id: 2, type: "success", message: "Revenue collection for Q3 is 8% ahead of projected targets." }
    ]
  });
};

exports.getBatches = (req, res) => {
  res.status(200).json([
    { id: 'B101', name: 'Advanced AI Cohort', faculty: 'Dr. Sarah Chen', students: 45, status: 'Needs Attention', progress: 65 },
    { id: 'B102', name: 'Web Dev Bootcamp', faculty: 'Alex Xu', students: 120, status: 'On Track', progress: 88 },
    { id: 'B103', name: 'System Design Masters', faculty: 'Martin Kleppmann', students: 85, status: 'On Track', progress: 42 },
    { id: 'B104', name: 'Data Structures Intro', faculty: 'Dr. John Doe', students: 200, status: 'Warning', progress: 15 }
  ]);
};

exports.sendReminders = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Automated fee reminders and check-ins broadcasted successfully to all 4 active batches!",
    recipientsCount: 38
  });
};
