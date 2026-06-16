const aiService = require('../services/aiService');

exports.generateNotes = async (req, res) => {
  const { sourceText, topic } = req.body;

  if (!sourceText && !topic) {
    return res.status(400).json({ message: "Please provide source text or a topic." });
  }

  try {
    const notes = await aiService.generateNotes(topic, sourceText);
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error generating notes:", error);
    res.status(500).json({ success: false, message: "Server error generating study notes." });
  }
};

