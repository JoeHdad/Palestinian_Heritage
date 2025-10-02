import React from 'react'
import { Link } from 'react-router-dom'

const BlogCard = ({ blog }) => {
  const {
    id,
    title,
    excerpt,
    category_name,
    tags = [],
    author_name,
    created_at,
    featured_image_url
  } = blog
  const categoryColors = {
    'City': 'bg-blue-100 text-blue-800',
    'Culture': 'bg-green-100 text-green-800',
    'Olive Grove': 'bg-yellow-100 text-yellow-800'
  }

  const calculateReadTime = (content) => {
    // Rough estimation: 200 words per minute
    const words = content ? content.split(' ').length : 0
    return Math.ceil(words / 200)
  }

  const truncateExcerpt = (text, maxLength = 150) => {
    if (!text) return ''
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength).trim() + '...'
  }

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 transition-transform duration-300">
      {/* Featured Image */}
      {featured_image_url && (
        <div className="h-48 overflow-hidden">
          <img
            src={featured_image_url}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
      )}

      <div className="p-6">
        {/* Category Badge and Tags */}
        <div className="mb-3">
          <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[category_name] || 'bg-gray-100 text-gray-800'}`}>
            {category_name}
          </span>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag.id}
                  className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded"
                >
                  #{tag.name}
                </span>
              ))}
              {tags.length > 3 && (
                <span className="text-xs text-gray-500">+{tags.length - 3} more</span>
              )}
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
          <Link to={`/blogs/${id}`}>
            {title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {truncateExcerpt(excerpt)}
        </p>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            <span className="font-medium">{author_name}</span>
            <span>•</span>
            <time dateTime={created_at}>
              {new Date(created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </time>
          </div>
          <div className="flex items-center text-gray-400">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            <span>{calculateReadTime(excerpt)} min read</span>
          </div>
        </div>

        {/* Read More Link */}
        <div className="mt-4">
          <Link
            to={`/blogs/${id}`}
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
          >
            Read More
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  )
}

export default BlogCard