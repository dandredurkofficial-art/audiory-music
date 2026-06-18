const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Get token from the request header
    const token = req.header('Authorization');

    // Check if no token exists
    if (!token) {
        return res.status(401).json({ error: 'No token provided. Access denied.' });
    }

    try {
        // Verify the token using your secret key
        // Format expected: "Bearer <token>"
        const actualToken = token.startsWith('Bearer ') ? token.split(' ')[1] : token;
        
        const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
        
        // Attach the user identity payload directly to the request object
        req.user = decoded; 
        next(); // Move to the actual controller function
    } catch (error) {
        res.status(401).json({ error: 'Invalid token. Authorization failed.' });
    }
};