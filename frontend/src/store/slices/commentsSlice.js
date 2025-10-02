import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

export const fetchComments = createAsyncThunk(
  'comments/fetchComments',
  async (blogId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/blogs/${blogId}/comments/`)
      return { blogId, comments: response.data }
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch comments')
    }
  }
)

export const createComment = createAsyncThunk(
  'comments/createComment',
  async ({ blogId, content }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/blogs/${blogId}/comments/`, { content })
      return { blogId, comment: response.data }
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to create comment')
    }
  }
)

export const updateComment = createAsyncThunk(
  'comments/updateComment',
  async ({ commentId, content }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/comments/${commentId}/`, { content })
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to update comment')
    }
  }
)

export const deleteComment = createAsyncThunk(
  'comments/deleteComment',
  async (commentId, { rejectWithValue }) => {
    try {
      await api.delete(`/comments/${commentId}/`)
      return commentId
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to delete comment')
    }
  }
)

const commentsSlice = createSlice({
  name: 'comments',
  initialState: {
    commentsByBlog: {}, // { blogId: [comments] }
    loading: false,
    error: null,
  },
  reducers: {
    clearComments: (state) => {
      state.commentsByBlog = {}
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.loading = false
        const { blogId, comments } = action.payload
        state.commentsByBlog[blogId] = comments
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(createComment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createComment.fulfilled, (state, action) => {
        state.loading = false
        const { blogId, comment } = action.payload
        if (!state.commentsByBlog[blogId]) {
          state.commentsByBlog[blogId] = []
        }
        state.commentsByBlog[blogId].push(comment)
      })
      .addCase(createComment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateComment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateComment.fulfilled, (state, action) => {
        state.loading = false
        const updatedComment = action.payload
        // Update comment in all blogs
        Object.keys(state.commentsByBlog).forEach(blogId => {
          const index = state.commentsByBlog[blogId].findIndex(c => c.id === updatedComment.id)
          if (index !== -1) {
            state.commentsByBlog[blogId][index] = updatedComment
          }
        })
      })
      .addCase(updateComment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(deleteComment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.loading = false
        const deletedId = action.payload
        // Remove comment from all blogs
        Object.keys(state.commentsByBlog).forEach(blogId => {
          state.commentsByBlog[blogId] = state.commentsByBlog[blogId].filter(c => c.id !== deletedId)
        })
      })
      .addCase(deleteComment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearComments } = commentsSlice.actions
export default commentsSlice.reducer