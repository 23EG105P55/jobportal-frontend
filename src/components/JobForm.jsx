import { useState } from 'react'

export default function JobForm({ onSubmit, loading, initial = {} }) {
  const [form, setForm] = useState({
    title: initial.title || '', company: initial.company || '',
    location: initial.location || '', salary: initial.salary || '',
    jobType: initial.jobType || 'FULL_TIME', description: initial.description || '',
    requirements: initial.requirements || '',
    deadline: initial.deadline ? initial.deadline.substring(0, 10) : '',
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit({ ...form, deadline: form.deadline ? new Date(form.deadline).toISOString() : null }) }}>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Job Title *</label>
          <input className="form-control" required value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Senior React Developer" />
        </div>
        <div className="form-group">
          <label className="form-label">Company *</label>
          <input className="form-control" required value={form.company} onChange={e => set('company', e.target.value)} placeholder="Company name" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Location *</label>
          <input className="form-control" required value={form.location} onChange={e => set('location', e.target.value)} placeholder="e.g. Hyderabad / Remote" />
        </div>
        <div className="form-group">
          <label className="form-label">Salary</label>
          <input className="form-control" value={form.salary} onChange={e => set('salary', e.target.value)} placeholder="e.g. ₹8-12 LPA" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Job Type</label>
          <select className="form-control" value={form.jobType} onChange={e => set('jobType', e.target.value)}>
            <option value="FULL_TIME">Full Time</option>
            <option value="PART_TIME">Part Time</option>
            <option value="CONTRACT">Contract</option>
            <option value="INTERNSHIP">Internship</option>
            <option value="REMOTE">Remote</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Application Deadline</label>
          <input type="date" className="form-control" value={form.deadline} onChange={e => set('deadline', e.target.value)} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Job Description *</label>
        <textarea className="form-control" required rows={5} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe the role and responsibilities..." />
      </div>
      <div className="form-group">
        <label className="form-label">Requirements</label>
        <textarea className="form-control" rows={4} value={form.requirements} onChange={e => set('requirements', e.target.value)} placeholder="Skills, qualifications needed..." />
      </div>
      <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%' }}>
        {loading ? 'Posting...' : 'Post Job'}
      </button>
    </form>
  )
}