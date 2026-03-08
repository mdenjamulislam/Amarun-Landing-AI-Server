const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const asyncWrapper = require('../utils/asyncWrapper');
const { protectRoute } = require('../middleware/authMiddleware');

// Public route to log events (pixel/js snippet integration)
router.post('/event', asyncWrapper(analyticsController.logEvent));

// Protected route for dashboard metrics
router.use(protectRoute);
router.get('/summary/:landingId', asyncWrapper(analyticsController.getEventSummary));

module.exports = router;
