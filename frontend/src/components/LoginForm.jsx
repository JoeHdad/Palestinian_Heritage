import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginUser, clearError, selectAuthLoading, selectAuthError } from '../store/slices/authSlice'

const LoginForm = ({ onSuccess, onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isLoading = useSelector(selectAuthLoading)
  const authError = useSelector(selectAuthError)

  // Extract error message from authError object
  const getErrorMessage = (error) => {
    if (!error) return null
    if (typeof error === 'string') return error
    if (error.detail) return error.detail
    if (error.message) return error.message
    if (error.non_field_errors && error.non_field_errors.length > 0) return error.non_field_errors[0]
    if (error.username) return error.username
    if (error.password) return error.password
    return 'An error occurred during login'
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
    // Clear Redux error
    dispatch(clearError())
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault() // CRITICAL: Prevent default browser form submission (GET request)
    e.stopPropagation() // Prevent event bubbling

    console.log('🔄 LoginForm: Form submitted, preventing default GET request')
    console.log('📤 LoginForm: Will send POST request to /api/auth/login/ with body:', formData)

    if (!validateForm()) {
      console.log('❌ LoginForm: Form validation failed')
      return
    }

    setErrors({})
    console.log('✅ LoginForm: Form validation passed, dispatching Redux loginUser thunk')

    try {
      const result = await dispatch(loginUser(formData)).unwrap()
      console.log('🎉 LoginForm: Login successful! Response:', result)
      console.log('🏠 LoginForm: Navigating to home page')

      // Navigate to home page immediately after successful login
      navigate('/', { replace: true })

      // Call success callback if provided
      if (onSuccess) {
        onSuccess(result.user)
      }
    } catch (error) {
      console.error('💥 LoginForm: Login failed with error:', error)
      console.error('📋 LoginForm: Error response data:', error.response?.data)

      // Error is handled by Redux, but we can show form-specific errors
      if (error.username || error.password) {
        setErrors(error)
      }
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
        <p className="text-gray-600 mt-2">Sign in to your account</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
        noValidate
      >
        {(getErrorMessage(authError) || errors.general) && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {getErrorMessage(authError) || errors.general}
          </div>
        )}

        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.username ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your username"
            disabled={isLoading}
          />
          {errors.username && (
            <p className="mt-1 text-sm text-red-600">{errors.username}</p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter your password"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              disabled={isLoading}
            >
              {showPassword ? '🙈' : '👁️'}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="remember"
            name="remember"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            disabled={isLoading}
          />
          <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
            Remember me
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-600">
          Don't have an account?{' '}
          <button
            onClick={onSwitchToRegister}
            className="text-blue-600 hover:text-blue-800 font-medium"
            disabled={isLoading}
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  )
}

export default LoginForm