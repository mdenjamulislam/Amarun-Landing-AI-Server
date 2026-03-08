const supabase = require('../config/supabaseClient');
const { generateUniqueSlug } = require('../utils/slugGenerator');
const logger = require('../utils/logger');

const createLandingPage = async (data, user) => {
    const slug = await generateUniqueSlug(data.product_name);

    const { data: page, error } = await supabase
        .from('landing_pages')
        .insert([{
            ...data,
            user_id: user.id,
            slug
        }])
        .select()
        .single();

    if (error) throw error;
    return page;
};

const getLandingPages = async (userId, teamId) => {
    let query = supabase.from('landing_pages').select('*');

    if (teamId) {
        query = query.eq('team_id', teamId);
    } else {
        query = query.eq('user_id', userId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
};

const getLandingPageById = async (id) => {
    const { data, error } = await supabase
        .from('landing_pages')
        .select('*')
        .eq('id', id)
        .single();

    if (error) throw error;
    return data;
};

const updateLandingPage = async (id, data) => {
    const { data: page, error } = await supabase
        .from('landing_pages')
        .update(data)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return page;
};

const deleteLandingPage = async (id) => {
    const { error } = await supabase
        .from('landing_pages')
        .delete()
        .eq('id', id);

    if (error) throw error;
    return true;
};

module.exports = {
    createLandingPage,
    getLandingPages,
    getLandingPageById,
    updateLandingPage,
    deleteLandingPage,
};
