const express = require('express');
const router = express.Router();
const interviewController = require('../controllers/interviewController');

router.get('/questions', interviewController.getQuestions);
router.post('/evaluate', interviewController.evaluateResponse);

module.exports = router;
