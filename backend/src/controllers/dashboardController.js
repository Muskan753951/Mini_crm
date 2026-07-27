import Lead from '../models/Lead.js';

// @desc    Get dashboard statistics
// @route   GET /api/dashboard
// @access  Private
export const getDashboardStats = async (req, res) => {
  try {
    // 1. Get total leads count
    const totalLeads = await Lead.countDocuments();

    // 2. Get new leads count
    const newLeads = await Lead.countDocuments({ status: 'New' });

    // 3. Get follow-ups scheduled for today
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const followUpsToday = await Lead.countDocuments({
      followUpDate: {
        $gte: startOfToday,
        $lte: endOfToday,
      },
    });

    // 4. Get closed deals count (leads with status 'Closed')
    const closedDeals = await Lead.countDocuments({ status: 'Closed' });

    return res.json({
      success: true,
      data: {
        totalLeads,
        newLeads,
        followUpsToday,
        closedDeals,
      },
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics',
    });
  }
};

// @desc    Get weekly leads statistics for current week (Mon-Sun)
// @route   GET /api/dashboard/weekly-leads
// @access  Private
export const getWeeklyLeads = async (req, res) => {
  try {
    const targetDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    // Get current date
    const today = new Date();
    const currentDay = today.getDay(); // 0 is Sunday, 1 is Monday, etc.
    
    // Calculate distance to Monday of the current week (Monday is day 1)
    const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay;
    
    const mondayDate = new Date(today);
    mondayDate.setDate(today.getDate() + distanceToMonday);
    
    const weeklyData = [];
    
    for (let i = 0; i < 7; i++) {
      const dayDate = new Date(mondayDate);
      dayDate.setDate(mondayDate.getDate() + i);
      
      const startOfDay = new Date(dayDate);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(dayDate);
      endOfDay.setHours(23, 59, 59, 999);
      
      const count = await Lead.countDocuments({
        createdAt: { $gte: startOfDay, $lte: endOfDay }
      });
      
      weeklyData.push({
        day: targetDays[i],
        count
      });
    }
    
    return res.json({
      success: true,
      data: weeklyData
    });
  } catch (error) {
    console.error('Error fetching weekly leads stats:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch weekly leads statistics'
    });
  }
};

