const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const asyncWrapper = require('../utils/asyncWrapper');
const { protectRoute } = require('../middleware/authMiddleware');

router.post('/', asyncWrapper(orderController.createOrder)); // Public route (customers placing orders)

// Protected routes (dashboard)
router.use(protectRoute);
router.get('/', asyncWrapper(orderController.getOrders));
router.put('/:id/status', asyncWrapper(orderController.updateOrderStatus));
router.get('/export', asyncWrapper(orderController.exportOrders));

module.exports = router;
