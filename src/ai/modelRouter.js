/**
 * Determines the best AI provider and model based on plan type and content type.
 */
const selectProvider = (planType, contentType, language) => {
    // Logic could factor in performance history and current model quotas
    if (planType === 'agency' || planType === 'pro') {
        // Premium tier: use GPT-4 or Claude-3
        return { provider: 'openai', model: 'gpt-4o' };
    }

    // Free or basic tier: use cheaper models
    return { provider: 'gemini', model: 'gemini-1.5-pro' }; // or openrouter fallback
};

module.exports = { selectProvider };
