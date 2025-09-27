import React, { useState, useMemo } from 'react'
import BlogCard from './BlogCard'

const BlogList = ({
  blogs,
  title = "Related Blogs",
  isCompact = true,
  showFilters = false,
  showPagination = false,
  postsPerPage = 9
}) => {
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)

  // Filter and sort blogs
  const processedBlogs = useMemo(() => {
    let filtered = blogs || []

    if (selectedCategory) {
      filtered = filtered.filter(blog => blog.category === selectedCategory)
    }

    // Sort blogs
    filtered.sort((a, b) => {
      const dateA = new Date(a.created_at || a.createdAt)
      const dateB = new Date(b.created_at || b.createdAt)

      if (sortBy === 'newest') {
        return dateB - dateA
      } else if (sortBy === 'oldest') {
        return dateA - dateB
      }
      return 0
    })

    return filtered
  }, [blogs, selectedCategory, sortBy])

  // Pagination
  const totalPages = Math.ceil(processedBlogs.length / postsPerPage)
  const paginatedBlogs = showPagination
    ? processedBlogs.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage)
    : processedBlogs

  if (!blogs || blogs.length === 0) {
    return (
      <div className="mt-4">
        <h3 className="font-semibold text-gray-700 mb-2">{title}</h3>
        <p className="text-gray-500 text-sm">No blogs available yet.</p>
      </div>
    )
  }

  // Compact view for related blogs
  if (isCompact) {
    return (
      <div className="mt-4">
        <h3 className="font-semibold text-gray-700 mb-2">{title}</h3>
        <div className="space-y-3">
          {blogs.slice(0, 3).map((blog) => (
            <div key={blog.id} className="border-l-4 border-blue-500 pl-4 py-2">
              <h4 className="font-medium text-gray-800 text-sm mb-1">
                {blog.title}
              </h4>
              <p className="text-gray-600 text-xs line-clamp-2">
                {blog.excerpt || blog.content?.substring(0, 100) + '...'}
              </p>
              <p className="text-gray-400 text-xs mt-1">
                {new Date(blog.created_at || blog.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Full blog listing view
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>

        {showFilters && (
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'}`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'}`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Categories</option>
              <option value="city">City</option>
              <option value="culture">Culture</option>
              <option value="olive_grove">Olive Grove</option>
            </select>

            {/* Sort Options */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        )}
      </div>

      {/* Blog Grid/List */}
      <div className={
        viewMode === 'grid'
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          : "space-y-6"
      }>
        {paginatedBlogs.map((blog) => (
          <BlogCard
            key={blog.id}
            id={blog.id}
            title={blog.title}
            excerpt={blog.excerpt}
            category={blog.category}
            author={blog.author_name}
            createdAt={blog.created_at}
            featuredImage={blog.featured_image_url}
          />
        ))}
      </div>

      {/* Pagination */}
      {showPagination && totalPages > 1 && (
        <div className="flex justify-center mt-8">
          <nav className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 text-sm font-medium rounded-md ${
                  page === currentPage
                    ? 'text-blue-600 bg-blue-50 border border-blue-500'
                    : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </nav>
        </div>
      )}
    </div>
  )
}

export default BlogList