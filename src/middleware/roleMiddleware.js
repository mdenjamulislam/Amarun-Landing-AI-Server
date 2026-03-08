const supabase = require('../config/supabaseClient');

/**
 * Middleware to check user roles based on the `team_members` table or user table.
 * @param {...string} roles - Array of allowed roles (e.g., 'owner', 'admin')
 */
const requireRole = (...roles) => {
    return async (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ success: false, message: 'User not authenticated' });
        }

        try {
            // Check if user is a direct super admin if needed
            // Otherwise, we scope roles by the team they are trying to access
            const teamId = req.body.team_id || req.query.team_id || req.params.team_id;

            let hasRole = false;

            if (teamId) {
                // Check role in specific team
                const { data: member, error } = await supabase
                    .from('team_members')
                    .select('role')
                    .eq('team_id', teamId)
                    .eq('user_id', req.user.id)
                    .single();

                if (!error && member && roles.includes(member.role)) {
                    hasRole = true;
                    req.teamRole = member.role;
                }
            } else {
                // If no team context, maybe just check if they have at least one of these roles anywhere
                // Fallback for global agency access, etc.
                const { data: members, error } = await supabase
                    .from('team_members')
                    .select('role')
                    .eq('user_id', req.user.id);

                if (!error && members) {
                    hasRole = members.some((m) => roles.includes(m.role));
                }
            }

            if (!hasRole) {
                return res.status(403).json({ success: false, message: 'Forbidden: Insufficient role permissions' });
            }

            next();
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server error during role verification' });
        }
    };
};

module.exports = {
    requireRole,
};
