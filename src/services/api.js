import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors (redirect to login)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Campaign APIs
export const campaignAPI = {
  create: (data) => api.post('/api/ai/campaign', data),
  getAll: () => api.get('/api/ai/campaign'),
  getById: (id) => api.get(`/api/ai/campaign/${id}`),
  update: (id, data) => api.put(`/api/ai/campaign/${id}`, data),
  delete: (id) => api.delete(`/api/ai/campaign/${id}`)
};

// Call APIs
export const callAPI = {
  trigger: (data) => api.post('/api/ai/call', data),
  getAll: (params) => api.get('/api/ai/call', { params }),
  getById: (id) => api.get(`/api/ai/call/${id}`),
  getLive: () => api.get('/api/ai/call/live/ongoing')
};

// Settings APIs
export const settingsAPI = {
  get: () => api.get('/api/ai/settings'),
  update: (data) => api.put('/api/ai/settings', data)
};

// Excel APIs
export const excelAPI = {
  exportCallLogs: () => api.get('/api/excel/export/call-logs', { responseType: 'blob' }),
  exportCampaigns: () => api.get('/api/excel/export/campaigns', { responseType: 'blob' }),
  importLeads: (formData) => api.post('/api/excel/import/leads', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  downloadTemplate: () => api.get('/api/excel/template/leads', { responseType: 'blob' })
};

// Auth APIs
export const authAPI = {
  login: (data) => api.post('/api/auth/login', data),
  signup: (data) => api.post('/api/auth/signup', data),
  getMe: () => api.get('/api/auth/me'),
  updateProfile: (data) => api.put('/api/auth/profile', data),
  changePassword: (data) => api.put('/api/auth/change-password', data),
  logout: () => api.post('/api/auth/logout')
};

export default api;
