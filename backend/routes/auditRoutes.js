const express = require('express');
const router = express.Router();
const AuditLog = require('../models/auditModel');
const { protect } = require('../middleware/authMiddleware');

router.get('/logs', protect, async (req, res) => {
  try {
    let logs = [];
    if (process.env.DB_MOCK_ACTIVE !== 'true') {
      try {
        logs = await AuditLog.find().sort({ timestamp: -1 }).limit(100);
      } catch (err) {
        logs = global.mockAuditLogsStore || [];
      }
    } else {
      logs = global.mockAuditLogsStore || [];
    }
    res.status(200).json({ success: true, data: logs });
  } catch (error) {
    console.error("Error fetching audit logs:", error);
    res.status(500).json({ success: false, error: 'Server error loading audit logs.' });
  }
});

module.exports = router;
