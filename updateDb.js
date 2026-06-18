const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false // This tells AWS to allow the SSL connection without requiring a local certificate file
    }
});

const runUpdate = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS tracks (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                artist_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                audio_url TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log("Tracks table created successfully in AWS! 🎸");
    } catch (err) {
        console.error("Error creating table:", err);
    } finally {
        pool.end();
    }
};

runUpdate();