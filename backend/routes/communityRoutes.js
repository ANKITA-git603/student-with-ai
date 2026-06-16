const express = require('express');
const router = express.Router();
const communityController = require('../controllers/communityController');

router.get('/leaderboard', communityController.getLeaderboard);
router.get('/groups', communityController.getGroups);
router.post('/groups/join', communityController.joinGroup);
router.post('/groups', communityController.createGroup);

module.exports = router;
