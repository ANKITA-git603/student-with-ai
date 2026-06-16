const mongoose = require('mongoose');

const scholarshipSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true
  },
  programName: {
    type: String,
    required: [true, 'Scholarship program name is required'],
    trim: true
  },
  amount: {
    type: Number,
    required: [true, 'Scholarship award amount is required']
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Scholarship', scholarshipSchema);
