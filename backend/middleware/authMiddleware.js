const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    try {
        // 🔥 Token aayega Authorization header me
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: "Access denied. No token provided" });
        }

        // 🔹 Token extract
        const token = authHeader.split(' ')[1];

        // 🔹 Token verify
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded; 
        next(); 
    } catch (error) {
        res.status(401).json({ message: "Invalid or expired token", error: error.message });
    }
};

module.exports = verifyToken;
