const aiService = require('../services/aiService');

exports.solveDoubt = async (req, res) => {
  const { question, imageAttached } = req.body;

  if (!question && !imageAttached) {
    return res.status(400).json({ error: 'Question or image is required.' });
  }

  try {
    const doubtResolution = await aiService.solveDoubt(question, imageAttached);
    res.status(200).json(doubtResolution);
  } catch (error) {
    console.error("Error solving doubt:", error);
    res.status(500).json({ success: false, error: "Server error resolving your query." });
  }
};

