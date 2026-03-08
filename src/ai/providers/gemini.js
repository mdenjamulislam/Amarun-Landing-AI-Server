const env = require('../../config/env');

const generateLandingPage = async (prompt, systemInstruction = '', model = 'gemini-pro') => {
    const startTime = Date.now();
    try {
        // ⚠️ Mock implementation
        const responseTime = Date.now() - startTime;
        return {
            success: true,
            content: {
                headline: `Generated via ${model}`,
                subheadline: "Sample Subheadline by Gemini",
                heroBaseIdea: prompt,
                benefits: ["Creative", "Fast", "Smart"],
                cta: "Get Started",
            },
            tokensUsed: 120,
            modelName: model,
            responseTime,
        };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

module.exports = { generateLandingPage };
