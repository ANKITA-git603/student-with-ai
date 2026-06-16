const aiService = require('../services/aiService');

exports.getQuestions = (req, res) => {
  const { type } = req.query;
  let questions = [];

  if (type === 'technical') {
    questions = [
      "Explain the difference between var, let, and const in JavaScript.",
      "How does the virtual DOM work in React?",
      "Can you describe a time you had to optimize the performance of a web application?",
      "What are the benefits and drawbacks of using TypeScript over JavaScript?"
    ];
  } else if (type === 'hr') {
    questions = [
      "Tell me about yourself and your background.",
      "What is your greatest weakness, and how are you working to overcome it?",
      "Describe a situation where you disagreed with a team member. How did you resolve it?",
      "Why should we hire you for this role?"
    ];
  } else {
    questions = [
      "Why do you want to work for our company?",
      "Where do you see yourself in 5 years?",
      "What are your salary expectations?",
      "What kind of work environment do you thrive in?"
    ];
  }

  res.status(200).json({ questions });
};

exports.evaluateResponse = async (req, res) => {
  const { question, response, type } = req.body;

  if (!response) {
    return res.status(400).json({ message: "Please provide a response to evaluate." });
  }

  try {
    const evaluation = await aiService.generateInterviewFeedback(question, response, type);
    res.status(200).json({
      success: true,
      data: evaluation
    });
  } catch (error) {
    console.error("Error evaluating interview response:", error);
    res.status(500).json({ success: false, message: "Server error during evaluation." });
  }
};

