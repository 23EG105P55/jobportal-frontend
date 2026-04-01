import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import JobCard from '../components/JobCard'
import { jobService } from '../services/jobService'

export default function Jobs() {
  const [searchParams] = useSearchParams()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '')
  const [location, setLocation] = useState('')
  const [jobType, setJobType] = useState('')

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const params = {}
      if (keyword) params.keyword = keyword
      if (location) params.location = location
      if (jobType) params.jobType = jobType
      const res = await jobService.getAll(params)
      setJobs(res.data)
    } catch { setJobs([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchJobs() }, [])

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Browse All Jobs</h1>
          <p>Find the perfect opportunity that matches your skills</p>
        </div>
      </div>
      <div className="filters-bar">
        <form onSubmit={e => { e.preventDefault(); fetchJobs() }}
          style={{ display: 'flex', gap: '1rem', flex: 1, flexWrap: 'wrap', alignItems: 'center' }}>
          <input className="form-control" style={{ flex: 1, minWidth: 200 }}
            placeholder="🔍 Search by keyword..." value={keyword} onChange={e => setKeyword(e.target.value)} />
          <input className="form-control" style={{ flex: 1, minWidth: 150 }}
            placeholder="📍 Location" value={location} onChange={e => setLocation(e.target.value)} />
          <select className="filter-select" value={jobType} onChange={e => setJobType(e.target.value)}>
            <option value="">All Types</option>
            <option value="FULL_TIME">Full Time</option>
            <option value="PART_TIME">Part Time</option>
            <option value="CONTRACT">Contract</option>
            <option value="INTERNSHIP">Internship</option>
            <option value="REMOTE">Remote</option>
          </select>
          <button type="submit" className="btn btn-primary">Search</button>
          <button type="button" className="btn btn-outline"
            onClick={() => { setKeyword(''); setLocation(''); setJobType(''); setTimeout(fetchJobs, 0) }}>
            Clear
          </button>
        </form>
      </div>
      <div className="container section">
        {loading ? <div className="loading">Loading jobs...</div>
          : !jobs.length ? <div className="empty-state"><h3>No jobs found</h3><p>Try adjusting your filters</p></div>
          : (
            <>
              <p style={{ color: 'var(--gray-500)', marginBottom: '1rem' }}>{jobs.length} job{jobs.length !== 1 ? 's' : ''} found</p>
              <div className="jobs-grid">{jobs.map(job => <JobCard key={job.id} job={job} />)}</div>
            </>
          )}
      </div>
    </div>
  )
}