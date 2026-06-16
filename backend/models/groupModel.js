const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Group name is required'],
    trim: true
  },
  topic: {
    type: String,
    required: [true, 'Topic is required'],
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  privacy: {
    type: String,
    enum: ['public', 'private'],
    default: 'public'
  },
  members: {
    type: Number,
    default: 1
  },
  active: {
    type: Number,
    default: 1
  },
  isJoined: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Group', groupSchema);
