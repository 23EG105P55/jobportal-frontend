import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ApplyForm from '../components/ApplyForm'
import { applicationService } from '../services/applicationService'
import { useFetch } from '../hooks/UseFetch'

export default function ApplyJob() {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const { data: job, loading: jobLoading } = useFetch(`/jobs/${jobId}`, [jobId])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleApply = async (coverLetter, resume) => {
    setLoading(true); setError('')
    try {
      await applicationService.apply(jobId, coverLetter, resume)
      setSuccess('Application submitted successfully! 🎉')
      setTimeout(() => navigate('/jobs'), 2000)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application.')
    } finally { setLoading(false) }
  }

  if (jobLoading) return <div className="loading">Loading job details...</div>
  if (!job) return <div className="loading">Job not found.</div>

  return (
    <div className="apply-page">
      <div className="apply-card mb-2" style={{ background: 'var(--primary-light)', border: '1px solid #bfdbfe', marginBottom: '1rem' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{job.title}</div>
        <div style={{ color: 'var(--primary)', fontWeight: 500, marginTop: '0.25rem' }}>{job.company}</div>
        <div className="job-meta" style={{ marginTop: '0.5rem' }}>
          <span>📍 {job.location}</span>
          {job.salary && <span>💰 {job.salary}</span>}
          {job.jobType && <span>🕐 {job.jobType.replace('_', ' ')}</span>}
        </div>
        <hr className="divider" />
        <p style={{ fontSize: '0.9rem', color: 'var(--gray-700)', lineHeight: 1.7 }}>{job.description}</p>
        {job.requirements && (
          <>
            <h4 style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Requirements</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', lineHeight: 1.7 }}>{job.requirements}</p>
          </>
        )}
      </div>
      <div className="apply-card">
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 600 }}>📋 Your Application</h2>
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        {!success && <ApplyForm onSubmit={handleApply} loading={loading} />}
        <button className="btn btn-outline mt-2" style={{ width: '100%', marginTop: '1rem' }} onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>
    </div>
  )
}
