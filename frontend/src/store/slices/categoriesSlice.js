import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/categories/')
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch categories')
    }
  }
)

export const fetchBlogsByCategory = createAsyncThunk(
  'categories/fetchBlogsByCategory',
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/categories/${categoryId}/blogs/`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch blogs by category')
    }
  }
)

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    categories: [],
    categoryBlogs: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearCategoryBlogs: (state) => {
      state.categoryBlogs = []
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false
        state.categories = action.payload
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchBlogsByCategory.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchBlogsByCategory.fulfilled, (state, action) => {
        state.loading = false
        state.categoryBlogs = action.payload
      })
      .addCase(fetchBlogsByCategory.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearCategoryBlogs } = categoriesSlice.actions
export default categoriesSlice.reducer