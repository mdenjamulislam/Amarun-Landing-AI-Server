const openai = require('./providers/openai');
const gemini = require('./providers/gemini');
const claude = require('./providers/claude');
const openrouter = require('./providers/openrouter');
const { selectProvider } = require('./modelRouter');
const logger = require('../utils/logger');
const supabase = require('../config/supabaseClient');

const providers = {
    openai,
    gemini,
    claude,
    openrouter,
};

/**
 * Handles the logic of routing a prompt to the correct provider, including fallback handling and logging.
 */
const generateContent = async ({ prompt, language, planType, userId, teamId }) => {
    let { provider: primaryProviderName, model: primaryModelName } = selectProvider(planType, 'landing_page', language);
    let providerToUse = providers[primaryProviderName];
    let modelToUse = primaryModelName;

    logger.info(`Orchestrator selected: ${primaryProviderName} | Model: ${primaryModelName}`);

    let result = await providerToUse.generateLandingPage(prompt, '', modelToUse);

    // Fallback Logic
    if (!result.success) {
        logger.warn(`Primary provider ${primaryProviderName} failed. Attempting fallback...`);
        // Fallback to OpenRouter as standard
        const fallbackResult = await providers.openrouter.generateLandingPage(prompt, '', 'meta-llama/llama-3-70b-instruct');

        if (!fallbackResult.success) {
            logger.error('All AI providers failed.');
            throw new Error('AI Generation completely failed.');
        }

        result = fallbackResult;
    }

    // Log generation to DB for analytics & quotas
    await logGeneration({
        userId,
        teamId,
        prompt,
        response: result.content,
        provider: result.success ? primaryProviderName : 'openrouter_fallback',
        modelName: result.modelName,
        tokensUsed: result.tokensUsed,
        responseTime: result.responseTime
    });

    return {
        content: result.content,
        tokens_used: result.tokensUsed,
        model_name: result.modelName,
        response_time: result.responseTime
    };
};

const logGeneration = async ({ userId, teamId, prompt, response, provider, modelName, tokensUsed, responseTime }) => {
    try {
        await supabase.from('ai_generations').insert([{
            user_id: userId,
            team_id: teamId,
            prompt: { text: prompt },
            response: response,
            provider,
            model_name: modelName,
            tokens_used: tokensUsed,
            response_time_ms: responseTime
        }]);
    } catch (err) {
        logger.error('Failed to log AI generation', { err: err.message });
    }
};

module.exports = {
    generateContent
};
