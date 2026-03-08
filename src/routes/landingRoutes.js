const express = require('express');
const router = express.Router();
const landingController = require('../controllers/landingController');
const asyncWrapper = require('../utils/asyncWrapper');
const { protectRoute } = require('../middleware/authMiddleware');

router.use(protectRoute);

router.post('/', asyncWrapper(landingController.createLanding));
router.get('/', asyncWrapper(landingController.getLandings));
router.get('/:id', asyncWrapper(landingController.getLandingById));
router.put('/:id', asyncWrapper(landingController.updateLanding));
router.delete('/:id', asyncWrapper(landingController.deleteLanding));

router.post('/publish', asyncWrapper(landingController.publishLanding));

module.exports = router;
