import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import PostJob from './pages/PostJob'
import ApplyJob from './pages/ApplyJob'
import Login from './pages/Login'
import Register from './pages/Register'

function PrivateRoute({ children, roles }) {
  const { user, token } = useAuth()
  if (!token) return <Navigate to="/login" />
  if (roles && !roles.includes(user?.role)) return <Navigate to="/" />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/post-job" element={
                <PrivateRoute roles={['EMPLOYER']}>
                  <PostJob />
                </PrivateRoute>
              } />
              <Route path="/apply/:jobId" element={
                <PrivateRoute roles={['JOBSEEKER']}>
                  <ApplyJob />
                </PrivateRoute>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}