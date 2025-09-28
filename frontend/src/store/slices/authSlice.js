import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

// Async thunks for auth operations
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      console.log('🔄 Redux: Sending POST request to /auth/login/', credentials)
      const response = await api.post('/auth/login/', credentials)
      console.log('✅ Redux: Raw API response:', response)
      console.log('✅ Redux: Response status:', response.status)
      console.log('✅ Redux: Response data:', response.data)

      // FIX: Destructure access, refresh, and user directly from response.data
      const { access, refresh, user } = response.data
      // Re-create the tokens object to match the state structure
      const tokens = { access, refresh }

      console.log('✅ Redux: Extracted tokens:', tokens)
      console.log('✅ Redux: Extracted user:', user)

      // Store tokens in localStorage
      localStorage.setItem('accessToken', tokens.access)
      localStorage.setItem('refreshToken', tokens.refresh)

      return { user, tokens }
    } catch (error) {
      console.error('❌ Redux: Login API error:', error)
      console.error('❌ Redux: Error response:', error.response)
      console.error('❌ Redux: Error message:', error.message)
      return rejectWithValue(error.response?.data || 'Login failed')
    }
  }
)

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/register/', userData)
      // FIX: Destructure access, refresh, and user directly from response.data
      const { access, refresh, user } = response.data
      const tokens = { access, refresh } // Re-create the tokens object

      // Store tokens in localStorage
      localStorage.setItem('accessToken', tokens.access)
      localStorage.setItem('refreshToken', tokens.refresh)

      return { user, tokens }
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Registration failed')
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      const refreshToken = localStorage.getItem('refreshToken')
      if (refreshToken) {
        await api.post('/auth/logout/', { refresh_token: refreshToken })
      }

      // Clear tokens from localStorage
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')

      return null
    } catch (error) {
      // Even if logout fails on server, clear local tokens
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      return rejectWithValue(error.response?.data || 'Logout failed')
    }
  }
)

export const fetchUserProfile = createAsyncThunk(
  'auth/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/auth/profile/')
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch profile')
    }
  }
)

export const updateUserProfile = createAsyncThunk(
  'auth/updateProfile',
  async (profileData, { rejectWithValue }) => {
    try {
      const response = await api.put('/auth/profile/', profileData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to update profile')
    }
  }
)

export const refreshAccessToken = createAsyncThunk(
  'auth/refreshToken',
  async (_, { rejectWithValue }) => {
    try {
      const refreshToken = localStorage.getItem('refreshToken')
      if (!refreshToken) {
        throw new Error('No refresh token available')
      }

      const response = await api.post('/auth/token/refresh/', {
        refresh: refreshToken
      })

      const newAccessToken = response.data.access

      // Update access token in localStorage
      localStorage.setItem('accessToken', newAccessToken)

      return { accessToken: newAccessToken }
    } catch (error) {
      // If refresh fails, logout user
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      return rejectWithValue('Session expired. Please login again.')
    }
  }
)

export const initializeAuth = createAsyncThunk(
  'auth/initialize',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const accessToken = localStorage.getItem('accessToken')
      const refreshToken = localStorage.getItem('refreshToken')

      if (!accessToken || !refreshToken) {
        // No tokens, user is not authenticated
        return null
      }

      // Try to fetch user profile with current token
      try {
        const response = await api.get('/auth/profile/')
        return response.data
      } catch (error) {
        // If profile fetch fails, try to refresh token
        try {
          await dispatch(refreshAccessToken()).unwrap()
          // Retry profile fetch with new token
          const response = await api.get('/auth/profile/')
          return response.data
        } catch (refreshError) {
          // Both profile fetch and token refresh failed
          localStorage.removeItem('accessToken')
          localStorage.removeItem('refreshToken')
          return rejectWithValue('Session expired. Please login again.')
        }
      }
    } catch (error) {
      return rejectWithValue('Failed to initialize authentication')
    }
  }
)

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    tokens: {
      access: localStorage.getItem('accessToken'),
      refresh: localStorage.getItem('refreshToken')
    },
    isAuthenticated: !!localStorage.getItem('accessToken'),
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setUser: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = true
    },
    logout: (state) => {
      state.user = null
      state.tokens = { access: null, refresh: null }
      state.isAuthenticated = false
      state.error = null
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    },
    updateTokens: (state, action) => {
      state.tokens = action.payload
      if (action.payload.access) {
        localStorage.setItem('accessToken', action.payload.access)
      }
      if (action.payload.refresh) {
        localStorage.setItem('refreshToken', action.payload.refresh)
      }
    }
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.tokens = action.payload.tokens
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
      })

    // Register
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.tokens = action.payload.tokens
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
      })

    // Logout
    builder
      .addCase(logoutUser.pending, (state) => {
        state.loading = true
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false
        state.user = null
        state.tokens = { access: null, refresh: null }
        state.isAuthenticated = false
        state.error = null
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false
        // Even if logout fails, clear local state
        state.user = null
        state.tokens = { access: null, refresh: null }
        state.isAuthenticated = false
        state.error = action.payload
      })

    // Fetch Profile
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.error = null
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Update Profile
    builder
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.error = null
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // Refresh Token
    builder
      .addCase(refreshAccessToken.pending, (state) => {
        state.loading = true
      })
      .addCase(refreshAccessToken.fulfilled, (state, action) => {
        state.loading = false
        state.tokens.access = action.payload.accessToken
        state.error = null
      })
      .addCase(refreshAccessToken.rejected, (state, action) => {
        state.loading = false
        state.user = null
        state.tokens = { access: null, refresh: null }
        state.isAuthenticated = false
        state.error = action.payload
      })

    // Initialize Auth
    builder
      .addCase(initializeAuth.pending, (state) => {
        state.loading = true
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.loading = false
        if (action.payload) {
          state.user = action.payload
          state.isAuthenticated = true
        } else {
          state.isAuthenticated = false
        }
        state.error = null
      })
      .addCase(initializeAuth.rejected, (state, action) => {
        state.loading = false
        state.user = null
        state.isAuthenticated = false
        state.error = action.payload
      })
  }
})

export const { clearError, setUser, logout, updateTokens } = authSlice.actions

// Selectors
export const selectAuth = (state) => state.auth
export const selectUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectAuthLoading = (state) => state.auth.loading
export const selectAuthError = (state) => state.auth.error

export default authSlice.reducer
