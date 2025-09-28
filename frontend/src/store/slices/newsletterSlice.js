import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

// Async thunk for newsletter subscription
export const subscribeNewsletter = createAsyncThunk(
  'newsletter/subscribe',
  async (email, { rejectWithValue }) => {
    try {
      const response = await api.post('/newsletter/subscribe/', { email })
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.response?.data?.email?.[0] ||
        'Failed to subscribe. Please try again.'
      )
    }
  }
)

const newsletterSlice = createSlice({
  name: 'newsletter',
  initialState: {
    loading: false,
    success: null,
    error: null,
  },
  reducers: {
    clearNewsletterState: (state) => {
      state.success = null
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(subscribeNewsletter.pending, (state) => {
        state.loading = true
        state.success = null
        state.error = null
      })
      .addCase(subscribeNewsletter.fulfilled, (state, action) => {
        state.loading = false
        state.success = action.payload.message
        state.error = null
      })
      .addCase(subscribeNewsletter.rejected, (state, action) => {
        state.loading = false
        state.success = null
        state.error = action.payload
      })
  },
})

export const { clearNewsletterState } = newsletterSlice.actions
export default newsletterSlice.reducer