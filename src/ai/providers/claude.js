const env = require('../../config/env');

const generateLandingPage = async (prompt, systemInstruction = '', model = 'claude-3-opus') => {
    const startTime = Date.now();
    try {
        // ⚠️ Mock implementation
        const responseTime = Date.now() - startTime;
        return {
            success: true,
            content: {
                headline: `Generated via ${model}`,
                subheadline: "Sample Subheadline by Claude",
                heroBaseIdea: prompt,
                benefits: ["Intelligent", "Eloquent", "Smart"],
                cta: "Discover More",
            },
            tokensUsed: 130,
            modelName: model,
            responseTime,
        };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

module.exports = { generateLandingPage };
