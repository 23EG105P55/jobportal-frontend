import { useState } from 'react'

export default function ApplyForm({ onSubmit, loading }) {
  const [coverLetter, setCoverLetter] = useState('')
  const [resume, setResume] = useState(null)

  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit(coverLetter, resume) }}>
      <div className="form-group">
        <label className="form-label">Cover Letter</label>
        <textarea className="form-control" rows={6} value={coverLetter}
          onChange={e => setCoverLetter(e.target.value)}
          placeholder="Tell the employer why you're a great fit..." />
      </div>
      <div className="form-group">
        <label className="form-label">Resume (PDF, DOC, DOCX — max 5MB)</label>
        <input type="file" className="form-control" accept=".pdf,.doc,.docx"
          onChange={e => setResume(e.target.files[0])} />
      </div>
      <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%' }}>
        {loading ? 'Submitting...' : '🚀 Submit Application'}
      </button>
    </form>
  )
}