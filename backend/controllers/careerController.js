const aiService = require('../services/aiService');

exports.getRoadmap = async (req, res) => {
  const { targetCareer, currentLevel } = req.query;

  try {
    const roadmap = await aiService.generateCareerRoadmap(targetCareer, currentLevel);
    res.status(200).json(roadmap);
  } catch (error) {
    console.error("Error generating career roadmap:", error);
    res.status(500).json({ success: false, error: "Server error generating career roadmap." });
  }
};
