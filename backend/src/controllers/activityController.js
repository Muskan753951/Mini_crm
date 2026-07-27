import Activity from '../models/Activity.js';

// @desc    Get all activity logs
// @route   GET /api/activity
// @access  Private
export const getActivities = async (req, res) => {
  try {
    // Retrieve activities sorted by newest first and populate user/lead info
    const activities = await Activity.find()
      .populate('user', 'fullName email')
      .populate('lead', 'name company email')
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      data: activities,
    });
  } catch (error) {
    console.error('Get Activities Controller Error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving activity timeline',
    });
  }
};

// Internal helper function to log activities programmatically
// This is NOT exposed as an API endpoint directly
export const createActivity = async (leadId, userId, action, description) => {
  try {
    await Activity.create({
      lead: leadId || null,
      user: userId,
      action,
      description,
    });
    console.log(`[ACTIVITY LOGGED] Action: ${action} | User: ${userId}`);
  } catch (error) {
    // Catch silently to prevent main CRUD operations from crashing if logging fails
    console.error('Failed to log activity internally:', error.message);
  }
};
