const express = require('express');
const router = express.Router();
const erpController = require('../controllers/erpController');

router.get('/overview', erpController.getOverview);
router.get('/batches', erpController.getBatches);
router.post('/reminders', erpController.sendReminders);

module.exports = router;
