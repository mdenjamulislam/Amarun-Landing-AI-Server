const { generateContent } = require('../ai/orchestrator');

const generateLandingPageContent = async (req, res) => {
    const { prompt, language = 'English', planType = 'free', teamId } = req.body;
    const userId = req.user.id;

    // Additional checks for subscription limits could go here
    // checkTokenQuota(userId)

    const result = await generateContent({ prompt, language, planType, userId, teamId });

    res.status(200).json({
        success: true,
        data: result
    });
};

const optimizeLandingPage = async (req, res) => {
    const { landingId, weakSection, currentContent } = req.body;

    // This would call orchestrator with a specific optimization prompt
    const result = await generateContent({
        prompt: `Rewrite this section to improve conversion rate: ${currentContent}`,
        language: 'English',
        planType: 'pro',
        userId: req.user.id
    });

    res.status(200).json({
        success: true,
        data: result
    });
};

module.exports = {
    generateLandingPageContent,
    optimizeLandingPage,
};
