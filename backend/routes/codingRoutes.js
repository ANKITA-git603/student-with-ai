const express = require('express');
const router = express.Router();
const codingController = require('../controllers/codingController');

router.get('/challenges', codingController.getChallenges);
router.post('/run', codingController.runCode);
router.post('/mentor', codingController.getMentorFeedback);

module.exports = router;
