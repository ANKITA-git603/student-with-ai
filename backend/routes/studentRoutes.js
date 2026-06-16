const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/analytics', studentController.getAnalytics);
router.get('/schedule', studentController.getSchedule);
router.put('/schedule/optimize', studentController.optimizeSchedule);
router.put('/institution', protect, studentController.updateInstitution);

module.exports = router;
