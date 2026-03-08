const { z } = require('zod');
const dotenv = require('dotenv');

dotenv.config();

const envSchema = z.object({
    PORT: z.string().default('5000'),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),

    SUPABASE_URL: z.string().url(),
    SUPABASE_ANON_KEY: z.string(),
    SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),

    OPENAI_API_KEY: z.string().optional(),
    GEMINI_API_KEY: z.string().optional(),
    CLAUDE_API_KEY: z.string().optional(),
    OPENROUTER_API_KEY: z.string().optional(),

    BKASH_APP_KEY: z.string().optional(),
    BKASH_APP_SECRET: z.string().optional(),
    BKASH_USERNAME: z.string().optional(),
    BKASH_PASSWORD: z.string().optional(),

    NAGAD_MERCHANT_ID: z.string().optional(),
    NAGAD_MERCHANT_NUMBER: z.string().optional(),
    NAGAD_PUBLIC_KEY: z.string().optional(),
    NAGAD_PRIVATE_KEY: z.string().optional(),

    JWT_SECRET: z.string().default('fallback_secret_change_me_in_production'),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error('❌ Invalid environment variables:', _env.error.format());
    process.exit(1);
}

module.exports = _env.data;
