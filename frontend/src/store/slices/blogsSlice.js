import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

// Async thunk for fetching blogs with retry logic
export const fetchBlogs = createAsyncThunk(
  'blogs/fetchBlogs',
  async (filters = {}, { rejectWithValue }) => {
    const maxRetries = 3
    let lastError

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const queryParams = new URLSearchParams()

        if (filters.category_id) {
          queryParams.append('category_id', filters.category_id)
        }
        if (filters.tags) {
          queryParams.append('tags', filters.tags)
        }

        const url = `/blogs/?${queryParams.toString()}`
        const response = await api.get(url)

        // Validate response structure
        if (!Array.isArray(response.data)) {
          throw new Error('Invalid response format')
        }

        return response.data
      } catch (error) {
        lastError = error

        // Don't retry on client errors (4xx)
        if (error.response?.status >= 400 && error.response?.status < 500) {
          break
        }

        // Wait before retry (exponential backoff)
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000))
        }
      }
    }

    // Determine error type
    const isNetworkError = !lastError.response
    const errorMessage = isNetworkError
      ? 'Network error. Please check your connection.'
      : lastError.response?.data?.message || lastError.response?.data || 'Failed to fetch blogs'

    return rejectWithValue({
      message: errorMessage,
      isNetworkError,
      status: lastError.response?.status
    })
  }
)

// Async thunk for searching blogs
export const searchBlogs = createAsyncThunk(
  'blogs/searchBlogs',
  async (query, { rejectWithValue }) => {
    try {
      const response = await api.get(`/blogs/search/?q=${encodeURIComponent(query)}`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to search blogs')
    }
  }
)

const blogsSlice = createSlice({
  name: 'blogs',
  initialState: {
    blogs: [],
    searchResults: [],
    loading: false,
    error: null,
    retryCount: 0,
    isOnline: navigator.onLine,
  },
  reducers: {
    clearBlogsError: (state) => {
      state.error = null
      state.retryCount = 0
    },
    clearBlogs: (state) => {
      state.blogs = []
    },
    clearSearchResults: (state) => {
      state.searchResults = []
    },
    setOnlineStatus: (state, action) => {
      state.isOnline = action.payload
    },
    incrementRetryCount: (state) => {
      state.retryCount += 1
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.loading = false
        state.blogs = action.payload
        state.error = null
        state.retryCount = 0
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        if (action.payload?.isNetworkError) {
          state.retryCount += 1
        }
      })
      .addCase(searchBlogs.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(searchBlogs.fulfilled, (state, action) => {
        state.loading = false
        state.searchResults = action.payload
      })
      .addCase(searchBlogs.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearBlogsError, clearBlogs, clearSearchResults, setOnlineStatus, incrementRetryCount } = blogsSlice.actions
export default blogsSlice.reducer