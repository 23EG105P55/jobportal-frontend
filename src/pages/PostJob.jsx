import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import JobForm from '../components/JobForm'
import { jobService } from '../services/jobService'

export default function PostJob() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (data) => {
    setLoading(true); setError('')
    try {
      await jobService.create(data)
      setSuccess('Job posted successfully! Redirecting...')
      setTimeout(() => navigate('/jobs'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job.')
    } finally { setLoading(false) }
  }

  return (
    <div className="post-job-page">
      <div className="page-header" style={{ borderRadius: '12px 12px 0 0', marginBottom: 0 }}>
        <h1>📝 Post a New Job</h1>
        <p>Find the perfect candidate for your team</p>
      </div>
      <div className="apply-card" style={{ borderRadius: '0 0 12px 12px' }}>
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <JobForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  )
}