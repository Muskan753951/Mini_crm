import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

const aiService = {
  // Generate follow-up messages
  generateFollowUp: async (token, leadId) => {
    const response = await API.post(
      '/ai/followup',
      { leadId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  },
};

export default aiService;
