import api from './api'
export const jobService = {
  getAll: (params) => api.get('/jobs', { params }),
  getById: (id) => api.get(`/jobs/${id}`),
  create: (data) => api.post('/jobs/post', data),
  update: (id, data) => api.put(`/jobs/${id}`, data),
  close: (id) => api.patch(`/jobs/${id}/close`),
  delete: (id) => api.delete(`/jobs/${id}`),
  myJobs: () => api.get('/jobs/my'),
}