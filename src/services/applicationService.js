import api from './api'
export const applicationService = {
  apply: (jobId, coverLetter, resume) => {
    const form = new FormData()
    form.append('jobId', jobId)
    if (coverLetter) form.append('coverLetter', coverLetter)
    if (resume) form.append('resume', resume)
    return api.post('/applications/apply', form, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  myApplications: () => api.get('/applications/my'),
  jobApplications: (jobId) => api.get(`/applications/job/${jobId}`),
  updateStatus: (id, status) => api.patch(`/applications/${id}/status`, { status }),
}