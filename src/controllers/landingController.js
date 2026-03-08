const landingService = require('../services/landingService');

const createLanding = async (req, res) => {
    const page = await landingService.createLandingPage(req.body, req.user);
    res.status(201).json({ success: true, data: page });
};

const getLandings = async (req, res) => {
    const teamId = req.query.team_id;
    const pages = await landingService.getLandingPages(req.user.id, teamId);
    res.status(200).json({ success: true, data: pages });
};

const getLandingById = async (req, res) => {
    const page = await landingService.getLandingPageById(req.params.id);
    res.status(200).json({ success: true, data: page });
};

const updateLanding = async (req, res) => {
    const page = await landingService.updateLandingPage(req.params.id, req.body);
    res.status(200).json({ success: true, data: page });
};

const deleteLanding = async (req, res) => {
    await landingService.deleteLandingPage(req.params.id);
    res.status(200).json({ success: true, message: 'Landing page deleted successfully' });
};

const publishLanding = async (req, res) => {
    // Logic to mark as published and maybe trigger static build or caching
    const page = await landingService.updateLandingPage(req.body.id, { status: 'published' });
    res.status(200).json({ success: true, data: page, message: 'Published successfully' });
};

module.exports = {
    createLanding,
    getLandings,
    getLandingById,
    updateLanding,
    deleteLanding,
    publishLanding
};
