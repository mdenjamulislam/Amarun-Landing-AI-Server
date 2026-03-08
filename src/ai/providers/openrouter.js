const env = require('../../config/env');

const generateLandingPage = async (prompt, systemInstruction = '', model = 'meta-llama/llama-3-70b-instruct') => {
    const startTime = Date.now();
    try {
        // ⚠️ Mock implementation
        const responseTime = Date.now() - startTime;
        return {
            success: true,
            content: {
                headline: `Generated via ${model} (OpenRouter)`,
                subheadline: "Sample Subheadline by OpenRouter",
                heroBaseIdea: prompt,
                benefits: ["Open", "Flexible", "Fast"],
                cta: "Try Now",
            },
            tokensUsed: 110,
            modelName: model,
            responseTime,
        };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

module.exports = { generateLandingPage };
