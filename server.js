const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import Routes
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Use Routes
app.use('/api/auth', authRoutes);

// Test Route
app.get('/', (req, res) => {
    res.send('Audiory Music Backend is Running! 🚀');
});

// Import routes
const authRoutes = require('./routes/authRoutes');
const trackRoutes = require('./routes/trackRoutes'); // 1. Add this line

// ... setup express middleware lines ...

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/tracks', trackRoutes); // 2. Add this line

// Start Server
app.listen(PORT, () => {
    console.log(`Server is blasting music on port ${PORT}`);
});