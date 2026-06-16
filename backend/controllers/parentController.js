exports.getDashboard = (req, res) => {
  // Mock data for the parent dashboard
  res.status(200).json({
    success: true,
    data: {
      studentName: "Alex Xu",
      gpa: 3.85,
      attendance: 96,
      totalHoursStudied: 142,
      recentActivity: [
        { type: 'interview', score: 92, date: 'Today', title: 'Technical Interview Practice' },
        { type: 'coding', score: 100, date: 'Yesterday', title: 'Linked List Challenge' },
        { type: 'doubt', status: 'resolved', date: '2 days ago', title: 'Calculus Optimization' }
      ],
      upcomingDeadlines: [
        { task: "Physics Midterm", date: "Nov 12, 2026", urgent: true },
        { task: "React Capstone Project", date: "Nov 18, 2026", urgent: false },
        { task: "Calculus Homework", date: "Nov 10, 2026", urgent: true }
      ],
      recentGrades: [
        { subject: "Data Structures", grade: "A", score: 92 },
        { subject: "Advanced Physics", grade: "B+", score: 88 },
        { subject: "Web Development", grade: "A+", score: 98 }
      ]
    }
  });
};

exports.getInsights = (req, res) => {
  // Mock AI insights for parents
  setTimeout(() => {
    res.status(200).json({
      success: true,
      data: {
        summary: "Alex is excelling in software engineering modules, particularly in React and Data Structures. We've noticed a significant improvement in technical interview confidence this week.",
        recommendations: [
          "Encourage Alex to participate in the upcoming 'System Design' community workshop.",
          "Alex's focus sessions are most productive between 7 PM and 9 PM.",
          "Great job on the 15-day study streak! This consistency is key to their 3.8+ GPA."
        ]
      }
    });
  }, 1000); // 1-second delay to simulate AI analysis
};

