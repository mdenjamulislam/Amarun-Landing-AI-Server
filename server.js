const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const env = require('./src/config/env');
const logger = require('./src/utils/logger');
const apiRoutes = require('./src/routes');
const errorHandler = require('./src/middleware/errorHandler');
const { apiLimiter } = require('./src/middleware/rateLimiter');

const app = express();
const port = env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
    logger.info(`${req.method} ${req.url}`);
    next();
});

// Apply rate limiter to all API routes
app.use('/api', apiLimiter, apiRoutes);


app.use('/api/login', require('./src/routes/authRoutes'));

// Health check endpoint
app.get('/', (req, res) => {
    res.status(200).send('Amarun Landing AI Backend is running');
});


// Handle undefined routes
app.use((req, res, next) => {
    res.status(404).json({ success: false, message: 'Route Not Found' });
});

// Global Error Handler
app.use(errorHandler);

app.listen(port, () => {
    logger.info(`Server is running in ${env.NODE_ENV} mode on port ${port}`);
});

module.exports = app;
