import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

const leadService = {
  // Get all leads with search and filter parameters
  getLeads: async (token, params = {}) => {
    const response = await API.get('/leads', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params, // passing search/status query params
    });
    return response.data;
  },

  // Get lead by ID
  getLeadById: async (token, id) => {
    const response = await API.get(`/leads/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  // Create new lead
  createLead: async (token, leadData) => {
    const response = await API.post('/leads', leadData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  // Update existing lead
  updateLead: async (token, id, leadData) => {
    const response = await API.put(`/leads/${id}`, leadData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  // Delete lead
  deleteLead: async (token, id) => {
    const response = await API.delete(`/leads/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  // Get 5 most recent leads
  getRecentLeads: async (token) => {
    const response = await API.get('/leads/recent', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },
};

export default leadService;
