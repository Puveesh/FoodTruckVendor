import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach Authorization Bearer token to all requests if present in localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor for Unauthorized Sessions
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('role');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/') {
        window.location.href = '/login?expired=true';
      }
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const loginApi = async (credentials) => {
  const response = await api.post('/login', credentials);
  return response.data;
};

export const registerApi = async (userData) => {
  const response = await api.post('/register', userData);
  return response.data;
};

// Vendor APIs
export const addVendorApi = async (vendorData) => {
  const response = await api.post('/vendors', vendorData);
  return response.data;
};

export const getAllVendorsApi = async () => {
  const response = await api.get('/vendors');
  return response.data;
};

export const updateVendorApi = async (id, vendorData) => {
  const response = await api.put(`/vendors/${id}`, vendorData);
  return response.data;
};

// Application APIs
export const getMyApplicationsApi = async () => {
  const response = await api.get('/applications/my-applications');
  return response.data;
};

export const getApplicationByIdApi = async (id) => {
  const response = await api.get(`/applications/${id}`);
  return response.data;
};

export const createApplicationApi = async (appData) => {
  const response = await api.post('/applications', appData);
  return response.data;
};

export const getAllApplicationsApi = async () => {
  const response = await api.get('/applications');
  return response.data;
};

export const updateApplicationApi = async (id, appData) => {
  const response = await api.put(`/applications/${id}`, appData);
  return response.data;
};

// Document APIs
export const uploadDocumentApi = async (docData) => {
  const response = await api.post('/documents', docData);
  return response.data;
};

export const getAllDocumentsApi = async () => {
  const response = await api.get('/documents');
  return response.data;
};

// Review APIs
export const getAllReviewsApi = async () => {
  const response = await api.get('/reviews');
  return response.data;
};

export const approveReviewApi = async (id) => {
  const response = await api.put(`/reviews/${id}/approve`);
  return response.data;
};

export const rejectReviewApi = async (id, comments) => {
  const response = await api.put(`/reviews/${id}/reject`, null, {
    params: { comments },
  });
  return response.data;
};

// Inspection APIs
export const getAllInspectionsApi = async () => {
  const response = await api.get('/inspections');
  return response.data;
};

export const createInspectionApi = async (inspectionData) => {
  const response = await api.post('/inspections', inspectionData);
  return response.data;
};

export const passInspectionApi = async (id) => {
  const response = await api.put(`/inspections/${id}/pass`);
  return response.data;
};

export const failInspectionApi = async (id, remarks) => {
  const response = await api.put(`/inspections/${id}/fail`, null, {
    params: { remarks },
  });
  return response.data;
};

// Notification APIs
export const getAllNotificationsApi = async () => {
  const response = await api.get('/notifications');
  return response.data;
};

export const markNotificationAsReadApi = async (id) => {
  const response = await api.put(`/notifications/${id}/read`);
  return response.data;
};

// Admin & User Management APIs
export const getAllUsersApi = async () => {
  const response = await api.get('/admin/users');
  return response.data;
};

export const deleteUserApi = async (id) => {
  const response = await api.delete(`/admin/users/${id}`);
  return response.data;
};

export const getDashboardStatsApi = async () => {
  const response = await api.get('/dashboard');
  return response.data;
};

export const getSummaryReportApi = async () => {
  const response = await api.get('/reports/summary');
  return response.data;
};

export const getStatusReportApi = async () => {
  const response = await api.get('/reports/status');
  return response.data;
};

// Role Helper
export const formatRole = (role) => {
  if (!role) return '';
  const clean = role.toUpperCase().replace('ROLE_', '');
  switch (clean) {
    case 'VENDOR': return 'Vendor';
    case 'ADMIN': return 'Admin';
    case 'REVIEWER': return 'Reviewer';
    case 'INSPECTOR': return 'Inspector';
    case 'SUPER_ADMIN': return 'Super Admin';
    default: return clean;
  }
};

export default api;
