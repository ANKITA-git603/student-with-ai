const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  className: {
    type: String,
    required: [true, 'Class name is required']
  },
  date: {
    type: String,
    required: [true, 'Date is required']
  },
  statusList: [
    {
      studentName: { type: String, required: true },
      present: { type: Boolean, default: true }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Attendance', attendanceSchema);
