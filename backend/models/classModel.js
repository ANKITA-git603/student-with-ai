const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Class name is required'],
    trim: true
  },
  studentsCount: {
    type: Number,
    default: 0
  },
  teacher: {
    type: String,
    default: 'Dr. Sarah Chen'
  },
  syllabus: {
    type: String,
    required: [true, 'Syllabus description is required'],
    trim: true
  },
  recommendedBooks: {
    type: [String],
    default: []
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Class', classSchema);
