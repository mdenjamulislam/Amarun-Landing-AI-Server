const jwt = require('jsonwebtoken');
const supabase = require('../config/supabaseClient');
const logger = require('../utils/logger');
const env = require('../config/env');

/**
 * Protect routes by requiring a valid Supabase JWT token
 */
const protectRoute = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
    }

    try {
        // Verify using Supabase logic
        const { data: { user }, error } = await supabase.auth.getUser(token);

        if (error || !user) {
            return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
        }

        req.user = user;
        next();
    } catch (error) {
        logger.error('Auth middleware error', { error: error.message });
        res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
};

module.exports = {
    protectRoute,
};
