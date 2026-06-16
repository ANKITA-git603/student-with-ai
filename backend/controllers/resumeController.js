const aiService = require('../services/aiService');

exports.getResumeData = (req, res) => {
  res.status(200).json({
    personalInfo: {
      name: "Alex Xu",
      email: "alex.xu@eduverse.ai",
      title: "Aspiring Full-Stack Developer",
      linkedin: "linkedin.com/in/alex-xu",
      github: "github.com/alex-xu"
    },
    skills: ["React", "Node.js", "Express", "Data Structures", "System Design"],
    projects: [
      {
        title: "EduVerse Mock Project",
        description: "Built a full-stack educational platform with AI insights using React and Express.",
        technologies: ["React", "Express", "CSS Variables"]
      }
    ],
    education: [
      {
        institution: "Tech University",
        degree: "B.S. Computer Science",
        year: "2024 - 2028"
      }
    ]
  });
};

exports.generateResume = async (req, res) => {
  const { resumeData } = req.body;

  if (!resumeData) {
    return res.status(400).json({ error: 'Resume data is required' });
  }

  try {
    const feedback = await aiService.generateResumeFeedback(resumeData);
    res.status(200).json(feedback);
  } catch (error) {
    console.error("Error optimizing resume:", error);
    res.status(500).json({ success: false, error: "Server error optimizing your resume." });
  }
};
