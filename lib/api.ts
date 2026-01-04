import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('admin_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('admin_token')
      window.location.href = '/admin/login'
    }
    return Promise.reject(error)
  }
)

// API functions
export const donorAPI = {
  getAll: (params?: any) => api.get('/donors', { params }),
  getById: (id: string) => api.get(`/donors/${id}`),
  register: (data: any) => api.post('/donors/register', data),
  updateAvailability: (id: string, available: boolean) => 
    api.patch(`/donors/${id}/availability`, { available }),
  recordDonation: (id: string) => api.post(`/donors/${id}/donation`),
  search: (bloodGroup: string, params?: any) => 
    api.get(`/donors/search/${bloodGroup}`, { params }),
}

export const requestAPI = {
  create: (data: any) => api.post('/requests', data),
  getAll: (params?: any) => api.get('/requests', { params }),
  getById: (id: string) => api.get(`/requests/${id}`),
  updateStatus: (id: string, status: string, adminNotes?: string) =>
    api.patch(`/requests/${id}/status`, { status, adminNotes }),
  matchDonors: (id: string) => api.post(`/requests/${id}/match-donors`),
  fulfill: (id: string, data: any) => api.post(`/requests/${id}/fulfill`, data),
  getUrgent: () => api.get('/requests/urgent/list'),
}

export const contactAPI = {
  submit: (data: any) => api.post('/contact', data),
  getAll: (params?: any) => api.get('/contact', { params }),
  getById: (id: string) => api.get(`/contact/${id}`),
  updateStatus: (id: string, status: string, adminNotes?: string) =>
    api.patch(`/contact/${id}/status`, { status, adminNotes }),
  getStats: () => api.get('/contact/stats/summary'),
}

export const statsAPI = {
  getOverall: () => api.get('/stats'),
  getBloodGroups: () => api.get('/stats/blood-groups'),
  getAreas: () => api.get('/stats/areas'),
  getMonthly: (year?: number) => api.get('/stats/monthly', { params: { year } }),
  getRecentActivities: () => api.get('/stats/recent-activities'),
  getTopDonors: () => api.get('/stats/top-donors'),
  getDashboard: () => api.get('/stats/dashboard'),
}

export const adminAPI = {
  login: (email: string, password: string) => 
    api.post('/admin/login', { email, password }),
  getDashboard: () => api.get('/admin/dashboard'),
  getDonors: (params?: any) => api.get('/admin/donors', { params }),
  updateDonor: (id: string, data: any) => api.patch(`/admin/donors/${id}`, data),
  getRequests: (params?: any) => api.get('/admin/requests', { params }),
  getContacts: (params?: any) => api.get('/admin/contacts', { params }),
  bulkUpdateDonors: (donorIds: string[], updateData: any) =>
    api.post('/admin/bulk-update-donors', { donorIds, updateData }),
  exportData: (type: 'donors' | 'requests' | 'contacts') =>
    api.get(`/admin/export/${type}`),
}

export default api