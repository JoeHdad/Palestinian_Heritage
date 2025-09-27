import { useState, useEffect } from 'react'
import api from '../utils/api'

const useBlogDetail = (id) => {
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return

    const fetchBlog = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await api.get(`/blogs/${id}/`)
        setBlog(response.data)
      } catch (err) {
        setError(err.response?.data?.message || err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBlog()
  }, [id])

  return { blog, loading, error }
}

export default useBlogDetail