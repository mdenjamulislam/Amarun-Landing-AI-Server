const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const asyncWrapper = require('../utils/asyncWrapper');
const { protectRoute } = require('../middleware/authMiddleware');
const { aiGenerationLimiter } = require('../middleware/rateLimiter');

router.use(protectRoute);

router.post('/generate-landing', aiGenerationLimiter, asyncWrapper(aiController.generateLandingPageContent));
router.post('/optimize', aiGenerationLimiter, asyncWrapper(aiController.optimizeLandingPage));

module.exports = router;
