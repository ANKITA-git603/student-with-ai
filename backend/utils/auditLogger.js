const AuditLog = require('../models/auditModel');

global.mockAuditLogsStore = global.mockAuditLogsStore || [];

/**
 * Log an action to the database or fallback store
 * @param {Object} user - User object containing id/_id, name, email
 * @param {string} action - Action identifier (e.g. LOGIN, BOOK_CREATE)
 * @param {string} details - Detailed textual description
 */
exports.logAction = async (user, action, details) => {
  const logData = {
    userId: user ? (user.id || user._id || 'anonymous') : 'anonymous',
    userName: user ? (user.name || 'Anonymous User') : 'Anonymous User',
    userEmail: user ? (user.email || 'anonymous@eduverse.ai') : 'anonymous@eduverse.ai',
    action,
    details: details || '',
    timestamp: new Date()
  };

  try {
    if (process.env.DB_MOCK_ACTIVE !== 'true') {
      await AuditLog.create(logData);
    }
    // Always keep in sync with memory for developer review/instant access
    global.mockAuditLogsStore.unshift({
      _id: `mock-log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...logData
    });
    console.log(`📝 [AUDIT LOG] ${action} by ${logData.userName}: ${details}`);
  } catch (err) {
    console.warn("⚠️ Failed to write audit log to database. Saving to fallback memory.", err.message);
    global.mockAuditLogsStore.unshift({
      _id: `mock-log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...logData
    });
  }
};
