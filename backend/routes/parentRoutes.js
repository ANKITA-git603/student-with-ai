const express = require('express');
const router = express.Router();
const parentController = require('../controllers/parentController');

router.get('/dashboard', parentController.getDashboard);
router.get('/insights', parentController.getInsights);

module.exports = router;
