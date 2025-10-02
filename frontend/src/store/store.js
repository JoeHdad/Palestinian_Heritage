import { configureStore } from '@reduxjs/toolkit'
import citiesReducer from './slices/citiesSlice'
import blogsReducer from './slices/blogsSlice'
import uiReducer from './slices/uiSlice'
import pageContentReducer from './slices/pageContentSlice'
import newsletterReducer from './slices/newsletterSlice'
import authReducer from './slices/authSlice'
import categoriesReducer from './slices/categoriesSlice'
import tagsReducer from './slices/tagsSlice'
import commentsReducer from './slices/commentsSlice'
import { setOnlineStatus } from './slices/blogsSlice'

export const store = configureStore({
  reducer: {
    cities: citiesReducer,
    blogs: blogsReducer,
    ui: uiReducer,
    pageContent: pageContentReducer,
    newsletter: newsletterReducer,
    auth: authReducer,
    categories: categoriesReducer,
    tags: tagsReducer,
    comments: commentsReducer,
  },
})

// Network status monitoring
const handleOnlineStatusChange = () => {
  store.dispatch(setOnlineStatus(navigator.onLine))
}

window.addEventListener('online', handleOnlineStatusChange)
window.addEventListener('offline', handleOnlineStatusChange)

// Initial status
store.dispatch(setOnlineStatus(navigator.onLine))