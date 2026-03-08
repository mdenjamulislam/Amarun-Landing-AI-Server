const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const landingRoutes = require('./landingRoutes');
const aiRoutes = require('./aiRoutes');
const orderRoutes = require('./orderRoutes');
const paymentRoutes = require('./paymentRoutes');
const analyticsRoutes = require('./analyticsRoutes');
const teamRoutes = require('./teamRoutes');

router.use('/auth', authRoutes);
router.use('/landing', landingRoutes);
router.use('/ai', aiRoutes);
router.use('/orders', orderRoutes);
router.use('/payment', paymentRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/team', teamRoutes);

module.exports = router;
