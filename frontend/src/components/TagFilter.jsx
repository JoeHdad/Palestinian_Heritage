import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTags } from '../store/slices/tagsSlice'
import { fetchBlogs } from '../store/slices/blogsSlice'

const TagFilter = ({ selectedTagIds, onTagsChange }) => {
  const dispatch = useDispatch()
  const { tags, loading, error } = useSelector(state => state.tags)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (tags.length === 0) {
      dispatch(fetchTags())
    }
  }, [dispatch, tags.length])

  const handleTagToggle = (tagId) => {
    const newSelectedIds = selectedTagIds.includes(tagId)
      ? selectedTagIds.filter(id => id !== tagId)
      : [...selectedTagIds, tagId]

    onTagsChange(newSelectedIds)
  }

  const handleRemoveTag = (tagId) => {
    handleTagToggle(tagId)
  }

  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const selectedTags = tags.filter(tag => selectedTagIds.includes(tag.id))

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="text-lg font-semibold mb-4">Tags</h3>
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded-full w-20"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="text-lg font-semibold mb-4">Tags</h3>
        <p className="text-red-500 text-sm">Failed to load tags</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-4">Tags</h3>

      {/* Selected Tags */}
      {selectedTags.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Selected:</p>
          <div className="flex flex-wrap gap-2">
            {selectedTags.map((tag) => (
              <span
                key={tag.id}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
              >
                {tag.name}
                <button
                  onClick={() => handleRemoveTag(tag.id)}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Available Tags */}
      <div className="max-h-48 overflow-y-auto">
        <div className="space-y-2">
          {filteredTags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => handleTagToggle(tag.id)}
              className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                selectedTagIds.includes(tag.id)
                  ? 'bg-blue-100 text-blue-700 font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tag.name}
            </button>
          ))}
        </div>
        {filteredTags.length === 0 && searchTerm && (
          <p className="text-gray-500 text-sm text-center py-4">
            No tags found matching "{searchTerm}"
          </p>
        )}
      </div>
    </div>
  )
}

export default TagFilter