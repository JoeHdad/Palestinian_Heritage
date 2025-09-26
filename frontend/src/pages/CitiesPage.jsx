import { useState, useEffect } from 'react'
import MapComponent from '../components/MapComponent'
import CityCard from '../components/CityCard'

const CitiesPage = () => {
  const [cities, setCities] = useState([])
  const [selectedCity, setSelectedCity] = useState(null)
  const [cityBlogs, setCityBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCities()
  }, [])

  const fetchCities = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/cities/')
      const data = await response.json()
      setCities(data)
    } catch (error) {
      console.error('Error fetching cities:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCityBlogs = async (cityId) => {
    try {
      const response = await fetch(`http://localhost:3001/api/blogs?filters[category][$eq]=city&filters[related_entity][$eq]=${cityId}`)
      const data = await response.json()
      setCityBlogs(data.data || [])
    } catch (error) {
      console.error('Error fetching city blogs:', error)
      setCityBlogs([])
    }
  }

  const handleCityClick = async (city) => {
    setSelectedCity(city)
    await fetchCityBlogs(city.id)
  }

  const handleCloseCard = () => {
    setSelectedCity(null)
    setCityBlogs([])
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading cities...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Palestinian Cities</h1>

      <div className="mb-6">
        <MapComponent cities={cities} onCityClick={handleCityClick} />
      </div>

      {selectedCity && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <CityCard
            city={selectedCity}
            blogs={cityBlogs}
            onClose={handleCloseCard}
          />
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">All Cities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cities.map((city) => (
            <div
              key={city.id}
              className="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => handleCityClick(city)}
            >
              <h3 className="font-bold text-lg mb-2">{city.name}</h3>
              <p className="text-gray-600 text-sm mb-2">
                Population: {city.population.toLocaleString()}
              </p>
              <p className="text-gray-700 text-sm line-clamp-3">
                {city.culture.substring(0, 100)}...
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CitiesPage