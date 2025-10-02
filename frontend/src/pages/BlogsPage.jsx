import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { fetchBlogs } from '../store/slices/blogsSlice'
import CategoryFilter from '../components/CategoryFilter'
import TagFilter from '../components/TagFilter'
import SearchComponent from '../components/SearchComponent'
import BlogCard from '../components/BlogCard'
import SkeletonBlogCard from '../components/SkeletonBlogCard'

const BlogsPage = () => {
  const dispatch = useDispatch()
  const { blogs, loading, error, isOnline } = useSelector(state => state.blogs)
  const [searchParams, setSearchParams] = useSearchParams()
  const timeoutRef = useRef(null)

  // Get filters from URL
  const selectedCategoryId = searchParams.get('category_id') || null
  const selectedTagIds = searchParams.get('tags') ? searchParams.get('tags').split(',').filter(id => id) : []

  // Fetch blogs when component mounts
  useEffect(() => {
    const filters = {}
    if (selectedCategoryId) filters.category_id = selectedCategoryId
    if (selectedTagIds.length > 0) filters.tags = selectedTagIds.join(',')
    dispatch(fetchBlogs(filters))
  }, []) // Only run on mount

  const handleCategoryChange = useCallback((categoryId) => {
    const newParams = new URLSearchParams(searchParams)
    if (categoryId) {
      newParams.set('category_id', categoryId)
    } else {
      newParams.delete('category_id')
    }
    setSearchParams(newParams)

    // Debounced fetch
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      const filters = { category_id: categoryId }
      if (selectedTagIds.length > 0) filters.tags = selectedTagIds.join(',')
      dispatch(fetchBlogs(filters))
    }, 300)
  }, [searchParams, setSearchParams, selectedTagIds, dispatch])

  const handleTagsChange = useCallback((tagIds) => {
    const newParams = new URLSearchParams(searchParams)
    if (tagIds.length > 0) {
      newParams.set('tags', tagIds.join(','))
    } else {
      newParams.delete('tags')
    }
    setSearchParams(newParams)

    // Debounced fetch
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      const filters = {}
      if (selectedCategoryId) filters.category_id = selectedCategoryId
      if (tagIds.length > 0) filters.tags = tagIds.join(',')
      dispatch(fetchBlogs(filters))
    }, 300)
  }, [searchParams, setSearchParams, selectedCategoryId, dispatch])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Latest Articles</h1>

        {/* Search Component */}
        <div className="mb-8">
          <SearchComponent />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="lg:col-span-1">
            <CategoryFilter
              selectedCategoryId={selectedCategoryId}
              onCategoryChange={handleCategoryChange}
            />
          </div>
          <div className="lg:col-span-1">
            <TagFilter
              selectedTagIds={selectedTagIds}
              onTagsChange={handleTagsChange}
            />
          </div>
          <div className="lg:col-span-2">
            {/* URL sharing info */}
            {(selectedCategoryId || selectedTagIds.length > 0) && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-blue-900 mb-2">Share this filtered view</h3>
                <p className="text-xs text-blue-700 break-all">
                  {window.location.href}
                </p>
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="mt-2 text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                >
                  Copy Link
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Blogs Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonBlogCard key={index} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {error.isNetworkError ? 'Connection Error' : 'Error Loading Blogs'}
            </h2>
            <p className="text-gray-600 mb-4">{error.message}</p>
            <div className="space-x-3">
              <button
                onClick={() => dispatch(fetchBlogs())}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
              {error.isNetworkError && (
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Reload Page
                </button>
              )}
            </div>
            {!isOnline && (
              <p className="text-sm text-orange-600 mt-2">
                You appear to be offline. Please check your internet connection.
              </p>
            )}
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-12">
            <div className="mb-6">
              <svg className="mx-auto h-24 w-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Blogs Found</h2>
            <p className="text-gray-600 mb-6">
              {selectedCategoryId || selectedTagIds.length > 0
                ? 'No blogs match your current filters. Try adjusting your search criteria.'
                : 'There are no blogs available at the moment. Check back later for new content.'}
            </p>
            {(selectedCategoryId || selectedTagIds.length > 0) && (
              <button
                onClick={() => {
                  const newParams = new URLSearchParams(searchParams)
                  newParams.delete('category_id')
                  newParams.delete('tags')
                  setSearchParams(newParams)
                  dispatch(fetchBlogs())
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default BlogsPage