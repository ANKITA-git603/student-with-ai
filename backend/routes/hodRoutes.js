const express = require('express');
const router = express.Router();
const hodController = require('../controllers/hodController');

router.get('/overview', hodController.getOverview);
router.get('/teachers', hodController.getTeachers);
router.get('/student-analytics', hodController.getStudentAnalytics);
router.get('/resources', hodController.getResources);

module.exports = router;
