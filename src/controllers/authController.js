const supabase = require('../config/supabaseClient');
const logger = require('../utils/logger');

// POST /api/auth/login
const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;

        res.status(200).json({
            success: true,
            data: {
                user: data.user,
                session: data.session,
            },
        });
    } catch (error) {
        logger.error('Login error', { error: error.message });
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
};

// POST /api/auth/register
const register = async (req, res) => {
    const { email, password, name } = req.body;

    try {
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { name },
            },
        });

        if (authError) throw authError;

        // Create a default team for this user
        if (authData.user) {
            const { data: teamData, error: teamError } = await supabase
                .from('teams')
                .insert([{ name: `${name}'s Team`, owner_id: authData.user.id }])
                .select()
                .single();

            if (!teamError && teamData) {
                await supabase.from('team_members').insert([{
                    team_id: teamData.id,
                    user_id: authData.user.id,
                    role: 'owner'
                }]);
            }
        }

        res.status(201).json({
            success: true,
            message: 'Registration successful. Check email for verification if enabled.',
            data: authData.user,
        });
    } catch (error) {
        logger.error('Registration error', { error: error.message });
        res.status(400).json({ success: false, message: error.message });
    }
};

module.exports = {
    login,
    register,
};
