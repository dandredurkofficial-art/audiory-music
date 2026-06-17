const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// This maps a POST request to music.audiory.site/api/auth/register
router.post('/register', authController.registerUser);

module.exports = router;