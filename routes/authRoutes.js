const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// This maps a POST request to music.audiory.site/api/auth/register
router.post('/register', authController.registerUser);

module.exports = router;

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser); // New login endpoint

module.exports = router;