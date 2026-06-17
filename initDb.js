const { query } = require('./db');

const createTables = async () => {
    const sql = `
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(150) UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            role VARCHAR(20) DEFAULT 'listener', -- 'listener' or 'artist'
            wallet_balance DECIMAL(10, 2) DEFAULT 0.00,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS tracks (
            id SERIAL PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            artist_id INT REFERENCES users(id) ON DELETE CASCADE,
            s3_raw_url TEXT NOT NULL,
            cdn_stream_url TEXT,
            stream_count INT DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    try {
        console.log('Connecting to AWS RDS to create tables... ⏳');
        await query(sql);
        console.log('Tables "users" and "tracks" successfully created in AWS! 🎉');
        process.exit(0);
    } catch (err) {
        console.error('Error creating tables:', err);
        process.exit(1);
    }
};

createTables();