const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const asyncWrapper = require('../utils/asyncWrapper');
const { protectRoute } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

router.use(protectRoute);

router.post('/', asyncWrapper(teamController.createTeam));

// Only owner or admin can invite/remove
router.post('/invite', requireRole('owner', 'hr', 'admin'), asyncWrapper(teamController.inviteMember));
router.delete('/member/:id', requireRole('owner', 'hr', 'admin'), asyncWrapper(teamController.removeMember));
router.get('/members', asyncWrapper(teamController.getMembers));

module.exports = router;
