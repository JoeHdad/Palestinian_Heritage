import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { fetchPageContent } from '../store/slices/pageContentSlice'
import { fetchCities, setSelectedCity } from '../store/slices/citiesSlice'
import { fetchBlogs } from '../store/slices/blogsSlice'
import { fetchCategories } from '../store/slices/categoriesSlice'
import GazaMapComponent from '../components/GazaMapComponent'
import CategoryFilter from '../components/CategoryFilter'
import TagFilter from '../components/TagFilter'
import SearchComponent from '../components/SearchComponent'
import BlogCard from '../components/BlogCard'
import SkeletonBlogCard from '../components/SkeletonBlogCard'

const HistoricalGallery = ({ images }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Historical Gallery</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {images.map((image, index) => (
        <div key={index} className="relative group">
          <img
            src={image.url}
            alt={image.caption}
            className="w-full h-48 object-cover rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 rounded-lg flex items-center justify-center">
            <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">
              {image.caption}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const CulturalHighlights = ({ highlights }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Cultural Highlights</h2>
    <div className="space-y-4">
      {highlights.map((highlight, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
          <h3 className="text-xl font-semibold mb-2 text-blue-600">{highlight.title}</h3>
          <p className="text-gray-700">{highlight.description}</p>
        </div>
      ))}
    </div>
  </div>
)

const CitySidebar = ({ cities, selectedCity, onCitySelect }) => (
  <div className="w-80 bg-white shadow-lg rounded-lg p-4 h-fit">
    <h2 className="text-xl font-bold mb-4">Gaza Strip Cities</h2>
    <div className="space-y-2">
      {cities.map((city) => (
        <button
          key={city.id}
          onClick={() => onCitySelect(city)}
          className={`w-full text-left p-3 rounded-lg transition-colors ${
            selectedCity && selectedCity.id === city.id
              ? 'bg-blue-100 border-blue-300 border'
              : 'hover:bg-gray-100'
          }`}
        >
          <h3 className="font-semibold text-blue-600">{city.name}</h3>
          <p className="text-sm text-gray-600">Population: {city.population.toLocaleString()}</p>
          <p className="text-sm text-gray-600">Area: {city.area} km²</p>
        </button>
      ))}
    </div>
  </div>
)

const GazaPage = () => {
  const dispatch = useDispatch()
  const { content, loading: pageLoading, error: pageError } = useSelector((state) => state.pageContent)
  const { cities, selectedCity, loading: citiesLoading, error: citiesError } = useSelector((state) => state.cities)
  const { blogs, loading: blogsLoading, error: blogsError, isOnline } = useSelector(state => state.blogs)
  const { categories } = useSelector(state => state.categories)
  const [searchParams, setSearchParams] = useSearchParams()
  const timeoutRef = useRef(null)

  // Get the default category ID for 'gaza'
  const defaultCategoryId = categories.find(cat => cat.slug === 'gaza')?.id || null
  const selectedCategoryId = searchParams.get('category_id') || defaultCategoryId
  const selectedTagIds = searchParams.get('tags') ? searchParams.get('tags').split(',').filter(id => id) : []

  // Gaza cities to display
  const gazaCityNames = ['Gaza City', 'Khan Younis', 'Rafah', 'Deir al-Balah', 'Beit Lahia', 'Beit Hanoun']

  useEffect(() => {
    dispatch(fetchPageContent('gaza'))
    dispatch(fetchCities())
    if (categories.length === 0) {
      dispatch(fetchCategories())
    }
  }, [dispatch, categories.length])

  // Fetch blogs when component mounts or filters change
  useEffect(() => {
    const filters = {}
    if (selectedCategoryId) filters.category_id = selectedCategoryId
    if (selectedTagIds.length > 0) filters.tags = selectedTagIds.join(',')
    dispatch(fetchBlogs(filters))
  }, []) // Only run on mount, since we default to gaza

  const handleCityClick = (city) => {
    dispatch(setSelectedCity(city))
  }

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

  // Filter cities to only Gaza cities
  const gazaCities = cities.filter(city => gazaCityNames.includes(city.name))

  const gazaBlocks = content.gaza || []

  if (pageLoading || citiesLoading) return <div className="text-center py-8">Loading...</div>
  if (pageError || citiesError) return <div className="text-center py-8 text-red-500">Error: {pageError || citiesError}</div>

  const galleryBlock = gazaBlocks.find(block => block.title === 'Historical Gallery')
  const highlightsBlock = gazaBlocks.find(block => block.title === 'Cultural Highlights')

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Gaza</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
        <div className="lg:col-span-1">
          <CitySidebar
            cities={gazaCities}
            selectedCity={selectedCity}
            onCitySelect={handleCityClick}
          />
        </div>
        <div className="lg:col-span-3">
          <GazaMapComponent
            cities={gazaCities}
            selectedCity={selectedCity}
            onCityClick={handleCityClick}
          />
        </div>
      </div>

      <HistoricalGallery images={galleryBlock?.content?.images || []} />

      <CulturalHighlights highlights={highlightsBlock?.content?.highlights || []} />

      {/* Blogs Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Gaza Blogs</h2>

        {/* Search Component */}
        <div className="mb-6">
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
        {blogsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonBlogCard key={index} />
            ))}
          </div>
        ) : blogsError ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {blogsError.isNetworkError ? 'Connection Error' : 'Error Loading Blogs'}
            </h2>
            <p className="text-gray-600 mb-4">{blogsError.message}</p>
            <div className="space-x-3">
              <button
                onClick={() => dispatch(fetchBlogs())}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
              {blogsError.isNetworkError && (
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

export default GazaPage