const { GoogleGenerativeAI } = require("@google/generative-ai");

let genAI = null;
let useRealAI = false;

if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== "") {
  try {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    useRealAI = true;
    console.log("🚀 Google Gemini AI Service successfully initialized.");
  } catch (error) {
    console.error("⚠️ Failed to initialize Google Gemini AI SDK. Falling back to Simulated AI.", error);
  }
} else {
  console.log("ℹ️ GEMINI_API_KEY is not configured in .env. Running on Adaptive Simulated AI mode.");
}

/**
 * Clean and parse JSON response from Gemini
 */
const cleanAndParseJSON = (text, fallback) => {
  try {
    // Remove markdown formatting if Gemini returns it wrapped in ```json ... ```
    let cleaned = text.trim();
    if (cleaned.startsWith("```")) {
      cleaned = cleaned.replace(/^```json\s*/i, "").replace(/```$/, "");
    }
    return JSON.parse(cleaned.trim());
  } catch (err) {
    console.error("Error parsing AI JSON output:", err, "\nRaw response was:", text);
    return fallback;
  }
};

/**
 * Call Gemini model with structured output
 */
const callGemini = async (prompt, systemInstruction = "", fallback) => {
  if (!useRealAI || !genAI) {
    return fallback;
  }

  try {
    // Use gemini-1.5-flash as the highly reliable and cost-effective default model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json"
      }
    });

    const fullPrompt = systemInstruction 
      ? `${systemInstruction}\n\nUser Input/Context:\n${prompt}\n\nResponse (strictly return valid JSON matching the schema):`
      : prompt;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    return cleanAndParseJSON(response.text(), fallback);
  } catch (err) {
    console.error("Gemini API call failed, falling back to simulation.", err);
    return fallback;
  }
};

// ==========================================
// 1. INTERVIEW ASSISTANT FEEDBACK
// ==========================================
exports.generateInterviewFeedback = async (question, response, type) => {
  const systemInstruction = `You are an expert technical and HR interviewer. 
Evaluate the candidate's response to the interview question below. 
You must respond with a JSON object following this EXACT schema:
{
  "score": <number 0-100 representing overall performance>,
  "metrics": {
    "clarity": <number 0-100 representing clarity and fluency, deducting for filler words like um, uh, like>,
    "technical": <number 0-100 representing depth of knowledge, use of terms, accuracy>,
    "confidence": <number 0-100 representing formatting, structure, and directness>
  },
  "feedback": "<detailed custom performance feedback summary>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "improvements": ["<improvement 1>", "<improvement 2>", "<improvement 3>"]
}`;

  const prompt = `Question: "${question}"
Candidate Response: "${response}"
Category/Type: "${type}"`;

  // Fallback Logic
  const fillerWords = ['um', 'uh', 'like', 'actually', 'basically', 'kind of'];
  const fillerCount = fillerWords.reduce((count, word) => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    return count + (response.match(regex) || []).length;
  }, 0);
  
  const clarityScore = Math.max(55, 100 - (fillerCount * 6));
  
  let technicalScore = 70;
  if (type === 'technical') {
    const keywords = ['performance', 'optimization', 'architecture', 'efficiency', 'scalable', 'modular', 'component', 'closure', 'promise', 'async', 'hook', 'state', 'rendering', 'api', 'complexity'];
    const keywordMatches = keywords.filter(word => response.toLowerCase().includes(word));
    technicalScore = Math.min(100, 65 + (keywordMatches.length * 6));
  } else {
    const keywords = ['team', 'leader', 'solve', 'communicate', 'conflict', 'growth', 'feedback', 'manage', 'deliver', 'collaborate'];
    const keywordMatches = keywords.filter(word => response.toLowerCase().includes(word));
    technicalScore = Math.min(100, 70 + (keywordMatches.length * 5));
  }

  const wordCount = response.trim().split(/\s+/).length;
  const confidenceScore = Math.min(100, Math.max(50, 50 + (wordCount / 2)));
  const averageScore = Math.round((clarityScore + technicalScore + confidenceScore) / 3);

  let mockFeedback = "A reasonable response. However, you could improve by providing specific examples and structuring your answer more direct.";
  if (averageScore > 85) mockFeedback = "Excellent response! It is structured, highly professional, and addresses the problem thoroughly with solid technical vocabulary.";
  else if (averageScore > 75) mockFeedback = "Good response. Try to reduce filler words to sound more polished, and structure your examples using the STAR method.";

  const fallback = {
    score: averageScore,
    metrics: {
      clarity: clarityScore,
      technical: technicalScore,
      confidence: confidenceScore
    },
    feedback: mockFeedback,
    strengths: averageScore > 80 
      ? ["Good structural flow", "Uses domain terminology well", "Detailed explanation"] 
      : ["Addresses the core question", "Steady pacing"],
    improvements: clarityScore < 80 
      ? ["Reduce filler words ('um', 'like', 'uh')", "Add real-world project context"] 
      : ["Elaborate on structural trade-offs", "Incorporate performance metrics in examples"]
  };

  return callGemini(prompt, systemInstruction, fallback);
};

// ==========================================
// 2. AI TUTOR / DOUBT SOLVER
// ==========================================
exports.solveDoubt = async (question, imageAttached) => {
  const systemInstruction = `You are a world-class AI Programming Tutor. 
Analyze the student's programming query or problem. Give a comprehensive, educational explanation, detailed step-by-step resolution, and complete code snippets if relevant.
You must respond with a JSON object following this EXACT schema:
{
  "success": true,
  "analysis": "<detailed explanation of what the question is asking, potential pitfalls, and concepts>",
  "steps": [
    { "step": 1, "text": "<first conceptual or resolution step>" },
    { "step": 2, "text": "<second logical or implementation step>" },
    { "step": 3, "text": "<third step: validation or debugging recommendations>" }
  ],
  "codeSnippet": "<well-formatted and commented helper code snippet resolving the issue, or write N/A if not a coding question>",
  "confidence": <confidence score from 0 to 100>
}`;

  const prompt = `Doubt Question: "${question}"
Image Attached: ${imageAttached ? "Yes (Mocked attachment)" : "No"}`;

  // Procedural Fallback
  const lowerQ = question?.toLowerCase() || "";
  let fallback = {
    success: true,
    analysis: "This algorithmic or conceptual problem involves foundational software development principles.",
    steps: [
      { step: 1, text: "Break the problem into modular, testable components." },
      { step: 2, text: "Determine runtime constraints. Optimize complexity (e.g., utilize HashMaps for O(1) searches)." },
      { step: 3, text: "Handle edge cases such as null/empty inputs, extreme boundary conditions, and incorrect types." }
    ],
    codeSnippet: `// Example resolution structure\nfunction solve(input) {\n  if (!input) return null;\n  console.log("Processing input...");\n  return input;\n}`,
    confidence: 90
  };

  if (lowerQ.includes('quicksort') || lowerQ.includes('quick sort') || lowerQ.includes('time complexity')) {
    fallback.analysis = "Quicksort is a highly efficient, divide-and-conquer sorting algorithm. It works by selecting a 'pivot' element and partitioning the other elements into two sub-arrays according to whether they are less than or greater than the pivot.";
    fallback.steps = [
      { step: 1, text: "Choose a pivot strategy (e.g., last element, first element, or random)." },
      { step: 2, text: "Partition: Rearrange array elements so that all elements smaller than pivot go left, and larger go right." },
      { step: 3, text: "Recursively apply the sorting routine to the left and right sub-arrays." }
    ];
    fallback.codeSnippet = `function quickSort(arr) {\n  if (arr.length <= 1) return arr;\n  const pivot = arr[arr.length - 1];\n  const left = [];\n  const right = [];\n  for (let i = 0; i < arr.length - 1; i++) {\n    if (arr[i] < pivot) left.push(arr[i]);\n    else right.push(arr[i]);\n  }\n  return [...quickSort(left), pivot, ...quickSort(right)];\n}`;
    fallback.confidence = 98;
  } else if (lowerQ.includes('react') || lowerQ.includes('hook') || lowerQ.includes('state')) {
    fallback.analysis = "This relates to React State management and React Lifecycle features (like Hooks). Using correct hook syntax ensures components re-render cleanly without leaks.";
    fallback.steps = [
      { step: 1, text: "Import hook from React (e.g., useState, useEffect)." },
      { step: 2, text: "Declare state variables inside components. Do not call hooks conditionally." },
      { step: 3, text: "Utilize dependencies array inside useEffect to trigger side effects precisely." }
    ];
    fallback.codeSnippet = `import React, { useState, useEffect } from 'react';\n\nfunction Tracker() {\n  const [count, setCount] = useState(0);\n  useEffect(() => {\n    console.log("Count changed to:", count);\n  }, [count]);\n  return <button onClick={() => setCount(c => c + 1)}>Increment</button>;\n}`;
    fallback.confidence = 97;
  }

  return callGemini(prompt, systemInstruction, fallback);
};

// ==========================================
// 3. AI NOTES GENERATOR
// ==========================================
exports.generateNotes = async (topic, sourceText) => {
  const systemInstruction = `You are a premium Academic AI Study assistant. 
Summarize the source material or generate comprehensive, highly legible study notes on the given topic. 
Include key points and create diagnostic flashcards for self-testing.
You must respond with a JSON object following this EXACT schema:
{
  "success": true,
  "data": {
    "summary": "<detailed multi-paragraph conceptual summary>",
    "keyPoints": [
      "<crucial takeaways or theoretical points>",
      "<important definitions, laws, or theorems>",
      "<key architectural or practical implementations>"
    ],
    "flashcards": [
      { "q": "<self-test question 1>", "a": "<concise but complete answer 1>" },
      { "q": "<self-test question 2>", "a": "<concise but complete answer 2>" },
      { "q": "<self-test question 3>", "a": "<concise but complete answer 3>" }
    ]
  }
}`;

  const prompt = `Topic: "${topic || "unspecified"}"
Source Material: "${sourceText || "Generate broad notes on the topic."}"`;

  // Procedural Fallback
  const mainTopic = topic || "Advanced Software Architectures";
  const fallback = {
    success: true,
    data: {
      summary: `These notes cover the comprehensive theoretical and practical pillars of ${mainTopic}. Achieving software robustness requires adhering to structured architecture guidelines: decoupling domain layers, ensuring solid transaction boundaries, and maintaining dynamic component lifecycles.`,
      keyPoints: [
        `System modularity: Decoupling components reduces regression bugs and improves testability in ${mainTopic}.`,
        "Scalability considerations: Horizontal scaling requires stateless backend instances and central caches like Redis.",
        "Maintainability metric: Solid, clean, and self-documenting code dramatically decreases engineering overhead."
      ],
      flashcards: [
        { q: `What is the primary objective of ${mainTopic}?`, a: "To build secure, modular, scalable, and easily maintainable software platforms." },
        { q: "Why decuple database models from route structures?", a: "To prevent leaking db schema configurations and support interchangeable adapters." },
        { q: "How are distributed locks achieved?", a: "By implementing shared key lease routines in vector caches or key-value stores (e.g., Redis)." }
      ]
    }
  };

  return callGemini(prompt, systemInstruction, fallback);
};

// ==========================================
// 4. AI RESUME ATS OPTIMIZER
// ==========================================
exports.generateResumeFeedback = async (resumeData) => {
  const systemInstruction = `You are an expert Tech Recruiter and Applicant Tracking System (ATS) auditor.
Evaluate the candidate's resume data. Provide direct feedback, suggest bullet enhancements, and estimate an ATS compatibility score.
You must respond with a JSON object following this EXACT schema:
{
  "success": true,
  "message": "Resume evaluated!",
  "aiFeedback": "<expert recruiter review of formatting, style, content depth, and keywords usage>",
  "atsScore": <number 0-100 indicating ATS compatibility>,
  "resumeDoc": <original JSON input resumeData object, modified to highlight fields or improve slightly if possible>
}`;

  const prompt = `Resume Content:\n${JSON.stringify(resumeData, null, 2)}`;

  // Procedural Fallback
  const fallback = {
    success: true,
    message: "Resume successfully analyzed by EduVerse ATS!",
    aiFeedback: "Good standard structure. However, it lacks quantitative impact. Recruiters want to see numbers: instead of 'Built full stack app', try 'Architected Express/React dashboard supporting 500+ active sessions, improving responsiveness by 25%'. Ensure you incorporate keywords like RESTful, OOP, and asynchronous operations.",
    atsScore: 78,
    resumeDoc: resumeData
  };

  return callGemini(prompt, systemInstruction, fallback);
};

// ==========================================
// 5. CAREER PATHWAY ROADMAP
// ==========================================
exports.generateCareerRoadmap = async (targetCareer, currentLevel) => {
  const systemInstruction = `You are a senior Engineering Career Counselor.
Draft a highly realistic skill pathway / learning tree to progress from the user's current skill level to their dream career.
You must respond with a JSON object following this EXACT schema:
{
  "targetCareer": "<dream career title>",
  "currentLevel": "<current skill level>",
  "overallProgress": <progress estimate number 0-100>,
  "estimatedTimeToJob": "<months/years estimate>",
  "salaryPrediction": "<average salary range for target career>",
  "skillTree": [
    {
      "id": "st-1",
      "title": "<Skill Node Title 1, e.g. Frontend Foundations>",
      "status": "completed",
      "skills": ["<skill a>", "<skill b>", "<skill c>"]
    },
    {
      "id": "st-2",
      "title": "<Skill Node Title 2, e.g. Advanced Servers>",
      "status": "in-progress",
      "progress": <number 0-100>,
      "skills": ["<skill d>", "<skill e>", "<skill f>"]
    },
    {
      "id": "st-3",
      "title": "<Skill Node Title 3>",
      "status": "locked",
      "skills": ["<skill g>", "<skill h>"]
    }
  ],
  "recommendedAction": {
    "type": "course|project",
    "title": "<Recommended action title>",
    "link": "<recommended internal route link like /marketplace or /coding>",
    "reason": "<compelling explanation why this specific milestone is critical right now>"
  }
}`;

  const prompt = `Target Career: "${targetCareer || "Software Engineer"}"
Current Level: "${currentLevel || "Beginner"}"`;

  // Procedural Fallback
  const career = targetCareer || "Full-Stack Developer";
  const level = currentLevel || "Beginner";
  const fallback = {
    targetCareer: career,
    currentLevel: level,
    overallProgress: level.toLowerCase() === 'beginner' ? 25 : 55,
    estimatedTimeToJob: "5 to 8 Months",
    salaryPrediction: "$95,000 - $135,000",
    skillTree: [
      {
        id: "st-1",
        title: "Pillar Foundations",
        status: "completed",
        skills: ["HTML5 & Semantics", "Modern CSS & Responsive Design", "JavaScript ES6+ Syntax"]
      },
      {
        id: "st-2",
        title: "Application Frameworks & Backends",
        status: "in-progress",
        progress: 50,
        skills: ["React (Hooks, Context)", "Node.js (Event Loop, Modules)", "Express REST Frameworks", "Database basics (MongoDB/SQL)"]
      },
      {
        id: "st-3",
        title: "Scalability, Testing & Cloud",
        status: "locked",
        skills: ["TDD with Jest", "Docker Containers", "CI/CD Deployment pipelines", "System Design principles"]
      }
    ],
    recommendedAction: {
      type: "project",
      title: "Develop an AI doubt solver backend using Express",
      link: "/coding",
      reason: `To progress to a professional level as a ${career}, you must demonstrate that you can integrate modern LLM APIs inside solid REST endpoints.`
    }
  };

  return callGemini(prompt, systemInstruction, fallback);
};
