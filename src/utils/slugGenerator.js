const slugify = require('slugify');
const supabase = require('../config/supabaseClient');

/**
 * Generates a unique slug for a landing page.
 * @param {string} title - The product/landing page title.
 * @returns {Promise<string>} - A unique slug.
 */
const generateUniqueSlug = async (title) => {
    let baseSlug = slugify(title, {
        lower: true,
        strict: true,
        remove: /[*+~.()'"!:@]/g,
    });

    if (!baseSlug) {
        baseSlug = `page-${Date.now()}`;
    }

    let slug = baseSlug;
    let counter = 1;
    let isUnique = false;

    while (!isUnique) {
        // Check if the slug exists in the database
        const { data, error } = await supabase
            .from('landing_pages')
            .select('id')
            .eq('slug', slug)
            .single();

        if (error && error.code === 'PGRST116') {
            // PGRST116 means zero rows returned (which is good, slug is unique)
            isUnique = true;
        } else {
            // Slug exists, append counter and try again
            slug = `${baseSlug}-${counter}`;
            counter++;
        }
    }

    return slug;
};

module.exports = {
    generateUniqueSlug,
};
