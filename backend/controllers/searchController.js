const Book = require('../models/bookModel');
const Class = require('../models/classModel');
const Group = require('../models/groupModel');
const User = require('../models/userModel');

exports.searchAll = async (req, res) => {
  const query = req.query.q || '';
  if (!query.trim()) {
    return res.status(200).json({
      books: [],
      classes: [],
      teachers: [],
      schools: [],
      groups: []
    });
  }

  const regex = new RegExp(query, 'i');

  try {
    let books = [];
    let classes = [];
    let teachers = [];
    let schools = [];
    let groups = [];

    try {
      // 1. Query Books
      books = await Book.find({
        $or: [
          { title: regex },
          { author: regex },
          { category: regex },
          { schoolClass: regex }
        ]
      }).limit(5);

      // 2. Query Classes
      classes = await Class.find({
        $or: [
          { name: regex },
          { syllabus: regex }
        ]
      }).limit(5);

      // 3. Query Groups
      groups = await Group.find({
        $or: [
          { name: regex },
          { topic: regex }
        ]
      }).limit(5);

      // 4. Query Users for Teachers
      teachers = await User.find({
        role: 'teacher',
        $or: [
          { name: regex },
          { subjectExpertise: regex }
        ]
      }).select('name email subjectExpertise verificationStatus').limit(5);

      // 5. Query Users for Schools
      schools = await User.find({
        role: 'school',
        name: regex
      }).select('name email').limit(5);

    } catch (dbErr) {
      console.warn("⚠️ Database query failed for search. Querying mock stores in-memory.");
      // Fallback search in-memory
      const mockBooks = global.mockBooksStore || [];
      const mockClasses = global.mockClassesStore || [];
      const mockGroups = global.mockGroupsStore || [];
      const mockUsers = global.mockUserSessionStore || [];

      books = mockBooks.filter(b => 
        (b.title && b.title.match(regex)) ||
        (b.author && b.author.match(regex)) ||
        (b.category && b.category.match(regex)) ||
        (b.schoolClass && b.schoolClass.match(regex))
      ).slice(0, 5);

      classes = mockClasses.filter(c => 
        (c.name && c.name.match(regex)) ||
        (c.syllabus && c.syllabus.match(regex))
      ).slice(0, 5);

      groups = mockGroups.filter(g => 
        (g.name && g.name.match(regex)) ||
        (g.topic && g.topic.match(regex))
      ).slice(0, 5);

      teachers = mockUsers.filter(u => 
        u.role === 'teacher' && 
        ((u.name && u.name.match(regex)) || (u.subjectExpertise && u.subjectExpertise.match(regex)))
      ).slice(0, 5);

      schools = mockUsers.filter(u => 
        u.role === 'school' && 
        u.name && u.name.match(regex)
      ).slice(0, 5);
    }

    res.status(200).json({
      success: true,
      books,
      classes,
      teachers,
      schools,
      groups
    });

  } catch (error) {
    console.error("Error performing search query:", error);
    res.status(500).json({ success: false, error: "Server error executing search query." });
  }
};
