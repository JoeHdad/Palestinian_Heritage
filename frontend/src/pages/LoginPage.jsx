import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import LoginForm from '../components/LoginForm'
import { selectIsAuthenticated, selectUser } from '../store/slices/authSlice'

const LoginPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const user = useSelector(selectUser)

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const from = location.state?.from?.pathname || '/'
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, user, navigate, location])

  const handleLoginSuccess = (user) => {
    // Navigation is handled by useEffect when authentication state changes
    console.log('Login successful for user:', user)
  }

  const handleSwitchToRegister = () => {
    navigate('/register', { state: location.state })
  }

  if (isAuthenticated && user) {
    return null // Will redirect
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <LoginForm
          onSuccess={handleLoginSuccess}
          onSwitchToRegister={handleSwitchToRegister}
        />
      </div>
    </div>
  )
}

export default LoginPage