import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Async thunk for fetching cities
export const fetchCities = createAsyncThunk(
  'cities/fetchCities',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:8000/api/cities/')
      if (!response.ok) {
        throw new Error('Failed to fetch cities')
      }
      const data = await response.json()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const citiesSlice = createSlice({
  name: 'cities',
  initialState: {
    cities: [],
    selectedCity: null,
    loading: false,
    error: null,
  },
  reducers: {
    setSelectedCity: (state, action) => {
      state.selectedCity = action.payload
    },
    clearSelectedCity: (state) => {
      state.selectedCity = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCities.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.loading = false
        state.cities = action.payload
      })
      .addCase(fetchCities.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { setSelectedCity, clearSelectedCity, clearError } = citiesSlice.actions
export default citiesSlice.reducer