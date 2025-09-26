import { configureStore } from '@reduxjs/toolkit'
import citiesReducer from './slices/citiesSlice'
import blogsReducer from './slices/blogsSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    cities: citiesReducer,
    blogs: blogsReducer,
    ui: uiReducer,
  },
})