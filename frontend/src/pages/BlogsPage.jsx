import React from 'react'
import { useParams } from 'react-router-dom'
import useBlogs from '../hooks/useBlogs'
import BlogList from '../components/BlogList'

const BlogsPage = () => {
  const { category } = useParams()
  const filters = category ? {} : {} // For now, no filters from URL
  const { blogs, loading, error, refetch } = useBlogs(filters)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Blogs</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={refetch}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <BlogList
        blogs={blogs}
        title={category ? `${category.replace('_', ' ').toUpperCase()} Articles` : "Latest Articles"}
        isCompact={false}
        showFilters={true}
        showPagination={true}
        postsPerPage={9}
      />
    </div>
  )
}

export default BlogsPage