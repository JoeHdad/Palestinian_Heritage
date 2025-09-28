import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import RegistrationForm from '../components/RegistrationForm'
import { selectIsAuthenticated } from '../store/slices/authSlice'

const RegisterPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const isAuthenticated = useSelector(selectIsAuthenticated)

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || '/'
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, navigate, location])

  const handleRegisterSuccess = (user) => {
    const from = location.state?.from?.pathname || '/'
    navigate(from, { replace: true })
  }

  const handleSwitchToLogin = () => {
    navigate('/login', { state: location.state })
  }

  if (isAuthenticated) {
    return null // Will redirect
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <RegistrationForm
          onSuccess={handleRegisterSuccess}
          onSwitchToLogin={handleSwitchToLogin}
        />
      </div>
    </div>
  )
}

export default RegisterPage