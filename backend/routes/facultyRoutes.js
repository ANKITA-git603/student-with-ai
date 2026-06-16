const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');

router.get('/overview', facultyController.getOverview);
router.get('/resources', facultyController.getResources);
router.post('/resources', facultyController.createResource);
router.post('/attendance', facultyController.submitAttendance);

module.exports = router;
