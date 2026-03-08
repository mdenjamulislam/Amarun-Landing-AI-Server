const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const asyncWrapper = require('../utils/asyncWrapper');

// Public routes for payment callbacks
router.post('/webhook', asyncWrapper(paymentController.handleWebhook));

// User actions (placing an order via landing page)
router.post('/bkash/initiate', asyncWrapper(paymentController.initiateBkash));
router.post('/nagad/initiate', asyncWrapper(paymentController.initiateNagad));

module.exports = router;
