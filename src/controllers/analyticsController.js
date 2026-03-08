const analyticsService = require('../services/analyticsService');

const logEvent = async (req, res) => {
    const { event_type, landing_page_id, metadata } = req.body;
    const event = await analyticsService.logEvent({ event_type, landing_page_id, metadata });
    res.status(201).json({ success: true, data: event });
};

const getEventSummary = async (req, res) => {
    const { landingId } = req.params;
    const summary = await analyticsService.getEventSummary(landingId);
    res.status(200).json({ success: true, data: summary });
};

module.exports = {
    logEvent,
    getEventSummary
};
