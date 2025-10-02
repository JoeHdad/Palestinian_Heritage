import React, { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { searchBlogs, clearSearchResults } from '../store/slices/blogsSlice'
import BlogCard from './BlogCard'

const SearchComponent = () => {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const dispatch = useDispatch()
  const { searchResults, loading, error } = useSelector(state => state.blogs)

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query)
    }, 500)

    return () => clearTimeout(timer)
  }, [query])

  // Perform search when debounced query changes
  useEffect(() => {
    if (debouncedQuery.trim()) {
      dispatch(searchBlogs(debouncedQuery.trim()))
    } else {
      dispatch(clearSearchResults())
    }
  }, [debouncedQuery, dispatch])

  const handleInputChange = (e) => {
    setQuery(e.target.value)
  }

  const handleClear = () => {
    setQuery('')
    dispatch(clearSearchResults())
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (query.trim()) {
        dispatch(searchBlogs(query.trim()))
      }
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Search blogs..."
            className="w-full px-4 py-3 pl-12 pr-12 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {query && (
            <button
              onClick={handleClear}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Search Results */}
      {debouncedQuery && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">
            Search Results for "{debouncedQuery}"
          </h2>

          {loading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
              <p className="mt-2 text-gray-600">Searching...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-8">
              <p className="text-red-500">Error: {error}</p>
            </div>
          )}

          {!loading && !error && searchResults.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No blogs found matching your search.</p>
            </div>
          )}

          {!loading && !error && searchResults.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Search Suggestions/History (Optional) */}
      {!debouncedQuery && (
        <div className="text-center py-8 text-gray-500">
          <p>Start typing to search for blogs...</p>
        </div>
      )}
    </div>
  )
}

export default SearchComponent