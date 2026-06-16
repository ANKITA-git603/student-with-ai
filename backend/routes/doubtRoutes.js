const express = require('express');
const router = express.Router();
const doubtController = require('../controllers/doubtController');

router.post('/solve', doubtController.solveDoubt);

module.exports = router;
