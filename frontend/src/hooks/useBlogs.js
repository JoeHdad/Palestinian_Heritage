import { useState, useEffect } from 'react'
import api from '../utils/api'

const useBlogs = (filters = {}) => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true)
        setError(null)

        const params = {}
        if (filters.category && filters.id) {
          params.category = filters.category
          params.id = filters.id
        }

        const response = await api.get('/blogs/', { params })
        setBlogs(Array.isArray(response.data) ? response.data : response.data.results || [])
      } catch (err) {
        setError(err.response?.data?.message || err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBlogs()
  }, [filters.category, filters.id])

  const refetch = () => {
    const fetchBlogs = async () => {
      try {
        setLoading(true)
        setError(null)

        const params = {}
        if (filters.category && filters.id) {
          params.category = filters.category
          params.id = filters.id
        }

        const response = await api.get('/blogs/', { params })
        setBlogs(Array.isArray(response.data) ? response.data : response.data.results || [])
      } catch (err) {
        setError(err.response?.data?.message || err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBlogs()
  }

  return { blogs, loading, error, refetch }
}

export default useBlogs