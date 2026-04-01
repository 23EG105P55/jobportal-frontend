import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">💼 <span>Job</span>Portal</Link>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/jobs">Browse Jobs</Link></li>
        {user?.role === 'EMPLOYER' && <li><Link to="/post-job">Post a Job</Link></li>}
      </ul>
      <div className="navbar-actions">
        {user ? (
          <>
            <span style={{ color: 'var(--gray-600)', fontSize: '0.875rem' }}>
              Hi, {user.name?.split(' ')[0]}
            </span>
            <button className="btn btn-outline btn-sm" onClick={() => { logout(); navigate('/') }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  )
}