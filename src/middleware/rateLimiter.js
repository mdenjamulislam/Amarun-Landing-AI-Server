const rateLimit = require('express-rate-limit');

// General API rate limiter
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window`
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: 'Too many requests, please try again later.' },
});

// Strict rate limiter for AI generation endpoints
const aiGenerationLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 20, // Limit each IP to 20 AI generation requests per hour
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: 'AI generation limit reached for this hour.' },
});

module.exports = {
    apiLimiter,
    aiGenerationLimiter,
};
