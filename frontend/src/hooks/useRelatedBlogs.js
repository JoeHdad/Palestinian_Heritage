import { useState, useEffect } from 'react'
import api from '../utils/api'

const useRelatedBlogs = (category, entityId, currentBlogId = null) => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!category || !entityId) return

    const fetchRelatedBlogs = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await api.get('/blogs/', {
          params: { category, id: entityId }
        })

        let relatedBlogs = Array.isArray(response.data) ? response.data : response.data.results || []

        // Exclude current blog if provided
        if (currentBlogId) {
          relatedBlogs = relatedBlogs.filter(blog => blog.id !== currentBlogId)
        }

        // Limit to 3 related blogs
        setBlogs(relatedBlogs.slice(0, 3))
      } catch (err) {
        setError(err.response?.data?.message || err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRelatedBlogs()
  }, [category, entityId, currentBlogId])

  return { blogs, loading, error }
}

export default useRelatedBlogs