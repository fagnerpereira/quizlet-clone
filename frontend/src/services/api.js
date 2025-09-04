import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Study Sets API
export const studySetsApi = {
  // Get all study sets
  getAll: (params = {}) => {
    const { search, subject, sort = 'newest', limit = 20 } = params;
    const queryParams = new URLSearchParams();
    
    if (search) queryParams.append('search', search);
    if (subject) queryParams.append('subject', subject);
    if (sort) queryParams.append('sort', sort);
    if (limit) queryParams.append('limit', limit.toString());
    
    return api.get(`/sets?${queryParams}`);
  },

  // Get study set by ID
  getById: (id) => api.get(`/sets/${id}`),

  // Create new study set
  create: (data) => api.post('/sets', data),

  // Update study set
  update: (id, data) => api.put(`/sets/${id}`, data),

  // Delete study set
  delete: (id) => api.delete(`/sets/${id}`),

  // Record study session
  recordSession: (id, sessionData) => api.post(`/sets/${id}/study`, sessionData),

  // Search study sets
  search: (query, filters = {}) => {
    const params = { search: query, ...filters };
    return studySetsApi.getAll(params);
  },
};

// Health check
export const healthCheck = () => api.get('/health');

// Generic API functions
export const apiRequest = {
  get: (url, config) => api.get(url, config),
  post: (url, data, config) => api.post(url, data, config),
  put: (url, data, config) => api.put(url, data, config),
  patch: (url, data, config) => api.patch(url, data, config),
  delete: (url, config) => api.delete(url, config),
};

export default api;
