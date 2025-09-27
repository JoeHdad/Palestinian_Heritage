import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

// Async thunk for fetching page content
export const fetchPageContent = createAsyncThunk(
  'pageContent/fetchPageContent',
  async (pageName, { rejectWithValue }) => {
    try {
      const response = await api.get(`/content-blocks/?page=${pageName}`)
      return { pageName, data: response.data }
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch page content')
    }
  }
)

const pageContentSlice = createSlice({
  name: 'pageContent',
  initialState: {
    content: {}, // { pageName: [blocks] }
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPageContent.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPageContent.fulfilled, (state, action) => {
        state.loading = false
        const { pageName, data } = action.payload
        state.content[pageName] = data
      })
      .addCase(fetchPageContent.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError } = pageContentSlice.actions
export default pageContentSlice.reducer