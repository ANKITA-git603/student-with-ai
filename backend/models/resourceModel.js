const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Resource title is required'],
    trim: true
  },
  type: {
    type: String,
    enum: ['PDF', 'Assignment', 'Lecture slides'],
    default: 'PDF'
  },
  targetClass: {
    type: String,
    required: [true, 'Target class grade level is required']
  },
  uploadedBy: {
    type: String,
    default: 'Dr. Sarah Chen'
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Resource', resourceSchema);
