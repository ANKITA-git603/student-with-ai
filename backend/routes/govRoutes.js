const express = require('express');
const router = express.Router();
const govController = require('../controllers/govController');

router.get('/analytics', govController.getAnalytics);
router.get('/schools', govController.getSchools);
router.post('/schools/approve', govController.approveSchool);
router.get('/scholarships', govController.getScholarships);
router.post('/scholarships/approve', govController.approveScholarship);
router.get('/purchases', govController.getPurchases);

module.exports = router;
