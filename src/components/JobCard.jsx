import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const typeColors = {
  FULL_TIME: 'badge-blue', PART_TIME: 'badge-yellow',
  CONTRACT: 'badge-gray', INTERNSHIP: 'badge-green', REMOTE: 'badge-blue'
}

export default function JobCard({ job }) {
  const navigate = useNavigate()
  const { user } = useAuth()

  const timeAgo = (d) => {
    const days = Math.floor((Date.now() - new Date(d)) / 86400000)
    if (days === 0) return 'Today'
    if (days === 1) return 'Yesterday'
    return `${days} days ago`
  }

  return (
    <div className="job-card" onClick={() => navigate(`/apply/${job.id}`)}>
      <div className="job-card-header">
        <div>
          <div className="job-title">{job.title}</div>
          <div className="company-name">{job.company}</div>
        </div>
        {job.jobType && (
          <span className={`badge ${typeColors[job.jobType] || 'badge-gray'}`}>
            {job.jobType.replace('_', ' ')}
          </span>
        )}
      </div>
      <div className="job-meta">
        <span>📍 {job.location}</span>
        {job.salary && <span>💰 {job.salary}</span>}
        <span>🕐 {timeAgo(job.createdAt)}</span>
        {job.applicationCount > 0 && <span>👥 {job.applicationCount} applicants</span>}
      </div>
      <p className="job-description">{job.description}</p>
      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
        {user?.role === 'JOBSEEKER' && (
          <button className="btn btn-primary btn-sm"
            onClick={e => { e.stopPropagation(); navigate(`/apply/${job.id}`) }}>
            Apply Now
          </button>
        )}
      </div>
    </div>
  )
}