const jwt = require('jsonwebtoken');
const User = require('../models/user');

const protect = async (req, res, next) => {
    let token

    if (req.headers.authorisation && req.header.authorisation.startsWith('Bearer')) {
        try {
            token = req.header.authorisation.split(' ')[1];

            const decoded = jwt.verify(token, JWT_SECRET);

            req.user = await User.findById(decoded.id).select('-password');

            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, No token' });
    }
};

const admin = (req, res, next) => {
    if (req.user && req.user.role == 'admin') {
        next();
    } else {
        res.status(401).json({ message: "Not authorized as admin" });
    };
}

module.exports = { protect, admin };
