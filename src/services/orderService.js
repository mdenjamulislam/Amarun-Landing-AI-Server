const supabase = require('../config/supabaseClient');

const createOrder = async (orderData) => {
    const { data: order, error } = await supabase
        .from('orders')
        .insert([orderData])
        .select()
        .single();

    if (error) throw error;
    return order;
};

const getOrdersByUserId = async (userId, teamId) => {
    // To get orders, we need to join with landing_pages to ensure user owns the landing page
    let query = supabase
        .from('orders')
        .select(`
      *,
      landing_pages!inner(id, user_id, team_id, product_name)
    `);

    if (teamId) {
        query = query.eq('landing_pages.team_id', teamId);
    } else {
        query = query.eq('landing_pages.user_id', userId);
    }

    const { data, error } = await query;
    if (error) throw error;

    // Flatten response
    return data.map(order => ({
        ...order,
        product_name: order.landing_pages.product_name,
        landing_pages: undefined
    }));
};

const updateOrderStatus = async (orderId, statusData) => {
    const { data, error } = await supabase
        .from('orders')
        .update(statusData)
        .eq('id', orderId)
        .select()
        .single();

    if (error) throw error;
    return data;
};

module.exports = {
    createOrder,
    getOrdersByUserId,
    updateOrderStatus
};
