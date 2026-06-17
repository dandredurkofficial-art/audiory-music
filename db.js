const { Pool } = require('pg');
require('dotenv').config();

// The Pool object will use our .env credentials automatically later
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    // We add this so it works securely when we connect to AWS RDS later
    ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false
});

module.exports = {
    query: (text, params) => pool.query(text, params),
};