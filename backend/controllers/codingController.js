exports.getChallenges = (req, res) => {
  res.status(200).json([
    { id: 1, title: 'Two Sum', difficulty: 'Easy', status: 'Solved', tags: ['Array', 'Hash Table'] },
    { id: 2, title: 'Reverse Linked List', difficulty: 'Easy', status: 'Attempted', tags: ['Linked List', 'Recursion'] },
    { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', status: 'Unsolved', tags: ['Hash Table', 'String', 'Sliding Window'] },
    { id: 4, title: 'Merge k Sorted Lists', difficulty: 'Hard', status: 'Unsolved', tags: ['Linked List', 'Divide and Conquer', 'Heap'] }
  ]);
};

exports.runCode = (req, res) => {
  const { code, language } = req.body;

  if (!code || !language) {
    return res.status(400).json({ error: 'Code and language are required.' });
  }

  // Simulate compilation/execution delay
  setTimeout(() => {
    // Basic mock compiler logic
    if (code.includes('syntax error')) {
      res.status(200).json({
        success: false,
        output: 'SyntaxError: Unexpected identifier at line 3\n    at Object.compile (compiler.js:42:15)'
      });
    } else if (code.includes('console.log') || code.includes('print')) {
      res.status(200).json({
        success: true,
        output: 'Executing code...\nOutput:\nHello EduVerse!\n\nProcess exited with code 0.'
      });
    } else {
      res.status(200).json({
        success: true,
        output: 'Executing code...\n\nProcess exited with code 0.\n(No console output)'
      });
    }
  }, 1500); // 1.5 second delay
};

exports.getMentorFeedback = (req, res) => {
  const { code, challengeTitle } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'Code is required for AI mentoring.' });
  }

  // Smart heuristic AI compiler analysis
  setTimeout(() => {
    let hint = "Your structure looks valid! Try dry-running with edge cases like empty arrays or negative integer bounds to ensure absolute correctness.";
    let complexity = "O(N)";

    if (code.includes('for') && (code.match(/for/g) || []).length >= 2) {
      hint = "I detected a nested loop (O(N²)). For the Two Sum problem, you can optimize this to O(N) by utilizing a Hash Map to save values and index matches as you traverse.";
      complexity = "O(N²)";
    } else if (code.includes('Map') || code.includes('new Map') || code.includes('{}')) {
      hint = "Fantastic job utilizing a Hash Map! This achieves optimal O(N) linear time complexity. Consider verifying bounds and handling index collisions.";
      complexity = "O(N) - Optimal";
    }

    res.status(200).json({
      success: true,
      hint,
      complexity,
      advice: "Double check space complexity footprint. Excellent execution!"
    });
  }, 1200);
};
