const supabase = require('../config/supabaseClient');
const logger = require('../utils/logger');

const initiateBkashPayment = async (orderId, amount) => {
    // MOCK: Bkash API Call
    logger.info(`Initiated bKash payment for order ${orderId} amount ${amount}`);

    const paymentData = {
        order_id: orderId,
        amount,
        status: 'initiated',
        gateway_response: { method: 'bkash', mock_url: 'https://bkash.mock/pay' }
    };

    const { data, error } = await supabase.from('payments').insert([paymentData]).select().single();
    if (error) throw error;

    return data;
};

const initiateNagadPayment = async (orderId, amount) => {
    logger.info(`Initiated Nagad payment for order ${orderId} amount ${amount}`);

    const paymentData = {
        order_id: orderId,
        amount,
        status: 'initiated',
        gateway_response: { method: 'nagad', mock_url: 'https://nagad.mock/pay' }
    };

    const { data, error } = await supabase.from('payments').insert([paymentData]).select().single();
    if (error) throw error;

    return data;
};

const verifyPaymentSignature = (payload, signature) => {
    // MOCK: Verify webhook signature from bkash/nagad
    return true;
};

const processWebhook = async (payload) => {
    const { order_id, status, trx_id } = payload;

    // Update Payment Record
    await supabase.from('payments').update({ status, trx_id }).eq('order_id', order_id);

    // Update Order Payment Status
    if (status === 'success') {
        await supabase.from('orders').update({ payment_status: 'paid' }).eq('id', order_id);
    } else if (status === 'failed') {
        await supabase.from('orders').update({ payment_status: 'failed' }).eq('id', order_id);
    }
};

module.exports = {
    initiateBkashPayment,
    initiateNagadPayment,
    verifyPaymentSignature,
    processWebhook
};
