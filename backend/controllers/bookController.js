const Book = require('../models/bookModel');
const { logAction } = require('../utils/auditLogger');

// Enriched Indian curriculum school textbooks in INR with subject, class, description, and sellers
const seedBooks = [
  // 1. SCHOOL BOOKS (1-10)
  {
    title: "Mathematics Class 10 Textbook",
    author: "NCERT Board",
    subject: "Mathematics",
    isbn: "978-8174505347",
    price: 180.00,
    discount: 10,
    quantity: 15,
    category: "School Book",
    schoolClass: "Class 10",
    description: "Official NCERT Mathematics Class 10 textbook covering Algebra, Geometry, Trigonometry, and Statistics. Essential for Board Exam preparation.",
    rating: 4.9,
    reviews: 245,
    coverImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 98,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Delhi Public School", "DAV Public School"],
    sellerDetails: { name: "Gupta Book Store", rating: 4.7 }
  },
  {
    title: "Physics Class 12 (Volume I & II)",
    author: "SL Arora",
    subject: "Physics",
    isbn: "978-8194723011",
    price: 450.00,
    discount: 15,
    quantity: 8,
    category: "School Book",
    schoolClass: "Class 12",
    description: "Comprehensive Physics reference book for CBSE Class 12. Detailed explanations, derivation breakdowns, and fully solved numerical problems.",
    rating: 4.8,
    reviews: 189,
    coverImage: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 94,
    type: "used-book",
    deliveryStatus: "2-Day Shipping",
    schoolRecommendations: ["Ryan International School"],
    sellerDetails: { name: "Sharma Academics", rating: 4.9 }
  },
  {
    title: "Chemistry NCERT Part 1 - Class 11",
    author: "NCERT Board",
    subject: "Chemistry",
    isbn: "978-8174505101",
    price: 210.00,
    discount: 5,
    quantity: 4,
    category: "School Book",
    schoolClass: "Class 11",
    description: "Official NCERT Chemistry Part 1 textbook for Class 11. Covers Inorganic Chemistry, Atomic Structure, and chemical thermodynamics.",
    rating: 4.7,
    reviews: 132,
    coverImage: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 91,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Kendriya Vidyalaya", "DPS RK Puram"],
    sellerDetails: { name: "National Books Emporium", rating: 4.5 }
  },
  {
    title: "Honeycomb English Textbook - Class 7",
    author: "NCERT Board",
    subject: "English",
    isbn: "978-8174506597",
    price: 120.00,
    discount: 0,
    quantity: 20,
    category: "School Book",
    schoolClass: "Class 7",
    description: "NCERT English Honeycomb textbook for Middle School Class 7 students. Includes classic short stories, prose essays, and curated poems.",
    rating: 4.6,
    reviews: 78,
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 89,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Army Public School"],
    sellerDetails: { name: "Standard Stationers", rating: 4.2 }
  },
  {
    title: "Science & Technology - Class 9",
    author: "Lakhmir Singh & Manjit Kaur",
    subject: "Science",
    isbn: "978-9352837335",
    price: 350.00,
    discount: 20,
    quantity: 2,
    category: "School Book",
    schoolClass: "Class 9",
    description: "Extremely popular reference book for Physics, Chemistry, and Biology Class 9. Rich diagrams, simple vocabulary, and multiple choice questions.",
    rating: 4.8,
    reviews: 312,
    coverImage: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 95,
    type: "used-book",
    deliveryStatus: "Express Delivery",
    schoolRecommendations: ["Apeejay School", "Bal Bharati Public School"],
    sellerDetails: { name: "Education Bazaar", rating: 4.6 }
  },
  {
    title: "Concepts of Physics - Volume 1",
    author: "H.C. Verma",
    subject: "Physics",
    isbn: "978-8177091878",
    price: 380.00,
    discount: 8,
    quantity: 12,
    category: "School Book",
    schoolClass: "Class 11",
    description: "A foundational text explaining basic principles of physics with simple explanations and challenging problems. Crucial for JEE/NEET aspirants.",
    rating: 4.9,
    reviews: 512,
    coverImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 97,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["St. Xavier's School", "La Martiniere"],
    sellerDetails: { name: "Toppers Book Hub", rating: 4.8 }
  },
  {
    title: "Biology Class 12 Textbook",
    author: "NCERT Board",
    subject: "Biology",
    isbn: "978-8174506399",
    price: 195.00,
    discount: 5,
    quantity: 14,
    category: "School Book",
    schoolClass: "Class 12",
    description: "Official biology textbook focusing on Genetics, Ecology, Biotechnology, and Human Health. High compliance with NEET syllabus.",
    rating: 4.7,
    reviews: 198,
    coverImage: "https://images.unsplash.com/photo-1530210120071-aa792f2b7933?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 92,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Loreto Convent", "Amity International"],
    sellerDetails: { name: "Gupta Book Store", rating: 4.7 }
  },
  {
    title: "Vasant Hindi Textbook - Class 8",
    author: "NCERT Board",
    subject: "Hindi",
    isbn: "978-8174507099",
    price: 100.00,
    discount: 0,
    quantity: 18,
    category: "School Book",
    schoolClass: "Class 8",
    description: "NCERT Hindi literature reader containing famous poetry, historical tales, and grammar concepts suitable for Grade 8 board norms.",
    rating: 4.5,
    reviews: 65,
    coverImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 86,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Central School", "Navodaya Vidyalaya"],
    sellerDetails: { name: "Standard Stationers", rating: 4.2 }
  },
  {
    title: "Class 10 Social Science Board Notes",
    author: "Topper Student",
    subject: "History/Geography",
    isbn: "N/A",
    price: 75.00,
    discount: 10,
    quantity: 50,
    category: "Revision Notes",
    schoolClass: "Class 10",
    description: "Handwritten digital notes covering History, Civics, Geography, and Economics. Color-coded cheat sheets, maps, and timeline charts.",
    rating: 4.9,
    reviews: 54,
    coverImage: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 96,
    type: "digital-notes",
    deliveryStatus: "Instant Digital Download",
    schoolRecommendations: [],
    sellerDetails: { name: "EduVerse Creators Hub", rating: 4.9 }
  },
  {
    title: "First Flight English Reader - Class 10",
    author: "NCERT Board",
    subject: "English",
    isbn: "978-8174507101",
    price: 130.00,
    discount: 5,
    quantity: 25,
    category: "School Book",
    schoolClass: "Class 10",
    description: "Core English reading book containing stories like A Letter to God, Nelson Mandela's biography, and classic literature for boards.",
    rating: 4.6,
    reviews: 142,
    coverImage: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 90,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["St. Mary's Convent", "Modern School"],
    sellerDetails: { name: "Gupta Book Store", rating: 4.7 }
  },

  // 2. ENGINEERING BOOKS (11-17)
  {
    title: "Introduction to Algorithms (4th Edition)",
    author: "Thomas H. Cormen",
    subject: "Computer Science",
    isbn: "978-0262046305",
    price: 890.00,
    discount: 12,
    quantity: 5,
    category: "Engineering Book",
    schoolClass: "Engineering",
    description: "The definitive guide to computer algorithms, covering dynamic programming, graph algorithms, and data structures in deep mathematical rigor.",
    rating: 4.9,
    reviews: 420,
    coverImage: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 98,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["IIT Bombay", "BITS Pilani"],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },
  {
    title: "Database System Concepts",
    author: "Abraham Silberschatz",
    subject: "Computer Science",
    isbn: "978-0078022135",
    price: 750.00,
    discount: 10,
    quantity: 6,
    category: "Engineering Book",
    schoolClass: "Engineering",
    description: "Fundamental text on relational databases, SQL syntax, transactions, indexing, and scalable distributed database architectures.",
    rating: 4.7,
    reviews: 145,
    coverImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 93,
    type: "used-book",
    deliveryStatus: "Express Delivery",
    schoolRecommendations: ["Delhi Technological University", "VIT"],
    sellerDetails: { name: "A-One Book Sellers", rating: 4.6 }
  },
  {
    title: "Operating System Concepts",
    author: "Avi Silberschatz",
    subject: "Computer Science",
    isbn: "978-1118063330",
    price: 680.00,
    discount: 15,
    quantity: 4,
    category: "Engineering Book",
    schoolClass: "Engineering",
    description: "Widely known as the dinosaur book, it offers clear concepts of process management, thread pooling, file systems, and virtualization.",
    rating: 4.8,
    reviews: 215,
    coverImage: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 95,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["IIT Delhi", "IIIT Hyderabad"],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },
  {
    title: "Computer Networking: A Top-Down Approach",
    author: "James Kurose",
    subject: "Computer Science",
    isbn: "978-0133594140",
    price: 820.00,
    discount: 10,
    quantity: 5,
    category: "Engineering Book",
    schoolClass: "Engineering",
    description: "Explains computer networking principles from the Application Layer down to the Physical Layer with practical socket programming exercises.",
    rating: 4.8,
    reviews: 172,
    coverImage: "https://images.unsplash.com/photo-1544716278-e544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 96,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["IIT Kharagpur", "RVCE Bangalore"],
    sellerDetails: { name: "Academic Point", rating: 4.5 }
  },
  {
    title: "Higher Engineering Mathematics",
    author: "B.S. Grewal",
    subject: "Mathematics",
    isbn: "978-8193328491",
    price: 590.00,
    discount: 5,
    quantity: 11,
    category: "Engineering Book",
    schoolClass: "Engineering",
    description: "Essential mathematics text for all engineering fields, detailing calculus, linear algebra, complex variables, and differential equations.",
    rating: 4.7,
    reviews: 310,
    coverImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 91,
    type: "used-book",
    deliveryStatus: "3-Day Shipping",
    schoolRecommendations: ["SRM University", "Manipal Institute"],
    sellerDetails: { name: "University Book House", rating: 4.4 }
  },
  {
    title: "Discrete Mathematics and Its Applications",
    author: "Kenneth Rosen",
    subject: "Computer Science",
    isbn: "978-1259676512",
    price: 720.00,
    discount: 8,
    quantity: 7,
    category: "Engineering Book",
    schoolClass: "Engineering",
    description: "Comprehensive coverage of mathematical logic, set theory, combinatorics, graph theory, and mathematical induction for engineers.",
    rating: 4.6,
    reviews: 98,
    coverImage: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 90,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["IIT Madras"],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },

  // 3. MEDICAL BOOKS (17-23)
  {
    title: "Gray's Anatomy (42nd Edition)",
    author: "Susan Standring",
    subject: "Medicine",
    isbn: "978-0702077050",
    price: 2450.00,
    discount: 15,
    quantity: 3,
    category: "Medical Book",
    schoolClass: "Medical",
    description: "The anatomical basis of clinical practice. Incredible illustrations and detailed systemic descriptions for surgeons and medical students.",
    rating: 5.0,
    reviews: 180,
    coverImage: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 99,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["AIIMS New Delhi", "KGMU Lucknow"],
    sellerDetails: { name: "MedLife Book Distributors", rating: 4.9 }
  },
  {
    title: "Guyton and Hall Textbook of Medical Physiology",
    author: "John E. Hall",
    subject: "Physiology",
    isbn: "978-0323597128",
    price: 1350.00,
    discount: 10,
    quantity: 4,
    category: "Medical Book",
    schoolClass: "Medical",
    description: "Presents medical physiology principles in simple language, highlighting the integration of organ systems to sustain homeostasis.",
    rating: 4.9,
    reviews: 210,
    coverImage: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 97,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Maulana Azad Medical College", "AFMC Pune"],
    sellerDetails: { name: "Apex MediBooks", rating: 4.8 }
  },
  {
    title: "Robbins & Cotran Pathologic Basis of Disease",
    author: "Vinay Kumar",
    subject: "Pathology",
    isbn: "978-0323531672",
    price: 1850.00,
    discount: 12,
    quantity: 5,
    category: "Medical Book",
    schoolClass: "Medical",
    description: "Readable and highly illustrated pathology textbook that builds a robust bridge between basic science concepts and clinical diagnostics.",
    rating: 4.8,
    reviews: 135,
    coverImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 94,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Christian Medical College Vellore", "JIPMER"],
    sellerDetails: { name: "MedLife Book Distributors", rating: 4.9 }
  },
  {
    title: "Essentials of Medical Pharmacology",
    author: "K.D. Tripathi",
    subject: "Pharmacology",
    isbn: "978-9352704996",
    price: 980.00,
    discount: 5,
    quantity: 8,
    category: "Medical Book",
    schoolClass: "Medical",
    description: "The gold standard book for pharmacology in Indian medical schools. Comprehensive classification tables and mechanism breakdowns.",
    rating: 4.9,
    reviews: 412,
    coverImage: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 96,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Grant Medical College", "MGM Medical College"],
    sellerDetails: { name: "Apex MediBooks", rating: 4.8 }
  },
  {
    title: "BD Chaurasia Human Anatomy - Vol 1",
    author: "B.D. Chaurasia",
    subject: "Anatomy",
    isbn: "978-9388902731",
    price: 450.00,
    discount: 10,
    quantity: 12,
    category: "Medical Book",
    schoolClass: "Medical",
    description: "Detailed dissection guide and textbook for Upper Limb and Thorax. Features simple hand-drawn diagrams that are easy to recreate in exams.",
    rating: 4.7,
    reviews: 290,
    coverImage: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 93,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["IMS BHU", "King George's Medical University"],
    sellerDetails: { name: "Saraswati Books Store", rating: 4.3 }
  },

  // 4. COMPETITIVE EXAM BOOKS (23-29)
  {
    title: "Quantitative Aptitude for Competitive Examinations",
    author: "R.S. Aggarwal",
    subject: "Quantitative Aptitude",
    isbn: "978-9352535323",
    price: 420.00,
    discount: 25,
    quantity: 35,
    category: "Competitive Exam",
    schoolClass: "Competitive Exam",
    description: "Highly popular workbook for Bank PO, SSC, CAT, and Campus Placement preparation containing thousands of solved logical queries.",
    rating: 4.8,
    reviews: 840,
    coverImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 95,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "National Books Emporium", rating: 4.5 }
  },
  {
    title: "Word Power Made Easy",
    author: "Norman Lewis",
    subject: "English Vocabulary",
    isbn: "978-0671741907",
    price: 110.00,
    discount: 20,
    quantity: 100,
    category: "Competitive Exam",
    schoolClass: "Competitive Exam",
    description: "The classic vocabulary booster book based on etymology and root words. Helps candidates score high in IELTS, CAT, and GRE.",
    rating: 4.9,
    reviews: 1240,
    coverImage: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 92,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "Standard Stationers", rating: 4.2 }
  },
  {
    title: "A Modern Approach to Verbal Reasoning",
    author: "R.S. Aggarwal",
    subject: "Reasoning",
    isbn: "978-9352832163",
    price: 380.00,
    discount: 15,
    quantity: 20,
    category: "Competitive Exam",
    schoolClass: "Competitive Exam",
    description: "Detailed shortcuts and question banks for deductive logic, syllogisms, sequence completion, and analytical thinking patterns.",
    rating: 4.6,
    reviews: 312,
    coverImage: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 88,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "National Books Emporium", rating: 4.5 }
  },
  {
    title: "General Knowledge 2026",
    author: "Lucent Publications",
    subject: "General Knowledge",
    isbn: "978-9384761356",
    price: 150.00,
    discount: 10,
    quantity: 45,
    category: "Competitive Exam",
    schoolClass: "Competitive Exam",
    description: "Pocket encyclopedia covering History, Geography, Indian Constitution, General Science, and Static General Knowledge details.",
    rating: 4.7,
    reviews: 654,
    coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 90,
    type: "used-book",
    deliveryStatus: "Express Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "Sharma Academics", rating: 4.9 }
  },
  {
    title: "Objective General English",
    author: "S.P. Bakshi",
    subject: "English",
    isbn: "978-9312149485",
    price: 220.00,
    discount: 15,
    quantity: 16,
    category: "Competitive Exam",
    schoolClass: "Competitive Exam",
    description: "Workbook for grammar rules, sentence corrections, idioms, and reading comprehension worksheets for competitive exam candidates.",
    rating: 4.5,
    reviews: 189,
    coverImage: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 85,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "University Book House", rating: 4.4 }
  },

  // 5. PROGRAMMING BOOKS (29-35)
  {
    title: "Clean Code: A Handbook of Software Craftsmanship",
    author: "Robert C. Martin",
    subject: "Computer Science",
    isbn: "978-0132350884",
    price: 650.00,
    discount: 10,
    quantity: 7,
    category: "Programming Book",
    schoolClass: "Programming",
    description: "Teaches principles of writing readable, maintainable, and clean code. Covers naming conventions, code smells, refactoring, and unit tests.",
    rating: 4.9,
    reviews: 610,
    coverImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 97,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },
  {
    title: "The Pragmatic Programmer",
    author: "David Thomas",
    subject: "Computer Science",
    isbn: "978-0135957059",
    price: 720.00,
    discount: 5,
    quantity: 6,
    category: "Programming Book",
    schoolClass: "Programming",
    description: "A textbook filled with career tips, architectural advice, and execution protocols for software engineering professionals.",
    rating: 4.8,
    reviews: 245,
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 94,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },
  {
    title: "Eloquent JavaScript (4th Edition)",
    author: "Marijn Haverbeke",
    subject: "Javascript",
    isbn: "978-1593279509",
    price: 480.00,
    discount: 10,
    quantity: 9,
    category: "Programming Book",
    schoolClass: "Programming",
    description: "Deep dive into Javascript core features, browser DOM, asynchronous protocols, and NodeJS setup. Highly interactive textbook.",
    rating: 4.7,
    reviews: 172,
    coverImage: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 91,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "Gupta Book Store", rating: 4.7 }
  },
  {
    title: "Head First Design Patterns",
    author: "Eric Freeman",
    subject: "Computer Science",
    isbn: "978-1492040651",
    price: 690.00,
    discount: 15,
    quantity: 5,
    category: "Programming Book",
    schoolClass: "Programming",
    description: "Visually rich introduction to object-oriented programming design patterns, including Singleton, Factory, and Observer patterns.",
    rating: 4.8,
    reviews: 320,
    coverImage: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 95,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },
  {
    title: "Python Crash Course",
    author: "Eric Matthes",
    subject: "Python",
    isbn: "978-1593279288",
    price: 450.00,
    discount: 12,
    quantity: 11,
    category: "Programming Book",
    schoolClass: "Programming",
    description: "Fast-paced introduction to programming in Python. Write code, solve calculations, construct visual plots, and build basic Web applications.",
    rating: 4.7,
    reviews: 410,
    coverImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 89,
    type: "school-book",
    deliveryStatus: "Express Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "A-One Book Sellers", rating: 4.6 }
  },

  // 6. AI/ML BOOKS (35-41)
  {
    title: "Artificial Intelligence: A Modern Approach",
    author: "Stuart Russell & Peter Norvig",
    subject: "AI/ML",
    isbn: "978-0136067306",
    price: 1150.00,
    discount: 10,
    quantity: 4,
    category: "AI/ML Book",
    schoolClass: "AI/ML",
    description: "The global gold standard textbook on Artificial Intelligence. Covers heuristic search, probabilistic modeling, neural nets, and AI ethics.",
    rating: 4.9,
    reviews: 380,
    coverImage: "https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 99,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["IIT Delhi", "IIT Kanpur"],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },
  {
    title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow",
    author: "Aurélien Géron",
    subject: "AI/ML",
    isbn: "978-1492032649",
    price: 980.00,
    discount: 15,
    quantity: 6,
    category: "AI/ML Book",
    schoolClass: "AI/ML",
    description: "Practical guide to constructing machine learning pipelines. Covers classifiers, SVM, decision trees, random forests, and deep neural networks.",
    rating: 4.9,
    reviews: 490,
    coverImage: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 98,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["IIT Madras"],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },
  {
    title: "Deep Learning (Adaptive Computation and Machine Learning series)",
    author: "Ian Goodfellow",
    subject: "AI/ML",
    isbn: "978-0262035613",
    price: 1250.00,
    discount: 5,
    quantity: 3,
    category: "AI/ML Book",
    schoolClass: "AI/ML",
    description: "Mathematical explanations of deep learning algorithms. Details optimization techniques, CNNs, RNNs, feedforward nets, and autoencoders.",
    rating: 4.8,
    reviews: 198,
    coverImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 95,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["IIT Kharagpur"],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },
  {
    title: "Pattern Recognition and Machine Learning",
    author: "Christopher Bishop",
    subject: "AI/ML",
    isbn: "978-0387310732",
    price: 920.00,
    discount: 10,
    quantity: 5,
    category: "AI/ML Book",
    schoolClass: "AI/ML",
    description: "Bayesian-focused introduction to pattern recognition and machine learning. Teaches regression, clustering, graphical models, and kernel tricks.",
    rating: 4.7,
    reviews: 112,
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 92,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["IISc Bangalore"],
    sellerDetails: { name: "University Book House", rating: 4.4 }
  },
  {
    title: "An Introduction to Statistical Learning",
    author: "Gareth James",
    subject: "AI/ML",
    isbn: "978-1071614174",
    price: 780.00,
    discount: 8,
    quantity: 8,
    category: "AI/ML Book",
    schoolClass: "AI/ML",
    description: "Provides an accessible overview of statistical learning methods, complete with hands-on R-code implementation samples.",
    rating: 4.8,
    reviews: 215,
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 94,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["BITS Pilani"],
    sellerDetails: { name: "Tech Books Store", rating: 4.8 }
  },

  // 7. GOVERNMENT EXAM BOOKS (41-47)
  {
    title: "Indian Polity for UPSC (6th Edition)",
    author: "M. Laxmikanth",
    subject: "Civics/Polity",
    isbn: "978-9389538472",
    price: 620.00,
    discount: 18,
    quantity: 40,
    category: "Government Exam",
    schoolClass: "Government Exam",
    description: "The bible for Civil Services aspirants. Covers the Indian Constitution, fundamental rights, parliament system, and landmark judgments.",
    rating: 4.9,
    reviews: 980,
    coverImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 98,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "National Books Emporium", rating: 4.5 }
  },
  {
    title: "A Brief History of Modern India",
    author: "Rajiv Ahir (Spectrum)",
    subject: "History",
    isbn: "978-8193092507",
    price: 320.00,
    discount: 10,
    quantity: 28,
    category: "Government Exam",
    schoolClass: "Government Exam",
    description: "Chronological narrative of modern Indian history, beginning from the downfall of the Mughal Empire to the post-independence era.",
    rating: 4.8,
    reviews: 540,
    coverImage: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 94,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "Sharma Academics", rating: 4.9 }
  },
  {
    title: "Indian Economy for Civil Services",
    author: "Ramesh Singh",
    subject: "Economics",
    isbn: "978-9389538359",
    price: 580.00,
    discount: 15,
    quantity: 15,
    category: "Government Exam",
    schoolClass: "Government Exam",
    description: "Comprehensive textbook detailing macroeconomic parameters, monetary policies, fiscal planning, banking, and budget logs.",
    rating: 4.7,
    reviews: 320,
    coverImage: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 91,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "National Books Emporium", rating: 4.5 }
  },
  {
    title: "India's Struggle for Independence",
    author: "Bipan Chandra",
    subject: "History",
    isbn: "978-0140107814",
    price: 280.00,
    discount: 5,
    quantity: 19,
    category: "Government Exam",
    schoolClass: "Government Exam",
    description: "A detailed account of the freedom movement, outlining key struggles, major figures, and sociopolitical frameworks.",
    rating: 4.7,
    reviews: 198,
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 90,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "University Book House", rating: 4.4 }
  },
  {
    title: "Geography of India",
    author: "Majid Husain",
    subject: "Geography",
    isbn: "978-9353168391",
    price: 490.00,
    discount: 10,
    quantity: 12,
    category: "Government Exam",
    schoolClass: "Government Exam",
    description: "Detailed analysis of physiography, drainage networks, climates, agricultural setups, and industrial hubs of India.",
    rating: 4.6,
    reviews: 145,
    coverImage: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 87,
    type: "used-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: [],
    sellerDetails: { name: "Sharma Academics", rating: 4.9 }
  },

  // 8. COMMERCE BOOKS (47-52)
  {
    title: "Double Entry Book Keeping - Class 12",
    author: "T.S. Grewal",
    subject: "Accountancy",
    isbn: "978-9389174563",
    price: 450.00,
    discount: 10,
    quantity: 24,
    category: "Commerce Book",
    schoolClass: "Class 12",
    description: "The standard workbook for accounting practices, partnership firms, joint stock companies, and cash flow statement audits.",
    rating: 4.8,
    reviews: 412,
    coverImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 96,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Delhi Public School", "St. Columba's"],
    sellerDetails: { name: "Gupta Book Store", rating: 4.7 }
  },
  {
    title: "Business Studies Class 12",
    author: "Poonam Gandhi",
    subject: "Business Studies",
    isbn: "978-9389174884",
    price: 360.00,
    discount: 12,
    quantity: 18,
    category: "Commerce Book",
    schoolClass: "Class 12",
    description: "Explains principles of management, business structures, marketing frameworks, staffing, and consumer protection controls.",
    rating: 4.7,
    reviews: 198,
    coverImage: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 93,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Springdales School"],
    sellerDetails: { name: "Standard Stationers", rating: 4.2 }
  },
  {
    title: "Introductory Microeconomics",
    author: "Sandeep Garg",
    subject: "Economics",
    isbn: "978-9389538991",
    price: 290.00,
    discount: 5,
    quantity: 22,
    category: "Commerce Book",
    schoolClass: "Class 11",
    description: "Detailed lessons on consumer behaviors, demand curves, production cost audits, and pricing under competitive markets.",
    rating: 4.7,
    reviews: 215,
    coverImage: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 92,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Bal Bharati", "DAV Public"],
    sellerDetails: { name: "Gupta Book Store", rating: 4.7 }
  },
  {
    title: "Introductory Macroeconomics",
    author: "Sandeep Garg",
    subject: "Economics",
    isbn: "978-9389538112",
    price: 310.00,
    discount: 5,
    quantity: 20,
    category: "Commerce Book",
    schoolClass: "Class 12",
    description: "Teaches key macroeconomic parameters, national income calculation formulas, money supply, banking systems, and budget logs.",
    rating: 4.8,
    reviews: 280,
    coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 94,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Delhi Public School"],
    sellerDetails: { name: "Gupta Book Store", rating: 4.7 }
  },
  {
    title: "Accountancy for Class 11",
    author: "D.K. Goel",
    subject: "Accountancy",
    isbn: "978-9389174001",
    price: 410.00,
    discount: 10,
    quantity: 15,
    category: "Commerce Book",
    schoolClass: "Class 11",
    description: "Clear and detailed explanations of double-entry ledger listings, trial balance compilation, bank reconciliations, and depreciation methods.",
    rating: 4.6,
    reviews: 145,
    coverImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=300&h=400",
    aiMatch: 88,
    type: "school-book",
    deliveryStatus: "Free Delivery",
    schoolRecommendations: ["Apeejay School"],
    sellerDetails: { name: "National Books Emporium", rating: 4.5 }
  }
];

// Expand seedBooks to exactly 100 programmatically
if (seedBooks.length < 100) {
  const extraCategories = [
    { cat: "School Book", subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English", "History", "Civics", "Geography"] },
    { cat: "Engineering Book", subjects: ["Computer Science", "Mechanical Engineering", "Electrical Engineering", "Electronics", "Civil Engineering"] },
    { cat: "Medical Book", subjects: ["Anatomy", "Physiology", "Biochemistry", "Pharmacology", "Pathology"] },
    { cat: "Competitive Exam Book", subjects: ["Quantitative Aptitude", "Verbal Reasoning", "Logical Reasoning", "General Knowledge"] },
    { cat: "Programming Book", subjects: ["JavaScript", "Python", "Rust", "Go Lang", "Java", "C++", "HTML/CSS"] },
    { cat: "AI/ML Book", subjects: ["Deep Learning", "Neural Networks", "Natural Language Processing", "Computer Vision"] },
    { cat: "Government Exam Book", subjects: ["History & Polity", "General Studies", "Reasoning & Math", "English Language"] },
    { cat: "Commerce Book", subjects: ["Economics", "Accountancy", "Business Studies", "Auditing"] }
  ];

  const publishers = ["Tata McGraw Hill", "O'Reilly Media", "Oxford Press", "Pearson Education", "S. Chand Publications", "Dhanpat Rai & Co.", "Arihant Publications"];
  const covers = [
    "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300&h=400",
    "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=300&h=400",
    "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=300&h=400",
    "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=300&h=400",
    "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=300&h=400",
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=300&h=400"
  ];
  
  const initialLen = seedBooks.length;
  for (let i = 0; i < 100 - initialLen; i++) {
    const selector = extraCategories[i % extraCategories.length];
    const subject = selector.subjects[Math.floor(Math.random() * selector.subjects.length)];
    const author = publishers[Math.floor(Math.random() * publishers.length)];
    const schoolClass = `Class ${Math.floor(Math.random() * 6) + 7}`;
    const basePrice = Math.floor(Math.random() * 450) + 150;
    const title = `${subject} Comprehensive Guide Vol ${Math.floor(i / extraCategories.length) + 2}`;

    seedBooks.push({
      title,
      author,
      subject,
      isbn: `978-${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      price: basePrice,
      discount: Math.random() > 0.5 ? 10 : 0,
      quantity: Math.floor(Math.random() * 15) + 3,
      category: selector.cat,
      schoolClass,
      description: `Comprehensive reference book and guide covering detailed topics, practice questions, and mock tests for ${subject}. Recommended by leading educators.`,
      rating: parseFloat((Math.random() * 0.8 + 4.2).toFixed(1)),
      reviews: Math.floor(Math.random() * 180) + 20,
      coverImage: covers[i % covers.length],
      aiMatch: Math.floor(Math.random() * 15) + 85,
      type: Math.random() > 0.7 ? "used-book" : "school-book",
      deliveryStatus: Math.random() > 0.5 ? "Free Delivery" : "2-Day Shipping",
      schoolRecommendations: [`DAV Public School`, `Delhi Public School`],
      sellerDetails: { name: "Gupta Book Store", rating: 4.7 }
    });
  }
}

// Initialize dynamic mock bookstore
global.mockBooksStore = global.mockBooksStore || [...seedBooks];

exports.getAllBooks = async (req, res) => {
  try {
    let books = [];
    try {
      books = await Book.find().populate('owner', 'name email').sort({ createdAt: -1 });
      if (books.length < 100) {
        console.log("🌱 Resetting & Seeding Class 1st to 12th Indian textbooks & reference books in DB...");
        await Book.deleteMany({});
        await Book.insertMany(seedBooks);
        books = await Book.find().sort({ createdAt: -1 });
      }
    } catch (dbErr) {
      console.warn("⚠️ Database query failed. Falling back to Dev Session in-memory Bookstore.");
      books = global.mockBooksStore;
    }
    res.status(200).json(books);
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ success: false, error: "Server error fetching marketplace listings." });
  }
};

exports.createBook = async (req, res) => {
  const { 
    title, author, subject, isbn, price, discount, quantity, 
    category, schoolClass, description, coverImage, type, 
    deliveryStatus, schoolRecommendations, sellerDetails 
  } = req.body;

  if (!title || !author || !price) {
    return res.status(400).json({ message: 'Title, Author, and Price are required to list an item.' });
  }

  try {
    const newBookData = {
      title,
      author,
      subject: subject || 'General',
      isbn: isbn || 'N/A',
      price: parseFloat(price),
      discount: discount ? parseFloat(discount) : 0,
      quantity: quantity ? parseInt(quantity) : 1,
      category: category || 'Textbook',
      schoolClass: schoolClass || 'General',
      description: description || 'Comprehensive textbook reference recommended for learning and practice.',
      coverImage: coverImage || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300&h=400',
      type: type || 'used-book',
      rating: 5.0,
      reviews: 0,
      aiMatch: Math.floor(Math.random() * 20) + 80,
      deliveryStatus: deliveryStatus || 'Free Delivery',
      schoolRecommendations: schoolRecommendations || [],
      sellerDetails: sellerDetails || { name: req.user ? req.user.name : "EduVerse Verified Seller", rating: 4.8 }
    };

    let savedBook;
    try {
      savedBook = await Book.create({
        ...newBookData,
        owner: req.user ? req.user.id : undefined
      });
      // Synchronize in-memory bookstore as well
      global.mockBooksStore.unshift(savedBook);
    } catch (dbErr) {
      console.warn("⚠️ Database creation failed. Saving to Dev Session in-memory Bookstore.");
      savedBook = {
        _id: `mock-bk-${Date.now()}`,
        ...newBookData,
        owner: req.user ? req.user.id : undefined,
        createdAt: new Date()
      };
      global.mockBooksStore.unshift(savedBook);
    }
    
    // Audit log book creation
    await logAction(req.user, 'BOOK_CREATE', `Added book listing "${savedBook.title}"`);

    res.status(201).json(savedBook);
  } catch (error) {
    console.error("Error creating book listing:", error);
    res.status(500).json({ success: false, error: "Server error listing book in marketplace." });
  }
};

exports.updateBook = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    let updatedBook;
    try {
      updatedBook = await Book.findByIdAndUpdate(id, updateData, { new: true });
      
      // Sync mock bookstore in memory
      const index = global.mockBooksStore.findIndex(b => (b._id && b._id.toString() === id) || (b.id && b.id.toString() === id));
      if (index !== -1) {
        global.mockBooksStore[index] = {
          ...global.mockBooksStore[index],
          ...updateData
        };
      }
    } catch (dbErr) {
      console.warn("⚠️ Database update failed. Modifying dynamic in-memory store.");
      const index = global.mockBooksStore.findIndex(b => (b._id && b._id.toString() === id) || (b.id && b.id.toString() === id));
      if (index !== -1) {
        global.mockBooksStore[index] = {
          ...global.mockBooksStore[index],
          ...updateData
        };
        updatedBook = global.mockBooksStore[index];
      } else {
        return res.status(404).json({ message: "Book not found in database or memory." });
      }
    }

    // Audit log book update
    await logAction(req.user, 'BOOK_UPDATE', `Updated book listing details for ID: ${id} (${updatedBook ? updatedBook.title : 'N/A'})`);

    res.status(200).json(updatedBook);
  } catch (error) {
    console.error("Error updating book:", error);
    res.status(500).json({ success: false, error: "Server error updating book listing." });
  }
};

exports.deleteBook = async (req, res) => {
  const { id } = req.params;

  try {
    try {
      await Book.findByIdAndDelete(id);
      
      // Sync mock bookstore in memory
      global.mockBooksStore = global.mockBooksStore.filter(b => 
        (b._id ? b._id.toString() !== id : true) && 
        (b.id ? b.id.toString() !== id : true)
      );
    } catch (dbErr) {
      console.warn("⚠️ Database deletion failed. Modifying dynamic in-memory store.");
      global.mockBooksStore = global.mockBooksStore.filter(b => 
        (b._id ? b._id.toString() !== id : true) && 
        (b.id ? b.id.toString() !== id : true)
      );
    }

    // Audit log book deletion
    await logAction(req.user, 'BOOK_DELETE', `Deleted book listing ID: ${id}`);

    res.status(200).json({ success: true, message: "Book listing deleted successfully!" });
  } catch (error) {
    console.error("Error deleting book:", error);
    res.status(500).json({ success: false, error: "Server error deleting book listing." });
  }
};
