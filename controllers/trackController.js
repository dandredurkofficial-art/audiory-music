const db = require('../db');

// 1. Add a new track (Protected)
exports.createTrack = async (req, res) => {
    const { title, audio_url } = req.body;
    
    // req.user was attached by our authMiddleware guard!
    const artist_id = req.user.id; 

    if (!title || !audio_url) {
        return res.status(400).json({ error: 'Please provide a track title and audio URL.' });
    }

    try {
        const newTrack = await db.query(
            'INSERT INTO tracks (title, artist_id, audio_url) VALUES ($1, $2, $3) RETURNING *',
            [title, artist_id, audio_url]
        );

        res.status(201).json({
            message: 'Track uploaded successfully! 🎵',
            track: newTrack.rows[0]
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error while adding track.' });
    }
};

// 2. Get all tracks (Public)
exports.getAllTracks = async (req, res) => {
    try {
        const tracks = await db.query('SELECT * FROM tracks ORDER BY created_at DESC');
        res.status(200).json(tracks.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error while fetching tracks.' });
    }
};