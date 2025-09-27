import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Async thunk for fetching blogs
export const fetchBlogs = createAsyncThunk(
  'blogs/fetchBlogs',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams()

      if (filters.category && filters.id) {
        queryParams.append('category', filters.category)
        queryParams.append('id', filters.id)
      }

      const url = `http://localhost:8000/api/blogs/?${queryParams.toString()}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Failed to fetch blogs')
      }

      const data = await response.json()
      return Array.isArray(data) ? data : data.results || []
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const blogsSlice = createSlice({
  name: 'blogs',
  initialState: {
    blogs: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearBlogsError: (state) => {
      state.error = null
    },
    clearBlogs: (state) => {
      state.blogs = []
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
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearBlogsError, clearBlogs } = blogsSlice.actions
export default blogsSlice.reducer