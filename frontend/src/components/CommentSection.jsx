import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchComments } from '../store/slices/commentsSlice'
import CommentForm from './CommentForm'
import CommentItem from './CommentItem'

const CommentSection = ({ blogId }) => {
  const dispatch = useDispatch()
  const { commentsByBlog, loading, error } = useSelector(state => state.comments)
  const comments = commentsByBlog[blogId] || []

  useEffect(() => {
    if (blogId && !commentsByBlog[blogId]) {
      dispatch(fetchComments(blogId))
    }
  }, [dispatch, blogId, commentsByBlog])

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-6">Comments ({comments.length})</h2>

      {/* Comment Form */}
      <CommentForm blogId={blogId} />

      {/* Comments List */}
      <div className="space-y-4">
        {loading && comments.length === 0 && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading comments...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-8">
            <p className="text-red-500">Error loading comments: {error}</p>
          </div>
        )}

        {!loading && !error && comments.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No comments yet. Be the first to comment!</p>
          </div>
        )}

        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            blogId={blogId}
          />
        ))}
      </div>
    </div>
  )
}

export default CommentSection