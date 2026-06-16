const express = require('express');
const router = express.Router();
const careerController = require('../controllers/careerController');

router.get('/roadmap', careerController.getRoadmap);

module.exports = router;