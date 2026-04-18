const express = require('express');
const router = express.Router();
const { getUserData } = require('../controllers/userController');

// GET /api/user/:username
router.get('/user/:username', getUserData);

module.exports = router;
