import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

const dashboardService = {
  // Fetch dashboard stats
  getDashboardStats: async (token) => {
    const response = await API.get('/dashboard', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  // Fetch weekly leads statistics (Mon-Sun)
  getWeeklyLeads: async (token) => {
    const response = await API.get('/dashboard/weekly-leads', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },
};

export default dashboardService;
