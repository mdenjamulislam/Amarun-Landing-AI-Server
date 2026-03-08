const supabase = require('../config/supabaseClient');

const logEvent = async (eventData) => {
    const { data, error } = await supabase
        .from('analytics_events')
        .insert([eventData])
        .select()
        .single();

    if (error) throw error;
    return data;
};

const getEventSummary = async (landingId) => {
    // Simple summary logic. Ideally, we do group by in Postgres
    // For simplicity, fetching counts mapping.
    const { data: events, error } = await supabase
        .from('analytics_events')
        .select('event_type')
        .eq('landing_page_id', landingId);

    if (error) throw error;

    const summary = {
        page_view: 0,
        cta_click: 0,
        conversion: 0,
        scroll_depth: 0 // Avg calc could go here
    };

    events.forEach(e => {
        if (summary[e.event_type] !== undefined) {
            summary[e.event_type]++;
        }
    });

    // Calculate generic rates
    const cta_click_rate = summary.page_view ? (summary.cta_click / summary.page_view) * 100 : 0;
    const conversion_rate = summary.page_view ? (summary.conversion / summary.page_view) * 100 : 0;

    return { ...summary, cta_click_rate, conversion_rate };
};

module.exports = {
    logEvent,
    getEventSummary
};
