import axios from 'axios'

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:8001/api', // Updated to match running backend server on port 8001
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const originalRequest = error.config

    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response

      switch (status) {
        case 401:
          // Unauthorized - try to refresh token
          if (!originalRequest._retry) {
            originalRequest._retry = true

            const refreshToken = localStorage.getItem('refreshToken')
            if (refreshToken) {
              try {
                const refreshResponse = await api.post('/auth/token/refresh/', {
                  refresh: refreshToken
                })

                const newAccessToken = refreshResponse.data.access
                localStorage.setItem('accessToken', newAccessToken)

                // Update the authorization header
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

                // Retry the original request
                return api(originalRequest)
              } catch (refreshError) {
                // Refresh failed - redirect to login
                localStorage.removeItem('accessToken')
                localStorage.removeItem('refreshToken')
                window.location.href = '/login'
                return Promise.reject(refreshError)
              }
            } else {
              // No refresh token - redirect to login
              window.location.href = '/login'
            }
          }
          break
        case 403:
          // Forbidden
          console.error('Access forbidden')
          break
        case 404:
          // Not found
          console.error('Resource not found')
          break
        case 500:
          // Server error
          console.error('Server error')
          break
        default:
          console.error('API error:', data)
      }
    } else if (error.request) {
      // Network error
      console.error('Network error - please check your connection')
    } else {
      // Other error
      console.error('Request error:', error.message)
    }

    return Promise.reject(error)
  }
)

export default api