const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  userName: {
    type: String,
    required: true
  },
  userEmail: {
    type: String,
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: ['LOGIN', 'BOOK_CREATE', 'BOOK_UPDATE', 'BOOK_DELETE', 'CLASS_CREATE', 'CLASS_DELETE', 'GROUP_CREATE', 'GROUP_JOIN']
  },
  details: {
    type: String,
    default: ''
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('AuditLog', auditLogSchema);
