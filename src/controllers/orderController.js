const orderService = require('../services/orderService');

const createOrder = async (req, res) => {
    const order = await orderService.createOrder(req.body);
    res.status(201).json({ success: true, data: order });
};

const getOrders = async (req, res) => {
    const teamId = req.query.team_id;
    const orders = await orderService.getOrdersByUserId(req.user.id, teamId);
    res.status(200).json({ success: true, data: orders });
};

const updateOrderStatus = async (req, res) => {
    const { status } = req.body;
    const order = await orderService.updateOrderStatus(req.params.id, { order_status: status });
    res.status(200).json({ success: true, data: order });
};

const exportOrders = async (req, res) => {
    const teamId = req.query.team_id;
    const orders = await orderService.getOrdersByUserId(req.user.id, teamId);

    // Format to CSV Logic here (mocked for brevity)
    const csvContent = "id,customer_name,phone,amount,status\n" +
        orders.map(o => `${o.id},${o.customer_name},${o.phone},${o.total_amount},${o.order_status}`).join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=\"orders.csv\"');
    res.status(200).send(csvContent);
};

module.exports = {
    createOrder,
    getOrders,
    updateOrderStatus,
    exportOrders
};
