const express = require('express');
const router = express.Router();
const trackController = require('../controllers/trackController');
const authMiddleware = require('../middleware/authMiddleware');

// POST /api/tracks - Protected (requires a valid JWT token)
router.post('/', authMiddleware, trackController.createTrack);

// GET /api/tracks - Public (anyone can view/stream music)
router.get('/', trackController.getAllTracks);

module.exports = router;