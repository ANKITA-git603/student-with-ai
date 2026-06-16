const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');

router.get('/data', resumeController.getResumeData);
router.post('/generate', resumeController.generateResume);

module.exports = router;
