import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFetch } from '../hooks/UseFetch'
import JobCard from '../components/JobCard'

export default function Home() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const { data: jobs, loading } = useFetch('/jobs')

  return (
    <div>
      <section className="hero">
        <h1>Find Your <span>Dream Job</span> Today</h1>
        <p>Thousands of opportunities waiting for talented professionals like you.</p>
        <form className="hero-search" onSubmit={e => { e.preventDefault(); navigate(`/jobs?keyword=${search}`) }}>
          <input placeholder="Job title, skills or company..." value={search} onChange={e => setSearch(e.target.value)} />
          <button type="submit" className="btn btn-primary btn-lg">Search Jobs</button>
        </form>
      </section>

      <div className="stats-bar">
        <div className="stat-item"><div className="number">{jobs?.length || 0}+</div><div className="label">Active Jobs</div></div>
        <div className="stat-item"><div className="number">500+</div><div className="label">Companies</div></div>
        <div className="stat-item"><div className="number">10K+</div><div className="label">Job Seekers</div></div>
        <div className="stat-item"><div className="number">95%</div><div className="label">Success Rate</div></div>
      </div>

      <div className="container section">
        <h2 className="section-title">🔥 Featured Jobs</h2>
        {loading ? (
          <div className="loading">Loading jobs...</div>
        ) : !jobs?.length ? (
          <div className="empty-state"><h3>No jobs posted yet</h3><p>Check back soon!</p></div>
        ) : (
          <>
            <div className="jobs-grid">
              {jobs.slice(0, 6).map(job => <JobCard key={job.id} job={job} />)}
            </div>
            {jobs.length > 6 && (
              <div className="text-center mt-4">
                <button className="btn btn-outline btn-lg" onClick={() => navigate('/jobs')}>
                  View All Jobs →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}