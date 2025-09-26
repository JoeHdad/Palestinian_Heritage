import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    modalOpen: false,
    loading: false,
    notifications: [],
  },
  reducers: {
    openModal: (state) => {
      state.modalOpen = true
    },
    closeModal: (state) => {
      state.modalOpen = false
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    addNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        ...action.payload,
      })
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (notification) => notification.id !== action.payload
      )
    },
  },
})

export const {
  openModal,
  closeModal,
  setLoading,
  addNotification,
  removeNotification,
} = uiSlice.actions

export default uiSlice.reducer