const paymentService = require('../services/paymentService');

const initiateBkash = async (req, res) => {
    const { orderId, amount } = req.body;
    const payment = await paymentService.initiateBkashPayment(orderId, amount);
    res.status(200).json({ success: true, data: payment });
};

const initiateNagad = async (req, res) => {
    const { orderId, amount } = req.body;
    const payment = await paymentService.initiateNagadPayment(orderId, amount);
    res.status(200).json({ success: true, data: payment });
};

const handleWebhook = async (req, res) => {
    const payload = req.body;
    const signature = req.headers['x-payment-signature'];

    if (!paymentService.verifyPaymentSignature(payload, signature)) {
        return res.status(400).json({ success: false, message: 'Invalid Signature' });
    }

    await paymentService.processWebhook(payload);
    res.status(200).json({ success: true, message: 'Webhook Processed' });
};

module.exports = {
    initiateBkash,
    initiateNagad,
    handleWebhook
};
