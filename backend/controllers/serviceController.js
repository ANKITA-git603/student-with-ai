exports.getPlans = (req, res) => {
  res.status(200).json([
    {
      id: "plan_student",
      name: "Student Pro",
      priceMonthly: 12,
      priceAnnually: 10,
      description: "Unlock the full potential of your learning journey.",
      features: [
        "Unlimited AI Mentor Chats",
        "AI Resume & Portfolio Builder",
        "Advanced Study Analytics",
        "Priority in Coding Contests"
      ],
      recommended: false,
      cta: "Start 7-Day Free Trial"
    },
    {
      id: "plan_teacher",
      name: "Teacher Pro",
      priceMonthly: 29,
      priceAnnually: 24,
      description: "Supercharge your classroom and content creation.",
      features: [
        "AI Notes & Flashcard Generator",
        "Automated Grading Assistant",
        "Sell on Digital Marketplace (0% Fee)",
        "Live Zoom-style Classrooms (up to 100)"
      ],
      recommended: true,
      cta: "Upgrade to Teacher Pro"
    },
    {
      id: "plan_institution",
      name: "Institution Enterprise",
      priceMonthly: 299,
      priceAnnually: 249,
      description: "The complete OS for modern schools and coaching centers.",
      features: [
        "Full School ERP Lite System",
        "White-labeled Parent App",
        "Advanced Institutional Analytics",
        "Dedicated Account Manager",
        "Up to 5,000 Student Licenses"
      ],
      recommended: false,
      cta: "Contact Sales"
    }
  ]);
};
