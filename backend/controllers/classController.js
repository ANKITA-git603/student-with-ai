const Class = require('../models/classModel');

// In-Memory Fallback store
global.mockClassesStore = global.mockClassesStore || [
  { id: 1, name: 'Class 10 Math & Science', studentsCount: 42, teacher: 'Dr. Sarah Chen', syllabus: 'NCERT Term 1 Board Prep', recommendedBooks: ["Mathematics Class 10 Textbook", "Chemistry NCERT Part 1"] },
  { id: 2, name: 'Class 12 Physics Core', studentsCount: 38, teacher: 'Dr. Sarah Chen', syllabus: 'SL Arora Mechanics & Optics', recommendedBooks: ["Physics Class 12 (Volume I & II)"] },
  { id: 3, name: 'Class 9 Integrated Sciences', studentsCount: 45, teacher: 'Prof. Lakhmir Singh', syllabus: 'CBSE Term 1 Syllabus', recommendedBooks: ["Science & Technology - Class 9"] },
  { id: 4, name: 'Class 7 Humanities', studentsCount: 30, teacher: 'Standard Stationers Teacher', syllabus: ' honeycomb English term 1', recommendedBooks: ["Honeycomb English Textbook - Class 7"] }
];

exports.getAllClasses = async (req, res) => {
  try {
    let classes = [];
    try {
      classes = await Class.find().sort({ createdAt: -1 });
      if (classes.length === 0) {
        // Seed default classes in DB if empty
        const seedClasses = global.mockClassesStore.map(c => ({
          name: c.name,
          studentsCount: c.studentsCount,
          teacher: c.teacher,
          syllabus: c.syllabus,
          recommendedBooks: c.recommendedBooks
        }));
        await Class.insertMany(seedClasses);
        classes = await Class.find().sort({ createdAt: -1 });
      }
    } catch (dbErr) {
      console.warn("⚠️ Database query for classes failed. Falling back to dynamic mock classes store.");
      classes = global.mockClassesStore;
    }
    res.status(200).json(classes);
  } catch (error) {
    console.error("Error fetching classes:", error);
    res.status(500).json({ message: "Server error fetching classes list." });
  }
};

exports.createClass = async (req, res) => {
  const { name, teacher, syllabus, recommendedBooks } = req.body;

  if (!name || !syllabus) {
    return res.status(400).json({ message: "Class Name and Syllabus description are required." });
  }

  try {
    const newClassData = {
      name,
      teacher: teacher || 'Dr. Sarah Chen',
      syllabus,
      recommendedBooks: recommendedBooks || [],
      studentsCount: Math.floor(Math.random() * 20) + 25
    };

    let savedClass;
    try {
      savedClass = await Class.create(newClassData);
      global.mockClassesStore.unshift({
        id: savedClass._id,
        ...newClassData
      });
    } catch (dbErr) {
      console.warn("⚠️ Database save for class failed. Saving to mock store.");
      savedClass = {
        _id: `mock-class-${Date.now()}`,
        ...newClassData
      };
      global.mockClassesStore.unshift({
        id: savedClass._id,
        ...newClassData
      });
    }

    res.status(201).json(savedClass);
  } catch (error) {
    console.error("Error creating class:", error);
    res.status(500).json({ message: "Server error registering class." });
  }
};

exports.deleteClass = async (req, res) => {
  const { id } = req.params;

  try {
    try {
      await Class.findByIdAndDelete(id);
      global.mockClassesStore = global.mockClassesStore.filter(c => c.id !== id && c._id !== id);
    } catch (dbErr) {
      console.warn("⚠️ Database deletion failed. Removing from mock store.");
      global.mockClassesStore = global.mockClassesStore.filter(c => c.id !== id && c._id !== id && c.id != id);
    }
    res.status(200).json({ success: true, message: "Class registry successfully deleted." });
  } catch (error) {
    console.error("Error deleting class:", error);
    res.status(500).json({ message: "Server error deleting class registry." });
  }
};
