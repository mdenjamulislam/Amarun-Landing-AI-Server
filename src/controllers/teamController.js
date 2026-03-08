const supabase = require('../config/supabaseClient');
const logger = require('../utils/logger');

// POST /api/team
const createTeam = async (req, res) => {
    const { name } = req.body;

    const { data: team, error } = await supabase
        .from('teams')
        .insert([{ name, owner_id: req.user.id }])
        .select()
        .single();

    if (error) throw error;

    // Add creator as owner
    await supabase.from('team_members').insert([{
        team_id: team.id,
        user_id: req.user.id,
        role: 'owner'
    }]);

    res.status(201).json({ success: true, data: team });
};

// POST /api/team/invite
const inviteMember = async (req, res) => {
    const { team_id, email, role } = req.body;

    // Normally: check if user exists, if not generate invite link, etc.
    // MOCK: assuming user exists and adding them directly for MVP
    const { data: userToInvite, error: uError } = await supabase
        .from('users')
        .select('id')
        .eq('email', email)
        .single();

    if (uError || !userToInvite) {
        return res.status(404).json({ success: false, message: 'User not found to invite' });
    }

    const { data, error } = await supabase.from('team_members').insert([{
        team_id,
        user_id: userToInvite.id,
        role
    }]).select().single();

    if (error) throw error;

    res.status(200).json({ success: true, data, message: 'Invite sent/User added.' });
};

// GET /api/team/members
const getMembers = async (req, res) => {
    const { team_id } = req.query;

    const { data, error } = await supabase
        .from('team_members')
        .select(`
      id,
      role,
      users (id, name, email)
    `)
        .eq('team_id', team_id);

    if (error) throw error;

    res.status(200).json({ success: true, data });
};

// DELETE /api/team/member/:id
const removeMember = async (req, res) => {
    // member ID in team_members table
    const { error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', req.params.id);

    if (error) throw error;
    res.status(200).json({ success: true, message: 'Member removed' });
};

module.exports = {
    createTeam,
    inviteMember,
    getMembers,
    removeMember
};
