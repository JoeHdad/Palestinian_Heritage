import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'
import { selectIsAuthenticated, selectAuthLoading } from '../store/slices/authSlice'

const PrivateRoute = ({ children, requiredRole }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const loading = useSelector(selectAuthLoading)
  const location = useLocation()

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  // If not authenticated, redirect to login with return URL
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // If role is required, check user role
  if (requiredRole) {
    const user = useSelector(state => state.auth.user)
    const userGroups = user?.groups || []

    // Check if user has required role
    const hasRequiredRole = userGroups.some(group => {
      if (requiredRole === 'admin') return group.name === 'Admin'
      if (requiredRole === 'moderator') return ['Admin', 'Moderator'].includes(group.name)
      if (requiredRole === 'user') return ['Admin', 'Moderator', 'Regular User'].includes(group.name)
      return false
    })

    if (!hasRequiredRole) {
      // Redirect to unauthorized page or home
      return <Navigate to="/" replace />
    }
  }

  // User is authenticated and has required role, render children
  return children
}

export default PrivateRoute